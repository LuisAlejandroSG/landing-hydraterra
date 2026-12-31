"use client";

import { Sprout, Tractor, Trees, Flower2, Leaf } from "lucide-react";
import { ScrollReveal } from "@/components/ScrollReveal";

const SECTOR_USES = [
  {
    icon: Flower2,
    sector: "Casa & Jardín",
    dose: "5 g/L de sustrato · 2–10 g/macetero",
    moment: "Trasplante o mezcla en tierra",
    benefit:
      "Espacia los riegos en macetas, jardineras y césped (30–50 g/m²) y protege frente a olas de calor.",
  },
  {
    icon: Sprout,
    sector: "Viveros y plantines",
    dose: "5–10 g/L de sustrato",
    moment: "Preparación del sustrato en bandejas",
    benefit:
      "Mayor homogeneidad de desarrollo y menor deshidratación durante producción, despacho y trasplante.",
  },
  {
    icon: Leaf,
    sector: "Hortalizas y cultivos agrícolas",
    dose: "4–10 kg/ha",
    moment: "Siembra, trasplante o establecimiento",
    benefit:
      "Mejor establecimiento postrasplante y humedad más estable en la zona radicular.",
  },
  {
    icon: Tractor,
    sector: "Árboles frutales",
    dose: "20–30 g/planta (trasplante) · 4–10 kg/ha (establecidos)",
    moment: "Hoyo de plantación o inicio de mayor demanda hídrica",
    benefit:
      "Favorece prendimiento en plantas nuevas y disponibilidad hídrica en etapas críticas.",
  },
  {
    icon: Trees,
    sector: "Forestal y secano",
    dose: "1–10 g/planta",
    moment: "Hoyo de plantación o cabezal mecanizado",
    benefit:
      "Flujo homogéneo sin obstrucciones en maquinaria y >98% sobrevivencia en ensayo CMPC.",
  },
];

const USAGE_NOTES = [
  {
    title: "Prehidratación",
    text: "Dispersión al 1% p/v (10 g por litro de agua limpia); aplicar dentro de las 24 horas siguientes.",
  },
  {
    title: "Riego tecnificado / fertirriego",
    text: "Usar la formulación HydraTerra® BioShield (vía drench o fertirriego).",
  },
  {
    title: "Compatibilidad",
    text: "Compatible con fertilizantes y fitosanitarios convencionales; sin período de carencia.",
  },
];

export default function UsesAndDosage() {
  return (
    <section
      id="usos-y-dosis"
      className="relative py-18 sm:py-22 px-4 sm:px-6 lg:px-8 bg-[#348536] text-white overflow-clip scroll-mt-18"
    >
      {/* Alias de anclas heredadas para no romper enlaces antiguos */}
      <span id="usos" className="sr-only" aria-hidden="true" />
      <span id="como-se-usa" className="sr-only" aria-hidden="true" />

      <div className="relative z-10 max-w-7xl mx-auto space-y-10">
        <ScrollReveal className="max-w-3xl space-y-2.5">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#C8F2B8]">
            Usos y dosis
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-white">
            Dónde se usa, cuánto aplicar y cómo incorporarlo
          </h2>
          <p className="text-base text-[#E5F3E8] leading-relaxed prose-measure">
            Dosis oficiales de referencia (Ficha Técnica v2.0 y Etiqueta B.2).
            Ajusta dentro del rango según textura del suelo, clima y frecuencia
            de riego.
          </p>
        </ScrollReveal>

        {/* Tabla unificada a ancho completo */}
        <ScrollReveal className="space-y-5">
          <div className="w-full bg-white text-[#111F17] rounded-xl shadow-lg overflow-hidden border border-white/20">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="bg-[#2F742C] text-white">
                    <th className="py-4 px-5 font-display font-semibold w-[22%]">
                      Uso
                    </th>
                    <th className="py-4 px-5 font-display font-semibold w-[28%]">
                      Dosis
                    </th>
                    <th className="py-4 px-5 font-display font-semibold w-[50%]">
                      Momento y beneficio principal
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E4ECE6]">
                  {SECTOR_USES.map((row, i) => {
                    const Icon = row.icon;
                    return (
                      <tr
                        key={row.sector}
                        className={`interactive-row ${i % 2 === 1 ? "bg-[#F4F8F5]" : "bg-white"}`}
                      >
                        <td className="py-4 px-5 font-semibold text-[#111F17] align-top">
                          <div className="flex items-center gap-2.5">
                            <Icon
                              className="w-4 h-4 text-[#1F6332] shrink-0"
                              aria-hidden="true"
                            />
                            <span>{row.sector}</span>
                          </div>
                        </td>
                        <td className="py-4 px-5 font-bold text-[#1F6332] align-top">
                          {row.dose}
                        </td>
                        <td className="py-4 px-5 text-[#34443A] align-top leading-relaxed">
                          <span className="font-semibold text-[#111F17]">
                            {row.moment}:
                          </span>{" "}
                          {row.benefit}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {USAGE_NOTES.map((note) => (
              <div
                key={note.title}
                className="interactive-callout-dark bg-[#2F742C]/92 border border-white/18 rounded-lg px-5 py-4 text-sm text-[#E5F3E8] leading-relaxed"
              >
                <strong className="block text-[#D2F8C6] font-semibold mb-1">
                  {note.title}
                </strong>
                <span>{note.text}</span>
              </div>
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
