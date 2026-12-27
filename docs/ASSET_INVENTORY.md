# Asset Inventory — BLUGRicing Promotional Video

## 1. Acquired Static Assets (Copied & Verified in `public/assets/`)

Originals in `/home/modomkuy/Clone/blugricing` and `/home/modomkuy/Pictures/BLUG-Showcase` were not modified.

| Asset | Local Path | Format / Resolution | License | Status |
| --- | --- | --- | --- | --- |
| **BLUG Logo (SVG)** | `public/assets/branding/blug_logo_hitam_putih.svg` | SVG | Project-owned | Acquired |
| **BLUG Logo (PNG)** | `public/assets/branding/blug_logo_hitam_putih.png` | PNG `1500x1387` RGBA | Project-owned | Acquired |
| **Repository Banner** | `public/assets/branding/banner.png` | PNG `2818x1655` RGBA | Project-owned | Acquired |
| **Slowy Logo (SVG)** | `public/assets/branding/warga_slowy_logo.svg` | SVG | Upstream project | Acquired |
| **Slowy Logo (PNG)** | `public/assets/branding/warga_slowy_logo.png` | PNG `1500x1387` RGBA | Upstream project | Acquired |
| **Start Icon** | `public/assets/branding/icon_start.png` | PNG `1500x1387` RGBA | Upstream project | Acquired |
| **Doto Font** | `public/assets/fonts/Doto[ROND,wght].ttf` | Variable TTF | SIL OFL 1.1 (`OFL.txt`) | Acquired |
| **Space Grotesk (5 weights)** | `public/assets/fonts/SpaceGrotesk-*.otf` | OTF | SIL OFL 1.1 (`OFL.txt`) | Acquired |
| **Space Mono (2 weights)** | `public/assets/fonts/SpaceMono-*.ttf` | TTF | SIL OFL 1.1 (`OFL.txt`) | Acquired |
| **Minimal Fallback Wallpaper** | `public/assets/wallpapers/blug-minimal-everblush.png` | PNG `1920x1080` RGB | Original (local FFmpeg) | Acquired |
| **Temp 120 BPM Audio** | `public/assets/audio/temp_120bpm_placeholder.mp3` | MP3 48kHz 192kbps, 75.0s | Original (local FFmpeg) | Acquired (Temporary) |

---

## 2. Active Desktop Wallpaper Observation (Read-Only)

- Inspected `/home/modomkuy/.local/state/rice/slowy.json` (read-only):
  - `"scheme": "aphelion"`
  - `"wall": "/home/modomkuy/.config/quickshell/slowy/assets/warga_slowy_logo.png"`
- `~/Pictures/Wallpapers` is empty. No wallpaper was applied to the active desktop.

---

## 3. Missing / Pending Assets

| Asset | Spec | Status / Next Action |
| --- | --- | --- |
| **Shots 01–05 Raw & Processed Footage** | `1920x1080` @ 60 FPS (`public/assets/footage/{raw,processed}/`) | Pending user desktop prep & confirmation to record |
| **Remotion Headless Browser** | `chrome-headless-shell` `158.0.8127.2-remotion-v3` | Blocked by offline sandbox (`download.lock` only); requires approval for network download |
| **`@remotion/media`** | `4.0.551` | Pending network approval to install |
| **Final Music & SFX** | 75s+ ambient-electronic + tactile SFX | Pending separate selection/approval (using `temp_120bpm_placeholder.mp3` for sync) |
