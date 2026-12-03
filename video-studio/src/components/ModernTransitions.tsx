import React, { useMemo } from "react";
import { AbsoluteFill, Easing, interpolate } from "remotion";
import type {
  TransitionPresentation,
  TransitionPresentationComponentProps,
} from "@remotion/transitions";
import { COLORS } from "../theme";

type EmptyProps = Record<string, never>;

/**
 * 1. DROPLET IRIS — Expansión radial orgánica tipo gota de agua con aro luminoso
 */
const DropletIrisComponent: React.FC<TransitionPresentationComponentProps<EmptyProps>> = ({
  children,
  presentationDirection,
  presentationProgress,
}) => {
  const eased = Easing.inOut(Easing.cubic)(presentationProgress);

  const style: React.CSSProperties = useMemo(() => {
    if (presentationDirection === "exiting") {
      const scale = interpolate(eased, [0, 1], [1, 0.93]);
      const opacity = interpolate(eased, [0.2, 1], [1, 0.35], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      });
      return {
        transform: `scale(${scale})`,
        opacity,
        filter: `blur(${eased * 6}px)`,
      };
    }

    const radius = interpolate(eased, [0, 1], [0, 130]);
    const scale = interpolate(eased, [0, 1], [1.07, 1]);
    return {
      clipPath: `circle(${radius}% at 50% 56%)`,
      transform: `scale(${scale})`,
    };
  }, [eased, presentationDirection]);

  const ringOpacity =
    presentationDirection === "entering" ? Math.sin(eased * Math.PI) * 0.85 : 0;
  const ringScale = interpolate(eased, [0, 1], [0.1, 2.5]);

  return (
    <AbsoluteFill>
      <AbsoluteFill style={style}>{children}</AbsoluteFill>
      {ringOpacity > 0.01 && (
        <AbsoluteFill
          style={{
            justifyContent: "center",
            alignItems: "center",
            pointerEvents: "none",
          }}
        >
          <div
            style={{
              width: 960,
              height: 960,
              marginTop: 220,
              borderRadius: "50%",
              border: `16px solid ${COLORS.waterLight}`,
              boxShadow: `0 0 60px ${COLORS.leafLight}, inset 0 0 40px ${COLORS.waterLight}`,
              transform: `scale(${ringScale})`,
              opacity: ringOpacity,
            }}
          />
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};

export const dropletIris = (): TransitionPresentation<EmptyProps> => ({
  component: DropletIrisComponent,
  props: {},
});

/**
 * 2. ORGANIC WAVE WIPE — Barrido botánico multicapa (verde bosque + hoja + agua)
 */
const OrganicWaveWipeComponent: React.FC<TransitionPresentationComponentProps<EmptyProps>> = ({
  children,
  presentationDirection,
  presentationProgress,
}) => {
  const eased = Easing.inOut(Easing.cubic)(presentationProgress);

  const style: React.CSSProperties = useMemo(() => {
    if (presentationDirection === "exiting") {
      const x = interpolate(eased, [0, 1], [0, -110]);
      const scale = interpolate(eased, [0, 1], [1, 0.95]);
      return {
        transform: `translateX(${x}px) scale(${scale})`,
        opacity: interpolate(eased, [0.4, 1], [1, 0.5], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        }),
      };
    }

    const sweep = interpolate(eased, [0, 1], [105, -5]);
    const slant = 14 * Math.sin(eased * Math.PI);
    const x = interpolate(eased, [0, 1], [64, 0]);
    return {
      clipPath: `polygon(${sweep + slant}% 0%, 100% 0%, 100% 100%, ${sweep - slant}% 100%)`,
      transform: `translateX(${x}px)`,
    };
  }, [eased, presentationDirection]);

  const ribbonX = interpolate(eased, [0, 1], [1280, -320]);
  const ribbonOpacity =
    presentationDirection === "entering" ? Math.sin(eased * Math.PI) : 0;

  return (
    <AbsoluteFill>
      <AbsoluteFill style={style}>{children}</AbsoluteFill>
      {ribbonOpacity > 0.01 && (
        <svg
          viewBox="0 0 1080 1920"
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            pointerEvents: "none",
            opacity: ribbonOpacity,
          }}
        >
          <g transform={`translate(${ribbonX}, 0)`}>
            <path
              d="M 40 -40 Q -90 640 80 1260 T -20 1960 L 180 1960 Q 280 1260 120 640 T 240 -40 Z"
              fill={COLORS.forest}
              opacity="0.88"
            />
            <path
              d="M 10 -40 Q -120 640 50 1260 T -50 1960 L 40 1960 Q 130 1260 -20 640 T 90 -40 Z"
              fill={COLORS.leaf}
              opacity="0.92"
            />
            <path
              d="M -18 -40 Q -145 640 25 1260 T -75 1960 L -42 1960 Q 55 1260 -95 640 T 12 -40 Z"
              fill={COLORS.waterLight}
              opacity="0.9"
            />
          </g>
        </svg>
      )}
    </AbsoluteFill>
  );
};

export const organicWaveWipe = (): TransitionPresentation<EmptyProps> => ({
  component: OrganicWaveWipeComponent,
  props: {},
});

/**
 * 3. CAMERA DIVE MORPH — Zoom inmersivo con profundidad (ideal para sumergirse bajo tierra)
 */
const CameraDiveMorphComponent: React.FC<TransitionPresentationComponentProps<EmptyProps>> = ({
  children,
  presentationDirection,
  presentationProgress,
}) => {
  const eased = Easing.inOut(Easing.cubic)(presentationProgress);

  const style: React.CSSProperties = useMemo(() => {
    if (presentationDirection === "exiting") {
      const scale = interpolate(eased, [0, 1], [1, 1.22]);
      const y = interpolate(eased, [0, 1], [0, -140]);
      const opacity = interpolate(eased, [0, 0.72], [1, 0], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      });
      return {
        transform: `translateY(${y}px) scale(${scale})`,
        opacity,
        filter: `blur(${eased * 10}px)`,
      };
    }

    const scale = interpolate(eased, [0, 1], [0.86, 1]);
    const y = interpolate(eased, [0, 1], [120, 0]);
    const opacity = interpolate(eased, [0.15, 0.85], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
    return {
      transform: `translateY(${y}px) scale(${scale})`,
      opacity,
      filter: `blur(${(1 - eased) * 6}px)`,
    };
  }, [eased, presentationDirection]);

  return <AbsoluteFill style={style}>{children}</AbsoluteFill>;
};

export const cameraDiveMorph = (): TransitionPresentation<EmptyProps> => ({
  component: CameraDiveMorphComponent,
  props: {},
});

/**
 * 4. BOTANICAL CURTAIN UP — Barrido curvo ascendente con destello verde-bosque
 */
const BotanicalCurtainUpComponent: React.FC<TransitionPresentationComponentProps<EmptyProps>> = ({
  children,
  presentationDirection,
  presentationProgress,
}) => {
  const eased = Easing.inOut(Easing.cubic)(presentationProgress);

  const style: React.CSSProperties = useMemo(() => {
    if (presentationDirection === "exiting") {
      const scale = interpolate(eased, [0, 1], [1, 0.92]);
      const y = interpolate(eased, [0, 1], [0, -90]);
      return {
        transform: `translateY(${y}px) scale(${scale})`,
        opacity: interpolate(eased, [0.35, 1], [1, 0.25], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        }),
      };
    }

    const topEdge = interpolate(eased, [0, 1], [108, -8]);
    const scale = interpolate(eased, [0, 1], [1.05, 1]);
    return {
      clipPath: `ellipse(135% ${118 - topEdge}% at 50% 100%)`,
      transform: `scale(${scale})`,
    };
  }, [eased, presentationDirection]);

  return <AbsoluteFill style={style}>{children}</AbsoluteFill>;
};

export const botanicalCurtainUp = (): TransitionPresentation<EmptyProps> => ({
  component: BotanicalCurtainUpComponent,
  props: {},
});
