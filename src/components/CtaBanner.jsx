"use client";

import { motion } from "framer-motion";
import { IconArrowRight } from "@/components/BrandIcons";
import { HydraEmoji } from "@/components/HydraEmojis";
import { companyInfo } from "@/data/landingData";

export default function CtaBanner() {
  return (
    <section className="py-10 px-4 sm:px-6 max-w-5xl mx-auto">
      <motion.div
        initial={{ opacity: 0, scale: 0.97 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="bg-[#47A7D3] rounded-3xl p-8 sm:p-12 text-center text-white relative overflow-hidden shadow-[0_20px_50px_rgba(11,79,138,0.22)]"
      >
        <div
          aria-hidden="true"
          className="absolute -bottom-20 -right-20 w-72 h-72 rounded-full bg-[#58A646]/55 pointer-events-none"
        />
        <div
          aria-hidden="true"
          className="absolute -top-20 -left-20 w-64 h-64 rounded-full bg-[#154726]/25 pointer-events-none"
        />

        <div className="relative z-10 flex flex-col items-center gap-4">
          <HydraEmoji name="bioshield" size="md" ring="white" />

          <span className="inline-block bg-white/20 px-4 py-1 rounded-full text-white text-xs font-extrabold uppercase tracking-wider">
            Soluciones para Agro, Viveros y Forestal
          </span>

          <h2 className="font-display text-2xl sm:text-4xl leading-snug max-w-2xl">
            ¿Quieres incorporar HydraTerra® en tu operación?
          </h2>

          <p className="text-white/95 text-sm sm:text-base max-w-xl leading-relaxed">
            Solicita asesoría técnica personalizada, protocolos de ensayo o formatos de <strong>HydraTerra®</strong> para tu cultivo o vivero.
          </p>

          <div className="flex flex-wrap justify-center items-center gap-3.5 pt-2">
            <a
              href={companyInfo.chatAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#5BAE38] hover:bg-[#4B972C] text-white font-extrabold text-sm px-7 py-3 min-h-12 rounded-full shadow-md border border-white/25 transition-colors inline-flex items-center gap-2"
            >
              <span>Abrir Chat IA</span>
              <IconArrowRight className="w-4 h-4" />
            </a>
            <a
              href="#contacto"
              className="bg-[#DDA83F] hover:bg-[#C89D3C] text-[#154726] font-extrabold text-sm px-7 py-3 min-h-12 rounded-full shadow-md transition-colors inline-flex items-center gap-2"
            >
              <span>Cotizar ahora</span>
              <IconArrowRight className="w-4 h-4" />
            </a>
            <a
              href="/galeria"
              className="bg-[#154726] hover:bg-[#1e5c33] text-white font-bold text-sm px-6 py-3 min-h-12 rounded-full shadow-md transition-colors inline-flex items-center gap-2"
            >
              <span>Explorar galería visual</span>
            </a>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
