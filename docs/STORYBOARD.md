# Storyboard — BLUGRicing (75s @ 60 FPS / 4,500 Frames)

**Formats**: `1920x1080` (16:9 Primary) & `1080x1920` (9:16 Vertical Adaptation)  
**Tempo Anchor**: 120 BPM (1 beat = 0.5s = 30 frames; 1 bar = 2.0s = 120 frames)

---

| Scene | Time | Frames | Dur | Title | Visual & Footage | On-Screen Typography | Camera & Transition |
| --- | --- | --- | --- | --- | --- | --- | --- |
| **01** | 00:00–00:06 | 0–360 | 6.0s | **Signal & Identity** | Matte `#141b1e` canvas. Subtle dot-matrix grid pulses in `#4a4a4a` with a single `#e57474` live dot. BLUG emblem (`blug_logo_hitam_putih.svg`) draws in cleanly. | `BATAM LINUX USER GROUP` / `PRESENTS` | Static macro lock → crisp vertical wipe up (`emphasizedDecel`). |
| **02** | 00:06–00:15 | 360–900 | 9.0s | **The Canvas (Hyprland + Home)** | Real desktop footage: clean Home clock/typography (`Home.qml`), `slowy` bar (`Bar.qml`), then `Super+Space` opens Launcher (`Launcher.qml`) and tiles windows with `0px` radius & `2px` crimson border. | `ARCHITECTURAL` / `WAYLAND` / `HYPRLAND · LUA CONFIGURED` | Slow push-in (`1.00 -> 1.05`), macro crop on `2px` border → pull back to full 1080p frame. |
| **03** | 00:15–00:26 | 900–1560 | 11.0s | **Fluid Motion (Workspaces & Tiling)** | Real footage: rapid yet silky `slidevert` workspace switching, floating/tiling toggle (`Alt+A` / `Alt+T`), and special workspace `slidefadevert` (`Ctrl+Shift+Escape` btop / `Super+M`). | `ZERO RADIUS.` / `ZERO CLUTTER.` / `CUSTOM BEZIER MOTION` | Beat-synced hard cuts every 60–90 frames; subtle `3deg` 2.5D perspective pan on workspace slide. |
| **04** | 00:26–00:38 | 1560–2280 | 12.0s | **Quickshell & Control** | Real footage: Quick Settings (`Quick.qml`) edge peek, `Slowy` edge-strip OSD, Notification Island (`Notif.qml`), and built-in Screenshot Editor (`Shot.qml`). | `QUICKSHELL` / `DOT-MATRIX PRECISION` / `LAUNCHER · OSD · SHOT · CLIP` | Smooth pan across top bar (`Bar.qml` vs `VdxBar.qml` split-screen comparison). |
| **05** | 00:38–00:50 | 2280–3000 | 12.0s | **Your Rules (Themes & Wallpaper)** | Real footage: `Prefs.qml` LOOK tab live-switching between **Everblush**, **Aphelion**, and **Everforest Hard**, plus full-screen dot-matrix Wallpaper Picker (`Walls.qml`). | `THREE PALETTES.` / `SEVEN FONTS.` / `YOUR DESKTOP. YOUR RULES.` | Beat-locked 3-way horizontal wipe matching the 3 colorschemes (`#e57474` → `#E34F4F` → `#e67e80`). |
| **06** | 00:50–01:02 | 3000–3720 | 12.0s | **Terminal Craft** | Real footage: Ghostty with GLSL cursor shaders (`cursor_tail`, `cursor_sweep`), Starship prompt, `fastfetch` BLUG ASCII, `btop`, `yazi`, and `cava` audio visualizer bars. | `GHOSTTY · KITTY · NEOVIM` / `STARSHIP · YAZI · CAVA` | Tight macro framing on cursor shader trail + Cava bars; rhythmic cut to split terminal layout. |
| **07** | 01:02–01:15 | 3720–4500 | 13.0s | **End Card & Call to Action** | Blurred/dimmed desktop fades to `#101319`. BLUG logo + **BLUGRicing** wordmark, tagline, GitHub URL (`github.com/Batam-Linux-User-Group/blugricing`), and `DEVELOPMENT PREVIEW` badge. | `BLUGRicing` / `YOUR DESKTOP. YOUR RULES.` / `BATAM LINUX USER GROUP` | Gentle settle (`scale 1.04 -> 1.0`), red accent rule draws across, clean fade to black at 01:15. |

---

## Vertical Adaptation (`1080x1920`) Strategy

- Dedicated `BLUGRicingVertical` composition sharing the same timeline & audio track.
- Uses **stacked 16:9 / 4:3 framed desktop viewports** in the center-lower band (`y: 520px–1380px`) with architectural kinetic typography above (`y: 220px`) and keybind/feature telemetry pills below (`y: 1460px`).
- Pan-and-scan crop tracks active UI focus (e.g., centered on `Launcher.qml`, `Quick.qml`, or `Ghostty` cursor) so nothing is clipped off-screen.
