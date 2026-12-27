# Product Discovery — BLUGRicing

**Source Inspected (Read-Only)**: `/home/modomkuy/Clone/blugricing` (branch `dev/codex-maintenance`, HEAD `b48c8fc`)  
**Organization**: Batam Linux User Group (BLUG)  
**Positioning**: Development Preview / Product Showcase (not a production release; installer is currently configuration-only and validated against synthetic HOME/XDG paths).

---

## 1. Core Architecture

BLUGRicing is a curated Arch/Wayland Linux desktop environment built around **Hyprland** (configured via Lua) and **Quickshell** (`quickshell/slowy`), paired with a matching **SDDM** login theme (`sddm/slowy`) and unified terminal/application theming (`quickshell/slowy/term/`).

### Key Components Verified in Source

1. **Quickshell Shell (`quickshell/slowy/shell.qml`)**
   - Inspired by a minimalist, Nothing OS-style dot-matrix aesthetic: *"black, white dots, one red"* (`Theme.qml`).
   - Designed for a `1920x1080` base canvas with dynamic screen scaling (`Theme.s`).
   - **Dual Bar Modes**:
     - `Bar.qml` + `Frame.qml` (`barStyle === "slowy"`): Signature framed dot-matrix bar with launcher mark, system tray, Wi-Fi trigger, power trigger, and Arch `checkupdates` package badge.
     - `VdxBar.qml`: Alternative VDX-inspired bar layout.
   - **Desktop & Overlay Modules**:
     - `home/Home.qml` & `home/Back.qml`: Desktop home clock/typography layer over wallpaper.
     - `launcher/Launcher.qml`: Application launcher with precomputed search normalization.
     - `quick/Quick.qml` + `Hot.qml` + `Picker.qml` + `Rec.qml`: Quick settings panel with Wi-Fi, Bluetooth, and screen-edge peek (`Hot.qml`).
     - `slowy/Slowy.qml` + `Lit.qml`: Edge-strip OSD indicators replacing traditional bulky OSD popups.
     - `notif/Notif.qml`: Notification island.
     - `wall/Walls.qml`: Full-screen wallpaper previewer with dot-matrix selection UI and GLSL shaders (`dots.frag`, `wall.frag`).
     - `shot/Shot.qml` + `Editor.qml`: Built-in screenshot capture and annotation editor.
     - `clip/Clip.qml`: Clipboard history overlay.
     - `charms/Charms.qml`: Emoji and symbol picker.
     - `vpn/Vpn.qml`: VPN toggle/status panel.
     - `power/Power.qml`: Power menu.
     - `keyhelp/KeyHelp.qml`: On-screen keybind cheat sheet.
     - `lock.qml` & `lock/LockSurface.qml`: Standalone PAM-backed lock screen.
     - `services/`: `Cava.qml` (audio visualizer), `Media.qml`, `SysStats.qml`, `Weather.qml`, `Backlight.qml`.

2. **Hyprland Window Manager (`hypr/hyprland.lua` & `hypr/hyprland/*.lua`)**
   - **Lua-driven configuration** (`hyprland.lua`, `variables.lua`, `user.lua` opt-in).
   - **Sharp Architectural Geometry** (`variables.lua`, `general.lua`, `decoration.lua`):
     - `windowRounding = 0` (crisp, sharp rectangular windows)
     - `windowBorderSize = 2`, `windowGapsIn = 6`, `windowGapsOut = 14`, `workspaceGaps = 15`
     - Active border: 135° crimson-to-rose gradient (`scheme.crimson` / `scheme.rose`) with subtle red focus shadow (`shadowRange = 10`, `shadowRenderPower = 4`)
     - Dual-pass Kawase-style blur (`blurSize = 8`, `blurPasses = 2`)
   - **Custom Bezier Animations (`hypr/hyprland/animations.lua`)**:
     - `emphasizedDecel` (`0.05, 0.7, 0.1, 1`), `emphasizedAccel` (`0.3, 0, 0.8, 0.15`), `standard` (`0.2, 0, 0, 1`), `specialWorkSwitch`.
     - Vertical slide workspace transitions (`style = "slidevert"`), `slidefadevert 15%` special workspaces (`Super+M` music, `Super+D` comms, `Super+R` todo, `Ctrl+Shift+Escape` btop).

3. **Customization System (`quickshell/slowy/Theme.qml` & `prefs/Prefs.qml`)**
   - **3 Built-in Colorschemes**:
     - **Everblush** (default): `#141b1e` bg, `#232a2d` surface, `#dadada` fg, `#e57474` red accent.
     - **Aphelion**: `#101319` bg, `#171b24` surface, `#f4f3ee` fg, `#E34F4F` red accent.
     - **Everforest Hard**: `#1e2326` bg, `#272e33` surface, `#d3c6aa` fg, `#e67e80` red accent.
   - **7 Curated Typography Choices** (`Theme.fontNames`):
     `JetBrainsMono Nerd Font`, `GeistMono Nerd Font`, `0xProto Nerd Font`, `Cartograph CF`, `Bebas Neue`, `CommitMono Nerd Font`, `DepartureMono Nerd Font`.
   - **SDDM Theme (`sddm/slowy/`)**: Bundled `Doto`, `Space Grotesk`, and `Space Mono` fonts with `warga_slowy_logo.svg` (Note: login helper switching is disabled in `dev/codex-maintenance` for security).

4. **Terminal & CLI Ecosystem (`quickshell/slowy/term/`)**
   - **Ghostty** (`term/ghostty/config`): `40px` padding, hidden decorations, `JetBrainsMono Nerd Font` 13pt, and 3 custom GLSL cursor shaders (`cursor_warp.glsl`, `cursor_tail.glsl`, `cursor_sweep.glsl`).
   - **Kitty**, **Starship** (`starship.toml`), **btop**, **cava** (with custom dots/shaders), **fastfetch** (custom `logo.txt`), **Yazi** (`yazi/` with `full-border.yazi`), **Neovim** (`nvim/`), **GTK 3/4**, and **Qt** (`qtengine.colors`).

---

## 2. Most Visually Impressive Features for Video

1. **Sharp 0px-radius Hyprland tiling** with crimson/rose 135° borders and fluid `slidevert` workspace transitions.
2. **Nothing OS-inspired Quickshell UI** — dot-matrix typography, monochrome restraint, and single-red live accent (`#e57474`).
3. **Dual Bar & Live Theme Switching** (`slowy` vs `vdx` bar, Everblush / Aphelion / Everforest Hard).
4. **Full-Screen Dot-Matrix Wallpaper Picker** (`Walls.qml`) and **Edge-Strip OSD** (`Slowy.qml`).
5. **Ghostty GLSL Cursor Shaders** + **Cava** audio visualizer + **btop** + **fastfetch** terminal showcase.
6. **Launcher, Quick Settings, & Built-in Screenshot Editor** (`Launcher.qml`, `Quick.qml`, `Shot.qml`).
