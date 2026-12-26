"use client";

import { durationDisclaimer, durationFacts } from "@/data/landingData";
import { ScrollReveal, ScrollStaggerGrid, ScrollStaggerItem } from "@/components/ScrollReveal";

const MECHANISM_STEPS = [
  {
    n: "1",
    title: "ABSORBE",
    color: "bg-[#2C7FB8]",
    desc: "Captura el agua de riego o lluvia y se expande formando un hidrogel junto a las raíces (hasta 300× en HydraTerra® y hasta 200× en BioShield).",
  },
  {
    n: "2",
    title: "RETIENE",
    color: "bg-[#3B7D20]",
    desc: "Mantiene el agua almacenada en una matriz vegetal tridimensional, reduciendo pérdidas por drenaje rápido y evaporación.",
  },
  {
    n: "3",
    title: "LIBERA",
    color: "bg-[#191E1B]",
    desc: "Entrega gradualmente el agua retenida a medida que baja la humedad del sustrato, manteniendo el bulbo húmedo más estable entre riegos.",
  },
  {
    n: "4",
    title: "SE DEGRADA",
    color: "bg-[#B86A22]",
    desc: "Al completar su ciclo, la matriz vegetal se desintegra sin dejar microplásticos y aporta materia orgánica al suelo.",
  },
];

export default function HowItWorks() {
  return (
    <section
      id="como-funciona"
      className="relative py-16 sm:py-22 px-4 sm:px-6 lg:px-8 bg-[#5BAE38] text-white scroll-mt-18 overflow-hidden"
    >
      <img
        src="/media/photos/manos-frutilla-gel.webp"
        width={1280}
        height={1920}
        decoding="async"
        alt=""
        aria-hidden="true"
        loading="lazy"
        className="absolute inset-0 w-full h-full object-cover opacity-18 mix-blend-multiply pointer-events-none select-none"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-[#5BAE38] via-transparent to-[#5BAE38] pointer-events-none"
      />

      <div className="relative z-10 max-w-7xl mx-auto space-y-10">
        <ScrollReveal className="max-w-3xl space-y-2.5">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-white/85">
            Cómo funciona
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-white">
            Mecanismo de acción en 4 pasos
          </h2>
          <p className="text-sm sm:text-base text-white/92 leading-relaxed">
            HydraTerra® complementa tu riego: captura el agua que normalmente se
            perdería por drenaje o evaporación, la retiene en la zona radicular
            y la libera gradualmente según la demanda de la planta.
          </p>
        </ScrollReveal>

        <ScrollStaggerGrid className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {MECHANISM_STEPS.map((st) => (
            <ScrollStaggerItem key={st.n}>
              <article className="h-full bg-white text-neutral-950 rounded-md p-6 shadow-md space-y-3">
                <span
                  className={`inline-flex items-center justify-center w-9 h-9 rounded ${st.color} text-white font-display font-extrabold text-sm`}
                >
                  {st.n}
                </span>
                <h3 className="font-display text-base font-extrabold tracking-wide text-neutral-950">
                  {st.title}
                </h3>
                <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed">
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
                className="bg-[#191E1B]/85 border border-white/20 rounded-md p-5 space-y-1"
              >
                <span className="text-xs font-bold uppercase tracking-wider text-[#8CE563]">
                  {item.product} · {item.value}
                </span>
                <p className="text-sm font-semibold text-white">{item.what}</p>
                <p className="text-xs text-white/75 leading-relaxed">
                  {item.condition}
                </p>
              </div>
            ))}
          </div>
          <p className="text-xs text-white/85">{durationDisclaimer}</p>
        </ScrollReveal>
      </div>
    </section>
  );
}
