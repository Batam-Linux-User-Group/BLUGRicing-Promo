# Phase 4.6 — Cinematic Launch Edition (Draft V5 Plan)

## 1. Draft V4 Creative Weakness Audit

Based on direct inspection of `Scene01Identity.tsx` through `Scene07EndCard.tsx` and Draft V4 (`blugricing-draft-v4-540p60.mp4`):

1. **Repetitive Static Split-Screen Framing**: Scenes 02, 04, 05, and 06 lock into a fixed left-text / right-box layout, leaving the desktop footage smaller than necessary and making transitions feel like slides.
2. **Uniform Dissolve Transitions**: Every scene enters and exits with `fadeIn`/`fadeOut` (`opacity: entry * exit`), lacking match cuts, directional mask wipes, or velocity-driven motion blur.
3. **Monotonic Camera Motion**: Each scene uses a single slow linear `camScale` (`1.0 → 1.055`) over 9–12 seconds instead of beat-synchronized punch-ins, punch-outs, and subtle parallax depth on UI interactions.
4. **Static Typography**: Headlines enter once and remain static for 10+ seconds rather than pacing with kinetic word-by-word reveals and editorial callout transitions.
5. **No Voice-Over & Minimal Sound Design**: Without a human narrator and dynamic audio staging (ducking, sub-impacts, risers, beat accents), the 75-second runtime feels like a silent screen-recording reel rather than a product launch film.

---

## 2. Updated Creative Storyboard (75s @ 60 FPS, 120 BPM)

| Scene | Time | Frames | Voice-Over (with Breathing Room) | Visual & Motion Direction |
| :--- | :--- | :--- | :--- | :--- |
| **01 — Hook & Signal** | `00:00–00:06` | `0–360` | *"What if your desktop could be more than just a desktop?"* (`00:00.8–00:04.5`) | Full-screen dark canvas, pulsing dot-matrix radar, kinetic word-by-word question reveal, architectural bracketed BLUG emblem snap + sub-bass riser into drop. |
| **02 — Meet BLUGRicing** | `00:06–00:15` | `360–900` | *"Meet BLUGRicing. A Linux experience built around you."* (`00:06.8–00:11.0`) | Directional mask wipe reveal on the `16.00s` Voltaic drop; near-full-bleed (`90%`) desktop Home & Bar with floating editorial callout, then a fast `emphasizedDecel` punch-in as Launcher opens and Kitty launches. |
| **03 — Fluid Motion** | `00:15–00:26` | `900–1560` | *"Every movement. Every transition. Designed to flow."* (`00:16.0–00:20.8`) | Match-cut into 2.5D perspective tilted dual-Kitty tiling, followed by beat-synced punch-out and horizontal parallax tracking across `slidevert` workspace transitions (`8 → 10 → 9`). |
| **04 — Quickshell Control** | `00:26–00:38` | `1560–2280` | *"Everything you need. Right where you need it."* (`00:27.0–00:31.2`) | Tight, intentional camera framing over Quick Settings, KeyHelp, Charms, and Shot loupe; crisp beat-synced callout pills and tactile UI clicks on every module cut. |
| **05 — Your Freedom** | `00:38–00:50` | `2280–3000` | *"Your style. Your workflow. Your freedom."* (`00:39.2–00:43.5`) | Atmospheric Voltaic breakdown; rhythmic kinetic word triad (*Your style. Your workflow. Your freedom.*) synced to Preferences tabs and populated `01/04 → 04/04` Wallpaper Picker switches. |
| **06 — Terminal Craft** | `00:50–01:02` | `3000–3720` | *"From the first command to your next big idea."* (`00:51.0–00:55.5`) | High-energy Voltaic climax; dynamic punch-in on native Kitty + large white-and-red Arch Fastfetch, pulling out smoothly to reveal the 3-pane Yazi + Neovim + Kitty workspace. |
| **07 — Launch Lockup** | `01:02–01:15` | `3720–4500` | *"BLUGRicing. Your desktop. Your rules."* (`01:03.5–01:07.8`) | Clean editorial lockup: BLUG emblem + `BLUGRicing.` + `Your Desktop. Your Rules.` + `Batam Linux User Group` + `Development Preview`, synced to Voltaic's natural `01:14.00` final hit and sub-bass resolve. |

---

## 3. Motion Design System Upgrades

- **Cinematic Mask Reveals (`ClipReveal`)**: Directional `clip-path: inset(...)` wipes driven by `EASING.emphasizedDecel` on beat boundaries instead of plain opacity crossfades.
- **Controlled Punch-In / Punch-Out & Speed Ramping**: Multi-keyframe `interpolate()` camera rigs (`1.00 → 1.12 → 1.02`) timed to UI events (Launcher, Kitty, Wallpaper switch, 3-pane split) with subtle directional blur (`filter: blur(...)`) only during the 8–12 frame transition peaks.
- **Editorial Floating Callouts & Kinetic Word Reveals**: Full-bleed (`85–92%` viewport) desktop framing with high-contrast scrims and kinetic word-by-word headlines so footage remains sharp, readable, and dominant.
- **Strict Preservation**: Zero changes to `/home/modomkuy/Clone/blugricing`, active desktop configs, native Kitty/Fastfetch/Quickshell/Hyprland appearance, populated `01/04` wallpaper picker, privacy masks, or `Development Preview` designation.

---

## 4. Audio & Sound Design Plan

- **Narrator**: Local **Kokoro TTS (`kokoro-onnx` v1.0, Apache 2.0)** — 3 deep/confident male narrator samples (`am_adam`, `am_michael`, `bm_george`) generated for user selection before full 7-line synthesis.
- **Music Bed**: Approved 75s *Voltaic* arrangement (`voltaic-blug-75s.mp3`, CC-BY 4.0) with automated **sidechain-style volume ducking** (`0.78 → 0.34` during active VO phrases, smooth `0.3s` attack / `0.5s` release).
- **Sound Effects Layer**:
  - `sub-impact.wav`: Deep 50 Hz–28 Hz cinematic bass drop on Scene 01 drop (`00:06`), Scene 06 climax (`00:50`), and Scene 07 lockup (`01:02`).
  - `riser-sweep.wav`: Filtered noise + pitch riser (`1.2s`) leading into `00:06` and `00:50`.
  - `ui-click.wav` & `transition-whoosh.wav`: Beat-aligned tactile accents on UI switches and mask wipes.
