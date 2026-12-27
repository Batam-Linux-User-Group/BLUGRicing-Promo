import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { COLORS, EASING, FONTS } from "../theme/tokens";

interface KineticHeadlineProps {
  eyebrow?: string;
  lines: string[];
  startFrame?: number;
  fontSize?: number;
  align?: "left" | "center" | "right";
  accentLastChar?: boolean;
}

export const KineticHeadline: React.FC<KineticHeadlineProps> = ({
  eyebrow,
  lines,
  startFrame = 0,
  fontSize = 68,
  align = "left",
  accentLastChar = true,
}) => {
  const frame = useCurrentFrame();

  const eyebrowOpacity = interpolate(frame, [startFrame, startFrame + 16], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASING.emphasizedDecel,
  });

  return (
    <div style={{ textAlign: align }}>
      {eyebrow ? (
        <div
          style={{
            fontFamily: FONTS.mono,
            fontSize: Math.max(14, Math.round(fontSize * 0.25)),
            letterSpacing: "0.24em",
            color: COLORS.fg,
            textTransform: "uppercase",
            marginBottom: 14,
            opacity: eyebrowOpacity * 0.82,
          }}
        >
          {eyebrow}
        </div>
      ) : null}
      {lines.map((line, i) => {
        const delay = startFrame + i * 6;
        const progress = interpolate(frame, [delay, delay + 22], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: EASING.emphasizedDecel,
        });
        const y = interpolate(progress, [0, 1], [36, 0]);
        const isLastLine = i === lines.length - 1;
        const hasPeriod = accentLastChar && isLastLine && line.endsWith(".");
        const body = hasPeriod ? line.slice(0, -1) : line;

        return (
          <div key={line} style={{ overflow: "hidden", lineHeight: 1.06 }}>
            <div
              style={{
                fontFamily: FONTS.headline,
                fontWeight: 700,
                fontSize,
                letterSpacing: "-0.025em",
                color: COLORS.fgBright,
                opacity: progress,
                translate: `0px ${y}px`,
              }}
            >
              {body}
              {hasPeriod ? <span style={{ color: COLORS.accent }}>.</span> : null}
            </div>
          </div>
        );
      })}
    </div>
  );
};
