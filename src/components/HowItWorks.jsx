"use client";

import { SproutEyebrow } from "@/components/FloatingCutout";
import { ScrollReveal } from "@/components/ScrollReveal";
import { AVONNI_DOCUMENTARY_VIDEO } from "@/data/visualMediaCatalog";

const MECHANISM_STEPS = [
  {
    n: "1",
    title: "ABSORBE",
    color: "bg-[#2C7FB8]",
    desc: "Captura el agua de riego y se expande formando un hidrogel.",
  },
  {
    n: "2",
    title: "RETIENE",
    color: "bg-[#3B7D20]",
    desc: "Almacena el agua en una matriz tridimensional que mantiene su estructura sin disolverse.",
  },
  {
    n: "3",
    title: "LIBERA",
    color: "bg-[#191E1B]",
    desc: "Entrega progresivamente el agua retenida a medida que disminuye la humedad en la zona radicular.",
  },
  {
    n: "4",
    title: "SE BIODEGRADA",
    color: "bg-[#B86A22]",
    desc: "Completa su ciclo de vida y se integra al suelo como materia orgánica.",
  },
];

const TRIAL_HIGHLIGHTS = [
  {
    metric: "+30,5%",
    title: "MÁS AGUA RETENIDA",
    desc: "Mayor retención de humedad en sustrato",
    source: "Lechuga · ensayo en almácigos",
  },
  {
    metric: "50%",
    title: "MENOS FRECUENCIA DE RIEGO",
    desc: "Desarrollo vegetativo comparable",
    source: "Albahaca · 4 vs. 8 eventos de riego",
  },
  {
    metric: "+13 días",
    title: "ANTES DEL PUNTO DE MARCHITEZ",
    desc: "Tiempo adicional para alcanzar el PMP",
    source: "Albahaca · ensayo de persistencia",
  },
];

export default function HowItWorks() {
  return (
    <section
      id="como-funciona"
      className="relative py-16 sm:py-22 px-4 sm:px-6 lg:px-8 bg-[#5BAE38] text-white scroll-mt-18 overflow-hidden"
    >
      <div className="relative z-10 max-w-7xl mx-auto space-y-10">
        <ScrollReveal className="max-w-3xl space-y-2.5">
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-white">
            ¿Qué hace HydraTerra®?
          </h2>
          <p className="text-sm sm:text-base text-white/92 leading-relaxed">
            HydraTerra captura el agua de riego, la retiene en forma de hidrogel
            junto a las raíces y la libera gradualmente, manteniendo una humedad
            más estable en la zona radicular para proteger al cultivo frente al
            estrés hídrico y potenciar su desarrollo.
          </p>
        </ScrollReveal>

        {/* Video Oficial Premio Avonni — Dr. Bruno Urbano Cantillana (arriba de Mecanismo de Acción) */}
        <ScrollReveal delay={0.04} className="space-y-3">
          <div className="bg-[#191E1B] rounded-md overflow-hidden border border-white/20 shadow-2xl">
            <div className="px-5 py-3.5 border-b border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <p className="font-display text-sm sm:text-base font-bold text-white">
                  {AVONNI_DOCUMENTARY_VIDEO.speaker} explica cómo funciona HydraTerra® y su impacto real
                </p>
              </div>
            </div>
            <video
              src={AVONNI_DOCUMENTARY_VIDEO.src}
              poster={AVONNI_DOCUMENTARY_VIDEO.poster}
              width={AVONNI_DOCUMENTARY_VIDEO.width}
              height={AVONNI_DOCUMENTARY_VIDEO.height}
              loading="lazy"
              controls
              playsInline
              preload="none"
              className="w-full max-h-[520px] object-contain bg-black block"
              aria-label={AVONNI_DOCUMENTARY_VIDEO.title}
            />
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left: 4-Stage Mechanism of Action (PPT Slide 3) */}
          <ScrollReveal direction="left" className="lg:col-span-6 space-y-4">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-white/90">
              Mecanismo de Acción
            </p>
            <div className="space-y-3">
              {MECHANISM_STEPS.map((st) => (
                <div
                  key={st.n}
                  className="bg-white text-neutral-950 rounded-md p-4 sm:p-5 shadow-md flex items-start gap-4"
                >
                  <span
                    className={`w-8 h-8 rounded ${st.color} text-white font-display font-extrabold text-sm flex items-center justify-center shrink-0 mt-0.5`}
                  >
                    {st.n}
                  </span>
                  <div>
                    <h3 className="font-display text-sm sm:text-base font-extrabold tracking-wide text-neutral-950">
                      {st.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed mt-0.5">
                      {st.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </ScrollReveal>

          {/* Right: 3 Validated Agronomic Trial KPIs (PPT Slide 3) */}
          <ScrollReveal
            direction="right"
            delay={0.08}
            className="lg:col-span-6 space-y-4"
          >
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-white/90">
              Resultados Ensayos Agronómicos
            </p>
            <div className="space-y-4">
              {TRIAL_HIGHLIGHTS.map((item) => (
                <div
                  key={item.title}
                  className="bg-white text-neutral-950 rounded-md p-5 sm:p-6 shadow-md grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-4 items-center"
                >
                  <div className="sm:col-span-4 font-display text-3xl sm:text-4xl font-extrabold text-[#3B7D20] leading-none">
                    {item.metric}
                  </div>
                  <div className="sm:col-span-8 space-y-0.5">
                    <h3 className="font-display text-xs sm:text-sm font-extrabold uppercase tracking-wide text-neutral-950">
                      {item.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-neutral-700">
                      {item.desc}
                    </p>
                    <p className="text-xs italic text-neutral-500">
                      {item.source}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
