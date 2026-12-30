"use client";

/**
 * Editorial identity badge for photos and cutouts featuring
 * Dr. Bruno Urbano Cantillana (Founder & Chief Scientist, Andes GreenTech / UdeC).
 *
 * @param {{
 *   role?: string,
 *   variant?: "card" | "compact" | "hero",
 *   className?: string
 * }} props
 */
export default function ScientistBadge({
  role = "Fundador & Director Científico · UdeC",
  variant = "card",
  className = "",
}) {
  if (variant === "compact") {
    return (
      <div
        className={`inline-flex items-center gap-2.5 rounded-md bg-[#2F742C]/92 backdrop-blur-md border border-white/15 px-3 py-1.5 text-left shadow-md ${className}`}
      >
        <span
          className="w-1 h-7 rounded-full bg-[#8CE563] shrink-0"
          aria-hidden="true"
        />
        <div className="min-w-0 leading-tight">
          <span className="block font-display text-xs font-bold text-white truncate">
            Dr. Bruno Urbano Cantillana
          </span>
          {role && (
            <span className="block text-[11px] font-medium text-[#CFE5D6] truncate">
              {role}
            </span>
          )}
        </div>
      </div>
    );
  }

  if (variant === "hero") {
    return (
      <div
        className={`inline-flex items-center gap-3 rounded-md bg-[#2F742C]/90 backdrop-blur-md border border-white/18 px-4 py-2.5 text-left shadow-lg ${className}`}
      >
        <span
          className="w-1 h-8 rounded-full bg-[#8CE563] shrink-0"
          aria-hidden="true"
        />
        <div className="leading-tight space-y-0.5">
          <span className="block font-display text-xs sm:text-sm font-bold text-white">
            Dr. Bruno Urbano Cantillana
          </span>
          {role && (
            <span className="block text-[11px] sm:text-xs font-medium text-[#D2E8D9]">
              {role}
            </span>
          )}
        </div>
      </div>
    );
  }

  return (
    <div
      className={`inline-flex items-center gap-3 rounded-md bg-[#2F742C]/95 border border-white/15 px-4 py-2.5 text-left shadow-lg ${className}`}
    >
      <span
        className="w-1 h-8 rounded-full bg-[#8CE563] shrink-0"
        aria-hidden="true"
      />
      <div className="leading-tight space-y-0.5">
        <span className="block font-display text-xs sm:text-sm font-bold text-white">
          Dr. Bruno Urbano Cantillana
        </span>
        {role && (
          <span className="block text-[11px] sm:text-xs font-medium text-[#D2E8D9]">
            {role}
          </span>
        )}
      </div>
    </div>
  );
}
