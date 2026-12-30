"use client";

import Link from "next/link";
import { Plus, MessageSquare } from "lucide-react";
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
  const handleOpenAssistant = () => {
    if (typeof window !== "undefined" && window.AndesChat?.open) {
      window.AndesChat.open({
        prefill: "Tengo una consulta técnica sobre dosis o aplicación de HydraTerra®.",
      });
    } else if (typeof window !== "undefined") {
      window.open(companyInfo.chatAppUrl, "_blank", "noopener,noreferrer");
    }
  };

  return (
    <section
      id="preguntas-frecuentes"
      aria-labelledby="faq-heading"
      className="relative pt-6 pb-16 sm:pb-20 px-4 sm:px-6 lg:px-8 bg-[#348536] text-white overflow-clip"
    >
      <div className="relative z-10 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        <ScrollReveal direction="left" className="lg:col-span-4 space-y-3.5">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#C8F2B8]">
            Preguntas Frecuentes
          </p>
          <h2
            id="faq-heading"
            className="font-display text-3xl sm:text-4xl font-bold text-white leading-tight"
          >
            Dudas técnicas y de uso
          </h2>
          <p className="text-base text-[#E5F3E8] leading-relaxed">
            Información verificada desde nuestras fichas técnicas oficiales v2.0.
          </p>
          <div className="pt-2 flex flex-wrap gap-2.5">
            <button
              type="button"
              onClick={handleOpenAssistant}
              className="inline-flex items-center justify-center gap-2 bg-[#2F742C] hover:bg-[#286426] text-white font-semibold text-sm px-5 py-3 rounded-md transition-colors shadow-sm cursor-pointer"
            >
              <MessageSquare className="w-4 h-4 text-[#D2F8C6]" aria-hidden="true" />
              <span>Abrir asistente técnico</span>
            </button>
            <Link
              href="/contacto"
              className="inline-flex items-center justify-center bg-white hover:bg-[#EAF4EC] text-[#2F742C] font-semibold text-sm px-5 py-3 rounded-md transition-colors shadow-sm"
            >
              Hacer una consulta
            </Link>
          </div>
        </ScrollReveal>

        <ScrollReveal
          direction="right"
          delay={0.08}
          className="lg:col-span-8 bg-white rounded-lg border border-white/20 shadow-md px-6 py-2 divide-y divide-[#E4ECE6]"
        >
          {FAQ_ITEMS.map((item, idx) => (
            <details
              key={item.q}
              open={idx === 0}
              className="hydra-faq-item group py-5"
            >
              <summary className="flex items-center gap-4 cursor-pointer text-left select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1F6332] rounded-md p-1.5 -m-1.5 hover:bg-[#F4F8F5] transition-colors">
                <span
                  aria-hidden="true"
                  className="hydra-faq-plus w-8 h-8 rounded-md bg-[#EAF4EC] text-[#1F6332] flex items-center justify-center shrink-0 transition-all duration-200 group-hover:scale-108"
                >
                  <Plus className="w-4 h-4" />
                </span>
                <span className="font-display font-semibold text-base text-[#111F17] leading-snug">
                  {item.q}
                </span>
              </summary>
              <div className="pl-12 pt-3 pb-1 text-sm sm:text-[15px] text-[#425247] leading-relaxed">
                {item.a}
              </div>
            </details>
          ))}
        </ScrollReveal>
      </div>
    </section>
  );
}
