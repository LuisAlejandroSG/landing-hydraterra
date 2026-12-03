import React from "react";
import {
  AbsoluteFill,
  Easing,
  Img,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { BrandFrame } from "../components/BrandFrame";
import { OrganicPlant } from "../components/OrganicPlant";
import { ASSETS, COLORS } from "../theme";

/**
 * ACTO 1 — HOOK (0:00 – 0:05.5 | 165 frames)
 * Fase A (0–82): Suelo seco donde el agua se escapa rápido (percolación) + pregunta cinética.
 * Fase B (82–165): Onda botánica refrescante revela HydraTerra® como solución inteligente.
 */
export const HookScene: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Entrada de la pregunta
  const q1 = spring({ frame: f - 6, fps, config: { damping: 18, stiffness: 120 } });
  const q2 = spring({ frame: f - 18, fps, config: { damping: 18, stiffness: 120 } });

  // Transición interna hacia la revelación de HydraTerra® (frame 78..105)
  const revealWave = interpolate(f, [76, 106], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });

  const droop = interpolate(f, [0, 74, 108], [0.82, 0.92, 0.05], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const logoPop = spring({ frame: f - 92, fps, config: { damping: 14, stiffness: 110 } });
  const subPop = spring({ frame: f - 108, fps, config: { damping: 16, stiffness: 120 } });

  const questionOpacity = interpolate(f, [68, 86], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Gotas que se pierden hacia el fondo del suelo en Fase A
  const lostDrops = [
    { x: 260, delay: 4 },
    { x: 390, delay: 14 },
    { x: 540, delay: 8 },
    { x: 690, delay: 18 },
    { x: 810, delay: 11 },
    { x: 330, delay: 28 },
    { x: 620, delay: 32 },
  ];

  return (
    <BrandFrame variant="light" showHeader={true} bottomPillText="Innovación vegetal hecha en Chile">
      {/* FASE A: Pregunta sobre pérdida de agua */}
      <div
        style={{
          position: "absolute",
          top: 235,
          left: 72,
          right: 72,
          textAlign: "center",
          opacity: questionOpacity,
          zIndex: 10,
        }}
      >
        <div
          style={{
            display: "inline-block",
            background: "rgba(21,71,38,0.09)",
            color: COLORS.forest,
            fontSize: 30,
            fontWeight: 700,
            padding: "10px 28px",
            borderRadius: 40,
            marginBottom: 24,
            opacity: q1,
            transform: `translateY(${(1 - q1) * 20}px)`,
          }}
        >
          EL DESAFÍO DEL RIEGO
        </div>
        <div
          style={{
            fontSize: 72,
            fontWeight: 800,
            lineHeight: 1.12,
            color: COLORS.forest,
            opacity: q1,
            transform: `translateY(${(1 - q1) * 34}px)`,
          }}
        >
          ¿Cuánta agua{" "}
          <span style={{ color: COLORS.blue }}>pierden</span>
        </div>
        <div
          style={{
            fontSize: 72,
            fontWeight: 800,
            lineHeight: 1.12,
            color: COLORS.forest,
            opacity: q2,
            transform: `translateY(${(1 - q2) * 34}px)`,
          }}
        >
          tus plantas al regar?
        </div>
      </div>

      {/* Ilustración central del suelo y pérdida hídrica */}
      <svg
        viewBox="0 0 1080 1200"
        style={{
          position: "absolute",
          top: 560,
          left: 0,
          width: 1080,
          height: 1200,
          zIndex: 5,
        }}
      >
        <defs>
          <linearGradient id="drySoil" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={COLORS.soilDry} />
            <stop offset="100%" stopColor={COLORS.soilDryDeep} />
          </linearGradient>
          <linearGradient id="healthySoil" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={COLORS.soilTop} />
            <stop offset="100%" stopColor={COLORS.soilDeep} />
          </linearGradient>
          <clipPath id="soilMoundClip">
            <path d="M 60 660 Q 540 535 1020 660 L 1020 1080 Q 540 1120 60 1080 Z" />
          </clipPath>
        </defs>

        {/* Sombra suave bajo el montículo */}
        <ellipse cx="540" cy="1065" rx="440" ry="38" fill="rgba(21,71,38,0.16)" />

        {/* Montículo de suelo seco que se vuelve fértil al entrar HydraTerra */}
        <g clipPath="url(#soilMoundClip)">
          <rect x="60" y="530" width="960" height="580" fill="url(#drySoil)" />
          <rect
            x="60"
            y="530"
            width="960"
            height="580"
            fill="url(#healthySoil)"
            opacity={revealWave}
          />

          {/* Grietas de sequía que se desvanecen */}
          <g
            stroke="#593C24"
            strokeWidth="5"
            strokeLinecap="round"
            fill="none"
            opacity={(1 - revealWave) * 0.55}
          >
            <path d="M 220 640 L 255 710 L 230 770" />
            <path d="M 790 650 L 760 725 L 795 795" />
            <path d="M 410 680 L 435 760 L 405 830" />
          </g>

          {/* Gotas que se escapan hacia abajo (percolación) en Fase A */}
          {lostDrops.map((d, i) => {
            const cycle = ((f - d.delay) % 52) / 52;
            const visible = f >= d.delay && revealWave < 0.85;
            const dy = interpolate(cycle, [0, 1], [510, 1040]);
            const op = visible
              ? Math.sin(cycle * Math.PI) * (1 - revealWave)
              : 0;
            return (
              <g key={i} opacity={op}>
                <path
                  d={`M ${d.x} ${dy} Q ${d.x + 14} ${dy + 28} ${d.x} ${dy + 40} Q ${d.x - 14} ${dy + 28} ${d.x} ${dy} Z`}
                  fill={COLORS.waterLight}
                />
                <line
                  x1={d.x}
                  y1={dy - 22}
                  x2={d.x}
                  y2={dy - 4}
                  stroke={COLORS.waterLight}
                  strokeWidth="3"
                  strokeLinecap="round"
                  opacity="0.55"
                />
              </g>
            );
          })}

          {/* Perlas de agua retenidas que aparecen al final del Hook */}
          {revealWave > 0.1 &&
            [
              [340, 740],
              [440, 790],
              [540, 755],
              [640, 795],
              [740, 745],
              [490, 865],
              [595, 870],
            ].map(([gx, gy], idx) => {
              const s = spring({
                frame: f - 84 - idx * 3,
                fps,
                config: { damping: 12, stiffness: 130 },
              });
              return (
                <g key={idx} transform={`translate(${gx}, ${gy}) scale(${s})`}>
                  <circle r="30" fill={COLORS.waterLight} opacity="0.88" />
                  <circle r="30" fill="none" stroke="#FFFFFF" strokeWidth="3.5" opacity="0.7" />
                  <circle cx="-9" cy="-10" r="8" fill="#FFFFFF" opacity="0.7" />
                </g>
              );
            })}
        </g>

        {/* Borde superior orgánico del montículo */}
        <path
          d="M 60 660 Q 540 535 1020 660"
          fill="none"
          stroke={revealWave > 0.5 ? "#5D371B" : "#8A6747"}
          strokeWidth="6"
          opacity="0.4"
        />

        {/* Planta que pasa de sedienta a erguida y vital */}
        <OrganicPlant
          x={540}
          soilY={598}
          growth={interpolate(revealWave, [0, 1], [0.45, 0.82])}
          droop={droop}
          frame={f}
          showRoots={true}
          rootGrowth={interpolate(revealWave, [0, 1], [0.35, 0.78])}
          scale={1.08}
        />
      </svg>

      {/* FASE B: Revelación limpia de HydraTerra® */}
      <AbsoluteFill
        style={{
          justifyContent: "flex-start",
          alignItems: "center",
          paddingTop: 220,
          pointerEvents: "none",
          zIndex: 15,
        }}
      >
        <div
          style={{
            opacity: logoPop,
            transform: `scale(${0.8 + 0.2 * logoPop}) translateY(${(1 - logoPop) * 30}px)`,
            background: "rgba(255,255,255,0.92)",
            borderRadius: 48,
            padding: "36px 56px",
            boxShadow: "0 24px 64px rgba(21, 71, 38, 0.16)",
            border: "2px solid rgba(88, 166, 70, 0.22)",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            maxWidth: 920,
          }}
        >
          <Img
            src={staticFile(ASSETS.logoHydraColor)}
            style={{ height: 140, width: "auto", objectFit: "contain" }}
          />
          <div
            style={{
              marginTop: 18,
              fontSize: 38,
              fontWeight: 700,
              color: COLORS.forest,
              textAlign: "center",
              lineHeight: 1.25,
              opacity: subPop,
              transform: `translateY(${(1 - subPop) * 16}px)`,
            }}
          >
            Retención de agua inteligente
            <br />
            <span style={{ color: COLORS.green, fontWeight: 600 }}>
              para un mundo más verde
            </span>
          </div>
        </div>
      </AbsoluteFill>
    </BrandFrame>
  );
};
