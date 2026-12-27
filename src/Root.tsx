import { Composition } from "remotion";
import { VIDEO_CONFIG } from "./config/timeline";
import { BLUGRicingPoC } from "./PoCComposition";
import { BLUGRicingPromo } from "./PromoComposition";
import { BLUGRicingPromoV5 } from "./PromoV5Composition";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="BLUGRicingPromo"
        component={BLUGRicingPromo}
        durationInFrames={VIDEO_CONFIG.durationInFrames}
        fps={VIDEO_CONFIG.fps}
        width={VIDEO_CONFIG.landscape.width}
        height={VIDEO_CONFIG.landscape.height}
        defaultProps={{ isVertical: false }}
      />
      <Composition
        id="BLUGRicingVertical"
        component={BLUGRicingPromo}
        durationInFrames={VIDEO_CONFIG.durationInFrames}
        fps={VIDEO_CONFIG.fps}
        width={VIDEO_CONFIG.vertical.width}
        height={VIDEO_CONFIG.vertical.height}
        defaultProps={{ isVertical: true }}
      />
      <Composition
        id="BLUGRicingPromoV5"
        component={BLUGRicingPromoV5}
        durationInFrames={VIDEO_CONFIG.durationInFrames}
        fps={VIDEO_CONFIG.fps}
        width={VIDEO_CONFIG.landscape.width}
        height={VIDEO_CONFIG.landscape.height}
        defaultProps={{ isVertical: false }}
      />
      <Composition
        id="BLUGRicingVerticalV5"
        component={BLUGRicingPromoV5}
        durationInFrames={VIDEO_CONFIG.durationInFrames}
        fps={VIDEO_CONFIG.fps}
        width={VIDEO_CONFIG.vertical.width}
        height={VIDEO_CONFIG.vertical.height}
        defaultProps={{ isVertical: true }}
      />
      <Composition
        id="BLUGRicingPoC"
        component={BLUGRicingPoC}
        durationInFrames={1500}
        fps={VIDEO_CONFIG.fps}
        width={VIDEO_CONFIG.landscape.width}
        height={VIDEO_CONFIG.landscape.height}
      />
    </>
  );
};
