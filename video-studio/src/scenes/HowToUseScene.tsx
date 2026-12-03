import React from "react";
import {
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

const STEPS = [
  {
    n: 1,
    title: "Prepara el suelo",
    desc: "Suelta y limpia la tierra alrededor de la zona de plantación.",
  },
  {
    n: 2,
    title: "Aplica el producto",
    desc: "Mezcla HydraTerra® en el sustrato o aplícalo pre-hidratado.",
  },
  {
    n: 3,
    title: "Riega para activar",
    desc: "Un primer riego activa los gránulos vegetales al instante.",
  },
  {
    n: 4,
    title: "Disfruta resultados",
    desc: "Plantas con reserva de agua constante y mayor vitalidad.",
  },
] as const;

/**
 * ACTO 3 — ¿CÓMO SE USA? (0:13 – 0:22 | 270 frames)
 * Coreografía interactiva en 4 pasos con los props ilustrados 2.5D
 * (palita, cuchara + gránulos cayendo, regadera verde + lluvia, brote creciendo).
 */
export const HowToUseScene: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();

  const headerSpring = spring({ frame: f - 4, fps, config: { damping: 18 } });

  // Cada paso tiene un foco de ~64 frames dentro de los 270 frames
  const activeStep = f < 66 ? 0 : f < 134 ? 1 : f < 202 ? 2 : 3;
  const localF =
    activeStep === 0 ? f : activeStep === 1 ? f - 66 : activeStep === 2 ? f - 134 : f - 202;

  const propEnter = spring({
    frame: localF,
    fps,
    config: { damping: 14, stiffness: 120 },
  });

  // Animaciones específicas de cada prop en el escenario superior
  const trowelDig = Math.sin(localF * 0.22) * 14;
  const scoopTilt = interpolate(localF, [6, 26], [-8, 16], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const canTilt = interpolate(localF, [6, 22], [8, -14], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <BrandFrame
      variant="light"
      showHeader={true}
      bottomPillText="Fácil, rápido y adaptable a todo cultivo"
    >
      {/* Encabezado */}
      <div
        style={{
          position: "absolute",
          top: 165,
          left: 64,
          right: 64,
          textAlign: "center",
          opacity: headerSpring,
          transform: `translateY(${(1 - headerSpring) * 28}px)`,
        }}
      >
        <div
          style={{
            fontSize: 70,
            fontWeight: 800,
            color: COLORS.forest,
            lineHeight: 1.08,
          }}
        >
          ¿Cómo aplicar <span style={{ color: COLORS.green }}>HydraTerra®</span>?
        </div>
        <div
          style={{
            marginTop: 10,
            fontSize: 32,
            fontWeight: 500,
            color: COLORS.inkMuted,
          }}
        >
          Solo 4 pasos simples para potenciar cada riego
        </div>
      </div>

      {/* ESCENARIO ANIMADO SUPERIOR (muestra en vivo el paso activo) */}
      <div
        style={{
          position: "absolute",
          top: 382,
          left: 64,
          right: 64,
          height: 500,
          borderRadius: 44,
          background: "linear-gradient(180deg, rgba(255,255,255,0.92) 0%, rgba(232,243,248,0.86) 100%)",
          boxShadow: "0 20px 52px rgba(21,71,38,0.12)",
          border: "2px solid rgba(255,255,255,0.95)",
          overflow: "hidden",
        }}
      >
        {/* Etiqueta del paso activo en esquina superior izquierda */}
        <div
          style={{
            position: "absolute",
            top: 26,
            left: 28,
            background: COLORS.forest,
            color: COLORS.white,
            fontSize: 30,
            fontWeight: 800,
            padding: "10px 26px",
            borderRadius: 30,
            zIndex: 12,
          }}
        >
          PASO {activeStep + 1} DE 4
        </div>

        {/* Montículo de tierra estilizado en el fondo del escenario */}
        <svg
          viewBox="0 0 952 500"
          style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
        >
          <defs>
            <linearGradient id="stageSoil" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={COLORS.soilTop} />
              <stop offset="100%" stopColor={COLORS.soilDeep} />
            </linearGradient>
          </defs>

          {/* Suelo fértil en la base de borde a borde */}
          <path
            d="M 0 462 Q 476 288 952 462 L 952 505 L 0 505 Z"
            fill="url(#stageSoil)"
          />

          {/* Gránulos dorados cayendo en el Paso 2 */}
          {activeStep === 1 &&
            Array.from({ length: 14 }).map((_, i) => {
              const t = (localF - 10 - i * 3) / 26;
              const vis = t > 0 && t < 1;
              const gx = 485 + ((i % 5) - 2) * 26 + Math.sin(i * 3) * 14;
              const gy = interpolate(t, [0, 1], [215, 388]);
              return (
                <circle
                  key={i}
                  cx={gx}
                  cy={gy}
                  r={7 + (i % 3) * 2}
                  fill={COLORS.granule}
                  stroke={COLORS.granuleStroke}
                  strokeWidth="2"
                  opacity={vis ? 1 : 0}
                />
              );
            })}

          {/* Gránulos ya reposando en la tierra en pasos 2, 3 y 4 */}
          {activeStep >= 1 &&
            [
              [360, 418],
              [420, 405],
              [476, 396],
              [535, 404],
              [592, 418],
              [445, 442],
              [515, 440],
            ].map(([x, y], i) => {
              const hydrated = activeStep >= 2 ? Math.min(1, (f - 148) / 35) : 0;
              const h = Math.max(0, hydrated);
              return (
                <circle
                  key={i}
                  cx={x}
                  cy={y}
                  r={8 + h * 11}
                  fill={h > 0.2 ? COLORS.waterLight : COLORS.granule}
                  stroke={h > 0.2 ? "#FFFFFF" : COLORS.granuleStroke}
                  strokeWidth="2.5"
                  opacity="0.92"
                />
              );
            })}

          {/* Arcos de agua desde la regadera en el Paso 3 */}
          {activeStep === 2 &&
            Array.from({ length: 12 }).map((_, i) => {
              const cycle = ((localF - 8 + i * 5) % 28) / 28;
              const active = localF > 8;
              const wx = interpolate(cycle, [0, 1], [520, 380 + (i % 4) * 52]);
              const wy = interpolate(cycle, [0, 1], [220, 400]);
              return (
                <path
                  key={i}
                  d={`M ${wx} ${wy} q 7 15 0 22 q -7 -7 0 -22 Z`}
                  fill={COLORS.water}
                  opacity={active ? Math.sin(cycle * Math.PI) : 0}
                />
              );
            })}

          {/* Planta creciendo en pasos 3 y 4 */}
          {activeStep >= 2 && (
            <OrganicPlant
              x={476}
              soilY={385}
              growth={
                activeStep === 2
                  ? interpolate(localF, [0, 68], [0.22, 0.45], { extrapolateRight: "clamp" })
                  : interpolate(localF, [0, 50], [0.45, 0.96], { extrapolateRight: "clamp" })
              }
              frame={f}
              scale={0.85}
            />
          )}
        </svg>

        {/* Prop 1: Palita removiendo suelo */}
        {activeStep === 0 && (
          <div
            style={{
              position: "absolute",
              right: 220,
              top: 76,
              opacity: propEnter,
              transform: `translate(${trowelDig}px, ${-trowelDig * 0.6}px) rotate(${-12 + trowelDig * 0.8}deg) scale(${0.8 + 0.2 * propEnter})`,
            }}
          >
            <Img
              src={staticFile(ASSETS.propTrowel)}
              style={{
                width: 320,
                height: "auto",
                filter: "drop-shadow(0 16px 24px rgba(21,71,38,0.22))",
              }}
            />
          </div>
        )}

        {/* Prop 2: Cuchara de madera vertiendo gránulos */}
        {activeStep === 1 && (
          <div
            style={{
              position: "absolute",
              left: 240,
              top: 48,
              opacity: propEnter,
              transform: `rotate(${scoopTilt}deg) scale(${0.82 + 0.18 * propEnter})`,
            }}
          >
            <Img
              src={staticFile(ASSETS.propScoop)}
              style={{
                width: 325,
                height: "auto",
                filter: "drop-shadow(0 16px 24px rgba(70,40,18,0.22))",
              }}
            />
          </div>
        )}

        {/* Prop 3: Regadera verde activando el hidrogel */}
        {activeStep === 2 && (
          <div
            style={{
              position: "absolute",
              right: 115,
              top: 44,
              opacity: propEnter,
              transform: `rotate(${canTilt}deg) scale(${0.84 + 0.16 * propEnter})`,
            }}
          >
            <Img
              src={staticFile(ASSETS.propWateringCan)}
              style={{
                width: 340,
                height: "auto",
                filter: "drop-shadow(0 18px 26px rgba(21,71,38,0.22))",
              }}
            />
          </div>
        )}
      </div>

      {/* LISTA DE 4 TARJETAS (estilo afiche, con highlight dinámico en el paso activo) */}
      <div
        style={{
          position: "absolute",
          top: 916,
          left: 64,
          right: 64,
          display: "flex",
          flexDirection: "column",
          gap: 20,
        }}
      >
        {STEPS.map((st, idx) => {
          const isCurrent = idx === activeStep;
          const isDone = idx < activeStep;
          const cardIn = spring({
            frame: f - 10 - idx * 8,
            fps,
            config: { damping: 16 },
          });

          return (
            <div
              key={st.n}
              style={{
                background: isCurrent ? "#FFFFFF" : "rgba(255,255,255,0.72)",
                borderRadius: 34,
                padding: "24px 32px",
                display: "flex",
                alignItems: "center",
                gap: 28,
                border: isCurrent
                  ? `4px solid ${COLORS.green}`
                  : "2px solid rgba(255,255,255,0.9)",
                boxShadow: isCurrent
                  ? "0 18px 42px rgba(46, 155, 79, 0.24)"
                  : "0 8px 22px rgba(21, 71, 38, 0.07)",
                transform: `scale(${isCurrent ? 1.025 : 0.985}) translateY(${(1 - cardIn) * 40}px)`,
                opacity: cardIn * (isCurrent ? 1 : isDone ? 0.88 : 0.62),
              }}
            >
              <div
                style={{
                  minWidth: 78,
                  height: 78,
                  borderRadius: 39,
                  background: isCurrent
                    ? COLORS.green
                    : isDone
                    ? COLORS.forest
                    : "#B9DBB2",
                  color: COLORS.white,
                  fontSize: 42,
                  fontWeight: 800,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  boxShadow: isCurrent ? "0 8px 20px rgba(46,155,79,0.35)" : "none",
                }}
              >
                {isDone ? "✓" : st.n}
              </div>
              <div>
                <div
                  style={{
                    fontSize: 38,
                    fontWeight: 800,
                    color: COLORS.forest,
                    lineHeight: 1.12,
                  }}
                >
                  {st.title}
                </div>
                <div
                  style={{
                    fontSize: 27,
                    fontWeight: 500,
                    color: COLORS.inkMuted,
                    marginTop: 4,
                    lineHeight: 1.25,
                  }}
                >
                  {st.desc}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </BrandFrame>
  );
};
