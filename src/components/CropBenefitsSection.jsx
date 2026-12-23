"use client";

import { Check } from "lucide-react";
import { SproutEyebrow } from "@/components/FloatingCutout";
import { ScrollReveal } from "@/components/ScrollReveal";

const CROP_BENEFITS = [
  {
    title: "Mayor resiliencia al estrés hídrico",
    desc: "Retiene agua en la zona radicular y la libera gradualmente, prolongando su disponibilidad para el cultivo entre riegos.",
  },
  {
    title: "Potencia el establecimiento radicular",
    desc: "La disponibilidad de agua alrededor de las raíces genera mejores condiciones de humedad para el arraigo, prendimiento y desarrollo inicial de las plantas.",
  },
  {
    title: "Potencia el desarrollo del cultivo",
    desc: "Una mejor condición hídrica en la zona radicular favorece el crecimiento y desarrollo de las plantas durante su ciclo productivo.",
  },
  {
    title: "Optimiza el aprovechamiento del agua",
    desc: "Disminuye las pérdidas por drenaje y evaporación, y prolonga su disponibilidad en la zona radicular.",
  },
  {
    title: "Mejora el aprovechamiento de nutrientes",
    desc: "Favorece el movimiento de nutrientes hacia las raíces, potenciando su absorción y aprovechamiento por la planta.",
  },
];

export default function CropBenefitsSection() {
  return (
    <section
      id="beneficios"
      className="py-20 sm:py-24 px-4 sm:px-6 lg:px-8 bg-white scroll-mt-18"
    >
      <div className="max-w-7xl mx-auto">
        <ScrollReveal className="space-y-2 mb-12">
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-neutral-950">
            HydraTerra®: Beneficios para el cultivo
          </h2>
        </ScrollReveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left: 5 Exact Agronomic Benefits from PPT Slide 4 */}
          <ScrollReveal direction="left" className="lg:col-span-6 space-y-5">
            {CROP_BENEFITS.map((b) => (
              <div key={b.title} className="flex items-start gap-3.5">
                <span className="w-6 h-6 rounded bg-[#5BAE38] text-white flex items-center justify-center shrink-0 mt-0.5">
                  <Check className="w-3.5 h-3.5 stroke-[2.6]" />
                </span>
                <div>
                  <h3 className="font-display text-base sm:text-lg font-bold text-neutral-950 leading-snug">
                    {b.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed mt-1">
                    {b.desc}
                  </p>
                </div>
              </div>
            ))}
          </ScrollReveal>

          {/* Right: Official Rhizosphere Diagram from PPT Slide 4 */}
          <ScrollReveal
            direction="right"
            delay={0.08}
            className="lg:col-span-6"
          >
            <figure className="rounded-md overflow-hidden border border-neutral-200 shadow-lg bg-white">
              <img
                src="/media/photos/ensayo-albahaca-marchitez-dia-21.webp"
                alt="Diagrama agronómico de HydraTerra: reserva de humedad, escudo natural y movilidad iónica de nutrientes N, P, K, Ca y Mg en la raíz"
                width={800}
                height={530}
                loading="lazy"
                className="w-full h-auto object-cover block"
              />

            </figure>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
