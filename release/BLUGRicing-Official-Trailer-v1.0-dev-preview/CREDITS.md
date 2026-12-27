# Credits — BLUGRicing Official Trailer (Development Preview)

## Project & Organization

- **Product**: BLUGRicing ("Your Desktop. Your Rules.")
- **Organization**: Batam Linux User Group (BLUG)
- **Repository**: `https://github.com/Batam-Linux-User-Group/blugricing`
- **Status**: Development Preview (`dev/codex-maintenance` baseline)

## Voice-Over & Narration

- **Engine**: Kokoro v1.0 ONNX (`kokoro-onnx`, `am_adam` voice model)
- **License**: Apache 2.0 (model & runtime)
- **Processing**: 7 narration segments synthesized at `24 kHz`, high-pass filtered (`80 Hz`), normalized to `-14 LUFS` / `-1.5 dBTP` at `48 kHz` stereo, mixed at `0.85` gain with sidechain-style music ducking.

## Music & Sound Design

- **Soundtrack**: *"Voltaic"* by **Kevin MacLeod** (`incompetech.com`)
  - **Source URL**: `https://incompetech.com/music/royalty-free/mp3-royaltyfree/Voltaic.mp3`
  - **License**: Creative Commons: By Attribution 4.0 License (`http://creativecommons.org/licenses/by/4.0/`)
  - **Required Attribution**: `"Voltaic" Kevin MacLeod (incompetech.com) — Licensed under Creative Commons: By Attribution 4.0 License (http://creativecommons.org/licenses/by/4.0/)`
  - **Soundtrack Editing & Mixing Disclosure**: Adapted from the original 196.00s (120 BPM) track into a 75.00s bar-aligned arrangement (`10.00–48.03s`, `130.00–154.03s`, `180.00–193.00s`) with `30ms` crossfades, `0.35s` fade-in, `0.8s` tail fade-out, loudness normalization, and automated sidechain-style ducking (`0.42x`) during narration.
- **Sound Effects**: Original local procedural DSP (`sub-impact.wav`, `riser-sweep.wav`, `transition-whoosh.wav`, `ui-click.wav`).

## Typography

- **Space Grotesk** — SIL Open Font License 1.1
- **Space Mono** — SIL Open Font License 1.1
- **Doto** — SIL Open Font License 1.1

## Production Toolchain

- **Remotion** `4.0.551` (React `19.3.1`, TypeScript `5.9.3`, Rspack)
- **FFmpeg / ffprobe** & **wf-recorder** (Wayland native desktop capture)
