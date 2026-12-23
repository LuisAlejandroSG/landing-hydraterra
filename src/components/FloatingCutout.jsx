"use client";

/**
 * Elementos visuales distintivos estilo Nature Vista:
 * 1. FloatingCutout: Imagen WebP transparente recortada con parallax CSS nativo progresivo.
 * 2. SproutEyebrow: Ícono minimalista de brote orgánico + subtítulo de sección.
 * 3. BotanicalWatermark: Marca de agua lineal sutil para bandas oscuras carbón.
 */

export function FloatingCutout({
  src,
  alt = "",
  className = "",
  imgClassName = "",
  parallax = "up",
  width = 480,
  height = 480,
}) {
  const parallaxClass =
    parallax === "down"
      ? "cutout-parallax-down"
      : parallax === "subtle"
      ? "cutout-parallax-subtle"
      : parallax === "none"
      ? ""
      : "cutout-parallax-up";

  return (
    <div
      aria-hidden={alt ? undefined : "true"}
      className={`pointer-events-none select-none ${parallaxClass} ${className}`}
    >
      <img
        src={src}
        alt={alt}
        width={width}
        height={height}
        loading="lazy"
        decoding="async"
        className={`w-full h-auto object-contain drop-shadow-[0_16px_28px_rgba(0,0,0,0.14)] ${imgClassName}`}
      />
    </div>
  );
}

export function SproutEyebrow({
  label,
  light = false,
  centered = false,
  className = "",
}) {
  return (
    <div
      className={`flex flex-col ${
        centered ? "items-center text-center" : "items-start"
      } gap-1.5 ${className}`}
    >
      {/* Pequeño ícono lineal de brote agronómico (sello Nature Vista) */}
      <svg
        viewBox="0 0 28 28"
        fill="none"
        aria-hidden="true"
        className={`w-6 h-6 ${light ? "text-white" : "text-[#5BAE38]"}`}
      >
        <path
          d="M14 24V12"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <path
          d="M14 15C14 10.5 17.8 6.5 23 6.5C23 11.7 19.5 15 14 15Z"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
        <path
          d="M14 17C14 13 10.6 9.5 6 9.5C6 14.1 9.2 17 14 17Z"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
      </svg>
      <span
        className={`text-xs sm:text-[13px] font-semibold tracking-[0.08em] ${
          light ? "text-white/90" : "text-[#3B7D20]"
        }`}
      >
        {label}
      </span>
    </div>
  );
}

export function BotanicalWatermark({ className = "" }) {
  return (
    <svg
      viewBox="0 0 240 240"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none select-none text-white/[0.045] ${className}`}
    >
      {/* Regadera / brote agronómico lineal de gran escala estilo 00:21 */}
      <path
        d="M68 110H148L162 186H56L68 110Z"
        stroke="currentColor"
        strokeWidth="5"
        strokeLinejoin="round"
      />
      <path
        d="M80 110C80 84 96 68 112 68C128 68 138 84 138 110"
        stroke="currentColor"
        strokeWidth="5"
        strokeLinecap="round"
      />
      <path
        d="M150 132L204 92L214 104L156 154"
        stroke="currentColor"
        strokeWidth="5"
        strokeLinejoin="round"
      />
      <path
        d="M204 86L222 110"
        stroke="currentColor"
        strokeWidth="6"
        strokeLinecap="round"
      />
      <path
        d="M58 124C38 124 28 138 28 154C28 170 40 180 58 180"
        stroke="currentColor"
        strokeWidth="5"
        strokeLinecap="round"
      />
      <path
        d="M108 132C108 120 118 112 128 112C128 122 120 132 108 132Z"
        stroke="currentColor"
        strokeWidth="4"
      />
    </svg>
  );
}
