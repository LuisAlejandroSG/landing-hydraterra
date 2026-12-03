import React from "react";
import {
  Easing,
  interpolate,
  interpolateColors,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { BrandFrame } from "../components/BrandFrame";
import { OrganicPlant } from "../components/OrganicPlant";
import { COLORS } from "../theme";

const GRANULES: [number, number, number][] = [
  // [x, y, sizeWeight]
  [210, 620, 0.92],
  [335, 675, 1.08],
  [460, 635, 1.0],
  [615, 640, 1.05],
  [745, 675, 0.96],
  [865, 625, 0.9],
  [265, 785, 1.02],
  [410, 810, 1.12],
  [540, 765, 1.15],
  [675, 805, 1.08],
  [815, 780, 0.95],
  [325, 910, 0.94],
  [480, 925, 1.04],
  [620, 920, 1.0],
  [755, 900, 0.92],
];

const PHASES = [
  {
    n: 1,
    tag: "CAPTURA",
    title: "Absorbe hasta 300× su peso",
    text: "Sus partículas vegetales se hidratan al instante formando perlas de gel.",
    color: COLORS.blue,
  },
  {
    n: 2,
    tag: "ALMACENA",
    title: "Batería hídrica en la raíz",
    text: "Retiene el agua en la rizósfera y evita pérdidas por drenaje y evaporación.",
    color: COLORS.water,
  },
  {
    n: 3,
    tag: "LIBERA",
    title: "Hidratación por hasta 30 días",
    text: "Entrega el agua gradualmente a medida que la planta la necesita.",
    color: COLORS.green,
  },
  {
    n: 4,
    tag: "SE BIODEGRADA",
    title: "Sin residuos · 66,4% materia orgánica",
    text: "Completa su ciclo natural y se integra nutriendo el suelo, libre de microplásticos.",
    color: COLORS.forest,
  },
] as const;

/**
 * ACTO 4 — ¿CÓMO FUNCIONA BAJO TIERRA? (0:22 – 0:34 | 360 frames)
 * Plano secuencia subterráneo SIN CORTES con 4 fases fluidas:
 *  0–95:   1. Captura (lluvia + hinchamiento 1x -> 300x)
 *  95–175: 2. Almacena (halo protector en la rizósfera)
 *  175–285: 3. Libera (Día 1 -> Día 30, pulsos a raíces + crecimiento de planta)
 *  285–360: 4. Se biodegrada (integración orgánica dorada-verde al suelo)
 */
export const HowItWorksScene: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();

  const phaseIdx = f < 95 ? 0 : f < 175 ? 1 : f < 285 ? 2 : 3;
  const phaseStart = phaseIdx === 0 ? 0 : phaseIdx === 1 ? 95 : phaseIdx === 2 ? 175 : 285;
  const localF = f - phaseStart;
  const phase = PHASES[phaseIdx];

  // Suave paneo vertical de cámara hacia la rizósfera al entrar en la escena
  const camY = interpolate(f, [0, 35, 175, 285], [40, 0, -18, 12], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });

  // Factor de hinchamiento de los gránulos (0 = seco, 1 = perla llena 300x)
  const swell = interpolate(f, [24, 88, 175, 285, 345], [0, 1, 1, 0.42, 0.08], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Factor de biodegradación (fase 4)
  const bioProgress = interpolate(f, [285, 348], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Crecimiento continuo de planta y raíces
  const plantGrowth = interpolate(f, [0, 175, 285, 360], [0.28, 0.42, 0.96, 1.05], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const rootGrowth = interpolate(f, [0, 95, 280], [0.35, 0.55, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Contadores dinámicos
  const waterX = Math.round(
    interpolate(f, [24, 86], [1, 300], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.cubic),
    })
  );
  const dayCount = Math.round(
    interpolate(f, [180, 276], [1, 30], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    })
  );

  // Halo protector en fase 2 (Almacena)
  const shieldOpacity = interpolate(f, [95, 118, 165, 185], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const cardSpring = spring({
    frame: localF,
    fps,
    config: { damping: 16, stiffness: 130 },
  });

  const soilY = 470;

  return (
    <BrandFrame variant="light" showHeader={true} showBottomWave={false}>
      {/* Título superior persistente */}
      <div
        style={{
          position: "absolute",
          top: 158,
          left: 64,
          right: 64,
          textAlign: "center",
          zIndex: 15,
        }}
      >
        <div
          style={{
            fontSize: 68,
            fontWeight: 800,
            color: COLORS.forest,
            lineHeight: 1.08,
          }}
        >
          ¿Cómo funciona <span style={{ color: COLORS.blue }}>bajo tierra</span>?
        </div>

        {/* Barra de progreso de las 4 fases */}
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            gap: 14,
            marginTop: 22,
          }}
        >
          {PHASES.map((p, idx) => {
            const active = idx === phaseIdx;
            const passed = idx < phaseIdx;
            return (
              <div
                key={p.tag}
                style={{
                  padding: "8px 20px",
                  borderRadius: 24,
                  fontSize: 24,
                  fontWeight: 700,
                  background: active
                    ? p.color
                    : passed
                    ? "rgba(21,71,38,0.16)"
                    : "rgba(255,255,255,0.75)",
                  color: active ? COLORS.white : COLORS.forest,
                  boxShadow: active ? "0 8px 20px rgba(21,71,38,0.22)" : "none",
                  transition: "all 0.2s",
                }}
              >
                {p.n}. {p.tag}
              </div>
            );
          })}
        </div>
      </div>

      {/* DIAGRAMA SUBTERRÁNEO CONTINUO (se extiende hasta el fondo para un look inmersivo) */}
      <div
        style={{
          position: "absolute",
          top: 345,
          left: 0,
          width: 1080,
          height: 1620,
          transform: `translateY(${camY}px)`,
        }}
      >
        {/* Badge contextual flotante (300x / Día 1..30 / 66,4% M.O.) */}
        <div
          style={{
            position: "absolute",
            top: 40,
            right: 58,
            zIndex: 14,
          }}
        >
          {phaseIdx === 0 && (
            <div
              style={{
                background: COLORS.blue,
                color: COLORS.white,
                borderRadius: 34,
                padding: "14px 30px",
                fontSize: 42,
                fontWeight: 800,
                boxShadow: "0 14px 32px rgba(30,111,217,0.32)",
              }}
            >
              {waterX}× su peso
            </div>
          )}
          {phaseIdx === 1 && (
            <div
              style={{
                background: COLORS.water,
                color: COLORS.white,
                borderRadius: 34,
                padding: "14px 30px",
                fontSize: 36,
                fontWeight: 800,
                boxShadow: "0 14px 32px rgba(63,169,214,0.34)",
              }}
            >
              Batería Hídrica
            </div>
          )}
          {phaseIdx === 2 && (
            <div
              style={{
                background: COLORS.forest,
                color: COLORS.white,
                borderRadius: 34,
                padding: "14px 32px",
                fontSize: 44,
                fontWeight: 800,
                boxShadow: "0 14px 32px rgba(21,71,38,0.32)",
              }}
            >
              Día {dayCount}
            </div>
          )}
          {phaseIdx === 3 && (
            <div
              style={{
                background: COLORS.green,
                color: COLORS.white,
                borderRadius: 34,
                padding: "14px 30px",
                fontSize: 36,
                fontWeight: 800,
                boxShadow: "0 14px 32px rgba(46,155,79,0.32)",
              }}
            >
              66,4% Materia Orgánica
            </div>
          )}
        </div>

        <svg viewBox="0 0 1080 1620" style={{ width: "100%", height: "100%" }}>
          <defs>
            <linearGradient id="soilStrata1" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={COLORS.soilTop} />
              <stop offset="32%" stopColor={COLORS.soilMid} />
              <stop offset="100%" stopColor="#2F1A0B" />
            </linearGradient>
            <radialGradient id="pearlGrad" cx="35%" cy="30%" r="65%">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="35%" stopColor="#94E0FF" />
              <stop offset="100%" stopColor="#1E7AD9" />
            </radialGradient>
            <radialGradient id="rhizoHalo" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#7ED0F5" stopOpacity="0.45" />
              <stop offset="70%" stopColor="#3FA9D6" stopOpacity="0.16" />
              <stop offset="100%" stopColor="#3FA9D6" stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* Corte transversal orgánico del suelo (ondulado, con estratos ricos hasta el fondo) */}
          <path
            d={`M 0 ${soilY + 12} Q 270 ${soilY - 22} 540 ${soilY} T 1080 ${soilY + 10} L 1080 1620 L 0 1620 Z`}
            fill="url(#soilStrata1)"
          />
          {/* Estrato medio ligeramente más oscuro */}
          <path
            d="M 0 740 Q 320 695 640 745 T 1080 725 L 1080 1620 L 0 1620 Z"
            fill="#3B210E"
            opacity="0.34"
          />
          {/* Grano orgánico del suelo */}
          {Array.from({ length: 75 }).map((_, i) => (
            <circle
              key={i}
              cx={(i * 193 + 40) % 1040}
              cy={soilY + 35 + ((i * 113) % 1060)}
              r={3.5 + (i % 4) * 1.4}
              fill={i % 3 === 0 ? "#A97447" : "#2D180A"}
              opacity={0.34}
            />
          ))}

          {/* Halo protector de la batería hídrica (Fase 2: Almacena) */}
          {shieldOpacity > 0.01 && (
            <g opacity={shieldOpacity}>
              <ellipse
                cx="540"
                cy="755"
                rx={385 + Math.sin(f * 0.14) * 10}
                ry={220 + Math.cos(f * 0.14) * 8}
                fill="url(#rhizoHalo)"
              />
              <ellipse
                cx="540"
                cy="755"
                rx="370"
                ry="205"
                fill="none"
                stroke={COLORS.waterLight}
                strokeWidth="4"
                strokeDasharray="14 12"
                opacity="0.72"
              />
            </g>
          )}

          {/* Planta y raíces creciendo de forma continua */}
          <OrganicPlant
            x={540}
            soilY={soilY + 2}
            growth={plantGrowth}
            frame={f}
            showRoots={true}
            rootGrowth={rootGrowth}
            scale={1.08}
          />

          {/* Gránulos vegetales -> Perlas de hidrogel cristalinas -> Nutriente orgánico */}
          {GRANULES.map(([gx, gy, w], i) => {
            const breathe = Math.sin(f * 0.1 + i) * 2.2 * swell;
            const r = (12 + swell * 30) * w + breathe;
            const fillColor =
              bioProgress > 0.05
                ? interpolateColors(bioProgress, [0, 1], [COLORS.waterLight, COLORS.leafLight])
                : interpolateColors(swell, [0, 0.35, 1], [COLORS.granule, "#72C8F0", "#3FA9D6"]);

            const pearlOpacity = interpolate(bioProgress, [0, 1], [0.94, 0.25]);

            return (
              <g key={i}>
                {/* Cuerpo del gránulo / perla */}
                <circle
                  cx={gx}
                  cy={gy}
                  r={Math.max(6, r)}
                  fill={swell > 0.45 && bioProgress < 0.2 ? "url(#pearlGrad)" : fillColor}
                  stroke={swell > 0.2 ? "#FFFFFF" : COLORS.granuleStroke}
                  strokeWidth={swell > 0.2 ? 3 : 2}
                  opacity={pearlOpacity}
                />
                {/* Brillo especular de gel hidratado */}
                {swell > 0.3 && bioProgress < 0.4 && (
                  <circle
                    cx={gx - r * 0.28}
                    cy={gy - r * 0.28}
                    r={r * 0.26}
                    fill="#FFFFFF"
                    opacity={0.7 * (1 - bioProgress)}
                  />
                )}

                {/* Destellos orgánicos de biodegradación (Fase 4) */}
                {bioProgress > 0.1 && (
                  <g opacity={Math.sin(bioProgress * Math.PI) * 0.95}>
                    <circle
                      cx={gx + Math.cos(i * 2.1) * bioProgress * 34}
                      cy={gy + Math.sin(i * 2.1) * bioProgress * 28}
                      r={6}
                      fill={COLORS.goldLight}
                    />
                    <circle
                      cx={gx - Math.sin(i * 1.7) * bioProgress * 28}
                      cy={gy - Math.cos(i * 1.7) * bioProgress * 26}
                      r={5}
                      fill={COLORS.leafLight}
                    />
                  </g>
                )}
              </g>
            );
          })}

          {/* Gotas de lluvia / riego cayendo en Fase 1 (Captura) */}
          {phaseIdx === 0 &&
            Array.from({ length: 12 }).map((_, i) => {
              const t = (f - i * 5) / 36;
              const vis = t > 0 && t < 1;
              const dx = 140 + i * 74;
              const dy = interpolate(t, [0, 1], [120, soilY + 95]);
              return (
                <path
                  key={i}
                  d={`M ${dx} ${dy} q 11 22 0 34 q -11 -12 0 -34 Z`}
                  fill={COLORS.waterLight}
                  stroke="#FFFFFF"
                  strokeWidth="2.5"
                  opacity={vis ? Math.sin(t * Math.PI) : 0}
                />
              );
            })}

          {/* Micro-pulsos de agua viajando desde las perlas hacia las raíces (Fase 3: Libera) */}
          {phaseIdx === 2 &&
            GRANULES.slice(0, 11).map(([gx, gy], i) => {
              const ph = ((f - 175 + i * 9) % 48) / 48;
              const targetX = 540 + (gx < 540 ? -42 : 42);
              const targetY = soilY + 85;
              const px = interpolate(ph, [0, 1], [gx, targetX]);
              const py = interpolate(ph, [0, 1], [gy, targetY]);
              return (
                <g key={i} opacity={Math.sin(ph * Math.PI)}>
                  <circle cx={px} cy={py} r={10} fill="#FFFFFF" stroke={COLORS.water} strokeWidth="4" />
                </g>
              );
            })}
        </svg>
      </div>

      {/* TARJETA INFERIOR DINÁMICA DE LA FASE ACTIVA */}
      <div
        style={{
          position: "absolute",
          left: 58,
          right: 58,
          bottom: 72,
          background: "rgba(255, 255, 255, 0.96)",
          borderRadius: 42,
          padding: "34px 40px",
          display: "flex",
          alignItems: "center",
          gap: 32,
          boxShadow: "0 22px 58px rgba(13, 56, 30, 0.34)",
          border: `3px solid ${phase.color}44`,
          transform: `translateY(${(1 - cardSpring) * 70}px) scale(${0.96 + 0.04 * cardSpring})`,
          opacity: cardSpring,
          zIndex: 20,
        }}
      >
        <div
          style={{
            minWidth: 102,
            height: 102,
            borderRadius: 51,
            background: phase.color,
            color: COLORS.white,
            fontSize: 54,
            fontWeight: 800,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            boxShadow: `0 12px 26px ${phase.color}55`,
          }}
        >
          {phase.n}
        </div>
        <div>
          <div
            style={{
              fontSize: 44,
              fontWeight: 800,
              color: COLORS.forest,
              lineHeight: 1.12,
            }}
          >
            {phase.title}
          </div>
          <div
            style={{
              fontSize: 30,
              fontWeight: 500,
              color: COLORS.inkMuted,
              marginTop: 8,
              lineHeight: 1.28,
            }}
          >
            {phase.text}
          </div>
        </div>
      </div>
    </BrandFrame>
  );
};
