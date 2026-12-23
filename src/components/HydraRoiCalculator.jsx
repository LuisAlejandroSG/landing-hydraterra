"use client";

import { useId, useMemo, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  companyInfo,
  dosageTable,
  officialProducts,
} from "@/data/landingData";
import { IconArrowRight, IconLeaf } from "@/components/BrandIcons";

const SLIDER_BOUNDS = {
  maceteros: { min: 1, max: 50, step: 1, defaultVal: 6 },
  cesped: { min: 5, max: 300, step: 5, defaultVal: 40 },
  viveros: { min: 10, max: 500, step: 10, defaultVal: 50 },
  hortalizas: { min: 10, max: 2000, step: 10, defaultVal: 200 },
  frutales: { min: 1, max: 200, step: 1, defaultVal: 20 },
  forestal: { min: 10, max: 2000, step: 10, defaultVal: 250 },
  extensivos: { min: 1, max: 50, step: 1, defaultVal: 5 },
};

function formatWeight(grams) {
  if (grams >= 1000) {
    const kg = grams / 1000;
    return `${kg >= 10 ? kg.toFixed(1) : kg.toFixed(2)} kg`;
  }
  return `${Math.round(grams)} g`;
}

export default function HydraRoiCalculator() {
  const [categoryId, setCategoryId] = useState("maceteros");
  const [quantity, setQuantity] = useState(SLIDER_BOUNDS.maceteros.defaultVal);
  const rangeId = useId();
  const numberId = useId();

  const activeCategory = useMemo(
    () => dosageTable.find((c) => c.id === categoryId) || dosageTable[0],
    [categoryId]
  );

  const bounds = SLIDER_BOUNDS[categoryId] || { min: 1, max: 100, step: 1 };
  const product = officialProducts.hydraterra;

  const handleCategoryChange = (nextId) => {
    setCategoryId(nextId);
    const nextBounds = SLIDER_BOUNDS[nextId] || { defaultVal: 5 };
    setQuantity(nextBounds.defaultVal);
  };

  const calculation = useMemo(() => {
    const safeQty = Math.max(1, Number(quantity) || 1);
    const minGrams = safeQty * activeCategory.min;
    const maxGrams = safeQty * activeCategory.max;
    const avgGrams = (minGrams + maxGrams) / 2;

    const packs250g = Math.max(1, Math.ceil(avgGrams / 250));
    const recommendedFormat =
      avgGrams >= 2500
        ? `Formato agrícola HydraTerra® (~${(avgGrams / 1000).toFixed(1)} kg estimados)`
        : `${packs250g} ${packs250g === 1 ? "doypack" : "doypacks"} de HydraTerra® 250 g`;

    const whatsappText = encodeURIComponent(
      `Hola Andes GreenTech, calculé mi dosis de HydraTerra® en la web:\n` +
        `• Aplicación: ${activeCategory.label} (${safeQty} ${activeCategory.unit})\n` +
        `• Dosis estimada: ${formatWeight(minGrams)} – ${formatWeight(maxGrams)}\n` +
        `• Formato sugerido: ${recommendedFormat}\n` +
        `Me gustaría cotizar y confirmar disponibilidad.`
    );

    return {
      minGrams,
      maxGrams,
      recommendedFormat,
      whatsappHref: `${companyInfo.whatsappUrl}?text=${whatsappText}`,
    };
  }, [quantity, activeCategory]);

  return (
    <section
      id="calculadora"
      className="py-12 sm:py-16 px-4 sm:px-6 max-w-6xl mx-auto"
    >
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="text-center max-w-3xl mx-auto pb-8"
      >
        <span className="inline-block bg-[#58A646] text-white text-xs font-extrabold uppercase tracking-widest px-4 py-1 rounded-full mb-3">
          Herramienta Oficial · Ficha Técnica v2.0
        </span>
        <h2 className="text-3xl sm:text-4xl font-serif text-[#154726] mb-3">
          Calculadora de Dosificación
        </h2>
        <p className="text-sm sm:text-base text-[#2C5E4F] leading-relaxed">
          Calcula en segundos la cantidad exacta de <strong className="text-[#154726]">HydraTerra®</strong> según tu aplicación y envía tu cálculo directo a nuestro equipo técnico.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Controls Column */}
        <div className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-8 shadow-[0_16px_40px_rgba(21,71,38,0.09)] border-2 border-white space-y-6">
          {/* Step 1: Select Application */}
          <div>
            <span className="block text-xs font-extrabold uppercase tracking-wider text-[#154726] mb-3">
              1. Selecciona tu tipo de aplicación
            </span>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
              {dosageTable.map((item) => {
                const selected = item.id === categoryId;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleCategoryChange(item.id)}
                    aria-pressed={selected}
                    className={`px-3.5 py-3 rounded-2xl text-left text-xs font-bold border-2 transition-colors cursor-pointer ${
                      selected
                        ? "bg-[#154726] text-white border-[#154726] shadow-sm"
                        : "bg-[#E8F3F8]/60 text-[#2C5E4F] border-transparent hover:border-[#58A646]"
                    }`}
                  >
                    <span className="block leading-snug">{item.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Step 2: Quantity Slider + Number Input */}
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
              <label
                htmlFor={rangeId}
                className="text-xs font-extrabold uppercase tracking-wider text-[#154726]"
              >
                2. Cantidad de {activeCategory.unit}
              </label>
              <div className="flex items-center gap-2">
                <label htmlFor={numberId} className="visually-hidden">
                  Ingresar cantidad exacta de {activeCategory.unit}
                </label>
                <input
                  id={numberId}
                  type="number"
                  min={1}
                  max={100000}
                  value={quantity}
                  onChange={(e) => setQuantity(Math.max(1, Number(e.target.value) || 1))}
                  className="w-24 px-3 py-1.5 rounded-full bg-[#E8F3F8] border border-[#8AB8C9] text-right font-extrabold text-sm text-[#154726]"
                />
                <span className="text-xs font-bold text-[#2C5E4F]">
                  {activeCategory.unit}
                </span>
              </div>
            </div>

            <input
              id={rangeId}
              type="range"
              min={bounds.min}
              max={bounds.max}
              step={bounds.step}
              value={Math.min(bounds.max, Math.max(bounds.min, quantity))}
              aria-valuetext={`${quantity} ${activeCategory.unit}`}
              onChange={(e) => setQuantity(Number(e.target.value))}
              style={{
                "--attr-min": bounds.min,
                "--attr-max": bounds.max,
                "--control-value": Math.min(bounds.max, Math.max(bounds.min, quantity)),
              }}
              className="hydra-range"
            />

            <div className="flex justify-between text-[11px] text-[#2C5E4F]/85 font-semibold">
              <span>
                {bounds.min} {activeCategory.unit}
              </span>
              <span>
                Dosis ficha:{" "}
                {activeCategory.displayRange ||
                  `${activeCategory.min} – ${activeCategory.max} ${activeCategory.unitLabel}`}
              </span>
              <span>
                {bounds.max}+ {activeCategory.unit}
              </span>
            </div>
          </div>
        </div>

        {/* Live Result & Commercial Conversion Column */}
        <div className="lg:col-span-5 hydra-forest-surface text-white rounded-3xl p-6 sm:p-7 flex flex-col justify-between shadow-xl">
          <div className="space-y-5">
            <div className="flex items-center gap-3.5 pb-4 border-b border-white/15">
              <div className="w-16 h-20 rounded-2xl overflow-hidden bg-[#E8F3F8] shrink-0 border-2 border-white/30">
                <img
                  src={product.image}
                  width={600}
                  height={800}
                  decoding="async"
                  alt={product.name}
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
              <div>
                <span className="inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider text-[#DDA83F]">
                  <IconLeaf className="w-3.5 h-3.5" />
                  <span>Resultado Oficial Estimado</span>
                </span>
                <h3 className="font-sans text-xl font-extrabold text-white leading-snug">
                  {product.name}
                </h3>
                <p className="text-xs text-white/80">{activeCategory.label}</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="bg-white/10 border border-white/15 rounded-2xl p-3.5">
                <span className="block text-[11px] uppercase tracking-wider text-white/75 mb-1">
                  Dosis mínima
                </span>
                <strong className="font-display text-2xl text-[#DDA83F]">
                  {formatWeight(calculation.minGrams)}
                </strong>
              </div>
              <div className="bg-white/10 border border-white/15 rounded-2xl p-3.5">
                <span className="block text-[11px] uppercase tracking-wider text-white/75 mb-1">
                  Dosis máxima
                </span>
                <strong className="font-display text-2xl text-white">
                  {formatWeight(calculation.maxGrams)}
                </strong>
              </div>
            </div>

            <div className="bg-[#58A646]/30 border border-[#58A646]/60 rounded-2xl p-4">
              <span className="block text-[11px] font-extrabold uppercase tracking-wider text-[#A6E28F] mb-1">
                Formato Sugerido
              </span>
              <p className="font-bold text-sm sm:text-base text-white">
                {calculation.recommendedFormat}
              </p>
            </div>

            <p className="text-xs text-white/85 leading-relaxed">
              <strong className="text-white">Recomendación técnica:</strong>{" "}
              {activeCategory.notes} Para pre-hidratación, usar hasta 1 g por 300 mL de agua limpia (aplicar antes de 24 h).
            </p>
          </div>

          <div className="space-y-2.5 pt-6 mt-5 border-t border-white/15">
            <a
              href={calculation.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 bg-[#DDA83F] hover:bg-[#C89D3C] text-[#154726] font-extrabold text-sm px-5 py-3 min-h-12 rounded-full transition-colors"
            >
              <span>Enviar cálculo por WhatsApp</span>
              <IconArrowRight className="w-4 h-4" />
            </a>
            <button
              type="button"
              onClick={() => {
                if (typeof window !== "undefined") {
                  const summary = `${activeCategory.label}: ${quantity} ${activeCategory.unit} (dosis estimada ${formatWeight(calculation.minGrams)} – ${formatWeight(calculation.maxGrams)}, formato sugerido: ${calculation.recommendedFormat})`;
                  window.dispatchEvent(
                    new CustomEvent("andes-chat:open", {
                      detail: {
                        calculatorContext: summary,
                        prefill: `Calculé ${formatWeight(calculation.minGrams)}–${formatWeight(calculation.maxGrams)} de HydraTerra® para ${quantity} ${activeCategory.unit} (${activeCategory.label}). ¿Cómo recomiendan aplicarlo y cotizarlo?`,
                      },
                    })
                  );
                }
              }}
              className="w-full inline-flex items-center justify-center gap-2 bg-[#58A646] hover:bg-[#4B972C] text-white font-bold text-xs sm:text-sm px-5 py-2.5 min-h-11 rounded-full transition-colors cursor-pointer"
            >
              <span>Consultar esta dosis en el Asistente IA</span>
            </button>
            <Link
              href="/contacto"
              className="w-full inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 border border-white/25 text-white font-semibold text-xs sm:text-sm px-5 py-2.5 min-h-11 rounded-full transition-colors"
            >
              <span>Solicitar cotización formal</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
