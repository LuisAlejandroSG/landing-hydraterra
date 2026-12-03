import React from "react";
import {
  AbsoluteFill,
  Img,
  Sequence,
  interpolate,
  interpolateColors,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { loadFont } from "@remotion/google-fonts/Poppins";

const { fontFamily } = loadFont("normal", { weights: ["500", "700", "800"] });

/* ---------- Identidad visual (sacada de la infografía) ---------- */
const C = {
  deep: "#0F5B3A",
  green: "#2E9B4F",
  mint: "#EAF7E4",
  blue: "#1E6FD9",
  water: "#7CC8FF",
  soil: "#7A4B2A",
  soilDark: "#5A3519",
  sand: "#D8B273",
  ink: "#16382A",
};

// Pon aquí tus logos recortados en /public (ej. "logo-andes.png"). Si es null, usa texto.
const LOGO_ANDES: string | null = null;
const LOGO_HYDRA: string | null = null;

/* ---------- Duración de escenas (30 fps) ---------- */
const S = { hook: 120, capture: 150, store: 150, release: 150, benefits: 120, cta: 120 };
export const TOTAL = Object.values(S).reduce((a, b) => a + b, 0); // 810 frames = 27 s

/* ---------- Piezas base ---------- */
const Scene: React.FC<{ dur: number; children: React.ReactNode }> = ({ dur, children }) => {
  const f = useCurrentFrame();
  const opacity = interpolate(f, [0, 12, dur - 12, dur], [0, 1, 1, 0]);
  return <AbsoluteFill style={{ opacity }}>{children}</AbsoluteFill>;
};

const Background: React.FC = () => (
  <AbsoluteFill
    style={{
      background: `linear-gradient(180deg, #F4FBEF 0%, ${C.mint} 55%, #CBEBC3 100%)`,
      fontFamily,
    }}
  />
);

const Brand: React.FC<{ light?: boolean }> = ({ light }) => (
  <div style={{ position: "absolute", top: 70, left: 0, right: 0, display: "flex", justifyContent: "center", alignItems: "center", gap: 28 }}>
    {LOGO_ANDES ? (
      <Img src={staticFile(LOGO_ANDES)} style={{ height: 70 }} />
    ) : (
      <span style={{ fontWeight: 800, fontSize: 40, letterSpacing: 1, color: light ? "#fff" : C.deep }}>ANDES GREENTECH</span>
    )}
    <span style={{ width: 3, height: 54, background: light ? "#ffffff88" : "#0F5B3A44" }} />
    {LOGO_HYDRA ? (
      <Img src={staticFile(LOGO_HYDRA)} style={{ height: 70 }} />
    ) : (
      <span style={{ fontWeight: 700, fontSize: 42, color: light ? "#fff" : C.blue }}>HydraTerra®</span>
    )}
  </div>
);

const Title: React.FC<{ children: React.ReactNode; top?: number }> = ({ children, top = 200 }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({ frame: f, fps, config: { damping: 200 } });
  return (
    <div
      style={{
        position: "absolute", top, left: 80, right: 80, textAlign: "center",
        fontWeight: 800, fontSize: 84, lineHeight: 1.1, color: C.deep,
        opacity: p, transform: `translateY(${(1 - p) * 40}px)`,
      }}
    >
      {children}
    </div>
  );
};

const Card: React.FC<{ n: number; title: string; text: string }> = ({ n, title, text }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({ frame: f - 10, fps, config: { damping: 14 } });
  return (
    <div
      style={{
        position: "absolute", left: 70, right: 70, bottom: 110, padding: "40px 44px",
        background: "#ffffffEE", borderRadius: 48, display: "flex", gap: 36, alignItems: "center",
        boxShadow: "0 20px 60px #0F5B3A33", transform: `translateY(${(1 - p) * 220}px)`, opacity: p,
      }}
    >
      <div style={{ minWidth: 120, height: 120, borderRadius: 60, background: C.green, color: "#fff", fontWeight: 800, fontSize: 70, display: "flex", alignItems: "center", justifyContent: "center" }}>
        {n}
      </div>
      <div>
        <div style={{ fontWeight: 800, fontSize: 64, color: C.deep }}>{title}</div>
        <div style={{ fontWeight: 500, fontSize: 40, color: C.ink, marginTop: 8, lineHeight: 1.25 }}>{text}</div>
      </div>
    </div>
  );
};

/* ---------- Diagrama del suelo (corazón del video) ---------- */
const GRANULES: [number, number][] = [
  [200, 560], [360, 640], [520, 580], [700, 650], [860, 570],
  [280, 780], [450, 820], [620, 790], [790, 830], [930, 760],
  [160, 900], [340, 940], [540, 930], [740, 950], [900, 920],
];
const SOIL_TOP = 430;

const Diagram: React.FC<{ swell: number; grow: number; drops?: boolean; release?: boolean }> = ({ swell, grow, drops, release }) => {
  const f = useCurrentFrame();
  const stemH = 70 + 280 * grow;
  const leaf = 0.3 + 0.7 * grow;
  const rootLen = 400 * grow;

  return (
    <svg viewBox="0 0 1080 1000" style={{ position: "absolute", top: 430, left: 0, width: 1080, height: 1000 }}>
      <defs>
        <linearGradient id="soil" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={C.soil} />
          <stop offset="1" stopColor={C.soilDark} />
        </linearGradient>
      </defs>

      {/* suelo */}
      <rect x="0" y={SOIL_TOP} width="1080" height={1000 - SOIL_TOP} fill="url(#soil)" />
      {Array.from({ length: 60 }).map((_, i) => (
        <circle key={i} cx={(i * 197) % 1080} cy={SOIL_TOP + 20 + ((i * 89) % 540)} r={4 + (i % 4)} fill="#3d2410" opacity={0.35} />
      ))}

      {/* raíces */}
      <g stroke="#E8D3A8" strokeWidth="8" strokeLinecap="round" fill="none"
         strokeDasharray={600} strokeDashoffset={600 - rootLen * 1.5}>
        <path d="M540 430 C540 520 500 560 470 640" />
        <path d="M540 430 C540 520 590 580 620 680" />
        <path d="M540 430 C530 560 540 640 540 760" />
      </g>

      {/* granos de HydraTerra */}
      {GRANULES.map(([x, y], i) => (
        <g key={i}>
          <circle cx={x} cy={y} r={16 * (1 + swell * 2.4)}
            fill={interpolateColors(swell, [0, 1], [C.sand, C.water])}
            stroke={swell > 0.05 ? "#ffffff" : "#B68E4F"} strokeWidth={swell > 0.05 ? 4 : 2}
            opacity={swell > 0.05 ? 0.92 : 1} />
          {swell > 0.4 && <circle cx={x - 8} cy={y - 10} r={6 + swell * 8} fill="#fff" opacity={0.55} />}
        </g>
      ))}

      {/* gotas de lluvia / riego */}
      {drops &&
        Array.from({ length: 10 }).map((_, i) => {
          const t = f - i * 7;
          const y = interpolate(t, [0, 40], [-60, SOIL_TOP + 40], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
          const o = t >= 0 && t < 40 ? 1 : 0;
          return <path key={i} d={`M${150 + i * 85} ${y} q14 26 0 40 q-14 -14 0 -40z`} fill={C.water} stroke="#fff" strokeWidth="3" opacity={o} />;
        })}

      {/* agua que viaja del grano a la raíz */}
      {release &&
        GRANULES.slice(0, 10).map(([x, y], i) => {
          const ph = ((f + i * 9) % 60) / 60;
          const cx = x + (540 - x) * ph;
          const cy = y + (SOIL_TOP + 60 - y) * ph;
          return <circle key={i} cx={cx} cy={cy} r={9} fill="#fff" stroke={C.water} strokeWidth="4" opacity={Math.sin(ph * Math.PI)} />;
        })}

      {/* planta */}
      <path d={`M540 ${SOIL_TOP} L540 ${SOIL_TOP - stemH}`} stroke={C.green} strokeWidth="16" strokeLinecap="round" />
      <g transform={`translate(540 ${SOIL_TOP - stemH}) scale(${leaf})`}>
        <ellipse cx="-90" cy="-10" rx="110" ry="50" fill="#3FB35B" transform="rotate(-25 -90 -10)" />
        <ellipse cx="90" cy="-10" rx="110" ry="50" fill="#2E9B4F" transform="rotate(25 90 -10)" />
        <ellipse cx="0" cy="-70" rx="46" ry="90" fill="#58C46F" />
      </g>
    </svg>
  );
};

/* ---------- Escenas ---------- */
const Hook: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({ frame: f - 20, fps, config: { damping: 12 } });
  return (
    <Scene dur={S.hook}>
      <Brand />
      <Title top={420}>¿Y si tu suelo pudiera guardar el agua?</Title>
      <div style={{ position: "absolute", top: 1000, left: 0, right: 0, textAlign: "center", transform: `scale(${p})` }}>
        <div style={{ display: "inline-block", fontWeight: 800, fontSize: 130, color: C.blue }}>HydraTerra®</div>
        <div style={{ fontWeight: 500, fontSize: 46, color: C.ink, marginTop: 10 }}>
          Retención de agua inteligente para un mundo más verde
        </div>
      </div>
    </Scene>
  );
};

const Capture: React.FC = () => {
  const f = useCurrentFrame();
  const swell = interpolate(f, [30, 110], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <Scene dur={S.capture}>
      <Brand />
      <Title top={180}>¿Cómo funciona?</Title>
      <Diagram swell={swell} grow={0.15} drops />
      <Card n={1} title="Captura el agua" text="Sus partículas se hidratan y absorben hasta 300 veces su peso." />
    </Scene>
  );
};

const Store: React.FC = () => (
  <Scene dur={S.store}>
    <Brand />
    <Title top={180}>¿Cómo funciona?</Title>
    <Diagram swell={1} grow={0.3} />
    <Card n={2} title="La almacena" text="Forma un reservorio en el suelo y mantiene la humedad por más tiempo." />
  </Scene>
);

const Release: React.FC = () => {
  const f = useCurrentFrame();
  const swell = interpolate(f, [10, 140], [1, 0.45], { extrapolateRight: "clamp" });
  const grow = interpolate(f, [10, 140], [0.3, 1], { extrapolateRight: "clamp" });
  const day = Math.round(interpolate(f, [0, 140], [1, 30], { extrapolateRight: "clamp" }));
  return (
    <Scene dur={S.release}>
      <Brand />
      <Title top={180}>¿Cómo funciona?</Title>
      <div style={{ position: "absolute", top: 400, right: 70, background: C.deep, color: "#fff", borderRadius: 40, padding: "14px 34px", fontWeight: 700, fontSize: 46, zIndex: 2 }}>
        Día {day}
      </div>
      <Diagram swell={swell} grow={grow} release />
      <Card n={3} title="La libera" text="De manera gradual, dándole agua a tus plantas por aprox. 30 días." />
    </Scene>
  );
};

const BENEFITS = [
  ["Ahorro de agua", "Riega menos, cuida el recurso."],
  ["Plantas más fuertes", "Mayor crecimiento y vitalidad."],
  ["Suelo más sano", "Mejora la estructura y reduce la erosión."],
  ["Solución sustentable", "Origen vegetal y biodegradable."],
];

const Benefits: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  return (
    <Scene dur={S.benefits}>
      <Brand />
      <Title top={220}>Pequeñas partículas, grandes beneficios</Title>
      <div style={{ position: "absolute", top: 640, left: 80, right: 80, display: "flex", flexDirection: "column", gap: 34 }}>
        {BENEFITS.map(([t, d], i) => {
          const p = spring({ frame: f - 15 - i * 12, fps, config: { damping: 14 } });
          return (
            <div key={t} style={{ display: "flex", alignItems: "center", gap: 34, background: "#fff", borderRadius: 44, padding: "34px 40px", boxShadow: "0 14px 40px #0F5B3A22", opacity: p, transform: `translateX(${(1 - p) * 300}px)` }}>
              <div style={{ minWidth: 96, height: 96, borderRadius: 48, background: C.blue, color: "#fff", fontSize: 58, fontWeight: 800, display: "flex", alignItems: "center", justifyContent: "center" }}>✓</div>
              <div>
                <div style={{ fontWeight: 800, fontSize: 56, color: C.deep }}>{t}</div>
                <div style={{ fontWeight: 500, fontSize: 38, color: C.ink }}>{d}</div>
              </div>
            </div>
          );
        })}
      </div>
    </Scene>
  );
};

const CTA: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({ frame: f - 10, fps, config: { damping: 14 } });
  return (
    <Scene dur={S.cta}>
      <AbsoluteFill style={{ background: `linear-gradient(180deg, ${C.green}, ${C.deep})` }} />
      <Brand light />
      <div style={{ position: "absolute", top: 640, left: 80, right: 80, textAlign: "center", color: "#fff", transform: `scale(${0.8 + 0.2 * p})`, opacity: p }}>
        <div style={{ fontWeight: 800, fontSize: 96, lineHeight: 1.1 }}>Cultiva un futuro más verde</div>
        <div style={{ fontWeight: 500, fontSize: 52, marginTop: 40 }}>HydraTerra® para un planeta más vivo</div>
        <div style={{ display: "inline-block", marginTop: 80, background: "#fff", color: C.deep, fontWeight: 800, fontSize: 54, padding: "28px 64px", borderRadius: 60 }}>
          andesgreentech.com
        </div>
      </div>
    </Scene>
  );
};

/* ---------- Composición principal ---------- */
export const HydraTerra: React.FC = () => {
  let t = 0;
  const seq = (dur: number, node: React.ReactNode) => {
    const el = (
      <Sequence from={t} durationInFrames={dur}>
        {node}
      </Sequence>
    );
    t += dur;
    return el;
  };
  return (
    <AbsoluteFill>
      <Background />
      {seq(S.hook, <Hook />)}
      {seq(S.capture, <Capture />)}
      {seq(S.store, <Store />)}
      {seq(S.release, <Release />)}
      {seq(S.benefits, <Benefits />)}
      {seq(S.cta, <CTA />)}
      {/* Música: pon un mp3 en /public y descomenta
      <Audio src={staticFile("musica.mp3")} volume={0.5} /> */}
    </AbsoluteFill>
  );
};
