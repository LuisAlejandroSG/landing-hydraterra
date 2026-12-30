"use client";

import { useState } from "react";
import {
  Check,
  ArrowRight,
  MessageSquare,
  Sparkles,
  Droplets,
  ShieldCheck,
  Sprout,
  Leaf,
} from "lucide-react";
import {
  claimsCopy,
  companyInfo,
  durationDisclaimer,
  officialProducts,
} from "@/data/landingData";
import { FloatingCutout } from "@/components/FloatingCutout";
import {
  ScrollReveal,
  ScrollStaggerGrid,
  ScrollStaggerItem,
} from "@/components/ScrollReveal";

const CHARACTERISTICS = [
  "Gránulos secos de polisacáridos vegetales (99,2%) listos para mezclar con tierra o sustrato.",
  "Retiene hasta 300 veces su peso en agua formando micro-reservas junto a la raíz.",
  `${claimsCopy.standardsShort}; libre de polímeros petroquímicos y microplásticos.`,
  `pH ${officialProducts.hydraterra.ph} y 66,4% de materia orgánica vegetal en la formulación.`,
];

const MECHANISM_STEPS = [
  {
    n: "01",
    title: "Absorbe",
    icon: Droplets,
    desc: "Al regar o llover, el gránulo captura agua junto a la raíz (hasta 300× su peso en HydraTerra® y 200× en BioShield).",
  },
  {
    n: "02",
    title: "Retiene",
    icon: ShieldCheck,
    desc: "Forma un hidrogel vegetal estable que evita que el agua se pierda rápido por drenaje o evaporación.",
  },
  {
    n: "03",
    title: "Libera",
    icon: Sprout,
    desc: "Entrega la humedad de a poco cuando el sustrato se seca, manteniendo la raíz hidratada entre riegos.",
  },
  {
    n: "04",
    title: "Se degrada",
    icon: Leaf,
    desc: "Al cumplir su ciclo, se desintegra sin microplásticos y aporta materia orgánica vegetal al suelo.",
  },
];

const APPLICATION_STEPS = [
  {
    n: "01",
    title: "Mide la dosis",
    dose: "~5 g / litro",
    desc: "Usa 1 cucharadita (~5 g) por cada litro de sustrato o macetero. En campo agrícola: 4–10 kg/ha.",
    photo: "/media/photos/uso-dosis-cucharadita.webp",
    alt: "Medición de gránulos secos de HydraTerra con cucharadita dosificadora",
  },
  {
    n: "02",
    title: "Coloca junto a la raíz",
    dose: "Zona radicular",
    desc: "Aplica directo en el hoyo de plantación. Si ya está plantada, haz 3–4 orificios cerca de las raíces.",
    photo: "/media/photos/uso-cuchara-espolvoreo.webp",
    alt: "Aplicación de gránulos de HydraTerra directamente sobre el sustrato",
  },
  {
    n: "03",
    title: "Mezcla parejo",
    dose: "Distribución uniforme",
    desc: "Integra los gránulos con la tierra para repartir la reserva hídrica de forma pareja y cubre bien.",
    photo: "/media/photos/uso-mezcla-sustrato.webp",
    alt: "Mezcla homogénea de HydraTerra con el sustrato antes de plantar",
  },
  {
    n: "04",
    title: "Riega para activar",
    dose: "Gel hasta 300×",
    desc: "El primer riego abundante hidrata los gránulos y forma el hidrogel vegetal que alimenta la raíz.",
    photo: "/media/photos/manos-frutilla-gel.webp",
    alt: "Raíces hidratadas con hidrogel vegetal HydraTerra activado tras el primer riego",
  },
];

const AI_CASE_PROMPTS = [
  "¿Cuánta dosis aplico en macetas de interior?",
  "¿Cómo aplico HydraTerra® en árboles frutales o huerta?",
  "Tengo un vivero: ¿uso HydraTerra® o BioShield?",
];

export default function WhatIsIt() {
  const [selectedStep, setSelectedStep] = useState(0);

  const openAiAssistant = (prefill) => {
    if (typeof window !== "undefined" && window.AndesChat?.open) {
      window.AndesChat.open({
        prefill:
          prefill ||
          "Hola, quiero saber cómo aplicar HydraTerra® y qué dosis usar en mi caso: ",
      });
    } else if (typeof window !== "undefined") {
      window.open(companyInfo.chatAppUrl, "_blank", "noopener,noreferrer");
    }
  };

  return (
    <section
      id="que-es"
      className="relative py-16 sm:py-22 px-4 sm:px-6 lg:px-8 bg-white overflow-clip scroll-mt-18"
    >
      <FloatingCutout
        src="/media/cutouts/cutout-hojas-esquina.webp"
        parallax="down"
        width={280}
        height={280}
        className="hidden md:block absolute -top-16 -right-16 w-52 lg:w-64 opacity-85 z-0 rotate-180"
      />

      <div className="relative z-10 max-w-7xl mx-auto space-y-14">
        {/* TOP ROW: Physical Product Anatomy + Dry-to-Hydrated Transformation */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Column: Clean Physical Product Lineup */}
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
          <ScrollReveal
            direction="right"
            delay={0.06}
            className="lg:col-span-6 space-y-6"
          >
            <div className="space-y-3">
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#111F17] leading-tight">
                ¿Qué es HydraTerra®?
              </h2>
              <p className="text-base text-[#34443A] leading-relaxed prose-measure">
                <strong>HydraTerra®</strong> es un retenedor sólido de humedad en{" "}
                <strong>gránulos secos 100% de origen vegetal</strong> (Doypack
                Kraft de 250 g). Al mezclarlo con el sustrato y regar, cada
                gránulo forma un <strong>hidrogel junto a las raíces</strong> que
                libera agua gradualmente entre riegos.
              </p>
            </div>

            {/* Step 1 -> Step 2 Visual Transformation in Petri Dishes */}
            <div className="grid grid-cols-2 gap-4">
              <figure className="interactive-media rounded-lg overflow-hidden border border-[#DDE5DF] bg-[#F7F9F7] shadow-2xs">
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
                <figcaption className="px-3 py-2.5 text-xs sm:text-sm font-semibold text-[#111F17] bg-white text-center border-t border-[#DDE5DF]">
                  1. En el envase (seco)
                </figcaption>
              </figure>
              <figure className="interactive-media rounded-lg overflow-hidden border border-[#BDD7C3] bg-[#F7F9F7] shadow-2xs">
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
                <figcaption className="px-3 py-2.5 text-xs sm:text-sm font-semibold text-[#2F742C] bg-[#EAF4EC] text-center border-t border-[#BDD7C3]">
                  2. Al regar (hidrogel 300×)
                </figcaption>
              </figure>
            </div>

            {/* Characteristics Checklist */}
            <ul className="space-y-2.5 pt-1">
              {CHARACTERISTICS.map((char) => (
                <li
                  key={char}
                  className="flex items-start gap-3 text-sm sm:text-[15px] text-[#26352C] leading-relaxed"
                >
                  <span className="w-5 h-5 rounded-md bg-[#EAF4EC] border border-[#C6DEC9] text-[#1F6332] flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-3.5 h-3.5 stroke-[2.5]" />
                  </span>
                  <span>{char}</span>
                </li>
              ))}
            </ul>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href="#productos"
                className="inline-flex items-center gap-2 btn-brand-gradient text-white font-semibold text-sm px-5 py-3 rounded-md shadow-xs"
              >
                <span>Comparar HydraTerra® y BioShield®</span>
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="#usos-y-dosis"
                className="inline-flex items-center justify-center border border-[#CBD6CE] hover:border-[#1F6332] text-[#2F742C] hover:text-[#1F6332] font-semibold text-sm px-5 py-3 rounded-md transition-colors"
              >
                Ver usos y dosis
              </a>
            </div>
          </ScrollReveal>
        </div>

        {/* ORGANIC MECHANISM STRIP: 4 Mechanisms of Action */}
        <div
          id="como-funciona"
          className="scroll-mt-20 rounded-2xl bg-[#F7F9F7] border border-[#DDE5DF] p-6 sm:p-8 lg:p-9 space-y-6"
        >
          <ScrollReveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <div className="space-y-1.5 max-w-xl">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#2F742C]">
                Mecanismo de acción
              </p>
              <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#111F17] leading-tight">
                Cómo actúa en el suelo, paso a paso
              </h3>
            </div>
            <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
              <span className="px-3 py-1.5 rounded-full bg-[#EAF4EC] border border-[#C6DEC9] text-[#2F742C]">
                HydraTerra®: hasta ~30 días entre riegos
              </span>
              <span className="px-3 py-1.5 rounded-full bg-white border border-[#DDE5DF] text-[#34443A]">
                BioShield: hasta ~70 días en sustrato
              </span>
            </div>
          </ScrollReveal>

          <div className="relative">
            {/* Subtle connecting organic flow line on desktop */}
            <div
              aria-hidden="true"
              className="hidden lg:block absolute top-11 left-12 right-12 h-[2px] bg-gradient-to-r from-[#2F742C]/25 via-[#2F742C]/45 to-[#2F742C]/25 pointer-events-none"
            />

            <ScrollStaggerGrid className="relative z-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
              {MECHANISM_STEPS.map((step) => {
                const Icon = step.icon;
                return (
                  <ScrollStaggerItem key={step.n}>
                    <article className="interactive-card h-full bg-white rounded-xl border border-[#DDE5DF] p-5 sm:p-6 space-y-3 shadow-2xs">
                      <div className="flex items-center justify-between gap-2">
                        <div className="interactive-icon-pop w-11 h-11 rounded-full bg-[#EAF4EC] border border-[#C6DEC9] text-[#2F742C] flex items-center justify-center shrink-0">
                          <Icon className="w-5 h-5" aria-hidden="true" />
                        </div>
                        <span className="font-display text-xs font-bold tracking-wider text-[#54655A] bg-[#F7F9F7] border border-[#E4ECE6] px-2.5 py-1 rounded-full">
                          {step.n}
                        </span>
                      </div>

                      <h4 className="font-display text-lg font-bold text-[#111F17]">
                        {step.title}
                      </h4>
                      <p className="text-sm text-[#425247] leading-relaxed">
                        {step.desc}
                      </p>
                    </article>
                  </ScrollStaggerItem>
                );
              })}
            </ScrollStaggerGrid>
          </div>

          <p className="text-xs text-[#54655A] leading-relaxed">
            {durationDisclaimer}
          </p>
        </div>

        {/* SECOND ROW: Dynamic Step-by-Step Application + Personalized AI Assistant Guide */}
        <div className="pt-4 border-t border-[#E4ECE6] space-y-8">
          <ScrollReveal className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-1.5 max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#2F742C]">
                Aplicación en 4 pasos
              </p>
              <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#111F17] leading-tight">
                ¿Cómo se aplica HydraTerra®?
              </h3>
            </div>
            <p className="text-sm sm:text-base text-[#425247] max-w-md">
              En menos de dos minutos dejas activa una reserva de agua junto a
              las raíces. Funciona igual en macetas, viveros o campo.
            </p>
          </ScrollReveal>

          {/* 4 Visual Interactive Steps */}
          <ScrollStaggerGrid className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {APPLICATION_STEPS.map((step, idx) => {
              const isSelected = selectedStep === idx;
              return (
                <ScrollStaggerItem key={step.n}>
                  <article
                    onMouseEnter={() => setSelectedStep(idx)}
                    onClick={() => setSelectedStep(idx)}
                    className={`interactive-card h-full rounded-xl overflow-hidden flex flex-col border transition-colors ${
                      isSelected
                        ? "bg-white border-[#2F742C] shadow-md"
                        : "bg-[#F7F9F7] border-[#DDE5DF] shadow-2xs"
                    }`}
                  >
                    <div className="relative aspect-[4/3] overflow-hidden bg-[#EAF4EC]">
                      <img
                        src={step.photo}
                        alt={step.alt}
                        width={600}
                        height={450}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover transition-transform duration-500"
                      />
                      <span className="absolute top-3 left-3 inline-flex items-center justify-center px-2.5 py-1 rounded-md bg-[#2F742C] text-white font-display font-bold text-xs shadow-sm">
                        Paso {step.n}
                      </span>
                      <span className="absolute bottom-3 right-3 px-2.5 py-1 rounded-md bg-white/95 text-[#2F742C] text-[11px] font-semibold shadow-xs">
                        {step.dose}
                      </span>
                    </div>

                    <div className="p-5 space-y-1.5 flex-1 flex flex-col">
                      <h4 className="font-display text-base sm:text-lg font-bold text-[#111F17]">
                        {step.title}
                      </h4>
                      <p className="text-sm text-[#425247] leading-relaxed">
                        {step.desc}
                      </p>
                    </div>
                  </article>
                </ScrollStaggerItem>
              );
            })}
          </ScrollStaggerGrid>

          {/* Dedicated AI Technical Assistant Card for Personalized Case Guidance */}
          <ScrollReveal delay={0.05}>
            <div className="interactive-card-dark bg-[#2F742C] text-white rounded-xl p-6 sm:p-8 border border-[#3F8A3B] shadow-lg">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
                <div className="lg:col-span-7 space-y-3">
                  <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#D2F8C6]">
                    <Sparkles className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Asistente Técnico IA · Guía para tu caso</span>
                  </div>
                  <h4 className="font-display text-xl sm:text-2xl font-bold text-white leading-snug">
                    ¿Quieres saber cómo aplicarlo exactamente en tu planta o cultivo?
                  </h4>
                  <p className="text-sm sm:text-base text-[#E5F3E8] leading-relaxed prose-measure">
                    Cuéntale a nuestro asistente qué estás cultivando, si es
                    maceta, vivero o campo, y tu tipo de suelo o riego. Te
                    explicará al instante la dosis exacta y el paso a paso para
                    tu caso particular.
                  </p>
                </div>

                <div className="lg:col-span-5 flex flex-col items-start lg:items-end gap-3.5">
                  <button
                    type="button"
                    onClick={() => openAiAssistant()}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-white hover:bg-[#EAF4EC] text-[#2F742C] font-bold text-sm sm:text-base px-6 py-3.5 min-h-12 rounded-md shadow-md transition-colors cursor-pointer"
                  >
                    <MessageSquare className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Hablar con el Asistente IA</span>
                    <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                  </button>

                  <div className="w-full flex flex-wrap lg:justify-end gap-2">
                    {AI_CASE_PROMPTS.map((prompt) => (
                      <button
                        key={prompt}
                        type="button"
                        onClick={() => openAiAssistant(prompt)}
                        className="text-left text-xs font-medium bg-white/12 hover:bg-white/22 text-white border border-white/22 px-3 py-1.5 rounded-md transition-colors cursor-pointer"
                      >
                        “{prompt}”
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
