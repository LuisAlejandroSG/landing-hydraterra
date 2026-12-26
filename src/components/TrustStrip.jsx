"use client";

const CREDENTIALS = [
  { label: "Premio Avonni 2026", sub: "Transferencia Tecnológica ANID" },
  { label: "Solicitud PCT", sub: "PCT/CL2023/050098" },
  { label: "ISO 20200 · OECD 208", sub: "Desintegración en compostaje · Sin fitotoxicidad" },
  { label: "OTL UdeC · Start-Up Chile", sub: "I+D nacida en Concepción" },
  { label: "Res. SAC 551/2005", sub: "Metales pesados bajo norma" },
];

export default function TrustStrip({ tone = "dark" }) {
  const isDark = tone === "dark";

  return (
    <section
      aria-label="Respaldo científico e institucional"
      className={
        isDark
          ? "bg-[#10381E] text-white border-y border-white/10"
          : "bg-white text-[#154726] border-y border-[#154726]/10"
      }
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 py-5 sm:py-6">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-y-4 gap-x-6 divide-y sm:divide-y-0 lg:divide-x divide-white/12">
          {CREDENTIALS.map((cred, idx) => (
            <div
              key={cred.label}
              className={`flex flex-col justify-center pt-3 sm:pt-0 ${
                idx > 0 ? "lg:pl-6" : ""
              } ${!isDark ? "border-[#154726]/10" : ""}`}
            >
              <span
                className={`font-sans text-xs sm:text-[13px] font-extrabold tracking-tight ${
                  isDark ? "text-[#EAF7E4]" : "text-[#154726]"
                }`}
              >
                {cred.label}
              </span>
              <span
                className={`text-[11px] leading-snug mt-0.5 ${
                  isDark ? "text-white/65" : "text-[#2C5E4F]"
                }`}
              >
                {cred.sub}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
