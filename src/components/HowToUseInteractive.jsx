"use client";

import { SproutEyebrow } from "@/components/FloatingCutout";
import {
  ScrollReveal,
  ScrollStaggerGrid,
  ScrollStaggerItem,
} from "@/components/ScrollReveal";

const PPT_DOSAGE_ROWS = [
  {
    use: "Cultivos agrícolas",
    dose: "4 – 10 kg/ha",
    moment: "Siembra, trasplante o establecimiento",
  },
  {
    use: "Frutales establecidos",
    dose: "4 – 10 kg/ha",
    moment: "Inicio del período de mayor demanda hídrica",
  },
  {
    use: "Trasplante árboles y arbustos",
    dose: "20 – 30 g/planta",
    moment: "En hoyo de plantación",
  },
  {
    use: "Forestal",
    dose: "1 – 10 g/planta",
    moment: "Plantación",
  },
  {
    use: "Viveros y sustratos",
    dose: "5 – 10 g/L",
    moment: "Preparación del sustrato",
  },
  {
    use: "Maceteros y hogar",
    dose: "5 g/L (1 cdta)",
    moment: "Mezclado en tierra o alrededor de la raíz",
  },
];

const APPLY_STEPS = [
  {
    n: "01",
    title: "Dosifica la cantidad",
    desc: "Según la tabla oficial (5–10 g/L de sustrato o 1 cucharadita por macetero).",
    photo: "/media/photos/uso-dosis-cucharadita.webp",
    photoAlt: "Cucharadita dosificadora con gránulos reales de HydraTerra",
  },
  {
    n: "02",
    title: "Incorpora en raíz",
    desc: "Espolvorea directamente en la zona radicular o en el hoyo de plantación.",
    photo: "/media/photos/uso-cuchara-espolvoreo.webp",
    photoAlt: "Espolvoreando gránulos vegetales de HydraTerra sobre tierra",
  },
  {
    n: "03",
    title: "Mezcla homogéneamente",
    desc: "Integra suavemente con el sustrato para formar una reserva pareja.",
    photo: "/media/photos/uso-mezcla-sustrato.webp",
    photoAlt: "Mezclando HydraTerra en el sustrato",
  },
  {
    n: "04",
    title: "Riega y activa",
    desc: "Un primer riego abundante hidrata la matriz y activa el escudo hídrico.",
    photo: "/media/photos/marketing-para-que-sirve.webp",
    photoAlt: "Riego activador de HydraTerra",
  },
];

export default function HowToUseInteractive() {
  return (
    <section
      id="como-se-usa"
      className="relative py-16 sm:py-22 px-4 sm:px-6 lg:px-8 bg-[#5BAE38] text-white overflow-hidden scroll-mt-18"
    >
      <div className="relative z-10 max-w-7xl mx-auto space-y-12">
        <ScrollReveal className="space-y-2 max-w-2xl">
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-white">
            HydraTerra®: Dosis y aplicación
          </h2>
        </ScrollReveal>

        {/* PPT Slide 7 Exact Layout: Table + Notes (Left) & Seedling Cutout + 4–10 kg/ha Card (Right) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <ScrollReveal direction="left" className="lg:col-span-8 space-y-4">
            <div className="bg-white text-neutral-950 rounded-md shadow-lg overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs sm:text-sm">
                  <thead>
                    <tr className="bg-[#191E1B] text-white">
                      <th className="py-3.5 px-4 sm:px-5 font-display font-bold">
                        Uso
                      </th>
                      <th className="py-3.5 px-4 sm:px-5 font-display font-bold">
                        Dosis
                      </th>
                      <th className="py-3.5 px-4 sm:px-5 font-display font-bold">
                        Momento
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-neutral-200">
                    {PPT_DOSAGE_ROWS.map((row, i) => (
                      <tr
                        key={row.use}
                        className={i % 2 === 1 ? "bg-[#F4F9F2]" : "bg-white"}
                      >
                        <td className="py-3.5 px-4 sm:px-5 font-bold text-neutral-950">
                          {row.use}
                        </td>
                        <td className="py-3.5 px-4 sm:px-5 font-extrabold text-[#3B7D20] whitespace-nowrap">
                          {row.dose}
                        </td>
                        <td className="py-3.5 px-4 sm:px-5 text-neutral-700">
                          {row.moment}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <ul className="space-y-1.5 text-xs sm:text-sm text-white/95 pt-1">
              <li>
                • <strong>Aplicación:</strong> directa en la zona radicular,
                mezclado en el sustrato, o prehidratado al 1% p/v (10 g/L) y
                usado dentro de 24 h.
              </li>
              <li>
                • <strong>Compatible</strong> con fertilizantes y fitosanitarios
                · sin período de carencia.
              </li>
            </ul>
          </ScrollReveal>

          <ScrollReveal
            direction="right"
            delay={0.08}
            className="lg:col-span-4 flex flex-col justify-between gap-5"
          >
            {/* Transparent Nano Banana Cutout of Hands Holding Seedling Plug (PPT Slide 7) */}
            <div className="bg-white rounded-md p-4 shadow-lg flex items-center justify-center flex-1">
              <img
                src="/media/cutouts/cutout-manos-cepellon.webp"
                alt="Manos sosteniendo cepellón de vivero con sustrato e HydraTerra"
                width={420}
                height={300}
                loading="lazy"
                className="w-full max-w-[300px] h-auto object-contain"
              />
            </div>

            <div className="bg-[#191E1B] text-white rounded-md p-6 text-center shadow-lg border border-white/10">
              <span className="block font-display text-3xl sm:text-4xl font-extrabold text-[#7EE054]">
                4–10 kg/ha
              </span>
              <span className="block text-xs sm:text-sm text-white/85 mt-1.5">
                Dosis de referencia en cultivos agrícolas y frutales
              </span>
            </div>
          </ScrollReveal>
        </div>

        {/* 4 Visual Step-by-Step Cards */}
        <ScrollStaggerGrid className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {APPLY_STEPS.map((st) => (
            <ScrollStaggerItem key={st.n}>
              <article className="group h-full bg-white text-neutral-950 rounded-md shadow-md overflow-hidden flex flex-col hover:-translate-y-1 transition-all duration-300">
                <div className="aspect-[4/3] bg-neutral-100 overflow-hidden">
                  <img
                    src={st.photo}
                    width={600}
                    height={800}
                    decoding="async"
                    alt={st.photoAlt}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-5 space-y-1.5 flex-1">
                  <span className="text-xs font-bold text-[#3B7D20]">
                    Paso {st.n}
                  </span>
                  <h3 className="font-display text-base font-bold text-neutral-950">
                    {st.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed">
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
