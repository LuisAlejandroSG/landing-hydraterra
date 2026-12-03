import React from "react";
import { AbsoluteFill, Img, staticFile, useCurrentFrame } from "remotion";
import { ASSETS, COLORS } from "../theme";

interface BrandFrameProps {
  variant?: "light" | "dark";
  showHeader?: boolean;
  showBottomWave?: boolean;
  bottomPillText?: string;
  children: React.ReactNode;
}

export const BrandFrame: React.FC<BrandFrameProps> = ({
  variant = "light",
  showHeader = true,
  showBottomWave = true,
  bottomPillText,
  children,
}) => {
  const f = useCurrentFrame();
  const swayA = Math.sin(f * 0.045) * 4;
  const swayB = Math.cos(f * 0.038) * 5;
  const isDark = variant === "dark";

  return (
    <AbsoluteFill
      style={{
        background: isDark
          ? `linear-gradient(165deg, #1E7A42 0%, ${COLORS.forest} 52%, ${COLORS.forestDeep} 100%)`
          : `linear-gradient(180deg, #F5FCF2 0%, ${COLORS.skyTint} 35%, ${COLORS.bgMid} 72%, ${COLORS.bgBottom} 100%)`,
        overflow: "hidden",
      }}
    >
      {/* Luz ambiental orgánica suave */}
      <div
        style={{
          position: "absolute",
          top: -160,
          left: -120,
          width: 720,
          height: 720,
          borderRadius: "50%",
          background: isDark
            ? "radial-gradient(circle, rgba(123,201,100,0.22) 0%, rgba(123,201,100,0) 70%)"
            : "radial-gradient(circle, rgba(255,255,255,0.92) 0%, rgba(255,255,255,0) 70%)",
          transform: `translate(${swayB * 2}px, ${swayA * 2}px)`,
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: 180,
          right: -180,
          width: 680,
          height: 680,
          borderRadius: "50%",
          background: isDark
            ? "radial-gradient(circle, rgba(63,169,214,0.18) 0%, rgba(63,169,214,0) 70%)"
            : "radial-gradient(circle, rgba(126,208,245,0.22) 0%, rgba(126,208,245,0) 70%)",
          transform: `translate(${-swayA * 2}px, ${swayB * 2}px)`,
        }}
      />

      {/* Sello visual de los afiches: cintas/hojas curvas en esquinas superiores */}
      <svg
        viewBox="0 0 1080 1920"
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          pointerEvents: "none",
        }}
      >
        <defs>
          <linearGradient id="cornerLeafL" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor={isDark ? "#58A646" : "#7BC964"} />
            <stop offset="100%" stopColor={isDark ? "#2E9B4F" : "#449A43"} />
          </linearGradient>
          <linearGradient id="cornerLeafR" x1="1" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={isDark ? "#449A43" : "#6BC059"} />
            <stop offset="100%" stopColor={isDark ? "#1C6B38" : "#2E9B4F"} />
          </linearGradient>
          <linearGradient id="bottomWaveGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#1B6637" />
            <stop offset="100%" stopColor={COLORS.forestDeep} />
          </linearGradient>
        </defs>

        {/* Esquina superior izquierda */}
        <g transform={`translate(${swayA * 0.6}, ${swayB * 0.5})`}>
          <path
            d="M -20 -10 L 210 -10 C 160 110, 70 175, -20 220 Z"
            fill="url(#cornerLeafL)"
            opacity={isDark ? 0.45 : 0.85}
          />
          <path
            d="M -10 170 C 45 135, 95 150, 120 198 C 65 218, 20 212, -10 170 Z"
            fill={isDark ? "#7BC964" : "#58A646"}
            opacity={isDark ? 0.5 : 0.7}
          />
        </g>

        {/* Esquina superior derecha */}
        <g transform={`translate(${-swayB * 0.6}, ${swayA * 0.5})`}>
          <path
            d="M 1100 -10 L 895 -10 C 945 95, 1020 150, 1100 185 Z"
            fill="url(#cornerLeafR)"
            opacity={isDark ? 0.4 : 0.78}
          />
        </g>

        {/* Onda inferior orgánica (sello de los afiches) */}
        {showBottomWave && (
          <g>
            <path
              d={`M -20 1795 Q 290 ${1720 + swayA * 1.4} 580 1778 T 1100 1742 L 1100 1940 L -20 1940 Z`}
              fill={isDark ? "#0A2D17" : "#58A646"}
              opacity={isDark ? 0.55 : 0.35}
            />
            <path
              d={`M -20 1825 Q 340 ${1755 - swayB * 1.2} 650 1812 T 1100 1785 L 1100 1940 L -20 1940 Z`}
              fill="url(#bottomWaveGrad)"
            />
          </g>
        )}
      </svg>

      {/* Contenido principal de la escena */}
      <AbsoluteFill>{children}</AbsoluteFill>

      {/* Header corporativo dual (Andes GreenTech | HydraTerra®) */}
      {showHeader && (
        <div
          style={{
            position: "absolute",
            top: 58,
            left: 0,
            right: 0,
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            gap: 26,
            zIndex: 20,
          }}
        >
          {isDark ? (
            <div
              style={{
                background: "rgba(255,255,255,0.96)",
                borderRadius: 24,
                padding: "10px 22px",
                display: "flex",
                alignItems: "center",
                boxShadow: "0 10px 30px rgba(0,0,0,0.22)",
              }}
            >
              <Img
                src={staticFile(ASSETS.logoAndes)}
                style={{ height: 52, width: "auto", objectFit: "contain" }}
              />
            </div>
          ) : (
            <Img
              src={staticFile(ASSETS.logoAndes)}
              style={{ height: 64, width: "auto", objectFit: "contain" }}
            />
          )}

          <div
            style={{
              width: 3,
              height: 52,
              borderRadius: 2,
              background: isDark ? "rgba(255,255,255,0.45)" : "rgba(21,71,38,0.28)",
            }}
          />

          <Img
            src={staticFile(isDark ? ASSETS.logoHydraLight : ASSETS.logoHydraColor)}
            style={{
              height: isDark ? 68 : 66,
              width: "auto",
              objectFit: "contain",
            }}
          />
        </div>
      )}

      {/* Pastilla inferior opcional */}
      {bottomPillText && (
        <div
          style={{
            position: "absolute",
            bottom: 34,
            left: 0,
            right: 0,
            display: "flex",
            justifyContent: "center",
            zIndex: 20,
          }}
        >
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 14,
              color: COLORS.white,
              fontSize: 30,
              fontWeight: 600,
              letterSpacing: 0.3,
              opacity: 0.95,
            }}
          >
            <svg width="30" height="30" viewBox="0 0 24 24" fill="none">
              <path
                d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"
                fill="#7BC964"
              />
              <path
                d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"
                stroke="#E6F5DF"
                strokeWidth="2.2"
                strokeLinecap="round"
              />
            </svg>
            <span>{bottomPillText}</span>
          </div>
        </div>
      )}
    </AbsoluteFill>
  );
};
