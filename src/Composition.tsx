import {
  AbsoluteFill,
  Composition,
  Easing,
  interpolate,
  useCurrentFrame,
} from "remotion";

export const MyComposition = () => {
  return (
    <Composition
      id="SmokeTest"
      component={SmokeTestComponent}
      durationInFrames={15}
      fps={60}
      width={1920}
      height={1080}
    />
  );
};

export const SmokeTestComponent: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#101319",
        justifyContent: "center",
        alignItems: "center",
        fontFamily: "sans-serif",
      }}
    >
      <div
        style={{
          color: "#f4f3ee",
          fontSize: 48,
          letterSpacing: "0.18em",
          opacity: interpolate(frame, [0, 14], [0.4, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.05, 0.7, 0.1, 1),
          }),
        }}
      >
        BLUGRICING SMOKE TEST
      </div>
      <div
        style={{
          marginTop: 20,
          width: interpolate(frame, [0, 14], [40, 320], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
          height: 3,
          backgroundColor: "#E34F4F",
        }}
      />
    </AbsoluteFill>
  );
};
