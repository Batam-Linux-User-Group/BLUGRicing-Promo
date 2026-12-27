#!/usr/bin/env python3
"""Phase 4.3 Native Super+T (kitty -1 -d ~) automated capture harness (v3)."""

import json
import os
import signal
import subprocess
import sys
import threading
import time
from pathlib import Path

ALLOWED_WORKSPACES = {8, 9, 10}
ALLOWED_CLASSES = {"kitty"}
RAW_DIR = Path("/home/modomkuy/Videos/BLUGRicing-Promo/public/assets/footage/raw")
DEMO_DIR = Path("/tmp/blug-demo")


def hypr_json(cmd: str):
    return json.loads(subprocess.check_output(["hyprctl", cmd, "-j"], text=True))


def hl_dispatch(lua_expr: str):
    subprocess.run(
        ["hyprctl", "dispatch", lua_expr],
        check=False,
        stdout=subprocess.DEVNULL,
        stderr=subprocess.DEVNULL,
    )


def run_shot(shot_id: str, out_name: str):
    RAW_DIR.mkdir(parents=True, exist_ok=True)
    out_path = RAW_DIR / out_name
    if out_path.exists():
        out_path.unlink()

    orig_ws = hypr_json("activeworkspace")["id"]
    initial_addrs = {c["address"] for c in hypr_json("clients")}

    for c in hypr_json("clients"):
        if c.get("workspace", {}).get("id") in ALLOWED_WORKSPACES:
            print(f"ABORT: Workspace {c['workspace']['id']} not empty ({c.get('class')})", file=sys.stderr)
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
        time.sleep(0.25)
        try:
            for c in hypr_json("clients"):
                ws_id = c.get("workspace", {}).get("id")
                if c["address"] not in initial_addrs and ws_id in ALLOWED_WORKSPACES:
                    addr = c["address"]
                    hl_dispatch(f'hl.dsp.focus({{ address = "{addr}" }})')
                    time.sleep(0.1)
                    hl_dispatch("hl.dsp.window.close()")
        except Exception:
            pass
        time.sleep(0.3)
        hl_dispatch(f"hl.dsp.focus({{ workspace = '{orig_ws}' }})")

    try:
        # Pre-populate Workspace 8 & 10 before recording Shot 02
        if shot_id == "shot-02":
            hl_dispatch("hl.dsp.focus({ workspace = '8' })")
            time.sleep(0.5)
            hl_dispatch('hl.dsp.exec_cmd("kitty -1 -d ~")')
            time.sleep(1.2)
            hl_dispatch('hl.dsp.exec_cmd("kitty -1 -d ~")')
            time.sleep(1.2)
            hl_dispatch("hl.dsp.focus({ workspace = '10' })")
            time.sleep(0.5)
            hl_dispatch('hl.dsp.exec_cmd("kitty -1 -d ~")')
            time.sleep(1.2)

        hl_dispatch("hl.dsp.focus({ workspace = '9' })")
        time.sleep(0.6)
        if hypr_json("activeworkspace")["id"] != 9:
            raise RuntimeError("Failed to switch to workspace 9")

        if shot_id == "shot-02":
            hl_dispatch('hl.dsp.exec_cmd("kitty -1 -d ~")')
            time.sleep(1.3)
            hl_dispatch('hl.dsp.exec_cmd("kitty -1 -d ~")')
            time.sleep(1.3)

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
            time.sleep(2.5)
            subprocess.run(["ydotool", "key", "125:1", "125:0"], check=False)
            time.sleep(1.6)
            subprocess.run(["wtype", "-d", "55", "kitty"], check=False)
            time.sleep(2.2)
            subprocess.run(["wtype", "-k", "Escape"], check=False)
            time.sleep(0.5)
            hl_dispatch('hl.dsp.exec_cmd("kitty -1 -d ~")')
            time.sleep(2.8)
            hl_dispatch('hl.dsp.exec_cmd("kitty -1 -d ~")')
            time.sleep(2.8)

        elif shot_id == "shot-02":
            time.sleep(2.2)
            hl_dispatch("hl.dsp.window.float()")
            time.sleep(2.2)
            hl_dispatch("hl.dsp.window.float()")
            time.sleep(1.8)
            hl_dispatch("hl.dsp.focus({ workspace = '8' })")
            time.sleep(2.5)
            hl_dispatch("hl.dsp.focus({ workspace = '10' })")
            time.sleep(2.5)
            hl_dispatch("hl.dsp.focus({ workspace = '9' })")
            time.sleep(2.2)

        elif shot_id == "shot-05":
            # Native kitty #1 (full fastfetch Arch logo + starship)
            hl_dispatch('hl.dsp.exec_cmd("kitty -1 -d ~")')
            time.sleep(2.8)
            # Native kitty #2 -> launch yazi in /tmp/blug-demo
            hl_dispatch('hl.dsp.exec_cmd("kitty -1 -d ~")')
            time.sleep(1.8)
            subprocess.run(["wtype", "-d", "30", f"yazi {DEMO_DIR}"], check=False)
            subprocess.run(["wtype", "-k", "Return"], check=False)
            time.sleep(2.5)
            # Native kitty #3 -> launch nvim on /tmp/blug-demo/README.md
            hl_dispatch('hl.dsp.exec_cmd("kitty -1 -d ~")')
            time.sleep(1.8)
            subprocess.run(["wtype", "-d", "30", f"nvim {DEMO_DIR}/README.md"], check=False)
            subprocess.run(["wtype", "-k", "Return"], check=False)
            time.sleep(4.0)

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
        print("Usage: recapture_v3.py <shot-01|shot-02|shot-05> <output.mkv>")
        sys.exit(1)
    run_shot(sys.argv[1], sys.argv[2])
