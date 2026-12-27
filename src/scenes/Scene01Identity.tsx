import React from "react";
import { AbsoluteFill, Img, interpolate, useCurrentFrame } from "remotion";
import { BeatRule } from "../components/BeatRule";
import { DotMatrixGrid } from "../components/DotMatrixGrid";
import { KineticHeadline } from "../components/KineticHeadline";
import { BRAND_ASSETS } from "../config/assets";
import { fadeOut } from "../motion/primitives";
import { COLORS, EASING, FONTS } from "../theme/tokens";

export const Scene01Identity: React.FC<{ isVertical?: boolean }> = ({
  isVertical = false,
}) => {
  const frame = useCurrentFrame();

  const logoScale = interpolate(frame, [8, 75], [1.14, 1.0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASING.emphasizedDecel,
  });

  const logoOpacity = interpolate(frame, [8, 42], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASING.emphasizedDecel,
  });

  const bracketSpread = interpolate(frame, [14, 65], [26, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASING.emphasizedDecel,
  });

  const wipeOutY = interpolate(frame, [336, 360], [0, -40], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASING.emphasizedAccel,
  });

  const sceneFade = fadeOut(frame, 336, 24);
  const boxSize = isVertical ? 168 : 156;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: COLORS.canvasDark,
        justifyContent: "center",
        alignItems: "center",
        opacity: sceneFade,
        translate: `0px ${wipeOutY}px`,
      }}
    >
      <DotMatrixGrid spacing={32} dotOpacity={0.3} liveDotX="50%" liveDotY="20%" />

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: isVertical ? 30 : 24,
          padding: isVertical ? "0 64px" : "0 120px",
        }}
      >
        {/* Architectural bracketed BLUG emblem */}
        <div
          style={{
            position: "relative",
            width: boxSize,
            height: boxSize,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            opacity: logoOpacity,
          }}
        >
          <div
            style={{
              position: "absolute",
              inset: -bracketSpread,
              borderTop: `1px solid ${COLORS.accent}`,
              borderLeft: `1px solid ${COLORS.accent}`,
              width: 18,
              height: 18,
            }}
          />
          <div
            style={{
              position: "absolute",
              right: -bracketSpread,
              bottom: -bracketSpread,
              borderBottom: `1px solid ${COLORS.muted}`,
              borderRight: `1px solid ${COLORS.muted}`,
              width: 18,
              height: 18,
            }}
          />
          <div
            style={{
              width: boxSize - 24,
              height: boxSize - 24,
              scale: logoScale,
              filter: "invert(1) brightness(1.08)",
            }}
          >
            <Img
              src={BRAND_ASSETS.blugLogoSvg}
              style={{ width: "100%", height: "100%", objectFit: "contain" }}
            />
          </div>
        </div>

        <BeatRule width={150} startFrame={42} duration={22} />

        <KineticHeadline
          eyebrow="INTRODUCING"
          lines={["BLUGRicing."]}
          startFrame={50}
          fontSize={isVertical ? 90 : 112}
          align="center"
        />

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 8,
            opacity: interpolate(frame, [92, 128], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: EASING.emphasizedDecel,
            }),
          }}
        >
          <div
            style={{
              fontFamily: FONTS.mono,
              fontSize: isVertical ? 18 : 16,
              letterSpacing: "0.22em",
              color: COLORS.fg,
            }}
          >
            YOUR DESKTOP. YOUR RULES.
          </div>
          <div
            style={{
              fontFamily: FONTS.dot,
              fontSize: isVertical ? 15 : 14,
              letterSpacing: "0.24em",
              color: COLORS.grey,
            }}
          >
            BATAM LINUX USER GROUP
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
