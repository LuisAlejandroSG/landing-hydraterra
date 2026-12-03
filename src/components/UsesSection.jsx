"use client";

import { motion } from "framer-motion";

const USE_WORLDS = [
  {
    id: "agricola",
    tag: "Mundo Agrícola",
    image: "/images/25d/use-agriculture.jpg",
    imageAlt: "Ilustración 2.5D de cultivos agrícolas chilenos con riego optimizado con HydraTerra",
    accentProp: "/images/25d/prop-scoop.png",
    accentAlt: "Cuchara dosificadora de madera con gránulos HydraTerra",
    reverse: false,
    benefits: [
      "Reduce la frecuencia de riego hasta un 50% en hortalizas y frutales.",
      "Evita la lixiviación de fertilizantes, manteniéndolos disponibles junto a la raíz.",
      "Mejora la uniformidad y calibre de la cosecha en suelos arenosos o francos.",
    ],
    howTo: [
      "Aplicación en seco o pre-hidratado directo en el surco o hoyo de plantación.",
      "En frutales establecidos: incorporar a 15–25 cm en la banda de riego.",
      "Dosificación referencial: 20–40 kg/ha en extensivos o 30–150 g en frutales.",
    ],
  },
  {
    id: "jardin",
    tag: "Casa & Jardín",
    image: "/images/25d/use-home-pots.jpg",
    imageAlt: "Ilustración 2.5D de macetas y plantas de hogar vibrantes con HydraTerra",
    accentProp: "/images/25d/prop-watering-can.png",
    accentAlt: "Regadera verde 2.5D para activar HydraTerra",
    reverse: true,
    benefits: [
      "Mantiene tus macetas, jardineras y césped hidratados durante viajes o vacaciones.",
      "Evita el marchitamiento por golpes de calor y potencia la floración ornamental.",
      "100% inocuo para niños, mascotas, lombrices y microorganismos benéficos.",
    ],
    howTo: [
      "Mezclar de 2 a 10 g por macetero en el sustrato antes de plantar.",
      "En macetas existentes: hacer 3–4 orificios hacia la raíz, aplicar y regar.",
      "Para prados y césped: incorporar 30–50 g/m² antes de sembrar o instalar palmetas.",
    ],
  },
  {
    id: "forestal",
    tag: "Mundo Forestal & Viveros",
    image: "/images/25d/use-forestry.jpg",
    imageAlt: "Ilustración 2.5D de reforestación y plantines nativos en ladera",
    accentProp: "/images/25d/bag-250g.png",
    accentAlt: "Envase Doypack Kraft 250g HydraTerra",
    reverse: false,
    benefits: [
      "Hasta 99% de sobrevivencia en ensayos de campo de establecimiento forestal.",
      "Protege raíces desnudas o en bandeja (speedling) frente al estrés en secano.",
      "Ideal para restauración ecológica de bosque nativo sin dejar microplásticos.",
    ],
    howTo: [
      "Inmersión de raíces (slurry) o gel hidratado directo en la casilla de plantación.",
      "En viveros: mezclar 5–10 g por litro de sustrato previo al llenado de bandejas.",
      "En forestal: 1 a 2 g por plantín en el momento del establecimiento.",
    ],
  },
];

export default function UsesSection() {
  return (
    <section id="usos" className="bg-[#58A646] text-white py-14 sm:py-20 px-4 sm:px-6 overflow-hidden">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
          className="mb-12 sm:mb-14 max-w-2xl"
        >
          <span className="inline-block bg-[#154726]/35 text-[#EAF7E4] text-xs font-extrabold uppercase tracking-widest px-4 py-1.5 rounded-full mb-3">
            Versatilidad Comprobada
          </span>
          <h2 className="text-3xl sm:text-4xl font-serif font-normal leading-snug">
            Descubre su uso para el Mundo Agrícola, Casa &amp; Jardín y Forestal
          </h2>
        </motion.div>

        <div className="space-y-14 sm:space-y-16">
          {USE_WORLDS.map((world) => (
            <motion.div
              key={world.id}
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55 }}
              className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center"
            >
              {/* Columna Ilustración 2.5D con Prop Flotante */}
              <div
                className={`md:col-span-5 relative ${
                  world.reverse ? "order-1 md:order-2" : ""
                }`}
              >
                <div className="rounded-3xl overflow-hidden aspect-square bg-[#154726]/20 border-4 border-white/30 shadow-[0_20px_45px_rgba(21,71,38,0.28)] group">
                  <img
                    src={world.image}
                    alt={world.imageAlt}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                </div>
                <motion.img
                  src={world.accentProp}
                  alt={world.accentAlt}
                  animate={{ y: [0, -7, 0] }}
                  transition={{ duration: 3.4, repeat: Infinity, ease: "easeInOut" }}
                  className="hidden sm:block absolute -bottom-5 -right-4 h-24 w-auto object-contain drop-shadow-[0_14px_20px_rgba(21,71,38,0.38)] pointer-events-none"
                  loading="lazy"
                />
              </div>

              {/* Columna Listas con Vida y Micro-interacción */}
              <div
                className={`md:col-span-7 space-y-5 text-xs sm:text-sm ${
                  world.reverse ? "order-2 md:order-1" : ""
                }`}
              >
                <span className="inline-flex items-center gap-2 bg-white text-[#154726] font-extrabold text-xs sm:text-sm uppercase tracking-wider px-4 py-1.5 rounded-full shadow-sm">
                  <span className="w-2 h-2 rounded-full bg-[#58A646]" aria-hidden="true" />
                  <span>{world.tag}</span>
                </span>

                <div>
                  <h3 className="font-extrabold text-sm sm:text-base mb-2.5 text-white">
                    Beneficios clave
                  </h3>
                  <ul className="space-y-2.5">
                    {world.benefits.map((b, i) => (
                      <motion.li
                        key={b}
                        initial={{ opacity: 0, x: -10 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.35, delay: i * 0.07 }}
                        className="flex items-start gap-3 bg-white/12 hover:bg-white/20 transition-colors rounded-2xl px-3.5 py-2.5 border border-white/15 leading-relaxed"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-0.5 w-5 h-5 rounded-full bg-[#E6F5DF] text-[#154726] font-extrabold text-xs flex items-center justify-center shrink-0"
                        >
                          ✓
                        </span>
                        <span>{b}</span>
                      </motion.li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 className="font-extrabold text-sm sm:text-base mb-2.5 text-white">
                    Cómo se aplica
                  </h3>
                  <ul className="space-y-2.5">
                    {world.howTo.map((h, i) => (
                      <motion.li
                        key={h}
                        initial={{ opacity: 0, x: -10 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.35, delay: i * 0.07 }}
                        className="flex items-start gap-3 bg-[#154726]/28 hover:bg-[#154726]/40 transition-colors rounded-2xl px-3.5 py-2.5 border border-white/10 leading-relaxed"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-0.5 w-5 h-5 rounded-full bg-[#DDA83F] text-[#154726] font-extrabold text-xs flex items-center justify-center shrink-0"
                        >
                          {i + 1}
                        </span>
                        <span>{h}</span>
                      </motion.li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
