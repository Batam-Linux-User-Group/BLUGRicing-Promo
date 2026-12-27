import { interpolate } from "remotion";
import { EASING } from "../theme/tokens";

export const clamp01 = (v: number, min = 0, max = 1) =>
  Math.min(max, Math.max(min, v));

export const fadeIn = (frame: number, start: number, duration: number): number =>
  interpolate(frame, [start, start + duration], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASING.emphasizedDecel,
  });

export const fadeOut = (frame: number, start: number, duration: number): number =>
  interpolate(frame, [start, start + duration], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASING.emphasizedAccel,
  });

/** Returns a 0..1 pulse peaking on each 120 BPM beat (30 frames @ 60 FPS). */
export const beatPulse = (frame: number, framesPerBeat = 30): number => {
  const phase = frame % framesPerBeat;
  return interpolate(phase, [0, 4, framesPerBeat - 1], [1, 0.35, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
};
