"use client";

import { Check } from "lucide-react";
import { FloatingCutout } from "@/components/FloatingCutout";
import { ScrollReveal } from "@/components/ScrollReveal";

const PROMO_REEL_HIGHLIGHTS = [
  "Formato real Doypack Kraft 250 g en acción.",
  "Ayuda a distanciar la frecuencia de riego habitual.",
  "Ideal frente a olas de calor o días fuera de casa.",
];

const CHARACTERISTICS = [
  "Alta capacidad de absorción.",
  "Origen vegetal y biodegradable.",
  "Libre de microplásticos y polímeros sintéticos.",
  "Aporta carbono al suelo durante su biodegradación.",
];

export default function WhatIsIt() {
  return (
    <section
      id="que-es"
      className="relative py-20 sm:py-24 px-4 sm:px-6 lg:px-8 bg-white overflow-hidden scroll-mt-18"
    >
      <FloatingCutout
        src="/media/cutouts/cutout-hojas-esquina.webp"
        parallax="down"
        width={280}
        height={280}
        className="hidden md:block absolute -top-16 -right-16 w-52 lg:w-64 opacity-90 z-0 rotate-180"
      />

      <div className="relative z-10 max-w-7xl mx-auto space-y-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: Definition + Official Promo Reel (reel-para-que-sirve.mp4) */}
          <ScrollReveal direction="left" className="lg:col-span-7 space-y-6">
            <div className="space-y-3">
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-neutral-950">
                ¿Qué es HydraTerra®?
              </h2>
              <p className="text-sm sm:text-base text-neutral-700 leading-relaxed">
                <strong>Biomaterial superabsorbente de origen vegetal</strong>{" "}
                que absorbe y retiene agua junto a las raíces, liberándola
                gradualmente para prolongar su disponibilidad y proteger al
                cultivo frente al estrés hídrico entre riegos.
              </p>
            </div>

            <div className="bg-[#F9FBF8] border border-neutral-200/90 rounded-md p-4 sm:p-5 grid grid-cols-1 sm:grid-cols-12 gap-5 items-center">
              <div className="sm:col-span-5 flex justify-center">
                <div className="w-full max-w-[235px] aspect-[9/16] rounded-md overflow-hidden bg-neutral-950 border border-neutral-200 shadow-md">
                  <video
                    src="/media/videos/reel-para-que-sirve.mp4"
                    poster="/media/thumbs/reel-para-que-sirve-poster.webp"
                    width={720}
                    height={1280}
                    loading="lazy"
                    controls
                    playsInline
                    preload="none"
                    className="w-full h-full object-cover block"
                    aria-label="¿Para qué sirve HydraTerra? — Video promocional oficial"
                  />
                </div>
              </div>

              <div className="sm:col-span-7 space-y-3">
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#3B7D20]">
                  Video Promocional · 14 s
                </p>
                <h3 className="font-display text-xl sm:text-2xl font-extrabold text-neutral-950 leading-snug">
                  ¿Para qué sirve HydraTerra®?
                </h3>
                <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed">
                  Mira en segundos cómo HydraTerra® crea una reserva hídrica
                  natural en el sustrato para proteger tus plantas de hogar,
                  vivero y jardín.
                </p>
                <ul className="space-y-2 pt-1">
                  {PROMO_REEL_HIGHLIGHTS.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-xs sm:text-sm text-neutral-800"
                    >
                      <Check className="w-4 h-4 text-[#5BAE38] shrink-0 mt-0.5 stroke-[2.5]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </ScrollReveal>

          {/* Right Column: Real Petri Dishes Pair + 2 KPIs + 4 Characteristics (PPT Slide 2) */}
          <ScrollReveal
            direction="right"
            delay={0.08}
            className="lg:col-span-5 space-y-5"
          >
            {/* Side-by-side Dry Granules vs Hydrated Gel in Petri Dishes */}
            <div className="grid grid-cols-2 gap-3">
              <figure className="rounded-md overflow-hidden border border-neutral-200 bg-neutral-100">
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src="/media/photos/udec-petri-granulos-secos.webp"
                    alt="Gránulos secos de origen vegetal HydraTerra en placa Petri"
                    width={800}
                    height={600}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover"
                  />
                </div>
                <figcaption className="px-3 py-1.5 text-[11px] font-semibold text-neutral-600 bg-white text-center">
                  Gránulo seco vegetal
                </figcaption>
              </figure>
              <figure className="rounded-md overflow-hidden border border-neutral-200 bg-neutral-100">
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src="/media/photos/udec-petri-hidrogel-hidratado.webp"
                    alt="Hidrogel vegetal HydraTerra activado con agua en placa Petri"
                    width={800}
                    height={600}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover"
                  />
                </div>
                <figcaption className="px-3 py-1.5 text-[11px] font-semibold text-[#3B7D20] bg-[#ECF5E8] text-center">
                  Hidrogel hidratado
                </figcaption>
              </figure>
            </div>

            {/* 2 Highlight KPI Cards from Slide 2 */}
            <div className="grid grid-cols-2 gap-3">
              <div className="bg-[#191E1B] text-white rounded-md p-4 text-center flex flex-col justify-center">
                <span className="font-display text-2xl sm:text-3xl font-extrabold text-[#7EE054]">
                  Hasta 300×
                </span>
                <span className="text-xs text-white/85 mt-1">
                  su peso en agua
                </span>
              </div>
              <div className="bg-[#ECF5E8] border border-[#5BAE38]/25 text-neutral-950 rounded-md p-4 text-center flex flex-col justify-center">
                <span className="font-display text-base sm:text-lg font-extrabold text-[#191E1B]">
                  Origen vegetal
                </span>
                <span className="text-xs text-neutral-700 mt-1">
                  biodegradable · sin microplásticos
                </span>
              </div>
            </div>

            {/* Characteristics Checklist */}
            <div className="space-y-2.5 pt-1">
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#3B7D20]">
                Características
              </p>
              <ul className="space-y-2">
                {CHARACTERISTICS.map((char) => (
                  <li
                    key={char}
                    className="flex items-start gap-2.5 text-sm text-neutral-800"
                  >
                    <Check className="w-4 h-4 text-[#5BAE38] shrink-0 mt-0.5 stroke-[2.5]" />
                    <span>{char}</span>
                  </li>
                ))}
              </ul>
            </div>
          </ScrollReveal>
        </div>

        {/* Exact PPT Slide 2 Bottom Callout Banner + EU 2028 Regulatory Context */}
        <ScrollReveal delay={0.1}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-[#ECF5E8] border-l-4 border-[#5BAE38] rounded-md px-6 py-4 text-sm sm:text-base text-neutral-900">
              <strong className="text-[#191E1B]">
                HydraTerra no reemplaza el riego:
              </strong>{" "}
              complementa el manejo hídrico del cultivo entregando agua
              gradualmente en la zona radicular.
            </div>
            <div className="bg-[#191E1B] border-l-4 border-[#DDA83F] rounded-md px-6 py-4 text-sm sm:text-base text-white/90">
              <strong className="text-[#8CE563]">
                Anticipando la normativa UE 2028:
              </strong>{" "}
              Europa prohibirá los superabsorbentes petroquímicos en
              agricultura desde 2028, impulsando alternativas 100% vegetales
              como HydraTerra®.
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
