#!/usr/bin/env python3
"""Consolidated Phase 4.3 automated desktop capture harness (v2 versioned outputs)."""

import hashlib
import json
import os
import shutil
import signal
import subprocess
import sys
import threading
import time
from pathlib import Path

ALLOWED_WORKSPACES = {8, 9, 10}
ALLOWED_CLASSES = {"kitty"}
RAW_DIR = Path("/home/modomkuy/Videos/BLUGRicing-Promo/public/assets/footage/raw")
PROC_DIR = Path("/home/modomkuy/Videos/BLUGRicing-Promo/public/assets/footage/processed")
WALL_SRC_DIR = Path("/home/modomkuy/Videos/BLUGRicing-Promo/public/assets/wallpapers")
USER_WALL_DIR = Path("/home/modomkuy/Pictures/Wallpapers")
DEMO_DIR = Path("/tmp/blug-demo")

WALL_FILES = [
    "blug-01-aphelion-grid.png",
    "blug-02-everblush-orbit.png",
    "blug-03-everforest-strata.png",
    "blug-04-blug-monolith.png",
]


def sha256(p: Path) -> str:
    return hashlib.sha256(p.read_bytes()).hexdigest()


def hypr_json(cmd: str):
    return json.loads(subprocess.check_output(["hyprctl", cmd, "-j"], text=True))


def hl_dispatch(lua_expr: str):
    subprocess.run(
        ["hyprctl", "dispatch", lua_expr],
        check=False,
        stdout=subprocess.DEVNULL,
        stderr=subprocess.DEVNULL,
    )


def prepare_demo_dir():
    DEMO_DIR.mkdir(parents=True, exist_ok=True)
    (DEMO_DIR / "hypr").mkdir(exist_ok=True)
    (DEMO_DIR / "quickshell").mkdir(exist_ok=True)
    (DEMO_DIR / "sddm").mkdir(exist_ok=True)
    (DEMO_DIR / "README.md").write_text(
        "# BLUGRicing\n\nYour Desktop. Your Rules.\n\n"
        "- Compositor: Hyprland (Lua)\n- Shell: Quickshell\n"
        "- Terminal: Kitty + Starship\n- File Manager: Yazi\n"
    )
    (DEMO_DIR / "hypr" / "hyprland.lua").write_text("-- Hyprland Lua config\n")
    (DEMO_DIR / "quickshell" / "shell.qml").write_text("// Quickshell slowy\n")


def run_shot(shot_id: str, out_name: str):
    RAW_DIR.mkdir(parents=True, exist_ok=True)
    PROC_DIR.mkdir(parents=True, exist_ok=True)
    prepare_demo_dir()
    out_path = RAW_DIR / out_name
    if out_path.exists():
        out_path.unlink()

    orig_ws = hypr_json("activeworkspace")["id"]
    initial_addrs = {c["address"] for c in hypr_json("clients")}

    for c in hypr_json("clients"):
        if c.get("workspace", {}).get("id") in ALLOWED_WORKSPACES:
            print(f"ABORT: Workspace {c['workspace']['id']} not empty ({c.get('class')})", file=sys.stderr)
            sys.exit(2)

    # Temporary wallpaper staging ONLY for shot-04
    staged_walls: dict[Path, str] = {}
    orig_wall_listing = sorted(p.name for p in USER_WALL_DIR.iterdir()) if USER_WALL_DIR.exists() else []

    aborted = threading.Event()
    abort_reason = []
    rec_proc = None
    stop_dog = threading.Event()

    def cleanup():
        nonlocal rec_proc
        if rec_proc and rec_proc.poll() is None:
            rec_proc.send_signal(signal.SIGINT)
            try:
                rec_proc.wait(timeout=5)
            except subprocess.TimeoutExpired:
                rec_proc.kill()
        subprocess.run(["wtype", "-k", "Escape"], check=False, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
        time.sleep(0.25)
        try:
            for c in hypr_json("clients"):
                ws_id = c.get("workspace", {}).get("id")
                if c["address"] not in initial_addrs and ws_id in ALLOWED_WORKSPACES:
                    pid = c.get("pid")
                    if pid:
                        try:
                            os.kill(pid, signal.SIGTERM)
                        except ProcessLookupError:
                            pass
        except Exception:
            pass
        # Restore temporary wallpapers if staged
        for dst, expected_hash in staged_walls.items():
            if dst.exists() and sha256(dst) == expected_hash:
                dst.unlink()
        if staged_walls:
            restored = sorted(p.name for p in USER_WALL_DIR.iterdir()) if USER_WALL_DIR.exists() else []
            print(f"Wallpapers restored: {restored == orig_wall_listing} ({restored})")
        time.sleep(0.3)
        hl_dispatch(f"hl.dsp.focus({{ workspace = '{orig_ws}' }})")

    try:
        if shot_id == "shot-04":
            USER_WALL_DIR.mkdir(parents=True, exist_ok=True)
            for name in WALL_FILES:
                src = WALL_SRC_DIR / name
                dst = USER_WALL_DIR / name
                if dst.exists():
                    raise RuntimeError(f"Destination wallpaper already exists: {dst}")
                shutil.copy2(src, dst)
                staged_walls[dst] = sha256(dst)
            print(f"Staged {len(staged_walls)} temporary wallpapers (original listing: {orig_wall_listing})")

        hl_dispatch("hl.dsp.focus({ workspace = '9' })")
        time.sleep(0.6)
        if hypr_json("activeworkspace")["id"] != 9:
            raise RuntimeError("Failed to switch to workspace 9")

        rec_cmd = [
            "wf-recorder", "-o", "eDP-1", "-r", "60",
            "-c", "libx264", "-p", "preset=ultrafast", "-p", "crf=14",
            "-f", str(out_path),
        ]
        rec_proc = subprocess.Popen(rec_cmd, stdout=subprocess.DEVNULL, stderr=subprocess.PIPE)

        def dog_loop():
            while not stop_dog.is_set():
                try:
                    ws = hypr_json("activeworkspace")["id"]
                    if ws not in ALLOWED_WORKSPACES:
                        abort_reason.append(f"Active workspace changed to {ws}")
                        aborted.set()
                        break
                    for c in hypr_json("clients"):
                        w_id = c.get("workspace", {}).get("id")
                        cls = c.get("class", "")
                        if w_id in ALLOWED_WORKSPACES and cls not in ALLOWED_CLASSES:
                            abort_reason.append(f"Disallowed window class '{cls}' on workspace {w_id}")
                            aborted.set()
                            break
                except Exception as exc:
                    abort_reason.append(f"Watchdog error: {exc}")
                    aborted.set()
                    break
                time.sleep(0.2)
            if aborted.is_set() and rec_proc and rec_proc.poll() is None:
                rec_proc.send_signal(signal.SIGINT)

        dog_thread = threading.Thread(target=dog_loop, daemon=True)
        dog_thread.start()

        if shot_id == "shot-01":
            # 3s clean Home + Top Bar
            time.sleep(3.0)
            # Open Launcher via Super tap (ydotool key 125 = LeftMeta)
            subprocess.run(["ydotool", "key", "125:1", "125:0"], check=False)
            time.sleep(1.8)
            subprocess.run(["wtype", "-d", "55", "kitty"], check=False)
            time.sleep(2.2)
            subprocess.run(["wtype", "-k", "Escape"], check=False)
            time.sleep(0.5)
            # Launch first populated kitty
            hl_dispatch(f"hl.dsp.exec_cmd(\"kitty --directory {DEMO_DIR} sh -c 'echo BLUGRicing — Your Desktop. Your Rules.; echo; ls -la; PS1=\\\\\"blug $ \\\\\" exec sh'\")")
            time.sleep(2.5)
            # Launch second populated kitty -> visible tiling animation
            hl_dispatch(f"hl.dsp.exec_cmd(\"kitty --directory {DEMO_DIR} sh -c 'fastfetch --structure OS:Kernel:WM:Theme:Terminal:Shell --logo-color-1 red --logo-color-2 white; sleep 15'\")")
            time.sleep(3.5)

        elif shot_id == "shot-02":
            # Prepare populated Workspace 8 and 10 silently/quickly, then return to 9
            hl_dispatch("hl.dsp.focus({ workspace = '8' })")
            time.sleep(0.6)
            hl_dispatch(f"hl.dsp.exec_cmd(\"kitty --directory {DEMO_DIR} sh -c 'echo WORKSPACE 08 · DWINDLE TILING; ls -la; sleep 30'\")")
            time.sleep(1.0)
            hl_dispatch(f"hl.dsp.exec_cmd(\"kitty --directory {DEMO_DIR} sh -c 'cat {DEMO_DIR}/README.md; sleep 30'\")")
            time.sleep(1.0)
            hl_dispatch("hl.dsp.focus({ workspace = '10' })")
            time.sleep(0.6)
            hl_dispatch(f"hl.dsp.exec_cmd(\"kitty --directory {DEMO_DIR} sh -c 'echo WORKSPACE 10 · HYPRLAND LUA; ls -la hypr; sleep 30'\")")
            time.sleep(1.0)
            hl_dispatch("hl.dsp.focus({ workspace = '9' })")
            time.sleep(0.8)
            # 2 populated tiled windows on Workspace 9
            hl_dispatch(f"hl.dsp.exec_cmd(\"kitty --directory {DEMO_DIR} sh -c 'echo WORKSPACE 09 · PRIMARY; cat {DEMO_DIR}/README.md; sleep 30'\")")
            time.sleep(1.2)
            hl_dispatch(f"hl.dsp.exec_cmd(\"kitty --directory {DEMO_DIR} sh -c 'ls -la {DEMO_DIR}; sleep 30'\")")
            time.sleep(2.2)
            # Floating transition + resize
            hl_dispatch("hl.dsp.window.float()")
            time.sleep(1.8)
            hl_dispatch("hl.dsp.window.float()")
            time.sleep(1.8)
            # Smooth workspace transitions 9 -> 8 -> 10 -> 9
            hl_dispatch("hl.dsp.focus({ workspace = '8' })")
            time.sleep(2.5)
            hl_dispatch("hl.dsp.focus({ workspace = '10' })")
            time.sleep(2.5)
            hl_dispatch("hl.dsp.focus({ workspace = '9' })")
            time.sleep(2.5)

        elif shot_id == "shot-04":
            time.sleep(1.5)
            # Open Prefs, move down to LOOK (index 3)
            hl_dispatch('hl.dsp.global("shell:settings")')
            time.sleep(2.2)
            subprocess.run(["wtype", "-k", "Down"], check=False)
            time.sleep(0.4)
            subprocess.run(["wtype", "-k", "Down"], check=False)
            time.sleep(0.4)
            subprocess.run(["wtype", "-k", "Down"], check=False)
            time.sleep(2.8)
            hl_dispatch('hl.dsp.global("shell:settings")')
            time.sleep(0.8)
            # Open Walls picker with 4 staged BLUGRicing wallpapers
            hl_dispatch('hl.dsp.global("shell:wall")')
            time.sleep(3.0)
            for _ in range(4):
                subprocess.run(["wtype", "-k", "Right"], check=False)
                time.sleep(2.6)
            subprocess.run(["wtype", "-k", "Escape"], check=False)
            time.sleep(1.0)

        elif shot_id == "shot-05":
            ff_cmd = "fastfetch --structure OS:Kernel:WM:Theme:Terminal:Shell --logo-color-1 red --logo-color-2 white; echo; echo BLUGRicing — Terminal Craft; sleep 30"
            hl_dispatch(f"hl.dsp.exec_cmd(\"kitty --directory {DEMO_DIR} sh -c '{ff_cmd}'\")")
            time.sleep(2.2)
            hl_dispatch(f"hl.dsp.exec_cmd(\"kitty --directory {DEMO_DIR} yazi {DEMO_DIR}\")")
            time.sleep(2.5)
            hl_dispatch(f"hl.dsp.exec_cmd(\"kitty --directory {DEMO_DIR} nvim {DEMO_DIR}/README.md\")")
            time.sleep(5.5)

        stop_dog.set()
        dog_thread.join(timeout=2)

        if aborted.is_set():
            if out_path.exists():
                out_path.unlink()
            print(f"ABORTED {shot_id}: {'; '.join(abort_reason)}", file=sys.stderr)
            sys.exit(3)

        rec_proc.send_signal(signal.SIGINT)
        rec_proc.wait(timeout=10)
        print(f"SUCCESS {shot_id} -> {out_path}")
    finally:
        stop_dog.set()
        cleanup()


if __name__ == "__main__":
    if len(sys.argv) != 3:
        print("Usage: recapture_v2.py <shot-01|shot-02|shot-04|shot-05> <output.mkv>")
        sys.exit(1)
    run_shot(sys.argv[1], sys.argv[2])
