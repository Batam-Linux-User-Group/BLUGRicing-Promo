# Release Notes — BLUGRicing Official Trailer (`v1.0-dev-preview`)

**Positioning**: Product Showcase / Development Preview (`dev/codex-maintenance` baseline)  
**Organization**: Batam Linux User Group (BLUG)  
**Tagline**: *Your Desktop. Your Rules.*

## Deliverables

- `BLUGRicing-Official-Trailer-1080p60.mp4` — `1920x1080` (16:9), `60 FPS`, `75.10s`, H.264 High (`CRF 18`, `yuv420p`), AAC stereo `48 kHz` (`320 kbps`), MP4 fast-start (`moov` at front).
- `BLUGRicing-Official-Trailer-Vertical-1080p60.mp4` — `1080x1920` (9:16), `60 FPS`, `75.10s`, H.264 High (`CRF 18`, `yuv420p`), AAC stereo `48 kHz` (`320 kbps`), MP4 fast-start.
- `BLUGRicing-Thumbnail-1080p.png` (`1920x1080`) & `BLUGRicing-Thumbnail-Vertical-1080p.png` (`1080x1920`).
- `BLUGRicing-Official-Trailer.en.srt` & `BLUGRicing-Official-Trailer.id.srt`.
- `CREDITS.md`, `LICENSES.md`, `SOCIAL_CAPTIONS.md`, `SHA256SUMS`.

## Audio Mastering

- **Narration**: `am_adam` (Kokoro v1.0 ONNX, Apache 2.0), 7 lines synced with intentional breathing room.
- **Music**: *"Voltaic"* by Kevin MacLeod (`incompetech.com`, CC-BY 4.0), bar-aligned 75.00s arrangement (120 BPM) with sidechain-style ducking during narration and original cinematic SFX.
- **Loudness**: `-14.6 LUFS` integrated loudness, `-1.0 dBFS` true peak (`ebur128` verified).

## Baseline & User Modifications Preserved

- Rendered directly from the user-approved working tree (`BLUGRicingPromoV5`, `BLUGRicingVerticalV5`, and `DesktopViewport.tsx`).
- Preserves all manual user modifications in `DesktopViewport.tsx` (`maskBarWifi`, `maskQuickNotif` `DO NOT DISTURB` drawer, `maskYaziPrompt` `blug@arch:/demo`, and `<Video>` `-1px` horizontal alignment), without restoring any manually removed masks or overlays.
