import React from "react";
import { Audio } from "@remotion/media";
import {
  AbsoluteFill,
  Img,
  Sequence,
  interpolate,
  staticFile,
  useCurrentFrame,
} from "remotion";
import { BeatRule } from "./components/BeatRule";
import { DesktopViewport } from "./components/DesktopViewport";
import { DotMatrixGrid } from "./components/DotMatrixGrid";
import { FeatureCallout } from "./components/FeatureCallout";
import { KineticHeadline } from "./components/KineticHeadline";
import { SceneChrome } from "./components/SceneChrome";
import { AUDIO_ASSETS, BRAND_ASSETS, FOOTAGE_ASSETS } from "./config/assets";
import { useBundledFonts } from "./theme/fonts";
import { COLORS, EASING, FONTS } from "./theme/tokens";

const POC_VO = {
  vo01: staticFile("assets/audio/vo-samples/poc/poc-vo-01.wav"),
  vo02: staticFile("assets/audio/vo-samples/poc/poc-vo-02.wav"),
  vo03: staticFile("assets/audio/vo-samples/poc/poc-vo-03.wav"),
  subImpact: staticFile("assets/sfx/sub-impact.wav"),
  riserSweep: staticFile("assets/sfx/riser-sweep.wav"),
};

const PoCAudioMix: React.FC = () => {
  const frame = useCurrentFrame();

  // Sidechain-style ducking during active narration phrases:
  // VO1: 42..235f, VO2: 408..646f, VO3: 948..1157f
  const duck1 = interpolate(frame, [30, 46, 230, 255], [1, 0.4, 0.4, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const duck2 = interpolate(frame, [396, 412, 640, 668], [1, 0.4, 0.4, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const duck3 = interpolate(frame, [936, 952, 1152, 1180], [1, 0.4, 0.4, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const masterFade = interpolate(frame, [0, 18, 1440, 1500], [0, 0.8, 0.8, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const musicVol = masterFade * Math.min(duck1, duck2, duck3);

  return (
    <>
      <Audio src={AUDIO_ASSETS.launchSoundtrack} volume={musicVol} />
      {/* Narration */}
      <Sequence from={42} durationInFrames={200}>
        <Audio src={POC_VO.vo01} volume={0.95} />
      </Sequence>
      <Sequence from={408} durationInFrames={245}>
        <Audio src={POC_VO.vo02} volume={0.95} />
      </Sequence>
      <Sequence from={948} durationInFrames={215}>
        <Audio src={POC_VO.vo03} volume={0.95} />
      </Sequence>
      {/* Cinematic Impacts, Riser & Tactile SFX */}
      <Sequence from={282} durationInFrames={78}>
        <Audio src={POC_VO.riserSweep} volume={0.45} />
      </Sequence>
      <Sequence from={360} durationInFrames={84}>
        <Audio src={POC_VO.subImpact} volume={0.68} />
      </Sequence>
      <Sequence from={498} durationInFrames={15}>
        <Audio src={AUDIO_ASSETS.sfxClick} volume={0.3} />
      </Sequence>
      <Sequence from={894} durationInFrames={30}>
        <Audio src={AUDIO_ASSETS.sfxWhoosh} volume={0.36} />
      </Sequence>
      <Sequence from={900} durationInFrames={84}>
        <Audio src={POC_VO.subImpact} volume={0.62} />
      </Sequence>
    </>
  );
};

const PoCScene01Hook: React.FC = () => {
  const frame = useCurrentFrame();

  // Phase A (0-235f): Question hook
  const hookOpacity = interpolate(frame, [20, 42, 220, 240], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const hookScale = interpolate(frame, [20, 240], [0.97, 1.03], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASING.standard,
  });

  // Phase B (240-360f): Bracketed BLUG emblem snap + punch-in before 360f drop
  const logoOpacity = interpolate(frame, [242, 260], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASING.emphasizedDecel,
  });
  const logoScale = interpolate(frame, [242, 290, 345, 360], [1.22, 1.0, 1.0, 1.18], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASING.emphasizedDecel,
  });
  const exitWipe = interpolate(frame, [344, 360], [0, 100], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASING.emphasizedAccel,
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: COLORS.canvasDark,
        justifyContent: "center",
        alignItems: "center",
        clipPath: `inset(0 0 ${exitWipe}% 0)`,
      }}
    >
      <DotMatrixGrid spacing={32} dotOpacity={0.28} liveDotX="50%" liveDotY="22%" />

      {/* Question Hook */}
      <div
        style={{
          position: "absolute",
          opacity: hookOpacity,
          scale: hookScale,
          textAlign: "center",
          padding: "0 140px",
        }}
      >
        <div
          style={{
            fontFamily: FONTS.mono,
            fontSize: 16,
            letterSpacing: "0.24em",
            color: COLORS.accent,
            marginBottom: 22,
          }}
        >
          BATAM LINUX USER GROUP
        </div>
        <div
          style={{
            fontFamily: FONTS.headline,
            fontWeight: 600,
            fontSize: 64,
            lineHeight: 1.12,
            letterSpacing: "-0.02em",
            color: COLORS.fgBright,
          }}
        >
          What if your desktop
          <br />
          <span style={{ color: COLORS.muted }}>could be more than just a desktop?</span>
        </div>
      </div>

      {/* Emblem Snap */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 22,
          opacity: logoOpacity,
          scale: logoScale,
        }}
      >
        <div style={{ width: 136, height: 136, filter: "invert(1) brightness(1.08)" }}>
          <Img
            src={BRAND_ASSETS.blugLogoSvg}
            style={{ width: "100%", height: "100%", objectFit: "contain" }}
          />
        </div>
        <BeatRule width={160} startFrame={256} duration={18} />
        <div
          style={{
            fontFamily: FONTS.dot,
            fontWeight: 700,
            fontSize: 22,
            letterSpacing: "0.28em",
            color: COLORS.fgBright,
          }}
        >
          INTRODUCING
        </div>
      </div>
    </AbsoluteFill>
  );
};

const PoCScene02Meet: React.FC = () => {
  const frame = useCurrentFrame();

  // Directional mask reveal on beat
  const revealInset = interpolate(frame, [0, 22], [100, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASING.emphasizedDecel,
  });

  // Dynamic punch-in when Launcher opens (138f) and Kitty launches (378f)
  const camScale = interpolate(
    frame,
    [0, 36, 138, 165, 360, 378, 410, 540],
    [1.08, 1.0, 1.0, 1.07, 1.04, 1.04, 1.09, 1.02],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: EASING.emphasizedDecel },
  );

  // Subtle directional blur only during fast punch-in / scene exit
  const motionBlur =
    frame < 12
      ? interpolate(frame, [0, 12], [4, 0])
      : frame > 528
        ? interpolate(frame, [528, 540], [0, 5])
        : 0;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: COLORS.canvasEverblush,
        clipPath: `inset(${revealInset}% 0 0 0)`,
        filter: motionBlur > 0.1 ? `blur(${motionBlur.toFixed(1)}px)` : undefined,
      }}
    >
      <DotMatrixGrid spacing={38} dotOpacity={0.14} showLiveDot={false} />
      <SceneChrome index="01" label="MEET BLUGRICING" />

      {/* Near-full-bleed 88% viewport framing */}
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          height: "100%",
          paddingTop: 28,
        }}
      >
        <div style={{ width: 1640, height: 922, position: "relative" }}>
          <Sequence durationInFrames={138} layout="none">
            <DesktopViewport
              src={FOOTAGE_ASSETS.shot01}
              trimBefore={0}
              width={1640}
              height={922}
              scale={camScale}
              privacy={{ maskBarWifi: true, maskHomeUser: true }}
            />
          </Sequence>
          <Sequence from={138} durationInFrames={240} layout="none">
            <DesktopViewport
              src={FOOTAGE_ASSETS.shot01}
              trimBefore={162}
              width={1640}
              height={922}
              scale={camScale}
              privacy={{ maskBarWifi: true, maskHomeUser: true }}
            />
          </Sequence>
          <Sequence from={378} durationInFrames={162} layout="none">
            <DesktopViewport
              src={FOOTAGE_ASSETS.shot01}
              trimBefore={444}
              width={1640}
              height={922}
              scale={camScale}
              privacy={{ maskBarWifi: true, maskHomeUser: false, maskFastfetchFull: true }}
            />
          </Sequence>

          {/* Editorial scrim & floating kinetic headline */}
          <div
            style={{
              position: "absolute",
              left: 0,
              right: 0,
              bottom: 0,
              height: 260,
              background:
                "linear-gradient(180deg, rgba(16,19,25,0) 0%, rgba(16,19,25,0.88) 72%, rgba(16,19,25,0.96) 100%)",
              pointerEvents: "none",
            }}
          />
          <div
            style={{
              position: "absolute",
              left: 48,
              bottom: 40,
              right: 48,
              display: "flex",
              justifyContent: "space-between",
              alignItems: "flex-end",
            }}
          >
            <KineticHeadline
              eyebrow="BUILT AROUND YOU"
              lines={["Meet BLUGRicing."]}
              startFrame={42}
              fontSize={64}
            />
            <div style={{ display: "flex", gap: 10 }}>
              <FeatureCallout label="Home & Bar" startFrame={20} active={frame < 150} />
              <FeatureCallout label="Launcher" startFrame={32} active={frame >= 150 && frame < 390} />
              <FeatureCallout label="Native Kitty" startFrame={44} active={frame >= 390} />
            </div>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

const PoCScene03Flow: React.FC = () => {
  const frame = useCurrentFrame();

  const camScale = interpolate(frame, [0, 48, 240, 290, 600], [1.1, 1.01, 1.01, 1.06, 1.0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASING.emphasizedDecel,
  });
  const rotateY = interpolate(frame, [0, 240, 600], [-4.5, 2.5, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASING.standard,
  });

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.canvasDark }}>
      <DotMatrixGrid spacing={34} dotOpacity={0.18} liveDotX="88%" liveDotY="14%" />
      <SceneChrome index="02" label="DESIGNED TO FLOW" />

      <div
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          height: "100%",
          paddingTop: 28,
        }}
      >
        <div style={{ width: 1640, height: 922, position: "relative" }}>
          <Sequence durationInFrames={240} layout="none">
            <DesktopViewport
              src={FOOTAGE_ASSETS.shot02}
              trimBefore={24}
              width={1640}
              height={922}
              scale={camScale}
              rotateY={rotateY}
              privacy={{
                maskBarWifi: true,
                maskHomeUser: false,
                maskFastfetchLeft: true,
                maskFastfetchRight: true,
              }}
            />
          </Sequence>
          <Sequence from={240} durationInFrames={360} layout="none">
            <DesktopViewport
              src={FOOTAGE_ASSETS.shot02}
              trimBefore={312}
              width={1640}
              height={922}
              scale={camScale}
              rotateY={rotateY}
              privacy={{
                maskBarWifi: true,
                maskHomeUser: false,
                maskFastfetchLeft: true,
                maskFastfetchRight: true,
              }}
            />
          </Sequence>

          <div
            style={{
              position: "absolute",
              left: 0,
              right: 0,
              bottom: 0,
              height: 240,
              background:
                "linear-gradient(180deg, rgba(16,19,25,0) 0%, rgba(16,19,25,0.88) 72%, rgba(16,19,25,0.96) 100%)",
              pointerEvents: "none",
            }}
          />
          <div
            style={{
              position: "absolute",
              left: 48,
              bottom: 40,
              right: 48,
              display: "flex",
              justifyContent: "space-between",
              alignItems: "flex-end",
            }}
          >
            <KineticHeadline
              eyebrow="EVERY MOVEMENT · EVERY TRANSITION"
              lines={["Designed to flow."]}
              startFrame={42}
              fontSize={62}
            />
            <div style={{ display: "flex", gap: 10 }}>
              <FeatureCallout label="Dwindle Tiling" startFrame={20} active={frame < 120} />
              <FeatureCallout label="Floating Toggle" startFrame={32} active={frame >= 120 && frame < 240} />
              <FeatureCallout label="Slidevert Workspaces" startFrame={44} active={frame >= 240} />
            </div>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

export const BLUGRicingPoC: React.FC = () => {
  useBundledFonts();

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.canvasDark }}>
      <PoCAudioMix />
      <Sequence durationInFrames={360}>
        <PoCScene01Hook />
      </Sequence>
      <Sequence from={360} durationInFrames={540}>
        <PoCScene02Meet />
      </Sequence>
      <Sequence from={900} durationInFrames={600}>
        <PoCScene03Flow />
      </Sequence>
    </AbsoluteFill>
  );
};
