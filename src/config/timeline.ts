export const VIDEO_CONFIG = {
  fps: 60,
  durationInFrames: 4500, // 75 seconds @ 60 FPS
  bpm: 120,
  framesPerBeat: 30, // 0.5s
  framesPerBar: 120, // 2.0s
  landscape: { width: 1920, height: 1080 },
  vertical: { width: 1080, height: 1920 },
} as const;

export interface SceneTiming {
  id: string;
  from: number;
  durationInFrames: number;
}

export const SCENES: Record<
  "scene01" | "scene02" | "scene03" | "scene04" | "scene05" | "scene06" | "scene07",
  SceneTiming
> = {
  scene01: { id: "01-identity", from: 0, durationInFrames: 360 }, // 00:00 - 00:06
  scene02: { id: "02-canvas", from: 360, durationInFrames: 540 }, // 00:06 - 00:15
  scene03: { id: "03-motion", from: 900, durationInFrames: 660 }, // 00:15 - 00:26
  scene04: { id: "04-quickshell", from: 1560, durationInFrames: 720 }, // 00:26 - 00:38
  scene05: { id: "05-rules", from: 2280, durationInFrames: 720 }, // 00:38 - 00:50
  scene06: { id: "06-terminal", from: 3000, durationInFrames: 720 }, // 00:50 - 01:02
  scene07: { id: "07-endcard", from: 3720, durationInFrames: 780 }, // 01:02 - 01:15
};
