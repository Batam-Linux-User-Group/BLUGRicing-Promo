import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { COLORS, EASING, FONTS } from "../theme/tokens";

interface SceneChromeProps {
  index: string;
  label: string;
  isVertical?: boolean;
}

export const SceneChrome: React.FC<SceneChromeProps> = ({
  index,
  label,
  isVertical = false,
}) => {
  const frame = useCurrentFrame();
  const opacity = interpolate(frame, [0, 20], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASING.emphasizedDecel,
  });

  return (
    <div
      style={{
        position: "absolute",
        top: isVertical ? 44 : 32,
        left: isVertical ? 56 : 72,
        right: isVertical ? 56 : 72,
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        opacity,
        pointerEvents: "none",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
        <span
          style={{
            width: 6,
            height: 6,
            borderRadius: "50%",
            backgroundColor: COLORS.accent,
          }}
        />
        <span
          style={{
            fontFamily: FONTS.dot,
            fontSize: 14,
            letterSpacing: "0.2em",
            color: COLORS.fgBright,
          }}
        >
          {index} · {label}
        </span>
      </div>

      <div
        style={{
          fontFamily: FONTS.mono,
          fontSize: 12,
          letterSpacing: "0.18em",
          color: COLORS.grey,
        }}
      >
        BLUGRicing // DEV PREVIEW
      </div>
    </div>
  );
};
