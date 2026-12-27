import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { beatPulse } from "../motion/primitives";
import { COLORS } from "../theme/tokens";

interface DotMatrixGridProps {
  spacing?: number;
  dotOpacity?: number;
  showLiveDot?: boolean;
  liveDotX?: string;
  liveDotY?: string;
}

export const DotMatrixGrid: React.FC<DotMatrixGridProps> = ({
  spacing = 36,
  dotOpacity = 0.22,
  showLiveDot = true,
  liveDotX = "50%",
  liveDotY = "50%",
}) => {
  const frame = useCurrentFrame();
  const pulse = beatPulse(frame, 30);

  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: `radial-gradient(${COLORS.muted} 1.35px, transparent 1.35px)`,
          backgroundSize: `${spacing}px ${spacing}px`,
          opacity: dotOpacity,
        }}
      />
      {showLiveDot ? (
        <div
          style={{
            position: "absolute",
            left: liveDotX,
            top: liveDotY,
            width: 8,
            height: 8,
            marginLeft: -4,
            marginTop: -4,
            borderRadius: "50%",
            backgroundColor: COLORS.accent,
            opacity: interpolate(pulse, [0, 1], [0.55, 1]),
            scale: interpolate(pulse, [0, 1], [0.9, 1.35], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
          }}
        />
      ) : null}
    </AbsoluteFill>
  );
};
