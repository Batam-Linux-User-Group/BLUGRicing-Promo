# Desktop Capture Plan — Wayland / Hyprland

## 1. Environment Feasibility (Verified)

- **Compositor**: `Hyprland` (`WAYLAND_DISPLAY=wayland-1`, `XDG_CURRENT_DESKTOP=Hyprland`)
- **Active Shell**: `qs -p /home/modomkuy/.config/quickshell/slowy -d` (running)
- **Active State Observed**: `scheme: "aphelion"`, `barStyle: "slowy"`, `wall: "~/.config/quickshell/slowy/assets/warga_slowy_logo.png"`
- **Display**: `eDP-1` @ `1920x1080` `60.01 Hz`, scale `1.0`, `XRGB8888`
- **Installed Capture Tools**: `/usr/bin/wf-recorder`, `/usr/bin/grim`, `/usr/bin/slurp`, `/usr/bin/ffmpeg` (`n9.1`)

---

## 2. User Pre-Capture Checklist (Required Before Recording)

Please prepare your desktop before confirming Shot 01:
1. Switch to a clean, empty workspace (e.g., Workspace 8 or 9).
2. Close or hide any personal apps, browser tabs, chats, or sensitive notifications.
3. Confirm whether you want to keep the current `warga_slowy_logo.png` wallpaper or manually switch to another wallpaper.
4. Keep a terminal ready with sanitized output (avoid exposing personal directories or credentials).

---

## 3. Shot-by-Shot Recording Checklist

Raw recordings go to `public/assets/footage/raw/<shot>.mkv`; processed clips go to `public/assets/footage/processed/<shot>.mp4`.

```bash
# Base wf-recorder command for eDP-1 (60 FPS target, high-quality x264)
wf-recorder -o eDP-1 -r 60 -c libx264 -p preset=ultrafast -p crf=14 -f public/assets/footage/raw/<shot>.mkv
```

| Shot ID | Actions to Perform |
| --- | --- |
| **Shot 01 — Desktop Reveal** | Clean desktop (`Home` + `Bar`) → tap `Super+Space` (Launcher) → open terminal/app → tile cleanly. |
| **Shot 02 — Fluid Motion** | Switch workspaces (`Super+Left/Right`), tile 2–3 windows, toggle floating (`Alt+A`), toggle special workspace (`Ctrl+Shift+Escape` / `Super+M`). |
| **Shot 03 — Quickshell Experience** | Open Quick Settings (`Super+A`), trigger edge-strip OSD (`Slowy`), open Screenshot editor (`Super+Alt+S`), show safe synthetic notification, toggle `VdxBar` only if safe in Prefs. |
| **Shot 04 — Customization** | Open Settings (`Super+I` / `Alt+Space`) → LOOK tab → cycle **Everblush**, **Aphelion**, **Everforest Hard** → open Wallpaper Picker (`Super+Alt+W`) → cycle font if safe. |
| **Shot 05 — Terminal Craft** | Ghostty showing `fastfetch`, Starship prompt, `btop`, `cava`, `yazi`, and visible GLSL cursor shader trail (using sanitized directory). |

---

## 4. Post-Capture Processing & QA

- Measure actual `avg_frame_rate` and `r_frame_rate` on raw `.mkv` via `ffprobe` (never assume 60 FPS).
- Trim dead air into `public/assets/footage/processed/<shot>.mp4` (`-c:v libx264 -crf 16 -pix_fmt yuv420p -movflags +faststart -an`), without artificial frame interpolation.
- Generate FFmpeg contact sheets (`fps=1,scale=320:-1,tile=4x3`) for visual review in `docs/FOOTAGE_QA.md`.
