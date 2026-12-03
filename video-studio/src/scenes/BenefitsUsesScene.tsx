import React from "react";
import {
  Easing,
  Img,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { BrandFrame } from "../components/BrandFrame";
import { ASSETS, COLORS } from "../theme";

const METRICS = [
  { target: 50, prefix: "-", suffix: "%", label: "Frecuencia\nde riego", color: COLORS.blue },
  { target: 31, prefix: "+", suffix: "%", label: "Agua retenida\nen el suelo", color: COLORS.water },
  { target: 100, prefix: "", suffix: "%", label: "Vegetal y\nbiodegradable", color: COLORS.green },
] as const;

const APPLICATIONS = [
  { img: ASSETS.useHomePots, title: "Maceteros y jardines" },
  { img: ASSETS.useNursery, title: "Viveros y plantines" },
  { img: ASSETS.useAgriculture, title: "Agricultura" },
  { img: ASSETS.useForestry, title: "Reforestación" },
] as const;

/**
 * ACTO 5 — BENEFICIOS RESPALDADOS Y APLICACIONES (0:34 – 0:41 | 210 frames)
 * Parte superior: 3 contadores científicos reales (ensayos HydraTerra®).
 * Parte inferior: Grilla 2x2 con las 4 ilustraciones botánicas 2.5D generadas.
 */
export const BenefitsUsesScene: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();

  const headerSpring = spring({ frame: f - 4, fps, config: { damping: 18 } });

  return (
    <BrandFrame
      variant="light"
      showHeader={true}
      bottomPillText="Una solución versátil para todo cultivo"
    >
      {/* Encabezado */}
      <div
        style={{
          position: "absolute",
          top: 162,
          left: 64,
          right: 64,
          textAlign: "center",
          opacity: headerSpring,
          transform: `translateY(${(1 - headerSpring) * 28}px)`,
        }}
      >
        <div
          style={{
            fontSize: 66,
            fontWeight: 800,
            color: COLORS.forest,
            lineHeight: 1.08,
          }}
        >
          Resultados <span style={{ color: COLORS.green }}>comprobados</span>
        </div>
        <div
          style={{
            marginTop: 10,
            fontSize: 31,
            fontWeight: 500,
            color: COLORS.inkMuted,
          }}
        >
          Desempeño validado en laboratorio y campo
        </div>
      </div>

      {/* 3 Métricas clave con contadores animados */}
      <div
        style={{
          position: "absolute",
          top: 372,
          left: 56,
          right: 56,
          display: "flex",
          gap: 20,
        }}
      >
        {METRICS.map((m, idx) => {
          const pop = spring({
            frame: f - 14 - idx * 10,
            fps,
            config: { damping: 14, stiffness: 120 },
          });
          const val = Math.round(
            interpolate(f, [18 + idx * 10, 62 + idx * 10], [0, m.target], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: Easing.out(Easing.cubic),
            })
          );

          return (
            <div
              key={m.label}
              style={{
                flex: 1,
                background: COLORS.glass,
                borderRadius: 34,
                padding: "28px 18px",
                textAlign: "center",
                boxShadow: "0 16px 38px rgba(21,71,38,0.12)",
                border: "2px solid rgba(255,255,255,0.95)",
                opacity: pop,
                transform: `translateY(${(1 - pop) * 40}px) scale(${0.92 + 0.08 * pop})`,
              }}
            >
              <div
                style={{
                  fontSize: 68,
                  fontWeight: 800,
                  color: m.color,
                  lineHeight: 1,
                }}
              >
                {m.prefix}
                {val}
                {m.suffix}
              </div>
              <div
                style={{
                  marginTop: 12,
                  fontSize: 25,
                  fontWeight: 700,
                  color: COLORS.forest,
                  lineHeight: 1.2,
                  whiteSpace: "pre-line",
                }}
              >
                {m.label}
              </div>
            </div>
          );
        })}
      </div>

      {/* Subtítulo de sección Aplicaciones */}
      <div
        style={{
          position: "absolute",
          top: 678,
          left: 64,
          right: 64,
          textAlign: "center",
          fontSize: 44,
          fontWeight: 800,
          color: COLORS.forest,
          opacity: spring({ frame: f - 44, fps, config: { damping: 18 } }),
        }}
      >
        ¿Dónde puedes usar <span style={{ color: COLORS.blue }}>HydraTerra®</span>?
      </div>

      {/* Grilla 2x2 de ilustraciones botánicas 2.5D */}
      <div
        style={{
          position: "absolute",
          top: 760,
          left: 56,
          right: 56,
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 26,
        }}
      >
        {APPLICATIONS.map((app, idx) => {
          const cardPop = spring({
            frame: f - 52 - idx * 12,
            fps,
            config: { damping: 15, stiffness: 115 },
          });
          const kenBurns = interpolate(f, [50, 210], [1, 1.09], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          });

          return (
            <div
              key={app.title}
              style={{
                background: COLORS.white,
                borderRadius: 36,
                overflow: "hidden",
                boxShadow: "0 18px 42px rgba(21,71,38,0.15)",
                border: "3px solid rgba(255,255,255,0.95)",
                opacity: cardPop,
                transform: `translateY(${(1 - cardPop) * 55}px) scale(${0.92 + 0.08 * cardPop})`,
              }}
            >
              <div style={{ width: "100%", height: 360, overflow: "hidden" }}>
                <Img
                  src={staticFile(app.img)}
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    transform: `scale(${kenBurns})`,
                  }}
                />
              </div>
              <div
                style={{
                  background: COLORS.forest,
                  color: COLORS.white,
                  padding: "18px 20px",
                  textAlign: "center",
                  fontSize: 30,
                  fontWeight: 700,
                  letterSpacing: 0.2,
                }}
              >
                {app.title}
              </div>
            </div>
          );
        })}
      </div>
    </BrandFrame>
  );
};
