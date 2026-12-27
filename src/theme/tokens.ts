import { Easing } from "remotion";

export const COLORS = {
  // Primary BLUGRicing canvas & surfaces (Aphelion + Everblush)
  canvasDark: "#101319",
  canvasEverblush: "#141b1e",
  surface: "#232a2d",
  surfaceAphelion: "#171b24",
  fg: "#dadada",
  fgBright: "#f4f3ee",
  muted: "#4a4a4a",
  grey: "#b3b9b8",
  // Single live signal red accent
  accent: "#E34F4F",
  accentSoft: "#e57474",
  // Exact live desktop bar/home surface tones for seamless privacy masking
  maskHomeBg: "#1c1e20",
  maskBarBg: "#20232b",
} as const;

export const FONTS = {
  headline: '"Space Grotesk", sans-serif',
  mono: '"Space Mono", monospace',
  dot: '"Doto", monospace',
} as const;

// Mirrors Hyprland's emphasizedDecel [0.05, 0.7, 0.1, 1] & Quickshell glide
export const EASING = {
  emphasizedDecel: Easing.bezier(0.05, 0.7, 0.1, 1),
  emphasizedAccel: Easing.bezier(0.3, 0, 0.8, 0.15),
  standard: Easing.bezier(0.2, 0, 0, 1),
  glide: Easing.bezier(0.25, 1, 0.5, 1),
} as const;
