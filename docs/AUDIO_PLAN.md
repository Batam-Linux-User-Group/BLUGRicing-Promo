# Audio Plan — BLUGRicing Promotional Video

## 1. Active Launch Soundtrack (Phase 4.5 — Selected & Integrated)

- **Selected Track**: *Voltaic* by **Kevin MacLeod (Incompetech)** (Candidate 03)
- **Mastered File**: `public/assets/audio/voltaic-blug-75s.mp3`
- **Original Source File**: `public/assets/audio/candidates/03-voltaic.mp3` (`196.000s`, `120 BPM`)
- **Specs (Verified via `ffprobe` / `astats`)**:
  - Duration: `75.000000s` (4,500 frames @ 60 FPS)
  - Codec: `mp3` (`libmp3lame`), `48000 Hz`, stereo, `320 kbps` (`3.00 MB`)
  - Loudness / Headroom: `loudnorm=I=-16:TP=-1.5:LRA=9`, Peak `-1.07 dB`, RMS `-18.46 dB` (zero clipping)
- **75-Second Beat-Aligned Arrangement (`120 BPM`, bar = `2.00s`)**:
  - **00:00.00–00:06.00 (Scene 01 — Identity)**: Source `10.00s–16.00s` (3-bar atmospheric build-up with `0.35s` fade-in, landing on the `16.00s` drop at Scene 02).
  - **00:06.00–00:38.00 (Scenes 02–04 — Canvas, Fluid Motion, Quickshell)**: Source `16.00s–48.00s` (16-bar continuous main electronic drive).
  - **00:38.00–00:50.00 (Scene 05 — Your Rules)**: Source `130.00s–142.00s` (`30ms` bar-aligned crossfade into atmospheric breakdown & rising build).
  - **00:50.00–01:02.00 (Scene 06 — Terminal Craft)**: Source `142.00s–154.00s` (continuous transition into the final high-energy climax).
  - **01:02.00–01:15.00 (Scene 07 — End Card)**: Source `180.00s–193.00s` (`30ms` bar-aligned crossfade into final drive, resolving on the track's natural ending hit at `192.00s` / `01:14.00` with `0.8s` tail fade to `01:15.00`).
- **License & Required Attribution (CC-BY 4.0)**:
  - License: Creative Commons: By Attribution 4.0 (`https://creativecommons.org/licenses/by/4.0/`)
  - Attribution text for video descriptions/credits: `"Voltaic" Kevin MacLeod (incompetech.com) — Licensed under Creative Commons: By Attribution 4.0 License (http://creativecommons.org/licenses/by/4.0/)`

## 2. Soundtrack Candidates Archive (Phase 4.4)

All three candidates are professionally produced **120 BPM** electronic tracks by **Kevin MacLeod (Incompetech)**, matching the existing 120 BPM animation grid without modifying scene timings. Each is licensed under **Creative Commons: By Attribution 4.0 (CC-BY 4.0)** (`https://creativecommons.org/licenses/by/4.0/`), which permits promotional use on YouTube, Instagram, TikTok, GitHub, and the BLUG website with attribution.

### Candidate 01 — *Long Time Coming* (Dark Atmospheric Minimal Electronic)
- **File**: `public/assets/audio/candidates/01-long-time-coming.mp3`
- **Preview (25s synced)**: `out/previews/audio-candidates/preview-01-long-time-coming-25s.mp4`
- **Source / Author**: Kevin MacLeod (`https://incompetech.com/music/royalty-free/mp3-royaltyfree/Long%20Time%20Coming.mp3`)
- **Specs (Verified via `ffprobe`)**: `mp3`, `44100 Hz`, stereo, `274.301s`, `324 kbps`, `11.12 MB`, `120 BPM`
- **Character**: Moody, atmospheric electronic pulse with restrained synth textures and steady groove.
- **Required Attribution**: `"Long Time Coming" Kevin MacLeod (incompetech.com) — Licensed under Creative Commons: By Attribution 4.0 License (http://creativecommons.org/licenses/by/4.0/)`

### Candidate 02 — *Chill* (Clean Minimal Techno / Tech-Product Groove)
- **File**: `public/assets/audio/candidates/02-chill.mp3`
- **Preview (25s synced)**: `out/previews/audio-candidates/preview-02-chill-25s.mp4`
- **Source / Author**: Kevin MacLeod (`https://incompetech.com/music/royalty-free/mp3-royaltyfree/Chill.mp3`)
- **Specs (Verified via `ffprobe`)**: `mp3`, `44100 Hz`, stereo, `230.500s`, `325 kbps`, `9.35 MB`, `120 BPM`
- **Character**: Deep bassline, crisp minimal electronic percussion, and futuristic tech showcase feel.
- **Required Attribution**: `"Chill" Kevin MacLeod (incompetech.com) — Licensed under Creative Commons: By Attribution 4.0 License (http://creativecommons.org/licenses/by/4.0/)`

### Candidate 03 — *Voltaic* (High-Energy Electronic Drive)
- **File**: `public/assets/audio/candidates/03-voltaic.mp3`
- **Preview (25s synced)**: `out/previews/audio-candidates/preview-03-voltaic-25s.mp4`
- **Source / Author**: Kevin MacLeod (`https://incompetech.com/music/royalty-free/mp3-royaltyfree/Voltaic.mp3`)
- **Specs (Verified via `ffprobe`)**: `mp3`, `44100 Hz`, stereo, `196.000s`, `256 kbps`, `6.28 MB`, `120 BPM`
- **Character**: Punchy modern electronic rhythm with progressive synth energy and stronger launch momentum.
- **Required Attribution**: `"Voltaic" Kevin MacLeod (incompetech.com) — Licensed under Creative Commons: By Attribution 4.0 License (http://creativecommons.org/licenses/by/4.0/)`

## 2. Backup Launch Soundtrack (Preserved)

- **File**: `public/assets/audio/blug-launch-soundtrack.mp3` (preserved untouched as backup)
- **Generator**: `scripts/synth_audio.py` (local procedural DSP)
- **Specs (Verified via `ffprobe`)**: `75.000000s`, `mp3`, `48000 Hz`, mono, `256 kbps` (`2.40 MB`)

## 3. Tactile UI Sound Effects (`public/assets/sfx/`)

- `ui-click.wav` (`0.12s`, 48 kHz WAV): Subtle mechanical click on Scene 01 wordmark reveal & Scene 07 lockup.
- `transition-whoosh.wav` (`0.45s`, 48 kHz WAV): Low-passed air whoosh bridging scene transitions (`02`–`06`).

## 4. Legacy Sync Track

- `public/assets/audio/temp_120bpm_placeholder.mp3` retained as a reference fallback only.
