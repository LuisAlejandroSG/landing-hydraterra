"use client";

import { motion, useReducedMotion } from "framer-motion";
import CountUp from "react-countup";
import { useInView } from "react-intersection-observer";

export default function ScienceBehind() {
  const prefersReducedMotion = useReducedMotion();
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.15,
  });

  const cards = [
    {
      label: "Capacidad de absorción",
      prefix: "Hasta ",
      value: 300,
      suffix: "×",
      text: "HydraTerra® absorbe hasta 300× su peso en agua (p/p) formando un reservorio activo en la zona radicular.",
    },
    {
      label: "Composición vegetal",
      staticValue: "99,2%",
      text: "Éteres de celulosa superabsorbentes de origen vegetal y 0,8% ácidos orgánicos naturales.",
    },
    {
      label: "Estabilidad hídrica",
      staticValue: "Hasta ~30 días",
      text: "Mantiene agua útil disponible en la rizosfera durante el período crítico de establecimiento y entre riegos.",
    },
    {
      label: "Biodegradación total",
      prefix: "",
      value: 100,
      suffix: "%",
      text: "Aporta 66,4% de carbono orgánico funcional al degradarse. Libre de acrilatos, petróleo y microplásticos.",
    },
    {
      label: "Perfil físico-químico",
      staticValue: "pH 5,79",
      text: "pH neutro (1% p/v), conductividad eléctrica 3,52 mS/cm y densidad aparente 311,3 g/L. Seguro para cultivos sensibles.",
    },
    {
      label: "Seguridad y Patente",
      staticValue: "No tóxico",
      text: "No peligroso (DS 57/2019 / NCh 2245), metales pesados bajo norma y Patente Internacional PCT/CL2023/050098.",
    },
  ];

  return (
    <section
      id="resultados"
      className="py-12 sm:py-16 px-4 sm:px-6 max-w-5xl mx-auto text-center"
      ref={ref}
    >
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="border-t border-[#2C5E4F]/20 pt-8 mb-10"
      >
        <p className="text-xs font-bold uppercase tracking-widest text-[#58A646] mb-2">
          Especificaciones Verificadas · Fichas v2.0 Mayo 2026
        </p>
        <h2 className="text-3xl sm:text-4xl font-serif font-normal text-[#2C5E4F] leading-tight">
          La ciencia detrás del material
        </h2>
      </motion.div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {cards.map((card, idx) => (
          <motion.div
            key={card.label}
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: idx * 0.07, ease: [0.16, 1, 0.3, 1] }}
            className="bg-white rounded-3xl p-6 shadow-md border-2 border-white hover:border-[#58A646] transition-all flex flex-col justify-between text-center"
          >
            <div className="flex items-center justify-center gap-1.5 mb-2">
              <span className="block text-xs uppercase tracking-wider text-[#2C5E4F]/85 font-bold">
                {card.label}
              </span>
            </div>

            <div className="text-2xl sm:text-3xl font-serif font-bold text-[#154726] border-b border-[#8AB8C9]/50 pb-2.5 mb-2.5">
              {card.staticValue ? (
                card.staticValue
              ) : (
                <>
                  {card.prefix}
                  {inView && !prefersReducedMotion ? (
                    <CountUp
                      start={0}
                      end={card.value}
                      duration={1.8}
                      delay={0.08 + idx * 0.05}
                    />
                  ) : (
                    card.value
                  )}
                  {card.suffix}
                </>
              )}
            </div>

            <p className="text-xs sm:text-sm text-[#2C5E4F]/95 leading-relaxed">
              {card.text}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
