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

const CustomizationFootage: React.FC<{ width: number; height: number; camScale: number }> = ({
  width,
  height,
  camScale,
}) => (
  <div style={{ width, height, position: "relative" }}>
    {/* 0-240f (4.0s): Prefs cycling HOME -> DECK -> BAR -> LOOK (2.5s - 6.5s = 150f @ 1.0x) */}
    <Sequence  durationInFrames={240} layout="none">
      <DesktopViewport
        src={FOOTAGE_ASSETS.shot04}
        trimBefore={150}
        width={width}
        height={height}
        scale={camScale}
        privacy={{ maskBarWifi: true, maskHomeUser: false, maskPrefsLookUser: true }}
      />
    </Sequence>
    {/* 240-720f (8.0s): Walls.qml populated 01/04 -> 04/04 (11.2s - 19.2s = 672f @ 1.0x) */}
    <Sequence from={240} durationInFrames={480} layout="none">
      <DesktopViewport
        src={FOOTAGE_ASSETS.shot04}
        trimBefore={672}
        width={width}
        height={height}
        scale={camScale}
        privacy={{ maskBarWifi: true, maskHomeUser: false }}
      />
    </Sequence>
  </div>
);

export const Scene05Customization: React.FC<{ isVertical?: boolean }> = ({
  isVertical = false,
}) => {
  const frame = useCurrentFrame();

  const camScale = interpolate(frame, [0, 720], [1.035, 1.0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASING.emphasizedDecel,
  });

  const entry = fadeIn(frame, 0, 16);
  const exit = fadeOut(frame, 696, 24);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: COLORS.canvasDark,
        opacity: entry * exit,
      }}
    >
      <DotMatrixGrid spacing={38} dotOpacity={0.2} liveDotX="14%" liveDotY="16%" />
      <SceneChrome index="04" label="YOUR RULES" isVertical={isVertical} />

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
              eyebrow="PREFERENCES · WALLPAPER"
              lines={["Make it yours."]}
              startFrame={14}
              fontSize={64}
            />
            <div style={{ marginTop: 20 }}>
              <BeatRule width={120} startFrame={26} />
            </div>
          </div>

          <CustomizationFootage width={1008} height={567} camScale={camScale} />

          <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
            <FeatureCallout label="Prefs Interface" startFrame={24} active={frame < 240} />
            <FeatureCallout label="Wallpaper Picker" startFrame={40} active={frame >= 240} />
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
              eyebrow="PREFERENCES · WALLPAPER"
              lines={["Make it yours."]}
              startFrame={14}
              fontSize={60}
            />
            <div style={{ display: "flex", gap: 12 }}>
              <FeatureCallout label="Prefs Interface" startFrame={24} active={frame < 240} />
              <FeatureCallout label="Wallpaper Picker" startFrame={40} active={frame >= 240} />
            </div>
          </div>

          <CustomizationFootage width={1520} height={855} camScale={camScale} />
        </div>
      )}
    </AbsoluteFill>
  );
};
