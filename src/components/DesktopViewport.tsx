import React from "react";
import { Video } from "@remotion/media";
import { COLORS, FONTS } from "../theme/tokens";

export interface PrivacyMaskConfig {
  /** Masks the Wi-Fi SSID pill in Bar.qml (x:1450..1552, y:8..34 on 1920x1080) */
  maskBarWifi?: boolean;
  /** Masks the username line in Home.qml (x:176..506, y:526..608 on 1920x1080) */
  maskHomeUser?: boolean;
  /** Masks the Wi-Fi pill + notification drawer inside Quick.qml */
  maskQuickNotif?: boolean;
  /** Masks the username inside Prefs.qml LOOK clock preview */
  maskPrefsLookUser?: boolean;
  /** Masks the user@host header in Yazi pane & lazy.nvim clone paths */
  maskYaziPrompt?: boolean;
  /** Masks user@host in full-screen native Kitty Fastfetch */
  maskFastfetchFull?: boolean;
  /** Masks user@host in left-pane tiled native Kitty Fastfetch */
  maskFastfetchLeft?: boolean;
  /** Masks user@host in right-pane tiled native Kitty Fastfetch */
  maskFastfetchRight?: boolean;
  /** Masks user@host in bottom-left 3-pane native Kitty Fastfetch */
  maskFastfetchBottomLeft?: boolean;
}

interface DesktopViewportProps {
  src: string;
  trimBefore?: number;
  playbackRate?: number;
  width: number;
  height: number;
  privacy?: PrivacyMaskConfig;
  scale?: number;
  translateX?: number;
  translateY?: number;
  rotateX?: number;
  rotateY?: number;
  borderAccent?: boolean;
  showFrameCorner?: boolean;
}

/**
 * Renders 1920x1080 desktop footage with frame-locked privacy masks inside the exact
 * 1920x1080 coordinate space so masks remain aligned under all camera zooms/pans/tilts.
 * Note: Intentionally omits durationInFrames on <Video> so playbackRate never truncates decoding early;
 * parent <Sequence> bounds control exact clip duration.
 */
export const DesktopViewport: React.FC<DesktopViewportProps> = ({
  src,
  trimBefore = 0,
  playbackRate = 1,
  width,
  height,
  privacy = { maskBarWifi: true, maskHomeUser: true },
  scale = 1,
  translateX = 0,
  translateY = 0,
  rotateX = 0,
  rotateY = 0,
  borderAccent = true,
  showFrameCorner = true,
}) => {
  const fitScale = Math.min(width / 1920, height / 1080);

  return (
    <div
      style={{
        width,
        height,
        position: "relative",
        overflow: "hidden",
        backgroundColor: COLORS.canvasDark,
        border: borderAccent ? `1px solid ${COLORS.muted}` : "none",
        boxShadow: "0 28px 80px rgba(0, 0, 0, 0.65)",
        perspective: 1400,
      }}
    >
      <div
        style={{
          width: 1920,
          height: 1080,
          position: "absolute",
          left: (width - 1920) / 2,
          top: (height - 1080) / 2,
          transformOrigin: "center center",
          transform: `scale(${fitScale * scale}) translate(${translateX}px, ${translateY}px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`,
        }}
      >
        <Video
          src={src}
          trimBefore={trimBefore}
          playbackRate={playbackRate}
          muted
          style={{
            width: 1920,
            height: 1080,
            display: "block",
            translate: "-1px 0px"
          }}
        />

        {privacy.maskBarWifi ? (
          <div
            style={{
              position: "absolute",
              left: 1404,
              top: 8,
              width: 156,
              height: 26,
              borderRadius: 8,
              backgroundColor: COLORS.maskBarBg,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontFamily: FONTS.mono,
              fontSize: 11,
              letterSpacing: "0.08em",
              color: COLORS.grey,
            }}
          >
            WLAN
          </div>
        ) : null}

      

        {privacy.maskQuickNotif ? (
          <>
            <div
              style={{
                position: "absolute",
                left: 1400,
                top: 750,
                width: 512,
                height: 500,
                borderRadius: 12,
                backgroundColor: "#1b1e26",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontFamily: FONTS.mono,
                fontSize: 13,
                letterSpacing: "0.14em",
                color: COLORS.muted,
              }}
            >
              DO NOT DISTURB
            </div>
          </>
        ) : null}

 

        {privacy.maskYaziPrompt ? (
          <>
            <div
              style={{
                position: "absolute",
                left: 14,
                top: 74,
                width: 340,
                height: 30,
                backgroundColor: "#171b24",
                display: "flex",
                alignItems: "center",
                paddingLeft: 8,
                fontFamily: FONTS.mono,
                fontSize: 13,
                color: COLORS.grey,
              }}
            >
              blug@arch:/demo
            </div>
          
          </>
        ) : null}

  

      
     </div>

      {showFrameCorner ? (
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: 18,
            height: 2,
            backgroundColor: COLORS.accent,
          }}
        />
      ) : null}
    </div>
  );
};
