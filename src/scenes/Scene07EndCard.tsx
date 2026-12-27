import React from "react";
import { AbsoluteFill, Img, interpolate, useCurrentFrame } from "remotion";
import { BeatRule } from "../components/BeatRule";
import { DotMatrixGrid } from "../components/DotMatrixGrid";
import { KineticHeadline } from "../components/KineticHeadline";
import { BRAND_ASSETS } from "../config/assets";
import { fadeIn, fadeOut } from "../motion/primitives";
import { COLORS, EASING, FONTS } from "../theme/tokens";

export const Scene07EndCard: React.FC<{ isVertical?: boolean }> = ({
  isVertical = false,
}) => {
  const frame = useCurrentFrame();

  const entry = fadeIn(frame, 0, 24);
  const finalFade = fadeOut(frame, 732, 48);

  const logoScale = interpolate(frame, [0, 80], [1.08, 1.0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASING.emphasizedDecel,
  });

  const metaOpacity = interpolate(frame, [66, 110], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASING.emphasizedDecel,
  });

  const framePadding = isVertical ? 48 : 80;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: COLORS.canvasDark,
        justifyContent: "center",
        alignItems: "center",
        opacity: entry * finalFade,
      }}
    >
      <DotMatrixGrid spacing={32} dotOpacity={0.28} liveDotX="50%" liveDotY="14%" />

      {/* Subtle architectural outer frame */}
      <div
        style={{
          position: "absolute",
          inset: framePadding,
          border: `1px solid rgba(74, 74, 74, 0.32)`,
          pointerEvents: "none",
        }}
      />

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center",
          padding: isVertical ? "0 72px" : "0 140px",
          gap: isVertical ? 28 : 22,
        }}
      >
        <div
          style={{
            width: isVertical ? 124 : 110,
            height: isVertical ? 124 : 110,
            scale: logoScale,
            filter: "invert(1) brightness(1.08)",
          }}
        >
          <Img
            src={BRAND_ASSETS.blugLogoSvg}
            style={{ width: "100%", height: "100%", objectFit: "contain" }}
          />
        </div>

        <KineticHeadline
          lines={["BLUGRicing."]}
          startFrame={16}
          fontSize={isVertical ? 92 : 116}
          align="center"
        />

        <div
          style={{
            fontFamily: FONTS.headline,
            fontWeight: 600,
            fontSize: isVertical ? 36 : 40,
            letterSpacing: "0.015em",
            color: COLORS.fgBright,
            opacity: interpolate(frame, [40, 72], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: EASING.emphasizedDecel,
            }),
          }}
        >
          Your Desktop. Your Rules.
        </div>

        <BeatRule width={220} startFrame={54} duration={28} />

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 14,
            marginTop: 8,
            opacity: metaOpacity,
          }}
        >
          <div
            style={{
              fontFamily: FONTS.mono,
              fontSize: isVertical ? 19 : 17,
              letterSpacing: "0.14em",
              color: COLORS.fgBright,
            }}
          >
            Crafted by Batam Linux User Group.
          </div>

          <div
            style={{
              fontFamily: FONTS.mono,
              fontSize: isVertical ? 16 : 15,
              letterSpacing: "0.16em",
              color: COLORS.grey,
            }}
          >
            Arch Linux / Hyprland / Quickshell
          </div>

          <div
            style={{
              marginTop: 6,
              padding: "8px 18px",
              border: `1px solid ${COLORS.accent}`,
              backgroundColor: "rgba(227, 79, 79, 0.08)",
              fontFamily: FONTS.dot,
              fontSize: 15,
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              color: COLORS.fgBright,
            }}
          >
            Development Preview
          </div>

          <div
            style={{
              marginTop: 8,
              fontFamily: FONTS.mono,
              fontSize: isVertical ? 15 : 14,
              letterSpacing: "0.06em",
              color: COLORS.grey,
            }}
          >
            github.com/Batam-Linux-User-Group/blugricing
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
