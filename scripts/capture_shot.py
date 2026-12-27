#!/usr/bin/env python3
"""Safe automated Wayland/Hyprland capture harness for BLUGRicing-Promo."""

import json
import os
import signal
import subprocess
import sys
import threading
import time
from pathlib import Path

ALLOWED_WORKSPACES = {8, 9, 10}
ALLOWED_CLASSES = {
    "com.mitchellh.ghostty",
    "ghostty",
    "kitty",
    "btop",
    "cava",
    "yazi",
}
RAW_DIR = Path("/home/modomkuy/Videos/BLUGRicing-Promo/public/assets/footage/raw")
DEMO_DIR = Path("/tmp/blug-demo")


def hypr_json(cmd: str):
    out = subprocess.check_output(["hyprctl", cmd, "-j"], text=True)
    return json.loads(out)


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
    (DEMO_DIR / "README.md").write_text("# BLUGRicing\nYour Desktop. Your Rules.\n")
    (DEMO_DIR / "hypr" / "hyprland.lua").write_text("-- Hyprland Lua config\n")
    (DEMO_DIR / "quickshell" / "shell.qml").write_text("// Quickshell slowy\n")


def run_shot(shot_id: str, out_name: str):
    RAW_DIR.mkdir(parents=True, exist_ok=True)
    prepare_demo_dir()
    out_path = RAW_DIR / out_name
    if out_path.exists():
        out_path.unlink()

    orig_ws = hypr_json("activeworkspace")["id"]
    initial_addrs = {c["address"] for c in hypr_json("clients")}

    # Pre-flight: ensure workspaces 8, 9, 10 are empty
    for c in hypr_json("clients"):
        if c.get("workspace", {}).get("id") in ALLOWED_WORKSPACES:
            print(f"ABORT: Workspace {c['workspace']['id']} is not empty ({c.get('class')})", file=sys.stderr)
            sys.exit(2)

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
        time.sleep(0.2)
        try:
            for c in hypr_json("clients"):
                ws_id = c.get("workspace", {}).get("id")
                ws_name = c.get("workspace", {}).get("name", "")
                if c["address"] not in initial_addrs and (ws_id in ALLOWED_WORKSPACES or ws_name == "special:sysmon"):
                    pid = c.get("pid")
                    if pid:
                        try:
                            os.kill(pid, signal.SIGTERM)
                        except ProcessLookupError:
                            pass
        except Exception:
            pass
        time.sleep(0.3)
        hl_dispatch(f"hl.dsp.focus({{ workspace = '{orig_ws}' }})")

    try:
        hl_dispatch("hl.dsp.focus({ workspace = '9' })")
        time.sleep(0.6)
        if hypr_json("activeworkspace")["id"] != 9:
            raise RuntimeError("Failed to switch to workspace 9")

        rec_cmd = [
            "wf-recorder",
            "-o", "eDP-1",
            "-r", "60",
            "-c", "libx264",
            "-p", "preset=ultrafast",
            "-p", "crf=14",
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
            time.sleep(4.0)  # Clean Home + Bar
            hl_dispatch('hl.dsp.global("shell:launcher")')
            time.sleep(1.8)
            subprocess.run(["wtype", "-d", "45", "ghostty"], check=False)
            time.sleep(1.5)
            subprocess.run(["wtype", "-k", "Escape"], check=False)
            time.sleep(0.6)
            hl_dispatch(f"hl.dsp.exec_cmd(\"ghostty --working-directory={DEMO_DIR} -e bash -c 'PS1=\\\\\"blug \\\\$ \\\\\" exec bash --norc --noprofile'\")")
            time.sleep(2.5)
            subprocess.run(["wtype", "-d", "35", "ls -la"], check=False)
            subprocess.run(["wtype", "-k", "Return"], check=False)
            time.sleep(2.0)
            hl_dispatch(f"hl.dsp.exec_cmd(\"kitty --directory {DEMO_DIR} sh -c 'PS1=\\\\\"blug \\\\$ \\\\\" exec sh'\")")
            time.sleep(3.5)
            hl_dispatch(f"hl.dsp.exec_cmd(\"kitty --directory {DEMO_DIR} sh -c 'echo BLUGRicing — Your Desktop. Your Rules.; sleep 12'\")")
            time.sleep(6.0)

        elif shot_id == "shot-02":
            hl_dispatch(f"hl.dsp.exec_cmd(\"kitty --directory {DEMO_DIR} sh -c 'PS1=\\\\\"blug $ \\\\\" exec sh'\")")
            time.sleep(2.0)
            hl_dispatch(f"hl.dsp.exec_cmd(\"kitty --directory {DEMO_DIR} sh -c 'PS1=\\\\\"blug $ \\\\\" exec sh'\")")
            time.sleep(2.0)
            hl_dispatch("hl.dsp.window.float()")
            time.sleep(2.2)
            hl_dispatch("hl.dsp.window.float()")
            time.sleep(2.0)
            hl_dispatch("hl.dsp.focus({ workspace = '8' })")
            time.sleep(1.0)
            hl_dispatch(f"hl.dsp.exec_cmd(\"kitty --directory {DEMO_DIR} sh -c 'echo Workspace 8 — Dwindle Tiling; sleep 25'\")")
            time.sleep(2.2)
            hl_dispatch("hl.dsp.focus({ workspace = '10' })")
            time.sleep(1.0)
            hl_dispatch(f"hl.dsp.exec_cmd(\"kitty --directory {DEMO_DIR} sh -c 'echo Workspace 10 — Slidevert Motion; sleep 25'\")")
            time.sleep(2.2)
            hl_dispatch("hl.dsp.focus({ workspace = '9' })")
            time.sleep(2.2)
            hl_dispatch("hl.dsp.focus({ workspace = '8' })")
            time.sleep(2.0)
            hl_dispatch("hl.dsp.focus({ workspace = '9' })")
            time.sleep(2.0)
            hl_dispatch("hl.dsp.exec_cmd(\"kitty --class btop -T btop btop\")")
            time.sleep(3.0)

        elif shot_id == "shot-03":
            time.sleep(2.5)
            hl_dispatch('hl.dsp.global("shell:quick")')
            time.sleep(4.5)
            hl_dispatch('hl.dsp.global("shell:quick")')
            time.sleep(1.5)
            hl_dispatch('hl.dsp.global("shell:keyhelp")')
            time.sleep(4.5)
            hl_dispatch('hl.dsp.global("shell:keyhelp")')
            time.sleep(1.5)
            hl_dispatch('hl.dsp.global("shell:charms")')
            time.sleep(4.0)
            hl_dispatch('hl.dsp.global("shell:charms")')
            time.sleep(1.5)
            hl_dispatch('hl.dsp.global("shell:shot")')
            time.sleep(4.0)
            subprocess.run(["wtype", "-k", "Escape"], check=False)
            time.sleep(2.0)

        elif shot_id == "shot-04":
            time.sleep(2.5)
            hl_dispatch('hl.dsp.global("shell:settings")')
            time.sleep(5.5)
            hl_dispatch('hl.dsp.global("shell:settings")')
            time.sleep(1.5)
            hl_dispatch('hl.dsp.global("shell:wall")')
            time.sleep(5.0)
            subprocess.run(["wtype", "-k", "Right"], check=False)
            time.sleep(2.5)
            subprocess.run(["wtype", "-k", "Right"], check=False)
            time.sleep(2.5)
            subprocess.run(["wtype", "-k", "Escape"], check=False)
            time.sleep(2.0)

        elif shot_id == "shot-05":
            ff_cmd = "fastfetch --structure OS:Kernel:WM:Theme:Terminal:Shell --logo-color-1 red --logo-color-2 white; echo ''; echo 'BLUGRicing — Terminal Craft'; sleep 30"
            hl_dispatch(f"hl.dsp.exec_cmd(\"kitty --directory {DEMO_DIR} sh -c '{ff_cmd}'\")")
            time.sleep(2.2)
            hl_dispatch("hl.dsp.exec_cmd(\"kitty --class cava -T cava cava\")")
            time.sleep(2.2)
            hl_dispatch(f"hl.dsp.exec_cmd(\"kitty --class yazi -T yazi yazi {DEMO_DIR}\")")
            time.sleep(3.5)
            hl_dispatch(f"hl.dsp.exec_cmd(\"kitty --directory {DEMO_DIR} sh -c 'PS1=\\\\\"blug $ \\\\\" exec sh'\")")
            time.sleep(2.2)
            for txt in ["echo BLUGRicing_Terminal_Craft", "ls -la hypr quickshell sddm"]:
                subprocess.run(["wtype", "-d", "40", txt], check=False)
                subprocess.run(["wtype", "-k", "Return"], check=False)
                time.sleep(2.2)
            time.sleep(5.0)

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
        print("Usage: capture_shot.py <shot-01..shot-05> <output.mkv>")
        sys.exit(1)
    run_shot(sys.argv[1], sys.argv[2])
