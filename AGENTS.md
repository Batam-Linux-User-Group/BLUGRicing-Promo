# AGENTS.md — BLUGRicing Promotional Video Workspace

This workspace (`/home/modomkuy/Videos/BLUGRicing-Promo`) is a **Remotion** video production repository for the **BLUGRicing** ("Your Desktop. Your Rules.") promotional product showcase by **Batam Linux User Group (BLUG)**.

## Project Scope & Positioning

- **Positioning**: Product showcase / development preview (the upstream `blugricing` repository is on `dev/codex-maintenance` and is not yet a production release).
- **Primary Output**: `1920x1080` @ `60 FPS`, 75 seconds (within the 60–90s target).
- **Secondary Output**: `1080x1920` @ `60 FPS` vertical adaptation.
- **Tech Stack**: Remotion `4.0.551`, React `19.3.1`, TypeScript `5.9.3`, Rspack bundler (`remotion.config.ts`).

## Hard Safety Constraints

All contributors and AI agents working in this workspace MUST obey these rules:

1. **Read-Only Upstream**: Treat `/home/modomkuy/Clone/blugricing` as strictly read-only. Never edit, commit, or push anything in that repository.
2. **Never Touch Active Desktop**: Do not modify active `~/.config/*` files, do not run `install.sh`, and do not restart Hyprland, Quickshell, or SDDM.
3. **No System Changes**: Do not modify system services or install system packages without explicit user approval.
4. **No Unverified Claims**: Only showcase features verified in `/home/modomkuy/Clone/blugricing` (Quickshell `slowy`, Hyprland Lua config, SDDM `slowy`, terminal/shader configs). Do not invent features or performance numbers.
5. **Privacy**: Never expose personal paths, usernames, credentials, or private notifications in captured footage or rendered frames.
6. **Workspace Containment**: Keep all production code, copied assets, captured footage, and docs inside `/home/modomkuy/Videos/BLUGRicing-Promo`.

## Remotion Engineering Conventions

- Load `.agents/skills/remotion-best-practices/SKILL.md` and `.agents/skills/remotion-markup/SKILL.md` before implementing scenes.
- Keep `useCurrentFrame()` in leaf components; derive frame timings from `fps` via `useVideoConfig()`.
- Use `interpolate()` with `Easing.bezier()` / `Easing.spring()` and CSS `scale`, `translate`, `rotate` shorthands—never CSS transitions or animations.
- Place media assets in `public/` and reference them with `staticFile()`.
- Use `<Video>` and `<Audio>` from `@remotion/media` (to be added in Phase 2 via `npx remotion add @remotion/media`) and `<CanvasImage>` / `<Img>` from `remotion`.
- Verify compositions in Remotion Studio (`npm run dev`) and with `npx remotion still` / `npx remotion render` before final sign-off.
