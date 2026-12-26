"use client";

import Link from "next/link";
import { Plus } from "lucide-react";
import { ScrollReveal } from "@/components/ScrollReveal";
import { companyInfo } from "@/data/landingData";

const FAQ_ITEMS = [
  {
    q: "¿HydraTerra® reemplaza el riego habitual de las plantas?",
    a: "No. HydraTerra® complementa y optimiza el manejo del riego: captura el agua que normalmente se perdería por drenaje rápido o evaporación, la retiene junto a las raíces y la libera gradualmente. Esto permite espaciar la frecuencia de riego y proteger la planta frente a olas de calor.",
  },
  {
    q: "¿Cuál es la diferencia entre HydraTerra® 250 g y HydraTerra® BioShield?",
    a: "HydraTerra® (Doypack Kraft de 250 g) tiene 99,2% polisacáridos vegetales, absorbe hasta 300× su peso y mantiene humedad disponible hasta ~30 días entre riegos (referencia). BioShield incorpora 65,5% complejos polifenólicos, absorbe hasta 200×, extiende la persistencia en sustrato hasta ~70 días, apoya frente a estrés salino y es apto para drench y fertirriego. En ambos casos la duración real depende del suelo, clima y riego.",
  },
  {
    q: "¿Qué respaldo ambiental y de seguridad tiene el producto?",
    a: "Está libre de acrilatos y microplásticos derivados del petróleo. Fue ensayado en la UDT–UdeC según ISO 20200 (100% de desintegración en compostaje de laboratorio a 58 °C, ensayo que mide desintegración en compostaje y no por sí solo biodegradación en suelo) y según OECD 208 (sin fitotoxicidad sobre germinación y crecimiento de plantas). Cumple límites de metales pesados (Res. SAC 551/2005), está clasificado como no peligroso (DS 57/2019 / NCh 2245) y no tiene período de carencia. Su pH al 1% es 5,79 (ligeramente ácido).",
  },
  {
    q: "¿Cómo se aplica en macetas ya plantadas versus en trasplante o vivero?",
    a: "En trasplante mezcla 5 g por litro de sustrato (o 2–10 g por macetero) en la zona radicular y riega abundantemente. En macetas ya establecidas haz 3–4 pequeños orificios hacia las raíces, aplica el producto, cubre con tierra y riega.",
  },
  {
    q: "¿Se puede aplicar pre-hidratado o en sistemas de riego tecnificado?",
    a: "Para pre-hidratación prepara una dispersión al 1% p/v (10 g por litro de agua limpia) y utilízala dentro de las 24 horas siguientes. Para riego tecnificado o fertirriego recomendamos nuestra línea profesional HydraTerra® BioShield.",
  },
];

export default function FaqAccordion() {
  return (
    <section
      id="preguntas-frecuentes"
      aria-labelledby="faq-heading"
      className="relative pt-6 pb-16 sm:pb-20 px-4 sm:px-6 lg:px-8 bg-[#5BAE38] text-white overflow-hidden"
    >
      <div className="relative z-10 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        <ScrollReveal direction="left" className="lg:col-span-4 space-y-3">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-white/85">
            Preguntas Frecuentes
          </p>
          <h2
            id="faq-heading"
            className="font-display text-3xl sm:text-4xl font-bold text-white leading-tight"
          >
            Dudas técnicas y de uso
          </h2>
          <p className="text-sm text-white/90 leading-relaxed">
            Información verificada desde nuestras fichas técnicas oficiales v2.0.
          </p>
          <div className="pt-2 flex flex-wrap gap-2.5">
            <a
              href={companyInfo.chatAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center bg-[#154726] hover:bg-[#1e5c33] text-white font-semibold text-sm px-5 py-2.5 rounded transition-colors shadow-sm"
            >
              Abrir Chat IA
            </a>
            <Link
              href="/contacto"
              className="inline-flex items-center justify-center bg-white hover:bg-neutral-100 text-[#3F8230] font-semibold text-sm px-5 py-2.5 rounded transition-colors shadow-sm"
            >
              Hacer una consulta técnica
            </Link>
          </div>
        </ScrollReveal>

        <ScrollReveal direction="right" delay={0.08} className="lg:col-span-8 bg-white rounded-md border border-neutral-200 shadow-md px-6 py-2 divide-y divide-neutral-200">
          {FAQ_ITEMS.map((item, idx) => (
            <details
              key={item.q}
              open={idx === 0}
              className="hydra-faq-item group py-5"
            >
              <summary className="flex items-center gap-4 cursor-pointer text-left select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#58A646] rounded-md">
                <span
                  aria-hidden="true"
                  className="hydra-faq-plus w-7 h-7 rounded bg-[#F2F8F0] text-[#3F8230] flex items-center justify-center shrink-0 transition-all duration-200"
                >
                  <Plus className="w-4 h-4" />
                </span>
                <span className="font-display font-semibold text-sm sm:text-base text-neutral-950 leading-snug">
                  {item.q}
                </span>
              </summary>
              <div className="pl-11 pt-3 pb-1 text-xs sm:text-sm text-neutral-600 leading-relaxed">
                {item.a}
              </div>
            </details>
          ))}
        </ScrollReveal>
      </div>
    </section>
  );
}
