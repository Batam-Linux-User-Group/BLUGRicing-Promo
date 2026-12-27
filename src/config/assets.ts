import { staticFile } from "remotion";

export const BRAND_ASSETS = {
  blugLogoSvg: staticFile("assets/branding/blug_logo_hitam_putih.svg"),
  blugLogoPng: staticFile("assets/branding/blug_logo_hitam_putih.png"),
  banner: staticFile("assets/branding/banner.png"),
} as const;

export const FOOTAGE_ASSETS = {
  shot01: staticFile("assets/footage/processed/shot-01-v3.mp4"),
  shot02: staticFile("assets/footage/processed/shot-02-v3.mp4"),
  shot03: staticFile("assets/footage/processed/shot-03-quickshell.mp4"),
  shot04: staticFile("assets/footage/processed/shot-04-v2.mp4"),
  shot05: staticFile("assets/footage/processed/shot-05-v3.mp4"),
} as const;

export const AUDIO_ASSETS = {
  launchSoundtrack: staticFile("assets/audio/voltaic-blug-75s.mp3"),
  launchSoundtrackBackup: staticFile("assets/audio/blug-launch-soundtrack.mp3"),
  temp120bpm: staticFile("assets/audio/temp_120bpm_placeholder.mp3"),
  sfxClick: staticFile("assets/sfx/ui-click.wav"),
  sfxWhoosh: staticFile("assets/sfx/transition-whoosh.wav"),
} as const;
