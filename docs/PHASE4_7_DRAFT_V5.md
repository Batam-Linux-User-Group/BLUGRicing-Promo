# Phase 4.7 — Full Cinematic Launch Trailer (Draft V5)

## 1. Narrator & Voice-Over Script (`am_adam`, Kokoro v1.0 ONNX)

All 7 narration lines were synthesized locally using `kokoro-onnx` (`kokoro-v1.0.onnx`, Apache 2.0) with voice `am_adam` (`speed=0.94`, `en-us`), high-pass filtered at `80 Hz`, and normalized to `-14 LUFS` / `-1.5 dBTP` at `48 kHz` stereo:

| Scene | Time | Frames | VO Window (60 FPS) | Script | Duration |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **01 — Hook & Signal** | `00:00–00:06` | `0–360` | `28–195` (`0.47s–3.25s`) | *"What if your desktop could be more than just a desktop?"* | `2.69s` |
| **02 — Meet BLUGRicing** | `00:06–00:15` | `360–900` | `405–625` (`6.75s–10.42s`) | *"Meet BLUG Ricing. A Linux experience built around you."* | `3.52s` |
| **03 — Fluid Motion** | `00:15–00:26` | `900–1560` | `945–1135` (`15.75s–18.92s`) | *"Every movement. Every transition. Designed to flow."* | `3.03s` |
| **04 — Quickshell Control** | `00:26–00:38` | `1560–2280` | `1608–1755` (`26.80s–29.25s`) | *"Everything you need. Right where you need it."* | `2.28s` |
| **05 — Your Freedom** | `00:38–00:50` | `2280–3000` | `2330–2465` (`38.83s–41.08s`) | *"Your style. Your workflow. Your freedom."* | `2.09s` |
| **06 — Terminal Craft** | `00:50–01:02` | `3000–3720` | `3048–3202` (`50.80s–53.37s`) | *"From the first command to your next big idea."* | `2.41s` |
| **07 — Launch Lockup** | `01:02–01:15` | `3720–4500` | `3790–3942` (`63.17s–65.70s`) | *"BLUG Ricing. Your desktop. Your rules."* | `2.37s` |

Intentional silent breathing room (`2.7s–8.3s`) follows each line so the *Voltaic* soundtrack and UI demonstrations carry the energy between phrases.

---

## 2. Audio Mixing & Sound Design Architecture (`V5AudioMix`)

- **Music Bed**: `voltaic-blug-75s.mp3` (120 BPM, CC-BY 4.0) at `0.76` base gain (`0.25s` entry fade, `0.50s` exit fade).
- **Sidechain-Style Ducking**: Smoothly attenuates music to `0.42x` (`~ -7.5 dB`) over `18` frames (`0.30s`) before each VO window and recovers over `26` frames (`0.43s`) after each VO window.
- **Narration Gain**: `0.85` across all 7 `am_adam` segments.
- **Cinematic Impacts, Risers & Tactile UI SFX**:
  - `riser-sweep.wav` (`0.40` / `0.38`): Frames `282–360` (into Scene 02 drop) and `2922–3000` (into Scene 06 climax).
  - `sub-impact.wav` (`0.52` / `0.48` / `0.54`): Frames `360` (`00:06`), `900` (`00:15`), `3000` (`00:50`), and `3720` (`01:02`).
  - `transition-whoosh.wav` (`0.26–0.28`): Bridges scene transitions at `894`, `1554`, `2274`, and `3714`.
  - `ui-click.wav` (`0.24–0.25`): Tactile accents at `498` (Launcher) and `3772` (End Card lockup).

---

## 3. Motion & Vertical Adaptation Summary

- **Landscape (`BLUGRicingPromoV5`, `1920x1080@60`)**: Near-full-bleed `1640x922` desktop viewport with directional `clipPath: inset(...)` reveals (`Scenes 02, 04, 06`), `EASING.emphasizedDecel` punch-in camera curves synced to UI triggers, subtle `4px` transition blur, and bottom editorial scrims.
- **Vertical (`BLUGRicingVerticalV5`, `1080x1920@60`)**: Independent vertical composition with dedicated top editorial header (`KineticHeadline` + `BeatRule`), centered `1020x574` desktop showcase, and bottom `FeatureCallout` bar.
- **Privacy Masks (`DesktopViewport.tsx`)**: All 9 frame-locked masks (`maskBarWifi`, `maskHomeUser`, `maskQuickNotif`, `maskPrefsLookUser`, `maskYaziPrompt`, `maskFastfetchFull`, `maskFastfetchLeft`, `maskFastfetchRight`, `maskFastfetchBottomLeft`) active inside the `1920x1080` coordinate layer.

---

## 4. Draft V5 QA Report (Verified)

### Technical & Audio QA (`ffprobe` + `ffmpeg astats`)
- **Draft V5 Landscape (`out/previews/blugricing-draft-v5-540p60.mp4`)**:
  - Video: `h264`, `960x540`, `60 FPS`, `75.008000s`, `9,603,733` bytes (`9.6 MB`), `1,024,288 bps`
  - Audio: `aac`, `48000 Hz`, stereo, Peak `-0.54 dB` (zero clipping), RMS `-20.75 dB`
- **Draft V5 Vertical (`out/previews/blugricing-vertical-draft-v5-540p60.mp4`)**:
  - Video: `h264`, `540x960`, `60 FPS`, `75.008000s`, `7,135,609` bytes (`7.1 MB`), `761,050 bps`
  - Audio: `aac`, `48000 Hz`, stereo, Peak `-0.54 dB` (zero clipping), RMS `-20.75 dB`

### Visual & Privacy QA (`v5-landscape-spotcheck.png` & `v5-vertical-spotcheck.png`)
- **Privacy**: `Good evening, BLUG.`, `blug@arch` (full-screen, dual-pane, and 3-pane), `WLAN`, `DO NOT DISTURB`, and `blug@arch:/demo` verified clean with zero personal usernames, hostnames, or Wi-Fi SSIDs exposed.
- **Preservation**: Draft V4 (`blugricing-draft-v4-540p60.mp4`, `blugricing-vertical-draft-v4-540p60.mp4`), original footage, upstream `/home/modomkuy/Clone/blugricing`, and active desktop configs remain untouched.
