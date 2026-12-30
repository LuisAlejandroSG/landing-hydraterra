"use client";

import { Sprout, Tractor, Trees, Flower2, Leaf } from "lucide-react";
import { ScrollReveal, ScrollStaggerGrid, ScrollStaggerItem } from "@/components/ScrollReveal";

const SECTOR_USES = [
  {
    icon: Flower2,
    sector: "Casa & Jardín",
    dose: "5 g/L de sustrato · 2–10 g/macetero",
    moment: "Trasplante o mezcla en tierra",
    benefit: "Espacia los riegos en macetas, jardineras y césped (30–50 g/m²) y protege frente a olas de calor.",
  },
  {
    icon: Sprout,
    sector: "Viveros y plantines",
    dose: "5–10 g/L de sustrato",
    moment: "Preparación del sustrato en bandejas",
    benefit: "Mayor homogeneidad de desarrollo y menor deshidratación durante producción, despacho y trasplante.",
  },
  {
    icon: Leaf,
    sector: "Hortalizas y cultivos agrícolas",
    dose: "4–10 kg/ha",
    moment: "Siembra, trasplante o establecimiento",
    benefit: "Mejor establecimiento postrasplante y humedad más estable en la zona radicular.",
  },
  {
    icon: Tractor,
    sector: "Árboles frutales",
    dose: "20–30 g/planta (trasplante) · 4–10 kg/ha (establecidos)",
    moment: "Hoyo de plantación o inicio de mayor demanda hídrica",
    benefit: "Favorece prendimiento en plantas nuevas y disponibilidad hídrica en etapas críticas.",
  },
  {
    icon: Trees,
    sector: "Forestal y secano",
    dose: "1–10 g/planta",
    moment: "Hoyo de plantación o cabezal mecanizado",
    benefit: "Flujo homogéneo sin obstrucciones en maquinaria y >98% sobrevivencia en ensayo CMPC.",
  },
];

const APPLY_STEPS = [
  {
    n: "01",
    title: "Dosifica",
    desc: "Mide según la tabla (por ejemplo, 1 cucharadita de ~5 g por litro de sustrato o macetero).",
    photo: "/media/photos/uso-dosis-cucharadita.webp",
    photoAlt: "Cucharadita dosificadora con gránulos secos de HydraTerra",
  },
  {
    n: "02",
    title: "Incorpora en la raíz",
    desc: "Aplica directo en el hoyo de plantación o alrededor de la zona radicular.",
    photo: "/media/photos/uso-cuchara-espolvoreo.webp",
    photoAlt: "Espolvoreando gránulos vegetales de HydraTerra sobre sustrato",
  },
  {
    n: "03",
    title: "Mezcla parejo",
    desc: "Integra con la tierra o sustrato para distribuir la reserva hídrica de forma uniforme.",
    photo: "/media/photos/uso-mezcla-sustrato.webp",
    photoAlt: "Mezclando HydraTerra en el sustrato",
  },
  {
    n: "04",
    title: "Riega para activar",
    desc: "El primer riego abundante hidrata los gránulos y forma el hidrogel junto a las raíces.",
    photo: "/media/photos/marketing-para-que-sirve.webp",
    photoAlt: "Primer riego que activa el hidrogel vegetal HydraTerra",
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

      <div className="relative z-10 max-w-7xl mx-auto space-y-12">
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

        {/* Tabla unificada de usos, dosis y momento + nota de prehidratación y cepellón */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <ScrollReveal direction="left" className="lg:col-span-8 space-y-4">
            <div className="bg-white text-[#111F17] rounded-lg shadow-lg overflow-hidden border border-white/20">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-sm">
                  <thead>
                    <tr className="bg-[#2F742C] text-white">
                      <th className="py-3.5 px-4 font-display font-semibold">
                        Uso
                      </th>
                      <th className="py-3.5 px-4 font-display font-semibold">
                        Dosis
                      </th>
                      <th className="py-3.5 px-4 font-display font-semibold">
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
                          <td className="py-3.5 px-4 font-semibold text-[#111F17] align-top">
                            <div className="flex items-center gap-2">
                              <Icon
                                className="w-4 h-4 text-[#1F6332] shrink-0"
                                aria-hidden="true"
                              />
                              <span>{row.sector}</span>
                            </div>
                          </td>
                          <td className="py-3.5 px-4 font-bold text-[#1F6332] align-top whitespace-nowrap">
                            {row.dose}
                          </td>
                          <td className="py-3.5 px-4 text-[#34443A] align-top">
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

            <ul className="space-y-1.5 text-sm text-[#E5F3E8] pt-1">
              <li>
                • <strong className="text-white">Prehidratación:</strong> dispersión al 1% p/v (10 g
                por litro de agua limpia), aplicar dentro de las 24 horas
                siguientes.
              </li>
              <li>
                • <strong className="text-white">Riego tecnificado / fertirriego:</strong> usar la
                formulación <strong className="text-white">HydraTerra® BioShield</strong> (vía drench o
                fertirriego).
              </li>
              <li>
                • <strong className="text-white">Compatibilidad:</strong> compatible con fertilizantes
                y fitosanitarios convencionales; sin período de carencia.
              </li>
            </ul>
          </ScrollReveal>

          <ScrollReveal
            direction="right"
            delay={0.08}
            className="lg:col-span-4 flex flex-col justify-between gap-5"
          >
            <div className="interactive-media bg-white rounded-lg p-4 shadow-lg flex items-center justify-center flex-1 border border-white/20">
              <img
                src="/media/cutouts/cutout-manos-cepellon.webp"
                alt="Manos sosteniendo cepellón de vivero con sustrato e HydraTerra"
                width={420}
                height={300}
                loading="lazy"
                className="w-full max-w-[290px] h-auto object-contain"
              />
            </div>

            <div className="interactive-callout-dark bg-[#2F742C] text-white rounded-lg p-6 text-center shadow-lg border border-white/15">
              <span className="block font-display text-3xl sm:text-4xl font-bold text-[#D2F8C6]">
                4–10 kg/ha
              </span>
              <span className="block text-sm text-[#D7E8DD] mt-1.5">
                Dosis de referencia en cultivos agrícolas y frutales
              </span>
            </div>
          </ScrollReveal>
        </div>

        {/* 4 pasos visuales de aplicación */}
        <ScrollStaggerGrid className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {APPLY_STEPS.map((st) => (
            <ScrollStaggerItem key={st.n}>
              <article className="interactive-card group h-full bg-white text-[#111F17] rounded-lg shadow-md overflow-hidden flex flex-col border border-white/20">
                <div className="aspect-[4/3] bg-[#F7F9F7] overflow-hidden">
                  <img
                    src={st.photo}
                    width={600}
                    height={450}
                    decoding="async"
                    alt={st.photoAlt}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-5 space-y-1.5 flex-1">
                  <span className="text-xs font-semibold text-[#1F6332]">
                    Paso {st.n}
                  </span>
                  <h3 className="font-display text-base font-bold text-[#111F17]">
                    {st.title}
                  </h3>
                  <p className="text-sm text-[#425247] leading-relaxed">
                    {st.desc}
                  </p>
                </div>
              </article>
            </ScrollStaggerItem>
          ))}
        </ScrollStaggerGrid>
      </div>
    </section>
  );
}
