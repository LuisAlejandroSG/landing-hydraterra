"use client";

import { durationDisclaimer, durationFacts } from "@/data/landingData";
import { ScrollReveal, ScrollStaggerGrid, ScrollStaggerItem } from "@/components/ScrollReveal";

const MECHANISM_STEPS = [
  {
    n: "01",
    title: "Absorbe",
    desc: "Captura el agua de riego o lluvia y se expande junto a las raíces (hasta 300× en HydraTerra® y hasta 200× en BioShield).",
  },
  {
    n: "02",
    title: "Retiene",
    desc: "Mantiene el agua almacenada en una matriz vegetal estable, reduciendo pérdidas por drenaje rápido y evaporación.",
  },
  {
    n: "03",
    title: "Libera",
    desc: "Entrega gradualmente el agua retenida a medida que baja la humedad del sustrato, estabilizando el bulbo húmedo.",
  },
  {
    n: "04",
    title: "Se degrada",
    desc: "Al completar su ciclo, la matriz vegetal se desintegra sin dejar microplásticos y aporta materia orgánica al suelo.",
  },
];

export default function HowItWorks() {
  return (
    <section
      id="como-funciona"
      className="relative py-16 sm:py-22 px-4 sm:px-6 lg:px-8 bg-[#348536] text-white scroll-mt-18 overflow-clip"
    >
      <img
        src="/media/photos/manos-frutilla-gel.webp"
        width={1280}
        height={1920}
        decoding="async"
        alt=""
        aria-hidden="true"
        loading="lazy"
        className="absolute inset-0 w-full h-full object-cover opacity-15 mix-blend-multiply pointer-events-none select-none"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-[#348536] via-transparent to-[#348536] pointer-events-none"
      />

      <div className="relative z-10 max-w-7xl mx-auto space-y-10">
        <ScrollReveal className="max-w-3xl space-y-2.5">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#C8F2B8]">
            Cómo funciona
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-white">
            Mecanismo de acción en cuatro pasos
          </h2>
          <p className="text-base text-[#E5F3E8] leading-relaxed prose-measure">
            HydraTerra® complementa tu riego: captura el agua que normalmente se
            perdería por drenaje o evaporación y la libera gradualmente según la
            demanda de la planta.
          </p>
        </ScrollReveal>

        <ScrollStaggerGrid className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {MECHANISM_STEPS.map((st) => (
            <ScrollStaggerItem key={st.n}>
              <article className="interactive-card h-full bg-white text-[#111F17] rounded-lg p-6 shadow-md border border-white/20 space-y-3">
                <span className="interactive-icon-pop inline-flex items-center justify-center px-2.5 py-1 rounded-md bg-[#EAF4EC] text-[#2F742C] font-display font-bold text-xs tracking-wider">
                  {st.n}
                </span>
                <h3 className="font-display text-lg font-bold text-[#111F17]">
                  {st.title}
                </h3>
                <p className="text-sm text-[#425247] leading-relaxed">
                  {st.desc}
                </p>
              </article>
            </ScrollStaggerItem>
          ))}
        </ScrollStaggerGrid>

        {/* Duración explicada por producto y condición */}
        <ScrollReveal delay={0.05} className="space-y-3">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {durationFacts.map((item) => (
              <div
                key={item.id}
                className="interactive-callout-dark bg-[#2F742C]/92 border border-white/18 rounded-lg p-5 space-y-1.5 shadow-sm"
              >
                <span className="text-xs font-semibold uppercase tracking-wider text-[#D2F8C6]">
                  {item.product} · {item.value}
                </span>
                <p className="text-sm sm:text-base font-semibold text-white">
                  {item.what}
                </p>
                <p className="text-xs sm:text-sm text-[#CFE2D5] leading-relaxed">
                  {item.condition}
                </p>
              </div>
            ))}
          </div>
          <p className="text-xs sm:text-sm text-[#D9ECDD]">
            {durationDisclaimer}
          </p>
        </ScrollReveal>
      </div>
    </section>
  );
}
