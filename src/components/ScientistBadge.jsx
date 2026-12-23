"use client";

import { FlaskConical } from "lucide-react";

/**
 * Reusable editorial identity badge for photos and cutouts featuring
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
        className={`inline-flex items-center gap-2 rounded bg-[#216337]/92 backdrop-blur-sm border border-white/20 px-2.5 py-1.5 text-left shadow-md ${className}`}
      >
        <span className="w-1 h-6 rounded-xs bg-[#5BAE38] shrink-0" aria-hidden="true" />
        <div className="min-w-0 leading-tight">
          <span className="block font-display text-[11px] sm:text-xs font-bold text-white truncate">
            Dr. Bruno Urbano Cantillana
          </span>

        </div>
      </div>
    );
  }

  if (variant === "hero") {
    return (
      <div
        className={`inline-flex items-center gap-2.5 rounded-md bg-gradient-to-r from-[#2E7D32]/92 via-[#247651]/90 to-[#165B8C]/88 backdrop-blur-md border border-white/25 px-3.5 py-2 text-left shadow-lg ${className}`}
      >

        <div className="leading-tight">
          <span className="block font-display text-xs sm:text-sm font-bold text-white">
            Dr. Bruno Urbano Cantillana
          </span>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`inline-flex items-center gap-2.5 rounded-md bg-gradient-to-r from-[#2E7D32] via-[#247651] to-[#165B8C] border border-white/20 px-4 py-2 text-left shadow-lg ${className}`}
    >

      <div className="leading-tight">
        <span className="block font-display text-xs sm:text-sm font-extrabold text-white">
          Dr. Bruno Urbano Cantillana
        </span>

      </div>
    </div>
  );
}
