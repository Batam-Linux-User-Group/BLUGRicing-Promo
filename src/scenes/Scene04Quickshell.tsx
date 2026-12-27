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

const QuickshellFootage: React.FC<{ width: number; height: number; camScale: number }> = ({
  width,
  height,
  camScale,
}) => (
  <div style={{ width, height, position: "relative" }}>
    {/* 0-120f (2.0s): Quick Settings (6.8s = 408f @ 0.45x -> 54 source frames) */}
    <Sequence  durationInFrames={120} layout="none">
      <DesktopViewport
        src={FOOTAGE_ASSETS.shot03}
        trimBefore={406}
        playbackRate={0.45}
        width={width}
        height={height}
        scale={camScale}
        privacy={{ maskBarWifi: true, maskHomeUser: true, maskQuickNotif: true }}
      />
    </Sequence>
    {/* 120-320f (3.33s): KeyHelp overlay (8.8s - 12.1s = 528f @ 1.0x) */}
    <Sequence from={120} durationInFrames={200} layout="none">
      <DesktopViewport
        src={FOOTAGE_ASSETS.shot03}
        trimBefore={528}
        width={width}
        height={height}
        scale={camScale}
        privacy={{ maskBarWifi: true, maskHomeUser: true }}
      />
    </Sequence>
    {/* 320-520f (3.33s): Charms picker (15.1s - 18.4s = 906f @ 1.0x) */}
    <Sequence from={320} durationInFrames={200} layout="none">
      <DesktopViewport
        src={FOOTAGE_ASSETS.shot03}
        trimBefore={906}
        width={width}
        height={height}
        scale={camScale}
        privacy={{ maskBarWifi: true, maskHomeUser: true }}
      />
    </Sequence>
    {/* 520-720f (3.33s): Shot dot-matrix loupe (20.1s - 23.4s = 1206f @ 1.0x) */}
    <Sequence from={520} durationInFrames={200} layout="none">
      <DesktopViewport
        src={FOOTAGE_ASSETS.shot03}
        trimBefore={1206}
        width={width}
        height={height}
        scale={camScale}
        privacy={{ maskBarWifi: true, maskHomeUser: true }}
      />
    </Sequence>
  </div>
);

export const Scene04Quickshell: React.FC<{ isVertical?: boolean }> = ({
  isVertical = false,
}) => {
  const frame = useCurrentFrame();

  const camScale = interpolate(frame, [0, 720], [1.0, 1.05], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASING.standard,
  });

  const entry = fadeIn(frame, 0, 16);
  const exit = fadeOut(frame, 696, 24);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: COLORS.canvasEverblush,
        opacity: entry * exit,
      }}
    >
      <DotMatrixGrid spacing={34} dotOpacity={0.16} liveDotX="10%" liveDotY="86%" />
      <SceneChrome index="03" label="QUICKSHELL" isVertical={isVertical} />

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
              eyebrow="SHELL MODULES"
              lines={["Control at", "your fingertips."]}
              startFrame={14}
              fontSize={58}
            />
            <div style={{ marginTop: 20 }}>
              <BeatRule width={120} startFrame={26} />
            </div>
          </div>

          <QuickshellFootage width={1008} height={567} camScale={camScale} />

          <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
            <FeatureCallout label="Quick" startFrame={20} active={frame < 120} />
            <FeatureCallout label="KeyHelp" startFrame={32} active={frame >= 120 && frame < 320} />
            <FeatureCallout label="Charms" startFrame={44} active={frame >= 320 && frame < 520} />
            <FeatureCallout label="Shot" startFrame={56} active={frame >= 520} />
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
          <QuickshellFootage width={1260} height={709} camScale={camScale} />

          <div style={{ width: 460, flexShrink: 0 }}>
            <KineticHeadline
              eyebrow="SHELL MODULES"
              lines={["Control at", "your", "fingertips."]}
              startFrame={14}
              fontSize={64}
            />
            <div style={{ marginTop: 24, marginBottom: 28 }}>
              <BeatRule width={130} startFrame={28} />
            </div>
            <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
              <FeatureCallout label="Quick" startFrame={20} active={frame < 120} />
              <FeatureCallout label="KeyHelp" startFrame={32} active={frame >= 120 && frame < 320} />
              <FeatureCallout label="Charms" startFrame={44} active={frame >= 320 && frame < 520} />
              <FeatureCallout label="Shot" startFrame={56} active={frame >= 520} />
            </div>
          </div>
        </div>
      )}
    </AbsoluteFill>
  );
};
