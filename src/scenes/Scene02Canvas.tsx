import React from "react";
import { AbsoluteFill, Sequence, interpolate, useCurrentFrame } from "remotion";
import { BeatRule } from "../components/BeatRule";
import { DesktopViewport } from "../components/DesktopViewport";
import { DotMatrixGrid } from "../components/DotMatrixGrid";
import { FeatureCallout } from "../components/FeatureCallout";
import { KineticHeadline } from "../components/KineticHeadline";
import { SceneChrome } from "../components/SceneChrome";
import { FOOTAGE_ASSETS } from "../config/assets";
import { fadeIn, fadeOut } from "../motion/primitives";
import { COLORS, EASING } from "../theme/tokens";

const CanvasFootage: React.FC<{ width: number; height: number; camScale: number }> = ({
  width,
  height,
  camScale,
}) => (
  <div style={{ width, height, position: "relative" }}>
    {/* 0-138f (2.3s): Clean Home + Top Bar */}
    <Sequence durationInFrames={138} layout="none">
      <DesktopViewport
        src={FOOTAGE_ASSETS.shot01}
        trimBefore={0}
        width={width}
        height={height}
        scale={camScale}
        privacy={{ maskBarWifi: true, maskHomeUser: true }}
      />
    </Sequence>
    {/* 138-378f (4.0s): Launcher opening & typing kitty (2.7s - 6.7s) */}
    <Sequence from={138} durationInFrames={240} layout="none">
      <DesktopViewport
        src={FOOTAGE_ASSETS.shot01}
        trimBefore={162}
        width={width}
        height={height}
        scale={camScale}
        privacy={{ maskBarWifi: true, maskHomeUser: true }}
      />
    </Sequence>
    {/* 378-540f (2.7s): Native Kitty launching with Arch Fastfetch + tiling (7.4s - 10.1s) */}
    <Sequence from={378} durationInFrames={162} layout="none">
      <DesktopViewport
        src={FOOTAGE_ASSETS.shot01}
        trimBefore={444}
        width={width}
        height={height}
        scale={camScale}
        privacy={{ maskBarWifi: true, maskHomeUser: false, maskFastfetchFull: true }}
      />
    </Sequence>
  </div>
);

export const Scene02Canvas: React.FC<{ isVertical?: boolean }> = ({
  isVertical = false,
}) => {
  const frame = useCurrentFrame();

  const camScale = interpolate(frame, [0, 540], [1.0, 1.055], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASING.standard,
  });

  const slideInY = interpolate(frame, [0, 26], [28, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASING.emphasizedDecel,
  });

  const entry = fadeIn(frame, 0, 18);
  const exit = fadeOut(frame, 516, 24);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: COLORS.canvasEverblush,
        opacity: entry * exit,
        translate: `0px ${slideInY}px`,
      }}
    >
      <DotMatrixGrid spacing={40} dotOpacity={0.16} showLiveDot={false} />
      <SceneChrome index="01" label="THE CANVAS" isVertical={isVertical} />

      {isVertical ? (
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            height: "100%",
            padding: "118px 36px 96px",
            justifyContent: "space-between",
          }}
        >
          <div>
            <KineticHeadline
              eyebrow="HYPRLAND · QUICKSHELL"
              lines={["A desktop", "designed differently."]}
              startFrame={16}
              fontSize={58}
            />
            <div style={{ marginTop: 20 }}>
              <BeatRule width={120} startFrame={28} />
            </div>
          </div>

          <CanvasFootage width={1008} height={567} camScale={camScale} />

          <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
            <FeatureCallout label="Home & Top Bar" startFrame={24} active={frame < 150} />
            <FeatureCallout label="Launcher" startFrame={38} active={frame >= 150 && frame < 390} />
            <FeatureCallout label="Kitty" startFrame={52} active={frame >= 390} />
          </div>
        </div>
      ) : (
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            height: "100%",
            padding: "0 56px",
            gap: 44,
          }}
        >
          <div style={{ width: 460, flexShrink: 0 }}>
            <KineticHeadline
              eyebrow="HYPRLAND · QUICKSHELL"
              lines={["A desktop", "designed", "differently."]}
              startFrame={16}
              fontSize={64}
            />
            <div style={{ marginTop: 24, marginBottom: 28 }}>
              <BeatRule width={130} startFrame={30} />
            </div>
            <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
              <FeatureCallout label="Home & Top Bar" startFrame={24} active={frame < 150} />
              <FeatureCallout label="Launcher" startFrame={38} active={frame >= 150 && frame < 390} />
              <FeatureCallout label="Kitty" startFrame={52} active={frame >= 390} />
            </div>
          </div>

          <CanvasFootage width={1260} height={709} camScale={camScale} />
        </div>
      )}
    </AbsoluteFill>
  );
};
