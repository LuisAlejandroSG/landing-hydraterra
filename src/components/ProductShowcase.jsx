"use client";

import { motion } from "framer-motion";
import { officialProducts } from "@/data/landingData";
import { HydraEmoji } from "@/components/HydraEmojis";

export default function ProductShowcase() {
  const pillars = [
    {
      emoji: "perlas300x",
      title: "Retención hasta 300× su peso",
      desc: "Agua útil disponible en la zona radicular entre riegos.",
    },
    {
      emoji: "biodegradable",
      title: "100% Biodegradable y vegetal",
      desc: "Éteres de celulosa natural, cero acrilatos ni microplásticos.",
    },
    {
      emoji: "raizViva",
      title: "Aporta 66,4% materia orgánica",
      desc: "Se reintegra al suelo como carbono orgánico funcional.",
    },
    {
      emoji: "cienciaPct",
      title: "Patente PCT/CL2023/050098",
      desc: "Desarrollado y fabricado en Chile por Andes GreenTech SpA.",
    },
  ];

  const pack = officialProducts.hydraterra;

  return (
    <section className="relative py-14 sm:py-18 px-4 sm:px-6 max-w-6xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Left Column: Clean Single Hero Studio Packshot (HydraTerra® 250 g) */}
        <div className="lg:col-span-6 flex justify-center">
          <motion.figure
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="bg-white rounded-3xl p-5 sm:p-6 flex flex-col items-center text-center shadow-[0_18px_42px_rgba(21,71,38,0.12)] border-2 border-white hover:border-[#58A646] transition-all max-w-md w-full"
          >
            <div className="w-full aspect-[4/5] rounded-2xl overflow-hidden bg-[#E8F3F8] mb-4">
              <img
                src={pack.image}
                alt={`${pack.name} — Presentación ${pack.presentation}`}
                className="w-full h-full object-cover object-center"
                decoding="async"
              />
            </div>
            <figcaption className="space-y-1.5 px-2">
              <span className="inline-block text-xs font-extrabold uppercase tracking-wider px-3.5 py-1 rounded-full bg-[#58A646]/15 text-[#154726]">
                {pack.presentation} · {pack.absorption} · {pack.persistence}
              </span>
              <h3 className="font-sans text-xl font-extrabold text-[#154726]">
                {pack.name}
              </h3>
              <p className="text-xs sm:text-sm text-[#2C5E4F] leading-relaxed">
                {pack.subtitle}
              </p>
            </figcaption>
          </motion.figure>
        </div>

        {/* Right Column: 4 Stacked Vibrant Pill Cards with Custom Brand Emojis */}
        <div className="lg:col-span-6 flex flex-col gap-3.5">
          {pillars.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="flex items-center gap-4 bg-[#58A646] rounded-3xl p-4 pr-6 shadow-md"
            >
              <HydraEmoji name={item.emoji} size="md" ring="white" />
              <div className="text-white leading-tight">
                <span className="font-extrabold block text-sm sm:text-base">
                  {item.title}
                </span>
                <span className="text-white/95 text-xs sm:text-sm font-normal">
                  {item.desc}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
