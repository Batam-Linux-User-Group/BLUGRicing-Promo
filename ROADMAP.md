# ROADMAP — BLUGRicing Promotional Video

## Phase 1 — Discovery & Creative Direction (COMPLETE)
- [x] Validate Remotion workspace, Node.js, FFmpeg, Wayland capture tools, and system resources.
- [x] Locate and inspect `/home/modomkuy/Clone/blugricing` in strictly read-only mode.
- [x] Document verified product features, branding, color tokens, and typography (`docs/PRODUCT_DISCOVERY.md`).
- [x] Define creative direction, 75s storyboard, asset inventory, and Wayland capture plan.

---

## Phase 2 — Asset Acquisition & Authentic Desktop Capture (COMPLETE — PENDING PHASE 3 APPROVAL)
- [x] Create organized `public/assets/{branding,fonts,wallpapers,footage/raw,footage/processed,audio,sfx}` structure.
- [x] Copy & verify static branding assets (`blug_logo_hitam_putih`, `banner`, `warga_slowy_logo`, `icon_start`) and SIL OFL fonts (`Doto`, `Space Grotesk`, `Space Mono`).
- [x] Inspect active wallpaper state (`aphelion` + `warga_slowy_logo.png`) and generate fallback `blug-minimal-everblush.png`.
- [x] Generate temporary 75s 120 BPM rhythm placeholder (`public/assets/audio/temp_120bpm_placeholder.mp3`).
- [x] Verify Remotion browser (`Chromium 158.0.8127.2`, `237M`), install `@remotion/media@4.0.551`, and pass 15-frame `1080p60` smoke render + `ffprobe` check (`docs/RENDER_VALIDATION.md`).
- [x] Build automated Hyprland IPC capture harness (`scripts/capture_shot.py`) with live privacy watchdog and capture Shots 01–05 on Workspaces 8–10.
- [x] Process raw `.mkv` clips into `public/assets/footage/processed/*.mp4`, generate contact sheets, and complete `docs/FOOTAGE_QA.md`.

---

## Phase 3 — Remotion Architecture & Scene Implementation (COMPLETE — PENDING DRAFT REVIEW)
- [x] Build shared design tokens (`src/theme/tokens.ts`), bundled font loader (`src/theme/fonts.ts`), asset registry, and 120 BPM timeline (`src/config/timeline.ts`).
- [x] Build reusable primitives (`DotMatrixGrid`, `KineticHeadline`, `BeatRule`, `FeatureCallout`, `DesktopViewport` with frame-locked privacy masks).
- [x] Implement Scenes 01–07 (`1920x1080@60`) and `BLUGRicingVertical` (`1080x1920@60`) with `npm run lint`, scene stills, contact sheet, motion preview, and `540p60` draft trailer (`docs/PHASE3_IMPLEMENTATION.md`).

---

## Phase 4 — Cinematic Polish, Sound Design & Draft V5 (COMPLETE)
- [x] Integrated *Voltaic* by Kevin MacLeod (120 BPM, CC-BY 4.0) into a 75s beat-aligned arrangement (`voltaic-blug-75s.mp3`).
- [x] Synthesized 7 `am_adam` narration lines (Kokoro v1.0 ONNX, Apache 2.0) with sidechain-style music ducking and cinematic SFX (`sub-impact.wav`, `riser-sweep.wav`, `transition-whoosh.wav`, `ui-click.wav`).
- [x] Implemented full-bleed `BLUGRicingPromoV5` & `BLUGRicingVerticalV5` and verified Draft V5 previews (`docs/PHASE4_7_DRAFT_V5.md`).

---

## Phase 5 — Final Cinematic Production & Release Packaging (COMPLETE)
- [x] Preserved all manual user working-tree modifications in `DesktopViewport.tsx` without restoring removed masks.
- [x] Rendered `BLUGRicing-Official-Trailer-1080p60.mp4` (`1920x1080@60`) & `BLUGRicing-Official-Trailer-Vertical-1080p60.mp4` (`1080x1920@60`) at `CRF 18`, `yuv420p`, `concurrency=1`.
- [x] Mastered audio to `-14.6 LUFS` / `-1.0 dBFS` true peak (`aac 48 kHz 320 kbps`, `+faststart`).
- [x] Packaged thumbnails, `.en.srt` / `.id.srt`, `CREDITS.md`, `LICENSES.md`, `RELEASE_NOTES.md`, `SOCIAL_CAPTIONS.md`, and `SHA256SUMS` in `release/BLUGRicing-Official-Trailer-v1.0-dev-preview/`.
