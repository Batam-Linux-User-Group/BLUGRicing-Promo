import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { COLORS, EASING } from "../theme/tokens";

interface BeatRuleProps {
  width?: number;
  startFrame?: number;
  duration?: number;
  color?: string;
  height?: number;
}

export const BeatRule: React.FC<BeatRuleProps> = ({
  width = 160,
  startFrame = 0,
  duration = 20,
  color = COLORS.accent,
  height = 2,
}) => {
  const frame = useCurrentFrame();
  const w = interpolate(frame, [startFrame, startFrame + duration], [0, width], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASING.emphasizedDecel,
  });

  return (
    <div
      style={{
        width: w,
        height,
        backgroundColor: color,
      }}
    />
  );
};
