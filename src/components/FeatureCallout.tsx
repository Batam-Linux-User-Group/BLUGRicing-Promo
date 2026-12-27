import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { COLORS, EASING, FONTS } from "../theme/tokens";

interface FeatureCalloutProps {
  label: string;
  startFrame?: number;
  active?: boolean;
}

export const FeatureCallout: React.FC<FeatureCalloutProps> = ({
  label,
  startFrame = 0,
  active = false,
}) => {
  const frame = useCurrentFrame();
  const progress = interpolate(frame, [startFrame, startFrame + 18], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASING.emphasizedDecel,
  });

  return (
    <div
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 10,
        padding: "10px 16px",
        backgroundColor: "rgba(23, 27, 36, 0.92)",
        border: `1px solid ${active ? COLORS.accent : COLORS.muted}`,
        opacity: progress,
        translate: `0px ${interpolate(progress, [0, 1], [12, 0])}px`,
      }}
    >
      <span
        style={{
          width: 7,
          height: 7,
          borderRadius: "50%",
          backgroundColor: active ? COLORS.accent : COLORS.grey,
        }}
      />
      <span
        style={{
          fontFamily: FONTS.mono,
          fontSize: 15,
          letterSpacing: "0.14em",
          textTransform: "uppercase",
          color: COLORS.fgBright,
        }}
      >
        {label}
      </span>
    </div>
  );
};
