"use client";

import { SproutEyebrow } from "@/components/FloatingCutout";
import {
  ScrollReveal,
  ScrollStaggerGrid,
  ScrollStaggerItem,
} from "@/components/ScrollReveal";

const PPT_CROP_CARDS = [
  {
    id: "viveros",
    title: "Viveros y producción de plantines",
    image: "/media/photos/vivero-invernadero-bandejas-industrial.webp",
    imageAlt: "Invernadero comercial con bandejas de plantines de vivero",
    bullets: [
      {
        lead: "Mayor homogeneidad de tamaño y desarrollo:",
        text: "al mantener humedad más estable en el sustrato.",
      },
      {
        lead: "Menores pérdidas durante la producción y el trasplante:",
        text: "al prolongar la disponibilidad hídrica en las etapas críticas.",
      },
      {
        lead: "Menores condiciones favorables para enfermedades fungosas:",
        text: "al evitar excesos de humedad asociados a riegos frecuentes, con un manejo adecuado.",
      },
    ],
  },
  {
    id: "hortalizas",
    title: "Producción de hortalizas",
    image: "/media/photos/ensayo-bandejas-tomate-almacigo.webp",
    imageAlt: "Bandejas de almácigos de hortalizas evaluadas con HydraTerra",
    bullets: [
      {
        lead: "Mejor establecimiento postrasplante:",
        text: "al favorecer la disponibilidad de agua durante la adaptación de las plantas.",
      },
      {
        lead: "Menor riesgo de aborto floral y fallas de cuaja:",
        text: "al mantener una mejor condición hídrica durante las etapas críticas.",
      },
      {
        lead: "Mayor estabilidad en el desarrollo y calidad del producto:",
        text: "al moderar las fluctuaciones de humedad durante el crecimiento.",
      },
    ],
  },
  {
    id: "fruticola",
    title: "Producción frutícola",
    image: "/media/photos/campo-aplicacion-hoyo-plantacion.webp",
    imageAlt: "Aplicación de HydraTerra en hoyo de plantación frutal",
    bullets: [
      {
        lead: "Mayor prendimiento y supervivencia de plantas nuevas:",
        text: "al prolongar la disponibilidad de agua durante el establecimiento.",
      },
      {
        lead: "Desarrollo más rápido y homogéneo del huerto:",
        text: "al favorecer condiciones de humedad estables para el crecimiento de raíces y copa.",
      },
      {
        lead: "Mejor calibre y calidad comercial de la fruta:",
        text: "al mejorar la disponibilidad hídrica durante el crecimiento del fruto.",
      },
    ],
  },
];

const EXTRA_SECTORS = [
  {
    id: "forestal",
    tag: "Sector Forestal · Validado en 7,8 ha CMPC",
    title: "Plantación forestal mecanizada y secano",
    image: "/media/photos/campo-plantador-mecanizado-forestal.webp",
    desc: "Flujo homogéneo sin grumos ni obstrucciones en cabezales plantadores mecanizados, con >98% de sobrevivencia en Pino radiata (suelo Trumao) y 0% microplásticos.",
  },
  {
    id: "jardin",
    tag: "Casa & Jardín · Formato 250 g",
    title: "Maceteros, jardines, huertos y césped",
    image: "/media/photos/uso-cenital-macetas.webp",
    desc: "Retenedor hídrico de origen vegetal, sin acrilatos ni microplásticos, clasificado como no peligroso (DS 57/2019): protege tus plantas frente a olas de calor o días sin riego habitual.",
  },
];

export default function UsesSection() {
  return (
    <section
      id="usos"
      className="relative py-20 sm:py-24 px-4 sm:px-6 lg:px-8 bg-[#F9FBF8] text-neutral-950 border-t border-neutral-200/70 scroll-mt-18"
    >
      <div className="max-w-7xl mx-auto space-y-10">
        <ScrollReveal className="space-y-2 max-w-2xl">
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-neutral-950">
            HydraTerra®: Más valor para cada cultivo
          </h2>
        </ScrollReveal>

        {/* Exact 3 Agronomic Pillars from PPT Slide 5 */}
        <ScrollStaggerGrid className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {PPT_CROP_CARDS.map((card) => (
            <ScrollStaggerItem key={card.id}>
              <article className="group h-full bg-white rounded-md border border-neutral-200 overflow-hidden flex flex-col shadow-sm hover:border-[#5BAE38]/60 hover:shadow-md transition-all">
                <div className="aspect-[16/10] bg-neutral-100 overflow-hidden">
                  <img
                    src={card.image}
                    width={600}
                    height={800}
                    decoding="async"
                    alt={card.imageAlt}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-6 space-y-4 flex-1">
                  <h3 className="font-display text-xl font-extrabold text-[#191E1B] leading-snug">
                    {card.title}
                  </h3>
                  <ul className="space-y-2.5 text-xs sm:text-sm text-neutral-700 leading-relaxed">
                    {card.bullets.map((b) => (
                      <li key={b.lead} className="flex items-start gap-2">
                        <span className="text-[#5BAE38] font-extrabold mt-0.5">
                          •
                        </span>
                        <span>
                          <strong className="text-neutral-950">{b.lead}</strong>{" "}
                          {b.text}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            </ScrollStaggerItem>
          ))}
        </ScrollStaggerGrid>

        {/* Complementary Forestry & Home/Garden Strip */}
        <ScrollStaggerGrid className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {EXTRA_SECTORS.map((sec) => (
            <ScrollStaggerItem key={sec.id}>
              <article className="h-full bg-white rounded-md border border-neutral-200 overflow-hidden grid grid-cols-1 sm:grid-cols-12 shadow-sm">
                <div className="sm:col-span-5 aspect-[16/10] sm:aspect-auto bg-neutral-100 overflow-hidden">
                  <img
                    src={sec.image}
                    width={600}
                    height={800}
                    decoding="async"
                    alt={sec.title}
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="sm:col-span-7 p-5 sm:p-6 flex flex-col justify-center space-y-2">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#3B7D20]">
                    {sec.tag}
                  </span>
                  <h3 className="font-display text-lg font-extrabold text-neutral-950">
                    {sec.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed">
                    {sec.desc}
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
