# Creative Direction — BLUGRicing Promotional Video

## 1. Core Identity

- **Product**: BLUGRicing (Development Preview)
- **Tagline**: *Your Desktop. Your Rules.*
- **Organization**: Batam Linux User Group (BLUG)
- **Tone & Style**: Cinematic, minimalist, architectural, precision-engineered—inspired by Nothing OS hardware/software launch films and modern developer-tool trailers.
- **Language**: English
- **Primary Format**: `1920x1080` (16:9), `60 FPS`, `75 seconds` (4,500 frames).
- **Secondary Format**: `1080x1920` (9:16), `60 FPS`, `75 seconds` (reframed vertical cut).

---

## 2. Visual Language (Derived Directly from `Theme.qml` & `variables.lua`)

Instead of inventing a generic neon/cyberpunk palette, the video's motion graphics adopt **BLUGRicing's own design tokens**:

| Token | Hex | Usage in Video |
| --- | --- | --- |
| **Canvas / Ink** | `#141b1e` (Everblush) / `#101319` (Aphelion) | Deep matte backgrounds, letterbox framing |
| **Surface** | `#232a2d` / `#171b24` | Subtle card/bezel framing, technical callout plates |
| **Foreground** | `#dadada` / `#f4f3ee` | Primary kinetic typography, crisp hairlines |
| **Muted / Grid** | `#4a4a4a` / `#b3b9b8` | Dot-matrix textures, metadata labels, keycap badges |
| **Signal Red** | `#e57474` / `#E34F4F` | Single "live" accent: active indicators, progress rules, cursor focus, final tagline punctuation |

### Typography
- **Display / Kinetic Headlines**: `Space Grotesk` (from `sddm/slowy/fonts`) or `Bebas Neue` (`Theme.fontNames`) — tight tracking, clean architectural cuts.
- **Technical / Monospace / Labels**: `JetBrainsMono Nerd Font` / `Space Mono` — uppercase micro-labels (`HYPRLAND · WAYLAND`, `QUICKSHELL · 60 FPS`, `EVERBLUSH · APHELION · EVERFOREST`), keybind badges (`SUPER + SPACE`).
- **Dot-Matrix Accent**: `Doto` (`sddm/slowy/fonts/Doto[ROND,wght].ttf`) for subtle numeric counters, timestamps, or BLUG telemetry callouts.

---

## 3. Motion & Camera Philosophy

- **Physics**: Match Hyprland's `emphasizedDecel` (`cubic-bezier(0.05, 0.7, 0.1, 1)`) and Remotion `Easing.bezier(0.16, 1, 0.3, 1)` — fast, decisive entry with a long, silky settle. Zero bouncy overshoot.
- **Camera Movements**:
  - Slow, intentional **2.5D push-ins** (`scale: 1.0 -> 1.06`) on real desktop captures.
  - **Macro-to-micro framing**: Start tight on a sharp `2px` crimson window border or dot-matrix bar, then pull back to reveal the full tiled workspace.
  - **3D Perspective Tilt** (subtle `3deg–6deg` CSS perspective) only on hero desktop/terminal showcase frames to give depth without distorting legibility.
- **Transitions**:
  - Beat-locked **hard architectural cuts** and **vertical/horizontal wipe slides** echoing Hyprland's `slidevert` workspace transitions.
  - No cheesy lens flares, no particle explosions, no fake simulated UIs.

---

## 4. Audio Direction

- **Music**: Minimalist, driving **ambient-electronic / IDM** (118–124 BPM), featuring clean sub-bass pulses, crisp percussive clicks (evoking mechanical switches and dot-matrix precision), and airy synth pads.
- **SFX (Subtle & Tactile)**:
  - Soft mechanical keystroke / click accents synced to `SUPER + SPACE` launcher reveal and theme-switch cuts.
  - Subtle low-pass whoosh on workspace `slidevert` transitions.
  - Clean sub-bass drop on the final **BLUGRicing** lockup.

---

## 5. Guardrails (What We Explicitly Avoid)

- No fake/mocked desktop UIs—every desktop frame uses **authentic Wayland footage** captured from the real Hyprland + Quickshell environment.
- No excessive glow, neon bloom, or particle spam.
- No unverified performance numbers (e.g., "0.1ms latency" or "50% faster")—stick to verified architectural facts (60 FPS Wayland, 3 colorschemes, 7 fonts, Lua-configured Hyprland, Quickshell modules).
- Clear **"Development Preview"** subtitle in the closing card to respect project maturity.
