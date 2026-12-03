"use client";

import { HydraTerraMark, IconArrowRight } from "@/components/BrandIcons";

export default function Hero() {
  return (
    <section
      id="inicio"
      className="relative w-full min-h-[520px] sm:min-h-[580px] md:min-h-[620px] lg:min-h-[660px] flex items-center overflow-hidden bg-[#E8F3F8]"
    >
      {/* LCP Background Image: Real <img> with fetchPriority="high" for preload scanner discovery */}
      <img
        src="/images/hero-clean-bg.jpg"
        alt=""
        fetchPriority="high"
        decoding="sync"
        className="absolute inset-0 w-full h-full object-cover object-[center_right] sm:object-right pointer-events-none select-none"
      />

      {/* Difuminado / Gradient overlay: Soft solid #E8F3F8 on the left, smoothly blending to transparent */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-[#E8F3F8] via-[#E8F3F8]/95 sm:via-[#E8F3F8]/85 md:via-[#E8F3F8]/60 to-transparent pointer-events-none"
      />

      {/* Main Content (Visible immediately so LCP heading paints without animation delay) */}
      <div className="relative z-10 max-w-7xl mx-auto w-full px-8 sm:px-14 lg:px-20 py-16 sm:py-20 md:py-24">
        <div className="max-w-xl md:max-w-2xl text-left">
          {/* Main Display Heading in After Font */}
          <h1
            id="contenido-principal"
            tabIndex={-1}
            className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-[62px] font-bold text-[#154726] leading-[1.06] tracking-wider mb-5 focus:outline-none"
          >
            Hydraterra,
            <br />
            retenedor de humedad
            <br />
            de origen vegetal.
          </h1>

          {/* Subtitle */}
          <div className="mb-8 space-y-1">
            <p className="font-bold text-xl sm:text-2xl md:text-[26px] text-[#154726] leading-snug">
              Absorbe, retiene y libera
            </p>
            <p className="text-lg sm:text-xl md:text-2xl text-[#2C5E4F] font-normal leading-snug">
              el agua cuando la planta lo necesita.
            </p>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center gap-4 pt-1">
            <a
              href="#como-se-usa"
              className="group inline-flex items-center gap-3 bg-gradient-to-r from-[#154726] via-[#247A42] to-[#3B9E4B] hover:from-[#1B5C31] hover:via-[#2E934E] hover:to-[#4CB356] text-white text-sm sm:text-base font-extrabold pl-3 pr-3.5 py-2.5 min-h-13 rounded-full shadow-[0_14px_30px_rgba(21,71,38,0.28)] hover:shadow-[0_18px_36px_rgba(46,155,79,0.36)] border border-white/25 transition-all duration-200 hover:-translate-y-0.5"
            >
              <span className="w-9 h-9 rounded-full bg-white/95 flex items-center justify-center shadow-sm shrink-0 transition-transform duration-200 group-hover:scale-105">
                <HydraTerraMark className="w-6 h-6" variant="color" />
              </span>
              <span className="tracking-wide">Ver cómo se aplica</span>
              <span className="w-7 h-7 rounded-full bg-white/18 group-hover:bg-white/28 flex items-center justify-center transition-transform duration-200 group-hover:translate-x-1">
                <IconArrowRight className="w-4 h-4 text-white" />
              </span>
            </a>

            {/* Secondary Glass Pill CTA */}
            <a
              href="#contacto"
              className="group inline-flex items-center justify-center gap-2.5 bg-white/85 hover:bg-[#154726] backdrop-blur-md border-2 border-[#154726]/80 hover:border-[#154726] text-[#154726] hover:text-white text-sm sm:text-base font-bold px-6 py-3 min-h-13 rounded-full shadow-[0_8px_22px_rgba(21,71,38,0.1)] transition-all duration-200 hover:-translate-y-0.5"
            >
              <span>Escribir a Andes GreenTech</span>
              <IconArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
