"use client";

import { motion } from "framer-motion";
import { HydraEmoji } from "@/components/HydraEmojis";
import { OrganicWaveDivider } from "@/components/OrganicWaves";

export default function WhatIsItFor() {
  const cards = [
    {
      emoji: "gotasBrote",
      title: "Plantas de hogar y balcones",
      desc: "Mantiene humedad constante y evita marchitez por calor u olvido de riego.",
    },
    {
      emoji: "dosificar",
      title: "Viveros y plantines",
      desc: "Mayor uniformidad en bandejas (5–10 g/L) y menos pérdidas en traslado.",
    },
    {
      emoji: "bioshield",
      title: "Establecimiento agrícola",
      desc: "Estabilidad hídrica radicular en trasplante, hortalizas y frutales.",
    },
    {
      emoji: "biodegradable",
      title: "Reforestación y secano",
      desc: "Maximiza el prendimiento forestal (1–2 g/planta) sin dejar microplásticos.",
    },
  ];

  return (
    <section>
      <OrganicWaveDivider
        topColor="#58A646"
        bottomColor="#154726"
        accentColor="#DDA83F"
      />
      <div className="hydra-forest-surface text-white py-12 sm:py-16 px-4 sm:px-6">
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="md:col-span-5 space-y-5"
            >
              <span className="inline-block bg-[#DDA83F] text-[#154726] text-xs font-extrabold uppercase tracking-widest px-3.5 py-1 rounded-full">
                Reserva Subterránea
              </span>
              <h2 className="text-3xl sm:text-4xl font-serif tracking-wide">
                ¿Para qué sirve?
              </h2>
              <p className="text-sm sm:text-base text-white/90 leading-relaxed">
                Actúa como una <strong>batería hídrica en la rizosfera</strong>: guarda el agua que se perdería por drenaje rápido y la entrega directo a la raíz.
              </p>

              <div className="rounded-3xl overflow-hidden border-2 border-white/25 aspect-[4/3] shadow-xl">
                <img
                  src="/media/photos/manos-frutilla-gel.webp"
                  width={1280}
                  height={1920}
                  decoding="async"
                  alt="Manos sosteniendo plántula de frutilla en flor con partículas hidratadas de HydraTerra"
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
            </motion.div>

            <div className="md:col-span-7 flex flex-col gap-4">
              {cards.map((card, idx) => (
                <motion.div
                  key={card.title}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: idx * 0.08 }}
                  className="bg-[#58A646] rounded-3xl p-4 sm:p-5 flex items-center gap-4 shadow-md"
                >
                  <HydraEmoji name={card.emoji} size="md" ring="white" />
                  <div>
                    <h3 className="font-sans text-white font-extrabold text-sm sm:text-base mb-0.5">
                      {card.title}
                    </h3>
                    <p className="text-white/95 text-xs sm:text-sm leading-relaxed">
                      {card.desc}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
      <OrganicWaveDivider
        topColor="#154726"
        bottomColor="#E8F3F8"
        accentColor="#47A7D3"
        flip
      />
    </section>
  );
}
