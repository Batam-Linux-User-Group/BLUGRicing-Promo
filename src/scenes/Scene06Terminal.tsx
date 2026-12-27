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

const TerminalFootage: React.FC<{ width: number; height: number; camScale: number }> = ({
  width,
  height,
  camScale,
}) => (
  <div style={{ width, height, position: "relative" }}>
    {/* 0-150f (2.5s): Full-screen native Kitty + Arch Fastfetch + Starship (0.5s - 3.0s) */}
    <Sequence durationInFrames={150} layout="none">
      <DesktopViewport
        src={FOOTAGE_ASSETS.shot05}
        trimBefore={30}
        width={width}
        height={height}
        scale={camScale}
        privacy={{ maskBarWifi: true, maskHomeUser: false, maskFastfetchFull: true }}
      />
    </Sequence>
    {/* 150-390f (4.0s): Yazi + native Kitty Fastfetch (5.5s - 9.5s) */}
    <Sequence from={150} durationInFrames={240} layout="none">
      <DesktopViewport
        src={FOOTAGE_ASSETS.shot05}
        trimBefore={330}
        width={width}
        height={height}
        scale={camScale}
        privacy={{ maskBarWifi: true, maskHomeUser: false, maskYaziPrompt: true, maskFastfetchRight: true }}
      />
    </Sequence>
    {/* 390-720f (5.5s): 3-pane Yazi + Neovim + native Kitty Fastfetch (9.3s - 14.8s) */}
    <Sequence from={390} durationInFrames={330} layout="none">
      <DesktopViewport
        src={FOOTAGE_ASSETS.shot05}
        trimBefore={558}
        width={width}
        height={height}
        scale={camScale}
        privacy={{ maskBarWifi: true, maskHomeUser: false, maskYaziPrompt: true, maskFastfetchRight: true }}
      />
    </Sequence>
  </div>
);

export const Scene06Terminal: React.FC<{ isVertical?: boolean }> = ({
  isVertical = false,
}) => {
  const frame = useCurrentFrame();

  const camScale = interpolate(frame, [0, 720], [1.0, 1.055], {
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
      <DotMatrixGrid spacing={34} dotOpacity={0.18} liveDotX="90%" liveDotY="82%" />
      <SceneChrome index="05" label="TERMINAL CRAFT" isVertical={isVertical} />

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
              eyebrow="CLI · WORKFLOW"
              lines={["Built for those", "who love control."]}
              startFrame={14}
              fontSize={58}
            />
            <div style={{ marginTop: 20 }}>
              <BeatRule width={120} startFrame={26} />
            </div>
          </div>

          <TerminalFootage width={1008} height={567} camScale={camScale} />

          <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
            <FeatureCallout label="Kitty & Fastfetch" startFrame={24} active={frame < 180} />
            <FeatureCallout label="Yazi" startFrame={38} active={frame >= 180 && frame < 450} />
            <FeatureCallout label="Neovim" startFrame={52} active={frame >= 450} />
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
              eyebrow="CLI · WORKFLOW"
              lines={["Built for those", "who love", "control."]}
              startFrame={14}
              fontSize={62}
            />
            <div style={{ marginTop: 24, marginBottom: 28 }}>
              <BeatRule width={130} startFrame={28} />
            </div>
            <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
              <FeatureCallout label="Kitty & Fastfetch" startFrame={24} active={frame < 180} />
              <FeatureCallout label="Yazi" startFrame={38} active={frame >= 180 && frame < 450} />
              <FeatureCallout label="Neovim" startFrame={52} active={frame >= 450} />
            </div>
          </div>

          <TerminalFootage width={1260} height={709} camScale={camScale} />
        </div>
      )}
    </AbsoluteFill>
  );
};
