import Link from "next/link";
import { companyInfo } from "@/data/landingData";
import { IconArrowRight } from "@/components/BrandIcons";

/**
 * Signature white/mist pill flanked by symmetrical white botanical leaf wings,
 * directly inspired by public/images/imagenes_referencias/.
 */
export function HydraLeafPill({ className = "" }) {
  return (
    <div className={`inline-flex items-center justify-center ${className}`}>
      <svg
        width="38"
        height="40"
        viewBox="0 0 56 58"
        fill="none"
        className="-mr-2 shrink-0"
        aria-hidden="true"
        focusable="false"
      >
        <path d="M52 34C38 30 24 20 14 6C28 10 42 18 52 34Z" fill="#E8F3F8" />
        <path d="M50 38C36 37 22 33 10 25C24 24 38 28 50 38Z" fill="#FFFFFF" />
        <path d="M48 42C36 44 26 48 18 54C26 42 36 38 48 42Z" fill="#E8F3F8" />
      </svg>

      <div className="bg-[#E8F3F8] rounded-full px-5 sm:px-6 py-2 flex items-center justify-center shadow-[0_8px_24px_rgba(21,71,38,0.18)]">
        <img
          src="/images/logo_navbar_transparent.png"
          alt="HydraTerra® by Andes GreenTech"
          width={1044}
          height={373}
          className="h-8 sm:h-10 w-auto object-contain"
        />
      </div>

      <svg
        width="38"
        height="40"
        viewBox="0 0 56 58"
        fill="none"
        className="-ml-2 -scale-x-100 shrink-0"
        aria-hidden="true"
        focusable="false"
      >
        <path d="M52 34C38 30 24 20 14 6C28 10 42 18 52 34Z" fill="#E8F3F8" />
        <path d="M50 38C36 37 22 33 10 25C24 24 38 28 50 38Z" fill="#FFFFFF" />
        <path d="M48 42C36 44 26 48 18 54C26 42 36 38 48 42Z" fill="#E8F3F8" />
      </svg>
    </div>
  );
}

/**
 * Sweeping organic wave divider between sections (replaces straight horizontal lines)
 */
export function OrganicWaveDivider({
  topColor = "transparent",
  bottomColor = "#5BAE38",
  accentColor = "#47A7D3",
  flip = false,
  className = "",
}) {
  return (
    <div
      aria-hidden="true"
      className={`relative z-10 w-full overflow-hidden leading-none pointer-events-none select-none -my-[2px] ${className}`}
      style={{ backgroundColor: topColor }}
    >
      <svg
        viewBox="0 0 1440 120"
        preserveAspectRatio="none"
        shapeRendering="geometricPrecision"
        className={`w-full h-14 sm:h-20 md:h-24 block ${flip ? "-scale-x-100" : ""}`}
      >
        <path
          d="M0 78C260 12 560 112 900 54C1140 14 1320 26 1440 58V122H0V78Z"
          fill={accentColor}
          fillOpacity="0.45"
        />
        <path
          d="M0 92C320 22 660 116 1020 44C1220 4 1360 28 1440 62V122H0V92Z"
          fill={bottomColor}
        />
      </svg>
    </div>
  );
}

/**
 * Full-bleed Poster Section for Plant Sellers, Nurseries & Distributors
 * Inspired directly by Reference Image 4 ("SI VENDES PLANTAS, ESTO ES PARA TI").
 */
export function DistributorsPoster() {
  return (
    <section className="py-12 sm:py-16 px-4 sm:px-6 max-w-6xl mx-auto">
      <div className="relative rounded-3xl overflow-hidden shadow-[0_24px_60px_rgba(21,71,38,0.22)] bg-[#154726]">
        {/* Background Nursery Photograph */}
        <img
          src="/images/vivero-distribuidores.jpg"
          width={1376}
          height={768}
          decoding="async"
          alt="Vivero y centro de jardinería con plantas saludables"
          className="absolute inset-0 w-full h-full object-cover opacity-50 pointer-events-none select-none"
          loading="lazy"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[#154726]/70 via-[#154726]/45 to-[#154726]/88"
        />

        {/* Top Organic Corner Waves (Sky Blue + Green) */}
        <svg
          viewBox="0 0 1200 160"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="absolute top-0 left-0 w-full h-24 sm:h-32 pointer-events-none"
        >
          <path d="M0 0H1200V70C920 135 580 55 240 20C140 10 60 6 0 18V0Z" fill="#47A7D3" />
          <path d="M460 0H1200V125C960 105 740 55 460 0Z" fill="#58A646" />
        </svg>

        {/* Bottom Organic Corner Waves (Gold + Forest) */}
        <svg
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="absolute bottom-0 left-0 w-full h-20 sm:h-24 pointer-events-none"
        >
          <path d="M0 30C160 55 280 85 380 120H0V30Z" fill="#DDA83F" />
          <path d="M840 120C960 75 1080 45 1200 25V120H840Z" fill="#154726" />
        </svg>

        {/* Poster Foreground Content */}
        <div className="relative z-10 px-6 sm:px-12 py-12 sm:py-16 text-center flex flex-col items-center gap-5">
          <HydraLeafPill />

          <h2 className="font-display text-3xl sm:text-5xl lg:text-[54px] text-white leading-[1.06] tracking-wide max-w-3xl drop-shadow-[0_4px_16px_rgba(0,0,0,0.35)]">
            SI VENDES PLANTAS, ESTO ES PARA TI.
          </h2>

          <div className="inline-block bg-[#DDA83F] text-white font-sans font-extrabold text-xs sm:text-sm md:text-base uppercase tracking-wider px-6 py-2.5 rounded-full shadow-md">
            Buscamos distribuidores y puntos de venta
          </div>

          <p className="text-base sm:text-xl font-bold text-white max-w-xl leading-snug drop-shadow-sm">
            Incorpora HydraTerra®: el complemento perfecto para tu vivero, garden center o agroinsumo.
          </p>

          {/* Translucent Rounded Green Pill Card (matching Reference Image 4) */}
          <div className="bg-[#58A646]/92 backdrop-blur-sm rounded-3xl px-6 sm:px-10 py-5 max-w-2xl text-white shadow-lg">
            <p className="text-xs sm:text-sm md:text-base leading-relaxed">
              <strong className="block mb-1 text-white">¿Qué es HydraTerra®?</strong>
              Biomaterial <strong>superabsorbente de origen vegetal</strong> que{" "}
              <strong>captura el agua</strong>, forma una <strong>reserva hídrica</strong> y la{" "}
              <strong>libera gradualmente</strong> sin microplásticos.
            </p>
          </div>

          {/* Contact Sky-Blue Pill + Direct Action */}
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <a
              href={`${companyInfo.whatsappUrl}?text=${encodeURIComponent("Hola Andes GreenTech, vendo plantas y me interesa ser distribuidor o punto de venta de HydraTerra®.")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#47A7D3] hover:bg-[#3895c0] text-white font-bold text-xs sm:text-sm px-6 py-3 min-h-11 rounded-full shadow-md transition-colors"
            >
              <span>{companyInfo.phoneDisplay} · {companyInfo.email}</span>
              <IconArrowRight className="w-4 h-4" />
            </a>
            <Link
              href="/contacto?interes=HydraTerra%C2%AE+(250+g)"
              className="inline-flex items-center gap-2 bg-white text-[#154726] hover:bg-[#E8F3F8] font-bold text-xs sm:text-sm px-6 py-3 min-h-11 rounded-full shadow-md transition-colors"
            >
              <span>Quiero distribuir</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
