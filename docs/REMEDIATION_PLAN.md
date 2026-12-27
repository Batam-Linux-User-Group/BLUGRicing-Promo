# Remediation Plan — Phase 4.2

## 1. Remotion Code Fixes (Zero-Blanking Guarantee)
1. **Fix `DesktopViewport.tsx` `<Video>` Props**:
   - Never pass a `durationInFrames` smaller than `outputFrames * playbackRate` to `<Video>`. Better yet, **use `1.0x` playback rate** with tight, multi-`<Sequence>` cuts mapped to the exact verified timestamps of each feature (`Quick`, `KeyHelp`, `Charms`, `Shot`, etc.), and pass `durationInFrames={Math.ceil(outputFrames * playbackRate) + 60}` as a safety margin when any speed adjustment is used.
2. **Eliminate Idle Gaps via Multi-Cut Sequencing**:
   - Each scene (02–06) will use explicit `<Sequence>` sub-cuts jumping directly from feature to feature (zero 3-second static `Home` gaps), with `FeatureCallout` active states locked to the exact `<Sequence>` frame ranges.
3. **Automated Blank-Frame & Regression Check**:
   - After rendering the updated draft, run an automated FFmpeg black/static-frame check + 0.5s contact sheet audit across all 4,500 frames in both `16:9` and `9:16`.

---

## 2. Consolidated Automated Re-Capture Plan (Awaiting Approval)

Existing `Shot 03` already has clean `Quick`, `KeyHelp`, `Charms`, and `Shot` segments, and `Shot 05` has clean `Yazi` and `Neovim`, **but** `Shot 01` (missing `Launcher`), `Shot 02` (missing multi-window tiling & floating), `Shot 04` (`00/00` empty wallpaper picker + `WARGA_SLOWY_LOGO`), and `Shot 05` (blank right `kitty` pane) require a **single consolidated, automated re-capture pass** on Workspaces `8, 9, 10` with the live privacy watchdog active:

| Shot | What Will Be Captured | Safety / Isolation |
| --- | --- | --- |
| **Shot 01 (Desktop Reveal)** | `Home` + `Top Bar` (2s) → `Launcher` (`Super` tap via `ydotool`) → launch `kitty` → open second `kitty` (clean 2-pane tiling). | Workspace 9 only, sanitized `/tmp/blug-demo`, privacy watchdog active. |
| **Shot 02 (Fluid Motion)** | 2–3 tiled `kitty` windows on Workspace 9 → `hl.dsp.window.float()` toggle & resize → `slidevert` switches across `8 ↔ 9 ↔ 10`. | Workspaces 8–10 only, privacy watchdog active. |
| **Shot 04 (Customization)** | `Prefs.qml` (`HOME` → `LOOK` tab) → `Walls.qml` showing **`04/04`** populated with `blug-01..04.png` (browsing `01/04`..`04/04` without applying). | Temporarily copy `blug-01..04.png` into `~/Pictures/Wallpapers` during capture only, then **immediately remove** them so `~/Pictures/Wallpapers` returns to its exact original empty state. |
| **Shot 05 (Terminal Craft)** | `Kitty` (sanitized `fastfetch` + Starship prompt) + `Yazi` (`/tmp/blug-demo`) + `Neovim` (`README.md`) — all panes populated, zero blank panes. | Workspace 9 only, sanitized `/tmp/blug-demo`, privacy watchdog active. |

*(Note: `Shot 03` already has clean `Quick`, `KeyHelp`, `Charms`, and `Shot` footage; we will extract those exact 4 segments directly from `shot-03-quickshell.mp4` without re-recording.)*
