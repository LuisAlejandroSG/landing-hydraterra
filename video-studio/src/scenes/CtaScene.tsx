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
import { ASSETS, COLORS } from "../theme";

/**
 * ACTO 6 — CIERRE DE MARCA Y CTA (0:41 – 0:46 | 150 frames)
 * Sello oficial Andes GreenTech + HydraTerra®, dominio oficial andesgreentech.cl
 * e Instagram @hydraterracl.
 */
export const CtaScene: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();

  const logoPop = spring({ frame: f - 6, fps, config: { damping: 14, stiffness: 110 } });
  const textPop = spring({ frame: f - 20, fps, config: { damping: 16, stiffness: 110 } });
  const bagPop = spring({ frame: f - 28, fps, config: { damping: 15, stiffness: 105 } });
  const ctaPop = spring({ frame: f - 40, fps, config: { damping: 13, stiffness: 120 } });

  const pulse = 1 + Math.sin(f * 0.14) * 0.025;
  const floatBag = Math.sin(f * 0.08) * 8;

  return (
    <BrandFrame variant="dark" showHeader={false} showBottomWave={true}>
      {/* Partículas luminosas ascendentes */}
      <svg
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%", pointerEvents: "none" }}
      >
        {Array.from({ length: 16 }).map((_, i) => {
          const cycle = ((f + i * 17) % 120) / 120;
          const x = 90 + ((i * 173) % 900);
          const y = interpolate(cycle, [0, 1], [1760, 220]);
          const r = 5 + (i % 4) * 3;
          return (
            <circle
              key={i}
              cx={x}
              cy={y}
              r={r}
              fill={i % 2 === 0 ? "#8EE47B" : COLORS.waterLight}
              opacity={Math.sin(cycle * Math.PI) * 0.42}
            />
          );
        })}
      </svg>

      {/* Lockup dual de marcas en la parte superior */}
      <div
        style={{
          position: "absolute",
          top: 120,
          left: 0,
          right: 0,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 0,
          opacity: logoPop,
          transform: `scale(${0.86 + 0.14 * logoPop})`,
        }}
      >
        <div
          style={{
            background: "rgba(255,255,255,0.96)",
            borderRadius: 34,
            padding: "16px 40px",
            boxShadow: "0 18px 44px rgba(0,0,0,0.26)",
          }}
        >
          <Img
            src={staticFile(ASSETS.logoAndes)}
            style={{ height: 82, width: "auto", objectFit: "contain" }}
          />
        </div>

        <Img
          src={staticFile(ASSETS.logoHydraLight)}
          style={{
            height: 290,
            width: "auto",
            objectFit: "contain",
            marginTop: -32,
            marginBottom: -44,
          }}
        />
      </div>

      {/* Mensaje principal */}
      <div
        style={{
          position: "absolute",
          top: 520,
          left: 72,
          right: 72,
          textAlign: "center",
          opacity: textPop,
          transform: `translateY(${(1 - textPop) * 34}px)`,
        }}
      >
        <div
          style={{
            fontSize: 82,
            fontWeight: 800,
            color: COLORS.white,
            lineHeight: 1.08,
            textShadow: "0 10px 30px rgba(0,0,0,0.25)",
          }}
        >
          Cultiva un futuro
          <br />
          <span style={{ color: "#9AF086" }}>más verde</span>
        </div>
        <div
          style={{
            marginTop: 22,
            fontSize: 38,
            fontWeight: 500,
            color: "rgba(235, 250, 232, 0.92)",
            lineHeight: 1.3,
          }}
        >
          La forma inteligente de regar.
        </div>
      </div>

      {/* Envase Doypack Kraft 250g flotando como recordación final */}
      <div
        style={{
          position: "absolute",
          top: 845,
          left: 0,
          right: 0,
          display: "flex",
          justifyContent: "center",
          opacity: bagPop,
          transform: `translateY(${(1 - bagPop) * 80 + floatBag}px) scale(${0.86 + 0.14 * bagPop})`,
        }}
      >
        <Img
          src={staticFile(ASSETS.bag250g)}
          style={{
            height: 440,
            width: "auto",
            objectFit: "contain",
            filter: "drop-shadow(0 28px 46px rgba(0,0,0,0.38))",
          }}
        />
      </div>

      {/* Botón CTA oficial + Instagram + sello Chile */}
      <div
        style={{
          position: "absolute",
          bottom: 185,
          left: 64,
          right: 64,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 24,
          opacity: ctaPop,
          transform: `translateY(${(1 - ctaPop) * 40}px)`,
        }}
      >
        <div
          style={{
            background: COLORS.white,
            color: COLORS.forest,
            fontSize: 50,
            fontWeight: 800,
            padding: "24px 66px",
            borderRadius: 64,
            boxShadow: "0 20px 48px rgba(0,0,0,0.28)",
            transform: `scale(${pulse})`,
            letterSpacing: 0.4,
          }}
        >
          andesgreentech.cl
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 22,
            color: "rgba(235, 250, 232, 0.92)",
            fontSize: 32,
            fontWeight: 600,
          }}
        >
          <span>@hydraterracl</span>
          <span style={{ opacity: 0.5 }}>•</span>
          <span>Elaborado en Chile</span>
        </div>

        <div
          style={{
            fontSize: 24,
            fontWeight: 500,
            color: "rgba(210, 240, 215, 0.72)",
            letterSpacing: 0.6,
          }}
        >
          Patente Internacional PCT/CL2023/050098
        </div>
      </div>
    </BrandFrame>
  );
};
