# Phase 3 — Remotion Architecture & Implementation Summary

## 1. Architecture Overview

| Module | Purpose |
| --- | --- |
| `src/theme/tokens.ts` | Native BLUGRicing palette (`#101319`, `#141b1e`, `#232a2d`, `#dadada`, `#E34F4F`, `#e57474`), font stacks, and Hyprland-matched cubic-bezier curves (`emphasizedDecel`, `emphasizedAccel`, `standard`, `glide`). |
| `src/theme/fonts.ts` | `useBundledFonts()` hook loading bundled `Space Grotesk` (300–700), `Space Mono` (400/700), and variable `Doto` via `FontFace` + `useDelayRender()`. |
| `src/config/assets.ts` | Centralized `staticFile()` registry for branding SVGs/PNGs, processed Shots 01–05 MP4s, and temporary 120 BPM audio. |
| `src/config/timeline.ts` | `VIDEO_CONFIG` (`60 FPS`, `4500` frames / `75s`, `120 BPM` / `30` frames per beat) and `SCENES` timing map. |
| `src/motion/primitives.ts` | Deterministic `fadeIn`, `fadeOut`, and `beatPulse` utilities. |
| `src/components/DotMatrixGrid.tsx` | Minimalist Nothing OS-inspired dot-matrix background with beat-pulsing live red indicator. |
| `src/components/KineticHeadline.tsx` | Masked line-by-line headline reveal (`Space Grotesk`) with `Space Mono` eyebrow and `#E34F4F` punctuation accent. |
| `src/components/BeatRule.tsx` | Animated `#E34F4F` horizontal rule. |
| `src/components/FeatureCallout.tsx` | Architectural badge pills for verified features. |
| `src/components/DesktopViewport.tsx` | Frame-locked `1920x1080` viewport wrapper with 2.5D camera transforms and **coordinate-locked privacy masks**. |
| `src/scenes/Scene01..07.tsx` | Responsive 7-scene implementation supporting both `1920x1080` (`BLUGRicingPromo`) and `1080x1920` (`BLUGRicingVertical`). |
| `src/PromoComposition.tsx` & `src/Root.tsx` | Master timeline + audio fade envelope (`temp_120bpm_placeholder.mp3`) and registered compositions. |

---

## 2. Privacy Remediation Verification

All privacy masks live inside `DesktopViewport.tsx` in the `1920x1080` footage coordinate space so they track seamlessly with every camera zoom, pan, and 2.5D tilt:

- **`Bar.qml` Wi-Fi SSID (`Pelangi 2`)**: Masked across all scenes (`left: 1450, top: 8, width: 102, height: 26` → `WLAN`).
- **`Home.qml` Username (`modomkuy.`)**: Masked in Scenes 01/02/04/05 (`left: 176, top: 526, width: 330, height: 82` → `BLUG.`).
- **`Quick.qml` Wi-Fi Pill & Notification Drawer**: Masked in Scene 04 while `Quick.qml` is open (`left: 1410, top: 106, width: 190, height: 76` → `WI-FI · ON`; `left: 1384, top: 556, width: 512, height: 496` → `DO NOT DISTURB`).
- **Shot 02 Tail Exclusion**: Scene 03 trims `Shot 02` to the approved `0–20s` window (`trimBefore: 360, durationInFrames: 660`), excluding the `btop` tail.

---

## 3. Validation & Preview Outputs

- `npm run lint` (`eslint src && tsc`): **PASSED** (zero errors/warnings).
- `npx remotion compositions`: **PASSED** (`BLUGRicingPromo` `1920x1080@60`, `BLUGRicingVertical` `1080x1920@60`, `4500` frames each).
- **Rendered Previews (`--concurrency=1`)**:
  - Scene stills (`out/previews/stills/element-{0120,0460,1150,1740,2520,3360,4100}.png`) + `vertical-scene02.png`.
  - Storyboard contact sheet (`out/previews/storyboard-contact-sheet.png`).
  - 2s transition motion preview (`out/previews/motion-preview-scene02.mp4`, frames `350–470`).
  - Complete low-resolution draft trailer (`out/previews/blugricing-draft-540p60.mp4`, `960x540` @ `60 FPS`, `75.0s`, with temporary 120 BPM audio).

---

## 4. Remaining Production Tasks (Phase 4)

1. Replace `public/assets/audio/temp_120bpm_placeholder.mp3` with final approved ambient-electronic music track + optional tactile SFX (`public/assets/sfx/`).
2. Review `out/previews/blugricing-draft-540p60.mp4` and `vertical-scene02.png` for any pacing or framing tweaks.
3. Render final `1920x1080@60` (`out/blugricing-promo-1080p60.mp4`) and `1080x1920@60` (`out/blugricing-promo-vertical-1080x1920-60.mp4`) deliverables.
