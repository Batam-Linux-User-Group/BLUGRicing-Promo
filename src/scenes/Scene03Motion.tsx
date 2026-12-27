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

const MotionFootage: React.FC<{
  width: number;
  height: number;
  camScale: number;
  rotateY: number;
}> = ({ width, height, camScale, rotateY }) => (
  <div style={{ width, height, position: "relative" }}>
    {/* 0-240f (4.0s): 2 tiled native Kitty windows + floating toggle (0.4s - 4.4s of shot-02-v3) */}
    <Sequence durationInFrames={240} layout="none">
      <DesktopViewport
        src={FOOTAGE_ASSETS.shot02}
        trimBefore={24}
        width={width}
        height={height}
        scale={camScale}
        rotateY={rotateY}
        privacy={{ maskBarWifi: true, maskHomeUser: false, maskFastfetchLeft: true, maskFastfetchRight: true }}
      />
    </Sequence>
    {/* 240-660f (7.0s): Smooth slidevert workspace transitions 8 -> 10 -> 9 (5.2s - 12.2s) */}
    <Sequence from={240} durationInFrames={420} layout="none">
      <DesktopViewport
        src={FOOTAGE_ASSETS.shot02}
        trimBefore={312}
        width={width}
        height={height}
        scale={camScale}
        rotateY={rotateY}
        privacy={{ maskBarWifi: true, maskHomeUser: false, maskFastfetchLeft: true, maskFastfetchRight: true }}
      />
    </Sequence>
  </div>
);

export const Scene03Motion: React.FC<{ isVertical?: boolean }> = ({
  isVertical = false,
}) => {
  const frame = useCurrentFrame();

  const camScale = interpolate(frame, [0, 660], [1.05, 1.0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASING.emphasizedDecel,
  });
  const rotateY = interpolate(frame, [0, 660], [-3.0, 2.5], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASING.standard,
  });

  const entry = fadeIn(frame, 0, 16);
  const exit = fadeOut(frame, 636, 24);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: COLORS.canvasDark,
        opacity: entry * exit,
      }}
    >
      <DotMatrixGrid spacing={36} dotOpacity={0.18} liveDotX="88%" liveDotY="14%" />
      <SceneChrome index="02" label="FLUID MOTION" isVertical={isVertical} />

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
              eyebrow="WORKSPACES · TILING"
              lines={["Every movement.", "Every detail."]}
              startFrame={14}
              fontSize={58}
            />
            <div style={{ marginTop: 20 }}>
              <BeatRule width={120} startFrame={26} />
            </div>
          </div>

          <MotionFootage
            width={1008}
            height={567}
            camScale={camScale}
            rotateY={rotateY * 0.5}
          />

          <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
            <FeatureCallout label="Dwindle Tiling" startFrame={24} active={frame < 120} />
            <FeatureCallout label="Floating Toggle" startFrame={38} active={frame >= 120 && frame < 240} />
            <FeatureCallout label="Slidevert Workspaces" startFrame={52} active={frame >= 240} />
          </div>
        </div>
      ) : (
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            height: "100%",
            padding: "56px 72px 28px",
            gap: 20,
          }}
        >
          <div
            style={{
              width: "100%",
              maxWidth: 1520,
              display: "flex",
              justifyContent: "space-between",
              alignItems: "flex-end",
            }}
          >
            <KineticHeadline
              eyebrow="WORKSPACES · TILING"
              lines={["Every movement. Every detail."]}
              startFrame={14}
              fontSize={56}
            />
            <div style={{ display: "flex", gap: 12 }}>
              <FeatureCallout label="Dwindle Tiling" startFrame={24} active={frame < 120} />
              <FeatureCallout label="Floating Toggle" startFrame={38} active={frame >= 120 && frame < 240} />
              <FeatureCallout label="Slidevert Workspaces" startFrame={52} active={frame >= 240} />
            </div>
          </div>

          <MotionFootage
            width={1520}
            height={855}
            camScale={camScale}
            rotateY={rotateY}
          />
        </div>
      )}
    </AbsoluteFill>
  );
};
