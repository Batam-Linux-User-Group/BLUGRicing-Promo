import { useEffect, useState } from "react";
import { staticFile, useDelayRender } from "remotion";

interface FontSpec {
  family: string;
  file: string;
  weight: string;
}

const FONT_SPECS: FontSpec[] = [
  { family: "Space Grotesk", file: "assets/fonts/SpaceGrotesk-Light.otf", weight: "300" },
  { family: "Space Grotesk", file: "assets/fonts/SpaceGrotesk-Regular.otf", weight: "400" },
  { family: "Space Grotesk", file: "assets/fonts/SpaceGrotesk-Medium.otf", weight: "500" },
  { family: "Space Grotesk", file: "assets/fonts/SpaceGrotesk-SemiBold.otf", weight: "600" },
  { family: "Space Grotesk", file: "assets/fonts/SpaceGrotesk-Bold.otf", weight: "700" },
  { family: "Space Mono", file: "assets/fonts/SpaceMono-Regular.ttf", weight: "400" },
  { family: "Space Mono", file: "assets/fonts/SpaceMono-Bold.ttf", weight: "700" },
  { family: "Doto", file: "assets/fonts/Doto[ROND,wght].ttf", weight: "100 900" },
];

let fontsPromise: Promise<void> | null = null;

const loadAllFonts = (): Promise<void> => {
  if (fontsPromise) return fontsPromise;
  fontsPromise = Promise.all(
    FONT_SPECS.map(async (spec) => {
      const face = new FontFace(spec.family, `url(${staticFile(spec.file)})`, {
        weight: spec.weight,
        style: "normal",
        display: "block",
      });
      const loaded = await face.load();
      document.fonts.add(loaded);
    }),
  ).then(() => undefined);
  return fontsPromise;
};

/** Ensures bundled Space Grotesk, Space Mono, and Doto fonts are loaded before rendering. */
export const useBundledFonts = (): void => {
  const { delayRender, continueRender, cancelRender } = useDelayRender();
  const [handle] = useState(() => delayRender("Loading bundled BLUGRicing fonts"));

  useEffect(() => {
    loadAllFonts()
      .then(() => continueRender(handle))
      .catch((err) => cancelRender(err));
  }, [handle, continueRender, cancelRender]);
};
