"use client";

import { useReducedMotion } from "framer-motion";
import CountUp from "react-countup";
import { useInView } from "react-intersection-observer";
import {
  BotanicalWatermark,
  FloatingCutout,
  SproutEyebrow,
} from "@/components/FloatingCutout";
import {
  ScrollReveal,
  ScrollStaggerGrid,
  ScrollStaggerItem,
} from "@/components/ScrollReveal";

const HERO_STATS = [
  {
    label: "Capacidad de absorción",
    prefix: "Hasta ",
    value: 300,
    suffix: "×",
    desc: "Su peso en agua (p/p) en la zona radicular.",
  },
  {
    label: "Desintegración ISO 20200",
    prefix: "",
    value: 100,
    suffix: "%",
    desc: "Aporta 66,4% de carbono orgánico al degradarse.",
  },
  {
    label: "Origen vegetal",
    staticValue: "99,2%",
    desc: "Éteres de celulosa natural + 0,8% ácidos orgánicos.",
  },
  {
    label: "Perfil físico-químico",
    staticValue: "pH 5,79",
    desc: "Ligeramente ácido · CE 3,52 mS/cm · Sin fitotoxicidad (OECD 208).",
  },
];

const HEAVY_METALS = [
  { el: "Plomo (Pb)", limit: "< 0,5 mg/kg" },
  { el: "Cadmio (Cd)", limit: "< 0,1 mg/kg" },
  { el: "Arsénico (As)", limit: "< 0,2 mg/kg" },
  { el: "Mercurio (Hg)", limit: "< 0,5 mg/kg" },
  { el: "Cromo (VI)", limit: "< 0,5 mg/kg" },
  { el: "Níquel (Ni)", limit: "< 10 mg/kg" },
];

export default function ScienceBehind() {
  const prefersReducedMotion = useReducedMotion();
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.15,
  });

  return (
    <section
      id="resultados"
      ref={ref}
      className="relative py-20 sm:py-24 px-4 sm:px-6 lg:px-8 bg-[#191E1B] text-white"
    >
      {/* Top-Right Overlapping Trowel + Soil + Strawberry Sprout Cutout (Nature Vista 00:37) */}
      <FloatingCutout
        src="/media/cutouts/cutout-pala-sustrato-brote.webp"
        parallax="up"
        width={320}
        height={240}
        className="hidden lg:block absolute -top-16 right-8 w-64 z-20"
      />

      <BotanicalWatermark className="absolute left-6 bottom-6 w-80 h-80" />

      <div className="relative z-10 max-w-7xl mx-auto space-y-10">
        <ScrollReveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 max-w-4xl">
          <div className="space-y-2">
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-white">
              La ciencia detrás del material
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-white/75 max-w-sm">
            Solicitud PCT/CL2023/050098 · Clasificación No Peligroso
            (DS 57/2019).
          </p>
        </ScrollReveal>

        <ScrollStaggerGrid className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {HERO_STATS.map((stat, idx) => (
            <ScrollStaggerItem key={stat.label}>
              <div className="h-full bg-[#222925] rounded-md border border-white/10 p-6 space-y-2">
                <span className="text-xs font-semibold uppercase tracking-wider text-white/65">
                  {stat.label}
                </span>
                <div className="font-display text-3xl sm:text-4xl font-extrabold text-[#7EE054]">
                  {stat.staticValue ? (
                    stat.staticValue
                  ) : (
                    <>
                      {stat.prefix}
                      {inView && !prefersReducedMotion ? (
                        <CountUp
                          start={0}
                          end={stat.value}
                          duration={1.4}
                          delay={0.06 + idx * 0.05}
                        />
                      ) : (
                        stat.value
                      )}
                      {stat.suffix}
                    </>
                  )}
                </div>
                <p className="text-xs sm:text-sm text-white/80 leading-relaxed">
                  {stat.desc}
                </p>
              </div>
            </ScrollStaggerItem>
          ))}
        </ScrollStaggerGrid>

        {/* Heavy Metals Compliance Strip */}
        <ScrollReveal
          delay={0.1}
          className="bg-[#222925] rounded-md border border-white/10 p-6"
        >
          <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
            <span className="text-xs font-bold uppercase tracking-wider text-white">
              Contaminantes y Metales Pesados · Resolución SAC 551/2005
            </span>
            <span className="text-xs text-[#7EE054] font-semibold">
              ✓ Cumple límites máximos vigentes
            </span>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {HEAVY_METALS.map((m) => (
              <div
                key={m.el}
                className="bg-[#191E1B] rounded px-3.5 py-2.5 border border-white/10"
              >
                <div className="text-[11px] text-white/60 font-medium">
                  {m.el}
                </div>
                <div className="text-sm font-bold text-white mt-0.5">
                  {m.limit}
                </div>
              </div>
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
