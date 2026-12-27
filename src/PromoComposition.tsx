import React from "react";
import { Audio } from "@remotion/media";
import { AbsoluteFill, Sequence, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { AUDIO_ASSETS } from "./config/assets";
import { SCENES } from "./config/timeline";
import { Scene01Identity } from "./scenes/Scene01Identity";
import { Scene02Canvas } from "./scenes/Scene02Canvas";
import { Scene03Motion } from "./scenes/Scene03Motion";
import { Scene04Quickshell } from "./scenes/Scene04Quickshell";
import { Scene05Customization } from "./scenes/Scene05Customization";
import { Scene06Terminal } from "./scenes/Scene06Terminal";
import { Scene07EndCard } from "./scenes/Scene07EndCard";
import { useBundledFonts } from "./theme/fonts";
import { COLORS } from "./theme/tokens";

const PromoAudioTrack: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  const volume = interpolate(
    frame,
    [0, 15, durationInFrames - 30, durationInFrames],
    [0, 0.78, 0.78, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  return (
    <>
      <Audio src={AUDIO_ASSETS.launchSoundtrack} volume={volume} />
      {/* Subtle tactile UI & transition SFX synced to scene cuts */}
      <Sequence from={SCENES.scene01.from + 48} durationInFrames={15}>
        <Audio src={AUDIO_ASSETS.sfxClick} volume={0.26} />
      </Sequence>
      <Sequence from={SCENES.scene02.from - 6} durationInFrames={30}>
        <Audio src={AUDIO_ASSETS.sfxWhoosh} volume={0.28} />
      </Sequence>
      <Sequence from={SCENES.scene03.from - 6} durationInFrames={30}>
        <Audio src={AUDIO_ASSETS.sfxWhoosh} volume={0.26} />
      </Sequence>
      <Sequence from={SCENES.scene04.from - 6} durationInFrames={30}>
        <Audio src={AUDIO_ASSETS.sfxWhoosh} volume={0.26} />
      </Sequence>
      <Sequence from={SCENES.scene05.from - 6} durationInFrames={30}>
        <Audio src={AUDIO_ASSETS.sfxWhoosh} volume={0.26} />
      </Sequence>
      <Sequence from={SCENES.scene06.from - 6} durationInFrames={30}>
        <Audio src={AUDIO_ASSETS.sfxWhoosh} volume={0.26} />
      </Sequence>
      <Sequence from={SCENES.scene07.from} durationInFrames={15}>
        <Audio src={AUDIO_ASSETS.sfxClick} volume={0.28} />
      </Sequence>
    </>
  );
};

export const BLUGRicingPromo: React.FC<{ isVertical?: boolean }> = ({
  isVertical = false,
}) => {
  useBundledFonts();

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.canvasDark }}>
      <PromoAudioTrack />

      <Sequence from={SCENES.scene01.from} durationInFrames={SCENES.scene01.durationInFrames}>
        <Scene01Identity isVertical={isVertical} />
      </Sequence>

      <Sequence from={SCENES.scene02.from} durationInFrames={SCENES.scene02.durationInFrames}>
        <Scene02Canvas isVertical={isVertical} />
      </Sequence>

      <Sequence from={SCENES.scene03.from} durationInFrames={SCENES.scene03.durationInFrames}>
        <Scene03Motion isVertical={isVertical} />
      </Sequence>

      <Sequence from={SCENES.scene04.from} durationInFrames={SCENES.scene04.durationInFrames}>
        <Scene04Quickshell isVertical={isVertical} />
      </Sequence>

      <Sequence from={SCENES.scene05.from} durationInFrames={SCENES.scene05.durationInFrames}>
        <Scene05Customization isVertical={isVertical} />
      </Sequence>

      <Sequence from={SCENES.scene06.from} durationInFrames={SCENES.scene06.durationInFrames}>
        <Scene06Terminal isVertical={isVertical} />
      </Sequence>

      <Sequence from={SCENES.scene07.from} durationInFrames={SCENES.scene07.durationInFrames}>
        <Scene07EndCard isVertical={isVertical} />
      </Sequence>
    </AbsoluteFill>
  );
};
