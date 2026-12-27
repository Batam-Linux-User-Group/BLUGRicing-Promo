# Footage Quality Assurance — Phase 2

All 5 shots were captured automatically on `eDP-1` (`1920x1080`, `wf-recorder -r 60 -c libx264 -p preset=ultrafast -p crf=14`, video-only) inside dedicated clean Workspaces `8`, `9`, and `10` with the live privacy watchdog active. Original `.mkv` files are preserved untouched; `.mp4` previews were transcoded with `-c:v libx264 -crf 16 -pix_fmt yuv420p -movflags +faststart -an` without artificial frame interpolation.

---

## Summary Table

| Shot ID | Raw MKV | Processed MP4 | Contact Sheet | Duration | Actual FPS | Pacing (`>25ms` / `<10ms`) | Privacy & Content QA |
| --- | --- | --- | --- | --- | --- | --- | --- |
| **Shot 01** (`shot-01-home-launcher`) | `3.11 MB` | `1.00 MB` | `shot-01-contact-sheet.png` | `22.133s` (`1,329` fr) | `60.001` | `0` / `0` | **PASS** — Clean `Home` + `Bar` + `kitty` window; zero browser/IDE. (Note: `ghostty` not installed; `shell:launcher` did not open via global IPC.) |
| **Shot 02** (`shot-02-workspaces`) | `8.42 MB` | `2.62 MB` | `shot-02-contact-sheet.png` | `23.733s` (`1,425` fr) | `60.001` | `0` / `0` | **PASS (with trim note)** — Clean `8 ↔ 9 ↔ 10` workspace transitions & `kitty` tiling (`0–20s`). Trim before `20s` to exclude `btop` LAN IP/user column at end. |
| **Shot 03** (`shot-03-quickshell`) | `15.02 MB` | `4.44 MB` | `shot-03-contact-sheet.png` | `25.967s` (`1,559` fr) | `59.999` | `0` / `0` | **PASS** — `Quick.qml`, `KeyHelp.qml`, `Charms.qml`, and `Shot.qml` dot-matrix loupe; zero browser/IDE/private chats. |
| **Shot 04** (`shot-04-themes-wall`) | `6.64 MB` | `1.89 MB` | `shot-04-contact-sheet.png` | `21.350s` (`1,282` fr) | `60.000` | `0` / `0` | **PASS** — `Prefs.qml` full-screen settings + `Walls.qml` dot-matrix wallpaper picker; zero browser/IDE/private chats. |
| **Shot 05** (`shot-05-terminal`) | `5.34 MB` | `1.67 MB` | `shot-05-contact-sheet.png` | `22.133s` (`1,329` fr) | `60.001` | `0` / `0` | **PASS** — `yazi` (`/tmp/blug-demo`), `nvim` Lazy UI, and `kitty` split; zero browser/IDE/private chats. |

---

## Minor Privacy / Framing Notes for Phase 3 Editing
1. **Top Bar & Home Greeting**: On the live desktop, `Home.qml` displays `Good evening, modomkuy.` and `Bar.qml` displays the Wi-Fi SSID (`Pelangi 2`). In Phase 3, we can either keep authentic desktop framing as-is or apply a subtle crop/mask on the small Wi-Fi pill if desired.
2. **Shot 02 Tail**: Use `00:00–00:20` for workspace & tiling cuts (before `btop` opens at the tail).
3. **Uninstalled Tools**: `ghostty` is not installed on the system (`kitty` is installed and used). Claims in the video will highlight **Kitty**, **Yazi**, **Neovim**, **Hyprland (Lua)**, and **Quickshell (`slowy`)**—only verified working features.
