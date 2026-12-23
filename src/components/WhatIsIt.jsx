"use client";

import { Check, ArrowRight } from "lucide-react";
import { FloatingCutout } from "@/components/FloatingCutout";
import { ScrollReveal } from "@/components/ScrollReveal";

const CHARACTERISTICS = [
  "Gránulos secos de polisacáridos vegetales (99,2%) listos para mezclar con tierra o sustrato.",
  "Retiene hasta 300 veces su peso en agua formando micro-reservas junto a la raíz.",
  "100% biodegradable (ISO 20200 / OECD 208): libre de polímeros derivados del petróleo.",
  "Al degradarse aporta un 66,4% de materia orgánica funcional al suelo.",
];

const PROMO_REEL_HIGHLIGHTS = [
  "Formato real Doypack Kraft 250 g con ventana de control.",
  "Reduce hasta un 50% la frecuencia de riego habitual.",
  "Seguro para huertos comestibles, jardines, niños y mascotas.",
];

export default function WhatIsIt() {
  return (
    <section
      id="que-es"
      className="relative py-16 sm:py-22 px-4 sm:px-6 lg:px-8 bg-white overflow-hidden scroll-mt-18"
    >
      <FloatingCutout
        src="/media/cutouts/cutout-hojas-esquina.webp"
        parallax="down"
        width={280}
        height={280}
        className="hidden md:block absolute -top-16 -right-16 w-52 lg:w-64 opacity-85 z-0 rotate-180"
      />

      <div className="relative z-10 max-w-7xl mx-auto space-y-10">
        {/* TOP ROW: Physical Product Anatomy + Dry-to-Hydrated Transformation */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Column: Clean Physical Product Lineup (no badges, no mini-cards) */}
          <ScrollReveal direction="left" className="lg:col-span-6">
            <div className="flex justify-center py-2">
              <img
                src="/media/cutouts/cutout-bioshield-kit.webp"
                alt="Envases reales HydraTerra BioShield e HydraTerra 250 g junto a vaso con hidrogel vegetal hidratado"
                width={680}
                height={500}
                loading="lazy"
                decoding="async"
                className="w-full max-w-[440px] h-auto object-contain drop-shadow-[0_18px_28px_rgba(20,40,24,0.16)]"
              />
            </div>
          </ScrollReveal>

          {/* Right Column: Clear Product Explanation + Petri Transformation + Characteristics */}
          <ScrollReveal direction="right" delay={0.06} className="lg:col-span-6 space-y-6">
            <div className="space-y-3">
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-neutral-950 leading-tight">
                ¿Qué es HydraTerra®?
              </h2>
              <p className="text-sm sm:text-base text-neutral-700 leading-relaxed">
                <strong>HydraTerra®</strong> es un retenedor sólido de humedad en{" "}
                <strong>gránulos secos 100% de origen vegetal</strong> que viene en
                formato Doypack Kraft de 250 g. Al mezclarlo con el sustrato y regar,
                cada gránulo se transforma en un{" "}
                <strong>hidrogel que almacena agua junto a las raíces</strong> y la
                entrega gradualmente a la planta entre riegos.
              </p>
            </div>

            {/* Step 1 -> Step 2 Visual Transformation in Petri Dishes */}
            <div className="grid grid-cols-2 gap-3.5">
              <figure className="rounded-md overflow-hidden border border-neutral-200 bg-neutral-100 shadow-2xs">
                <div className="aspect-[16/10] overflow-hidden">
                  <img
                    src="/media/photos/udec-petri-granulos-secos.webp"
                    alt="Paso 1: Gránulos secos de origen vegetal HydraTerra tal como vienen en el envase"
                    width={800}
                    height={600}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover"
                  />
                </div>
                <figcaption className="px-3 py-2 text-xs font-bold text-neutral-800 bg-white text-center border-t border-neutral-200">
                  1. Así viene en el envase (seco)
                </figcaption>
              </figure>
              <figure className="rounded-md overflow-hidden border border-[#5BAE38]/40 bg-neutral-100 shadow-2xs">
                <div className="aspect-[16/10] overflow-hidden">
                  <img
                    src="/media/photos/udec-petri-hidrogel-hidratado.webp"
                    alt="Paso 2: Hidrogel vegetal HydraTerra activado tras absorber hasta 300 veces su peso en agua"
                    width={800}
                    height={600}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover"
                  />
                </div>
                <figcaption className="px-3 py-2 text-xs font-bold text-[#2F6B18] bg-[#ECF5E8] text-center border-t border-[#5BAE38]/30">
                  2. Así actúa al regar (gel 300×)
                </figcaption>
              </figure>
            </div>

            {/* Characteristics Checklist */}
            <ul className="space-y-2.5 pt-1">
              {CHARACTERISTICS.map((char) => (
                <li
                  key={char}
                  className="flex items-start gap-2.5 text-xs sm:text-sm text-neutral-800 leading-relaxed"
                >
                  <span className="w-5 h-5 rounded bg-[#ECF5E8] border border-[#5BAE38]/40 text-[#2F6B18] flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-3.5 h-3.5 stroke-[2.6]" />
                  </span>
                  <span>{char}</span>
                </li>
              ))}
            </ul>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href="#productos"
                className="inline-flex items-center gap-2 btn-brand-gradient text-white font-bold text-xs sm:text-sm px-5 py-3 rounded shadow-xs"
              >
                <span>Comparar HydraTerra® y BioShield®</span>
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="#como-se-usa"
                className="inline-flex items-center justify-center border border-neutral-300 hover:border-[#5BAE38] text-neutral-800 hover:text-[#2F6B18] font-bold text-xs sm:text-sm px-5 py-3 rounded transition-colors"
              >
                Ver tabla de dosis
              </a>
            </div>
          </ScrollReveal>
        </div>

        {/* SECOND ROW: 14-Second Real Usage Video + Key Regulatory Callouts */}
        <ScrollReveal delay={0.08}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
            <div className="lg:col-span-7 bg-[#F9FBF8] border border-neutral-200 rounded-md p-4 sm:p-5 grid grid-cols-1 sm:grid-cols-12 gap-5 items-center">
              <div className="sm:col-span-4 flex justify-center">
                <div className="w-full max-w-[180px] aspect-[9/16] rounded-md overflow-hidden bg-neutral-950 border border-neutral-200 shadow-sm">
                  <video
                    src="/media/videos/reel-para-que-sirve.mp4"
                    poster="/media/thumbs/reel-para-que-sirve-poster.webp"
                    width={720}
                    height={1280}
                    controls
                    playsInline
                    preload="none"
                    className="w-full h-full object-cover block"
                    aria-label="¿Para qué sirve HydraTerra? — Video demostrativo de 14 segundos"
                  />
                </div>
              </div>

              <div className="sm:col-span-8 space-y-2.5">
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#3B7D20]">
                  Demostración Real · 14 s
                </p>
                <h3 className="font-display text-lg sm:text-xl font-extrabold text-neutral-950 leading-snug">
                  Mira el envase de 250 g en acción
                </h3>
                <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed">
                  Observa cómo una cucharadita de gránulos secos crea una reserva
                  hídrica natural en macetas, viveros y jardines.
                </p>
                <ul className="space-y-1.5 pt-1">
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

            <div className="lg:col-span-5 flex flex-col justify-between gap-4">
              <div className="flex-1 bg-[#ECF5E8] border-l-4 border-[#5BAE38] rounded-md px-5 py-4 text-sm text-neutral-900 flex flex-col justify-center">
                <strong className="text-[#191E1B] block mb-1">
                  HydraTerra® complementa tu riego:
                </strong>
                <span>
                  No reemplaza el riego, sino que captura cada riego o lluvia para
                  evitar pérdidas por drenaje y entregar agua gradualmente a la raíz.
                </span>
              </div>
              <div className="flex-1 bg-[#191E1B] border-l-4 border-[#5BAE38] rounded-md px-5 py-4 text-sm text-white/90 flex flex-col justify-center">
                <strong className="text-[#8CE563] block mb-1">
                  Alineado a la normativa UE 2028:
                </strong>
                <span>
                  Europa prohibirá los hidrogeles sintéticos derivados del petróleo en
                  agricultura desde 2028, validando alternativas 100% vegetales como
                  HydraTerra®.
                </span>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
