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
import {
  IconLeaf,
  IconPatent,
  IconShieldCheck,
} from "../components/Icons";
import { ASSETS, COLORS } from "../theme";

const PILLS = [
  {
    icon: "leaf",
    title: "100% Origen Vegetal",
    desc: "Polisacáridos naturales de celulosa superabsorbente",
    accent: COLORS.green,
  },
  {
    icon: "shield",
    title: "Sin microplásticos ni acrilatos",
    desc: "Seguro para tus plantas, el suelo y el medio ambiente",
    accent: COLORS.blueDeep,
  },
  {
    icon: "patent",
    title: "Biotecnología Chilena Patentada",
    desc: "Desarrollado por Andes GreenTech · PCT/CL2023/050098",
    accent: COLORS.forest,
  },
] as const;

/**
 * ACTO 2 — ¿QUÉ ES HYDRATERRA®? (0:05.5 – 0:13 | 225 frames)
 * Presenta el envase real Doypack Kraft 250g + cuchara ilustrada 2.5D con gránulos
 * y los 3 diferenciadores clave frente a hidrogeles sintéticos.
 */
export const WhatIsScene: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleSpring = spring({ frame: f - 4, fps, config: { damping: 18 } });
  const bagSpring = spring({ frame: f - 14, fps, config: { damping: 14, stiffness: 95 } });
  const scoopSpring = spring({ frame: f - 28, fps, config: { damping: 15, stiffness: 100 } });

  const floatY = Math.sin(f * 0.06) * 10;
  const scoopFloat = Math.cos(f * 0.065) * 7;

  return (
    <BrandFrame
      variant="light"
      showHeader={true}
      bottomPillText="Hidrogel inteligente de origen vegetal"
    >
      {/* Título principal */}
      <div
        style={{
          position: "absolute",
          top: 168,
          left: 68,
          right: 68,
          textAlign: "center",
          opacity: titleSpring,
          transform: `translateY(${(1 - titleSpring) * 32}px)`,
        }}
      >
        <div
          style={{
            fontSize: 74,
            fontWeight: 800,
            color: COLORS.forest,
            lineHeight: 1.08,
          }}
        >
          ¿Qué es <span style={{ color: COLORS.blue }}>HydraTerra®</span>?
        </div>
        <div
          style={{
            marginTop: 14,
            fontSize: 34,
            fontWeight: 500,
            color: COLORS.inkMuted,
            lineHeight: 1.3,
          }}
        >
          El aliado natural que guarda el agua justo donde tus plantas la necesitan.
        </div>
      </div>

      {/* Escenario del producto: Envase Real Doypack Kraft 250g + Cuchara 2.5D */}
      <div
        style={{
          position: "absolute",
          top: 410,
          left: 0,
          right: 0,
          height: 670,
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        {/* Aura orgánica detrás del envase */}
        <div
          style={{
            position: "absolute",
            width: 580,
            height: 580,
            borderRadius: "50%",
            background:
              "radial-gradient(circle, rgba(255,255,255,0.95) 0%, rgba(126,208,245,0.28) 52%, rgba(88,166,70,0) 74%)",
            transform: `scale(${0.85 + 0.15 * bagSpring})`,
          }}
        />

        {/* Sombra de contacto realista */}
        <div
          style={{
            position: "absolute",
            bottom: 24,
            width: 380,
            height: 44,
            borderRadius: "50%",
            background: "rgba(21, 71, 38, 0.22)",
            filter: "blur(14px)",
            transform: `scale(${interpolate(floatY, [-10, 10], [0.92, 1.06])})`,
          }}
        />

        {/* Envase Real Doypack Kraft 250g */}
        <div
          style={{
            position: "relative",
            transform: `translateX(-88px) translateY(${(1 - bagSpring) * 140 + floatY}px) scale(${0.82 + 0.18 * bagSpring}) rotate(${(1 - bagSpring) * -6}deg)`,
            opacity: bagSpring,
            zIndex: 8,
          }}
        >
          <Img
            src={staticFile(ASSETS.bag250g)}
            style={{
              height: 585,
              width: "auto",
              objectFit: "contain",
              filter: "drop-shadow(0 26px 38px rgba(21,71,38,0.22))",
            }}
          />

          {/* Badge de formato 250 g */}
          <div
            style={{
              position: "absolute",
              top: 22,
              left: -34,
              background: COLORS.forest,
              color: COLORS.white,
              fontSize: 30,
              fontWeight: 800,
              padding: "10px 24px",
              borderRadius: 30,
              boxShadow: "0 12px 24px rgba(21,71,38,0.28)",
              transform: `rotate(-7deg) scale(${bagSpring})`,
            }}
          >
            250 g · 2 kg
          </div>
        </div>

        {/* Cuchara de madera 2.5D con gránulos dorados */}
        <div
          style={{
            position: "absolute",
            right: 54,
            bottom: 44,
            transform: `translateY(${(1 - scoopSpring) * 90 + scoopFloat}px) scale(${0.75 + 0.25 * scoopSpring}) rotate(${-8 + Math.sin(f * 0.05) * 3}deg)`,
            opacity: scoopSpring,
            zIndex: 10,
          }}
        >
          <Img
            src={staticFile(ASSETS.propScoop)}
            style={{
              width: 390,
              height: "auto",
              objectFit: "contain",
              filter: "drop-shadow(0 20px 28px rgba(70,40,18,0.24))",
            }}
          />
        </div>
      </div>

      {/* 3 Tarjetas de diferenciadores clave */}
      <div
        style={{
          position: "absolute",
          top: 1110,
          left: 64,
          right: 64,
          display: "flex",
          flexDirection: "column",
          gap: 24,
        }}
      >
        {PILLS.map((item, idx) => {
          const p = spring({
            frame: f - 52 - idx * 18,
            fps,
            config: { damping: 16, stiffness: 115 },
          });
          return (
            <div
              key={item.title}
              style={{
                background: COLORS.glass,
                borderRadius: 34,
                padding: "26px 34px",
                display: "flex",
                alignItems: "center",
                gap: 28,
                boxShadow: "0 14px 36px rgba(21, 71, 38, 0.11)",
                border: "2px solid rgba(255,255,255,0.95)",
                opacity: p,
                transform: `translateX(${(1 - p) * 160}px)`,
              }}
            >
              <div
                style={{
                  minWidth: 82,
                  height: 82,
                  borderRadius: 26,
                  background: `${item.accent}18`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                {item.icon === "leaf" && <IconLeaf size={46} color={item.accent} />}
                {item.icon === "shield" && <IconShieldCheck size={46} color={item.accent} />}
                {item.icon === "patent" && <IconPatent size={46} color={item.accent} />}
              </div>
              <div>
                <div
                  style={{
                    fontSize: 38,
                    fontWeight: 800,
                    color: COLORS.forest,
                    lineHeight: 1.15,
                  }}
                >
                  {item.title}
                </div>
                <div
                  style={{
                    fontSize: 28,
                    fontWeight: 500,
                    color: COLORS.inkMuted,
                    marginTop: 4,
                    lineHeight: 1.25,
                  }}
                >
                  {item.desc}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </BrandFrame>
  );
};
