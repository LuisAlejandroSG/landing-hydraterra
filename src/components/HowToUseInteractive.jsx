"use client";

import { motion } from "framer-motion";

const APPLY_STEPS = [
  {
    n: 1,
    title: "Prepara el suelo",
    desc: "Asegúrate de que la tierra esté suelta y limpia alrededor de la zona de plantación o macetero.",
    prop: "/images/25d/prop-trowel.png",
    propAlt: "Palita de jardín 2.5D preparando el suelo",
  },
  {
    n: 2,
    title: "Aplica el producto",
    desc: "Mezcla HydraTerra® en el sustrato o aplícalo pre-hidratado (1 cucharadita en 1 taza de agua).",
    prop: "/images/25d/prop-scoop.png",
    propAlt: "Cuchara de madera 2.5D dosificando gránulos HydraTerra",
  },
  {
    n: 3,
    title: "Riega para activar",
    desc: "Un primer riego abundante activa las partículas vegetales formando la reserva hídrica al instante.",
    prop: "/images/25d/prop-watering-can.png",
    propAlt: "Regadera verde 2.5D activando HydraTerra con agua",
  },
  {
    n: 4,
    title: "Disfruta resultados",
    desc: "Tus plantas tendrán humedad disponible por hasta 30 días, mayor vitalidad y menos estrés hídrico.",
    prop: "/images/25d/bag-250g.png",
    propAlt: "Envase Doypack Kraft 250g HydraTerra",
  },
];

const QUICK_DOSES = [
  {
    label: "Maceteros y hogar",
    dose: "2 – 10 g / macetero",
    detail: "Mezclado en sustrato o en 3–4 orificios junto a la raíz",
    img: "/images/25d/use-home-pots.jpg",
  },
  {
    label: "Viveros y huerto",
    dose: "5 – 10 g / L sustrato",
    detail: "Bandejas de almácigos · 0,3–0,5 g por hortaliza",
    img: "/images/25d/use-nursery.jpg",
  },
  {
    label: "Agricultura y frutales",
    dose: "20 – 40 kg / ha",
    detail: "Al surco en siembra · 30–150 g por árbol frutal",
    img: "/images/25d/use-agriculture.jpg",
  },
  {
    label: "Forestal y secano",
    dose: "1 – 2 g / plantín",
    detail: "Directo en casilla o vía gel hidratado (slurry)",
    img: "/images/25d/use-forestry.jpg",
  },
];

export default function HowToUseInteractive() {
  return (
    <section
      id="como-se-usa"
      className="py-12 sm:py-16 px-4 sm:px-6 bg-gradient-to-b from-[#E8F3F8] via-[#EEF7F1] to-[#E8F3F8]"
    >
      <div className="max-w-6xl mx-auto">
        {/* Encabezado limpio estilo fotograma 3 del video */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
          className="text-center max-w-3xl mx-auto mb-10 sm:mb-12"
        >
          <span className="inline-block bg-[#1E6FD9]/12 text-[#0B4F8A] text-xs font-extrabold uppercase tracking-widest px-4 py-1.5 rounded-full mb-3">
            Guía Práctica de Aplicación
          </span>
          <h2 className="text-3xl sm:text-4xl font-serif font-normal text-[#154726] tracking-wide mb-3">
            ¿Cómo aplicar <span className="text-[#2E9B4F]">HydraTerra®</span>?
          </h2>
          <p className="text-sm sm:text-base text-[#2C5E4F] leading-relaxed">
            Solo 4 pasos simples para potenciar cada riego en tus macetas, jardín o campo.
          </p>
        </motion.div>

        {/* 4 Pasos Visuales 2.5D — estáticos, claros y legibles a primera vista */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6 mb-10">
          {APPLY_STEPS.map((st, idx) => (
            <motion.div
              key={st.n}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
              className="bg-white rounded-3xl p-5 border border-white shadow-[0_14px_34px_rgba(21,71,38,0.09)] flex flex-col items-center text-center"
            >
              {/* Escena 2.5D limpia con el prop */}
              <div className="relative w-full h-36 rounded-2xl bg-gradient-to-b from-[#F4FBEF] to-[#E2F3E4] flex items-center justify-center mb-4 overflow-hidden">
                <span className="absolute top-2.5 left-2.5 w-8 h-8 rounded-full bg-[#2E9B4F] text-white font-extrabold text-sm flex items-center justify-center shadow">
                  {st.n}
                </span>
                <img
                  src={st.prop}
                  alt={st.propAlt}
                  className="h-28 w-auto object-contain drop-shadow-[0_10px_16px_rgba(21,71,38,0.2)]"
                  loading="lazy"
                />
              </div>

              <h3 className="font-sans font-extrabold text-base sm:text-lg text-[#154726] mb-1.5">
                {st.title}
              </h3>
              <p className="text-xs sm:text-sm text-[#2C5E4F] leading-relaxed">
                {st.desc}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Tabla visual rápida de dosis por tipo de uso (a simple vista) */}
        <div className="bg-white/90 rounded-3xl p-5 sm:p-7 border border-white shadow-[0_14px_34px_rgba(21,71,38,0.08)]">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-5">
            <h3 className="font-serif text-xl sm:text-2xl text-[#154726]">
              Dosis referenciales para tu día a día
            </h3>
            <span className="text-xs font-bold text-[#58A646] uppercase tracking-wider">
              Pre-hidratado: 1 g en 300 mL de agua
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {QUICK_DOSES.map((item) => (
              <div
                key={item.label}
                className="rounded-2xl bg-[#F4FBEF] border border-[#58A646]/20 p-3.5 flex items-center gap-3.5"
              >
                <img
                  src={item.img}
                  alt={item.label}
                  className="w-14 h-14 rounded-xl object-cover shrink-0 shadow-sm"
                  loading="lazy"
                />
                <div className="min-w-0">
                  <div className="text-xs font-extrabold text-[#154726] leading-tight">
                    {item.label}
                  </div>
                  <div className="text-sm font-extrabold text-[#1E6FD9] mt-0.5">
                    {item.dose}
                  </div>
                  <div className="text-[11px] text-[#2C5E4F] leading-snug mt-0.5">
                    {item.detail}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
