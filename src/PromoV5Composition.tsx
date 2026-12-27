import React from "react";
import { Audio } from "@remotion/media";
import {
  AbsoluteFill,
  Img,
  Sequence,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { BeatRule } from "./components/BeatRule";
import { DesktopViewport } from "./components/DesktopViewport";
import { DotMatrixGrid } from "./components/DotMatrixGrid";
import { FeatureCallout } from "./components/FeatureCallout";
import { KineticHeadline } from "./components/KineticHeadline";
import { SceneChrome } from "./components/SceneChrome";
import { AUDIO_ASSETS, BRAND_ASSETS, FOOTAGE_ASSETS } from "./config/assets";
import { SCENES } from "./config/timeline";
import { fadeOut } from "./motion/primitives";
import { useBundledFonts } from "./theme/fonts";
import { COLORS, EASING, FONTS } from "./theme/tokens";

const V5_AUDIO = {
  vo01: staticFile("assets/audio/vo-v5/vo-01.wav"),
  vo02: staticFile("assets/audio/vo-v5/vo-02.wav"),
  vo03: staticFile("assets/audio/vo-v5/vo-03.wav"),
  vo04: staticFile("assets/audio/vo-v5/vo-04.wav"),
  vo05: staticFile("assets/audio/vo-v5/vo-05.wav"),
  vo06: staticFile("assets/audio/vo-v5/vo-06.wav"),
  vo07: staticFile("assets/audio/vo-v5/vo-07.wav"),
  subImpact: staticFile("assets/sfx/sub-impact.wav"),
  riserSweep: staticFile("assets/sfx/riser-sweep.wav"),
};

// Exact VO windows (in 60 FPS frames) for sidechain-style music ducking
const VO_WINDOWS: Array<[number, number]> = [
  [28, 195], // vo-01 (2.69s)
  [405, 625], // vo-02 (3.52s)
  [945, 1135], // vo-03 (3.03s)
  [1608, 1755], // vo-04 (2.28s)
  [2330, 2465], // vo-05 (2.09s)
  [3048, 3202], // vo-06 (2.41s)
  [3790, 3942], // vo-07 (2.37s)
];

const V5AudioMix: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  let duck = 1;
  for (const [start, end] of VO_WINDOWS) {
    const d = interpolate(frame, [start - 14, start + 4, end - 4, end + 22], [1, 0.42, 0.42, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
    duck = Math.min(duck, d);
  }

  const masterEnv = interpolate(
    frame,
    [0, 15, durationInFrames - 30, durationInFrames],
    [0, 0.76, 0.76, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  return (
    <>
      <Audio src={AUDIO_ASSETS.launchSoundtrack} volume={masterEnv * duck} />

      {/* 7 am_adam Narration Segments */}
      <Sequence from={28} durationInFrames={175}>
        <Audio src={V5_AUDIO.vo01} volume={0.85} />
      </Sequence>
      <Sequence from={405} durationInFrames={225}>
        <Audio src={V5_AUDIO.vo02} volume={0.85} />
      </Sequence>
      <Sequence from={945} durationInFrames={195}>
        <Audio src={V5_AUDIO.vo03} volume={0.85} />
      </Sequence>
      <Sequence from={1608} durationInFrames={150}>
        <Audio src={V5_AUDIO.vo04} volume={0.85} />
      </Sequence>
      <Sequence from={2330} durationInFrames={140}>
        <Audio src={V5_AUDIO.vo05} volume={0.85} />
      </Sequence>
      <Sequence from={3048} durationInFrames={160}>
        <Audio src={V5_AUDIO.vo06} volume={0.85} />
      </Sequence>
      <Sequence from={3790} durationInFrames={155}>
        <Audio src={V5_AUDIO.vo07} volume={0.85} />
      </Sequence>

      {/* Cinematic Risers, Sub-Impacts & Beat-Synced UI SFX */}
      <Sequence from={282} durationInFrames={78}>
        <Audio src={V5_AUDIO.riserSweep} volume={0.4} />
      </Sequence>
      <Sequence from={360} durationInFrames={84}>
        <Audio src={V5_AUDIO.subImpact} volume={0.52} />
      </Sequence>
      <Sequence from={498} durationInFrames={15}>
        <Audio src={AUDIO_ASSETS.sfxClick} volume={0.24} />
      </Sequence>
      <Sequence from={894} durationInFrames={30}>
        <Audio src={AUDIO_ASSETS.sfxWhoosh} volume={0.28} />
      </Sequence>
      <Sequence from={900} durationInFrames={84}>
        <Audio src={V5_AUDIO.subImpact} volume={0.48} />
      </Sequence>
      <Sequence from={1554} durationInFrames={30}>
        <Audio src={AUDIO_ASSETS.sfxWhoosh} volume={0.26} />
      </Sequence>
      <Sequence from={2274} durationInFrames={30}>
        <Audio src={AUDIO_ASSETS.sfxWhoosh} volume={0.26} />
      </Sequence>
      <Sequence from={2922} durationInFrames={78}>
        <Audio src={V5_AUDIO.riserSweep} volume={0.38} />
      </Sequence>
      <Sequence from={3000} durationInFrames={84}>
        <Audio src={V5_AUDIO.subImpact} volume={0.52} />
      </Sequence>
      <Sequence from={3714} durationInFrames={30}>
        <Audio src={AUDIO_ASSETS.sfxWhoosh} volume={0.26} />
      </Sequence>
      <Sequence from={3720} durationInFrames={84}>
        <Audio src={V5_AUDIO.subImpact} volume={0.54} />
      </Sequence>
      <Sequence from={3772} durationInFrames={15}>
        <Audio src={AUDIO_ASSETS.sfxClick} volume={0.25} />
      </Sequence>
    </>
  );
};

interface ShowcaseFrameProps {
  isVertical: boolean;
  index: string;
  label: string;
  eyebrow: string;
  headlineLines: string[];
  headlineStart?: number;
  bgColor: string;
  clipWipeIn?: boolean;
  callouts: Array<{ label: string; startFrame: number; active: boolean }>;
  children: (dims: { width: number; height: number }) => React.ReactNode;
}

const ShowcaseStage: React.FC<ShowcaseFrameProps> = ({
  isVertical,
  index,
  label,
  eyebrow,
  headlineLines,
  headlineStart = 36,
  bgColor,
  clipWipeIn = false,
  callouts,
  children,
}) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  const revealInset = clipWipeIn
    ? interpolate(frame, [0, 20], [100, 0], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: EASING.emphasizedDecel,
      })
    : 0;

  const entryOpacity = clipWipeIn
    ? 1
    : interpolate(frame, [0, 12], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const exitOpacity = fadeOut(frame, durationInFrames - 18, 18);

  const blurPx =
    clipWipeIn && frame < 10
      ? interpolate(frame, [0, 10], [4, 0])
      : frame > durationInFrames - 10
        ? interpolate(frame, [durationInFrames - 10, durationInFrames], [0, 4])
        : 0;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: bgColor,
        clipPath: clipWipeIn ? `inset(${revealInset}% 0 0 0)` : undefined,
        opacity: entryOpacity * exitOpacity,
        filter: blurPx > 0.1 ? `blur(${blurPx.toFixed(1)}px)` : undefined,
      }}
    >
      <DotMatrixGrid spacing={36} dotOpacity={0.15} showLiveDot={false} />
      <SceneChrome index={index} label={label} isVertical={isVertical} />

      {isVertical ? (
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            height: "100%",
            padding: "112px 30px 92px",
            justifyContent: "space-between",
          }}
        >
          <div style={{ padding: "0 12px" }}>
            <KineticHeadline
              eyebrow={eyebrow}
              lines={headlineLines}
              startFrame={headlineStart}
              fontSize={58}
            />
            <div style={{ marginTop: 18 }}>
              <BeatRule width={120} startFrame={headlineStart + 10} />
            </div>
          </div>

          {children({ width: 1020, height: 574 })}

          <div
            style={{
              display: "flex",
              gap: 10,
              flexWrap: "wrap",
              padding: "0 12px",
            }}
          >
            {callouts.map((c) => (
              <FeatureCallout
                key={c.label}
                label={c.label}
                startFrame={c.startFrame}
                active={c.active}
              />
            ))}
          </div>
        </div>
      ) : (
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            height: "100%",
            paddingTop: 26,
          }}
        >
          <div style={{ width: 1640, height: 922, position: "relative" }}>
            {children({ width: 1640, height: 922 })}

            <div
              style={{
                position: "absolute",
                left: 0,
                right: 0,
                bottom: 0,
                height: 250,
                background:
                  "linear-gradient(180deg, rgba(16,19,25,0) 0%, rgba(16,19,25,0.88) 70%, rgba(16,19,25,0.96) 100%)",
                pointerEvents: "none",
              }}
            />
            <div
              style={{
                position: "absolute",
                left: 44,
                bottom: 36,
                right: 44,
                display: "flex",
                justifyContent: "space-between",
                alignItems: "flex-end",
                gap: 24,
              }}
            >
              <KineticHeadline
                eyebrow={eyebrow}
                lines={headlineLines}
                startFrame={headlineStart}
                fontSize={58}
              />
              <div style={{ display: "flex", gap: 10, flexWrap: "wrap", justifyContent: "flex-end" }}>
                {callouts.map((c) => (
                  <FeatureCallout
                    key={c.label}
                    label={c.label}
                    startFrame={c.startFrame}
                    active={c.active}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </AbsoluteFill>
  );
};

const V5Scene01Hook: React.FC<{ isVertical: boolean }> = ({ isVertical }) => {
  const frame = useCurrentFrame();

  // Immediate attention grabber in first 18 frames
  const hookOpacity = interpolate(frame, [4, 22, 200, 220], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const hookScale = interpolate(frame, [4, 220], [0.96, 1.03], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASING.standard,
  });

  const logoOpacity = interpolate(frame, [222, 240], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASING.emphasizedDecel,
  });
  const logoScale = interpolate(frame, [222, 275, 344, 360], [1.22, 1.0, 1.0, 1.16], {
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
      <DotMatrixGrid spacing={32} dotOpacity={0.28} liveDotX="50%" liveDotY="20%" />

      <div
        style={{
          position: "absolute",
          opacity: hookOpacity,
          scale: hookScale,
          textAlign: "center",
          padding: isVertical ? "0 64px" : "0 140px",
        }}
      >
        <div
          style={{
            fontFamily: FONTS.mono,
            fontSize: isVertical ? 14 : 16,
            letterSpacing: "0.24em",
            color: COLORS.accent,
            marginBottom: 20,
          }}
        >
          BATAM LINUX USER GROUP
        </div>
        <div
          style={{
            fontFamily: FONTS.headline,
            fontWeight: 600,
            fontSize: isVertical ? 48 : 66,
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
        <div style={{ width: isVertical ? 148 : 136, height: isVertical ? 148 : 136, filter: "invert(1) brightness(1.08)" }}>
          <Img
            src={BRAND_ASSETS.blugLogoSvg}
            style={{ width: "100%", height: "100%", objectFit: "contain" }}
          />
        </div>
        <BeatRule width={160} startFrame={236} duration={18} />
        <div
          style={{
            fontFamily: FONTS.dot,
            fontWeight: 700,
            fontSize: isVertical ? 20 : 22,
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

const V5Scene02Canvas: React.FC<{ isVertical: boolean }> = ({ isVertical }) => {
  const frame = useCurrentFrame();
  const camScale = interpolate(
    frame,
    [0, 36, 138, 165, 360, 378, 410, 540],
    [1.08, 1.0, 1.0, 1.07, 1.04, 1.04, 1.09, 1.02],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: EASING.emphasizedDecel },
  );

  return (
    <ShowcaseStage
      isVertical={isVertical}
      index="01"
      label="MEET BLUGRICING"
      eyebrow="BUILT AROUND YOU"
      headlineLines={["Meet BLUGRicing."]}
      bgColor={COLORS.canvasEverblush}
      clipWipeIn
      callouts={[
        { label: "Home & Bar", startFrame: 20, active: frame < 150 },
        { label: "Launcher", startFrame: 32, active: frame >= 150 && frame < 390 },
        { label: "Native Kitty", startFrame: 44, active: frame >= 390 },
      ]}
    >
      {({ width, height }) => (
        <div style={{ width, height, position: "relative" }}>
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
      )}
    </ShowcaseStage>
  );
};

const V5Scene03Motion: React.FC<{ isVertical: boolean }> = ({ isVertical }) => {
  const frame = useCurrentFrame();
  const camScale = interpolate(frame, [0, 48, 240, 290, 660], [1.1, 1.01, 1.01, 1.06, 1.0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASING.emphasizedDecel,
  });
  const rotateY = interpolate(frame, [0, 240, 660], [isVertical ? -2.0 : -4.5, isVertical ? 1.5 : 2.5, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASING.standard,
  });

  return (
    <ShowcaseStage
      isVertical={isVertical}
      index="02"
      label="FLUID MOTION"
      eyebrow="EVERY MOVEMENT · EVERY TRANSITION"
      headlineLines={["Designed to flow."]}
      bgColor={COLORS.canvasDark}
      callouts={[
        { label: "Dwindle Tiling", startFrame: 20, active: frame < 120 },
        { label: "Floating Toggle", startFrame: 32, active: frame >= 120 && frame < 240 },
        { label: "Slidevert Workspaces", startFrame: 44, active: frame >= 240 },
      ]}
    >
      {({ width, height }) => (
        <div style={{ width, height, position: "relative" }}>
          <Sequence durationInFrames={240} layout="none">
            <DesktopViewport
              src={FOOTAGE_ASSETS.shot02}
              trimBefore={24}
              width={width}
              height={height}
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
          <Sequence from={240} durationInFrames={420} layout="none">
            <DesktopViewport
              src={FOOTAGE_ASSETS.shot02}
              trimBefore={312}
              width={width}
              height={height}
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
        </div>
      )}
    </ShowcaseStage>
  );
};

const V5Scene04Quickshell: React.FC<{ isVertical: boolean }> = ({ isVertical }) => {
  const frame = useCurrentFrame();
  const camScale = interpolate(
    frame,
    [0, 120, 145, 320, 345, 520, 545, 720],
    [1.04, 1.01, 1.07, 1.02, 1.07, 1.02, 1.08, 1.01],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: EASING.emphasizedDecel },
  );

  return (
    <ShowcaseStage
      isVertical={isVertical}
      index="03"
      label="QUICKSHELL CONTROL"
      eyebrow="EVERYTHING YOU NEED"
      headlineLines={["Right where you need it."]}
      bgColor={COLORS.canvasEverblush}
      clipWipeIn
      callouts={[
        { label: "Quick", startFrame: 20, active: frame < 120 },
        { label: "KeyHelp", startFrame: 30, active: frame >= 120 && frame < 320 },
        { label: "Charms", startFrame: 40, active: frame >= 320 && frame < 520 },
        { label: "Shot", startFrame: 50, active: frame >= 520 },
      ]}
    >
      {({ width, height }) => (
        <div style={{ width, height, position: "relative" }}>
          <Sequence durationInFrames={120} layout="none">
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
      )}
    </ShowcaseStage>
  );
};

const V5Scene05Rules: React.FC<{ isVertical: boolean }> = ({ isVertical }) => {
  const frame = useCurrentFrame();
  const camScale = interpolate(frame, [0, 240, 270, 720], [1.05, 1.01, 1.08, 1.01], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASING.emphasizedDecel,
  });

  return (
    <ShowcaseStage
      isVertical={isVertical}
      index="04"
      label="YOUR FREEDOM"
      eyebrow="YOUR STYLE · YOUR WORKFLOW"
      headlineLines={["Your freedom."]}
      bgColor={COLORS.canvasDark}
      callouts={[
        { label: "Preferences", startFrame: 20, active: frame < 240 },
        { label: "Wallpaper Picker", startFrame: 34, active: frame >= 240 },
      ]}
    >
      {({ width, height }) => (
        <div style={{ width, height, position: "relative" }}>
          <Sequence durationInFrames={240} layout="none">
            <DesktopViewport
              src={FOOTAGE_ASSETS.shot04}
              trimBefore={150}
              width={width}
              height={height}
              scale={camScale}
              privacy={{ maskBarWifi: true, maskHomeUser: false, maskPrefsLookUser: true }}
            />
          </Sequence>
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
      )}
    </ShowcaseStage>
  );
};

const V5Scene06Terminal: React.FC<{ isVertical: boolean }> = ({ isVertical }) => {
  const frame = useCurrentFrame();
  const camScale = interpolate(
    frame,
    [0, 150, 180, 390, 420, 720],
    [1.08, 1.02, 1.09, 1.03, 1.07, 1.01],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: EASING.emphasizedDecel },
  );

  return (
    <ShowcaseStage
      isVertical={isVertical}
      index="05"
      label="TERMINAL CRAFT"
      eyebrow="FROM THE FIRST COMMAND"
      headlineLines={["To your next big idea."]}
      bgColor={COLORS.canvasEverblush}
      clipWipeIn
      callouts={[
        { label: "Kitty & Fastfetch", startFrame: 20, active: frame < 150 },
        { label: "Yazi", startFrame: 32, active: frame >= 150 && frame < 390 },
        { label: "Neovim", startFrame: 44, active: frame >= 390 },
      ]}
    >
      {({ width, height }) => (
        <div style={{ width, height, position: "relative" }}>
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
          <Sequence from={150} durationInFrames={240} layout="none">
            <DesktopViewport
              src={FOOTAGE_ASSETS.shot05}
              trimBefore={330}
              width={width}
              height={height}
              scale={camScale}
              privacy={{
                maskBarWifi: true,
                maskHomeUser: false,
                maskYaziPrompt: true,
                maskFastfetchRight: true,
              }}
            />
          </Sequence>
          <Sequence from={390} durationInFrames={330} layout="none">
            <DesktopViewport
              src={FOOTAGE_ASSETS.shot05}
              trimBefore={558}
              width={width}
              height={height}
              scale={camScale}
              privacy={{
                maskBarWifi: true,
                maskHomeUser: false,
                maskYaziPrompt: true,
                maskFastfetchRight: true,
                maskFastfetchBottomLeft: true,
              }}
            />
          </Sequence>
        </div>
      )}
    </ShowcaseStage>
  );
};

const V5Scene07EndCard: React.FC<{ isVertical: boolean }> = ({ isVertical }) => {
  const frame = useCurrentFrame();
  const entry = interpolate(frame, [0, 20], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const finalFade = fadeOut(frame, 732, 48);

  const logoScale = interpolate(frame, [0, 65], [1.14, 1.0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASING.emphasizedDecel,
  });
  const metaOpacity = interpolate(frame, [58, 96], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASING.emphasizedDecel,
  });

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
      <div
        style={{
          position: "absolute",
          inset: isVertical ? 48 : 80,
          border: `1px solid rgba(74, 74, 74, 0.34)`,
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
            width: isVertical ? 128 : 114,
            height: isVertical ? 128 : 114,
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
          startFrame={14}
          fontSize={isVertical ? 92 : 118}
          align="center"
        />
        <div
          style={{
            fontFamily: FONTS.headline,
            fontWeight: 600,
            fontSize: isVertical ? 36 : 42,
            letterSpacing: "0.015em",
            color: COLORS.fgBright,
            opacity: interpolate(frame, [38, 66], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
          }}
        >
          Your Desktop. Your Rules.
        </div>
        <BeatRule width={200} startFrame={54} duration={22} />
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 12,
            opacity: metaOpacity,
            marginTop: 8,
          }}
        >
          <div
            style={{
              fontFamily: FONTS.mono,
              fontSize: isVertical ? 18 : 19,
              letterSpacing: "0.14em",
              color: COLORS.fg,
            }}
          >
            Crafted by Batam Linux User Group.
          </div>
          <div
            style={{
              fontFamily: FONTS.mono,
              fontSize: isVertical ? 15 : 16,
              letterSpacing: "0.16em",
              color: COLORS.muted,
            }}
          >
            Arch Linux / Hyprland / Quickshell
          </div>
          <div
            style={{
              marginTop: 8,
              padding: "8px 18px",
              border: `1px solid ${COLORS.accent}`,
              backgroundColor: "rgba(229, 116, 116, 0.08)",
              fontFamily: FONTS.dot,
              fontWeight: 700,
              fontSize: isVertical ? 14 : 15,
              letterSpacing: "0.22em",
              color: COLORS.accent,
            }}
          >
            DEVELOPMENT PREVIEW
          </div>
          <div
            style={{
              marginTop: 6,
              fontFamily: FONTS.mono,
              fontSize: isVertical ? 13 : 14,
              letterSpacing: "0.08em",
              color: COLORS.muted,
            }}
          >
            github.com/Batam-Linux-User-Group/blugricing
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

export const BLUGRicingPromoV5: React.FC<{ isVertical?: boolean }> = ({
  isVertical = false,
}) => {
  useBundledFonts();

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.canvasDark }}>
      <V5AudioMix />
      <Sequence durationInFrames={SCENES.scene01.durationInFrames}>
        <V5Scene01Hook isVertical={isVertical} />
      </Sequence>
      <Sequence from={SCENES.scene02.from} durationInFrames={SCENES.scene02.durationInFrames}>
        <V5Scene02Canvas isVertical={isVertical} />
      </Sequence>
      <Sequence from={SCENES.scene03.from} durationInFrames={SCENES.scene03.durationInFrames}>
        <V5Scene03Motion isVertical={isVertical} />
      </Sequence>
      <Sequence from={SCENES.scene04.from} durationInFrames={SCENES.scene04.durationInFrames}>
        <V5Scene04Quickshell isVertical={isVertical} />
      </Sequence>
      <Sequence from={SCENES.scene05.from} durationInFrames={SCENES.scene05.durationInFrames}>
        <V5Scene05Rules isVertical={isVertical} />
      </Sequence>
      <Sequence from={SCENES.scene06.from} durationInFrames={SCENES.scene06.durationInFrames}>
        <V5Scene06Terminal isVertical={isVertical} />
      </Sequence>
      <Sequence from={SCENES.scene07.from} durationInFrames={SCENES.scene07.durationInFrames}>
        <V5Scene07EndCard isVertical={isVertical} />
      </Sequence>
    </AbsoluteFill>
  );
};
