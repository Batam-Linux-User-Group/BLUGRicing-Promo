# Render Validation — Phase 2

## 1. Browser Binary & Dependency Verification (PASSED)

- **Browser Executable**: `/home/modomkuy/Videos/BLUGRicing-Promo/node_modules/.remotion/chrome-headless-shell/158.0.8127.2-remotion-v3/linux64/chrome-headless-shell-linux64/chrome-headless-shell`
- **Size & Permissions**: `237M`, executable (`-rwxr-xr-x`)
- **Reported Version**: `Chromium 158.0.8127.2`
- **Remotion Dependency Alignment (`4.0.551`)**:
  - `remotion`: `4.0.551`
  - `@remotion/cli`: `4.0.551`
  - `@remotion/media`: `4.0.551`
  - `@remotion/eslint-config-flat`: `4.0.551`

## 2. Disposable Smoke Render Test (PASSED)

- **Composition**: `SmokeTest` (`1920x1080`, `60 FPS`, `15` frames, Aphelion `#101319` + `#f4f3ee` + `#E34F4F` accent bar)
- **Command**: `npx remotion render SmokeTest out/smoke-test.mp4 --concurrency=1 --is-production=false`
- **Sandbox Note**: Standard sandbox blocks `localhost` port binding (`Error: No available ports found at getPort`). Running the render with port-binding permission (`BypassSandbox: true`) succeeded cleanly.
- **Performance**:
  - Bundle: `351 ms`
  - Render (15 frames, `concurrency=1`): `1261 ms`
  - Encode: `9 ms`
  - Errors/Warnings: None

## 3. `ffprobe` Output Integrity

| Property | Measured Value |
| --- | --- |
| **Output Path** | `out/smoke-test.mp4` |
| **Codec** | `h264` |
| **Resolution** | `1920x1080` |
| **Pixel Format** | `yuv420p` |
| **Frame Rate** | `r_frame_rate=60/1`, `avg_frame_rate=60/1` |
| **Frame Count** | `15` |
| **Duration** | `0.250000s` |
| **File Size** | `9,521` bytes (`9.5 kB`) |
| **Bitrate** | `304,672 bps` |

## 4. Conclusion

The Remotion rendering pipeline is **verified and operational** at `1920x1080@60` with `concurrency=1`.
