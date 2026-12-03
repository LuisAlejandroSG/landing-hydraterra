import Link from "next/link";
import { companyInfo } from "@/data/landingData";
import { IconArrowRight } from "@/components/BrandIcons";
import { HydraEmoji } from "@/components/HydraEmojis";
import { HydraLeafPill } from "@/components/OrganicWaves";

export const metadata = {
  title: "¡Mensaje Recibido!",
  description: "Hemos recibido tu mensaje y nuestro equipo técnico te responderá pronto.",
  robots: { index: false, follow: true },
};

export default function GraciasPage() {
  return (
    <main className="relative py-20 sm:py-28 px-4 sm:px-6 max-w-2xl mx-auto text-center overflow-hidden">
      <div className="bg-white rounded-3xl p-8 sm:p-12 space-y-6 shadow-[0_20px_50px_rgba(21,71,38,0.12)] border-2 border-[#58A646]/25">
        <div className="flex flex-col items-center gap-4">
          <HydraLeafPill />
          <HydraEmoji name="biodegradable" size="lg" ring="green" />
        </div>

        <h1
          id="contenido-principal"
          tabIndex={-1}
          className="font-display text-3xl sm:text-5xl text-[#154726] focus:outline-none"
        >
          ¡Mensaje Recibido!
        </h1>

        <p className="text-sm sm:text-base text-[#2C5E4F] leading-relaxed">
          Gracias por escribir a <strong>{companyInfo.name}</strong>. Nuestro equipo técnico revisará tu consulta y te responderá en menos de 24 horas hábiles.
        </p>

        <div className="flex flex-wrap justify-center gap-3 pt-2">
          <Link
            href="/"
            className="inline-flex items-center gap-2 bg-[#154726] hover:bg-[#1e5c33] text-white font-bold text-sm px-6 py-3 min-h-12 rounded-full transition-colors"
          >
            <span>Volver al Inicio</span>
          </Link>
          <Link
            href="/hydraterra"
            className="inline-flex items-center gap-2 bg-[#DDA83F] hover:bg-[#C89D3C] text-[#154726] font-extrabold text-sm px-6 py-3 min-h-12 rounded-full transition-colors"
          >
            <span>Explorar HydraTerra®</span>
            <IconArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <p className="text-xs text-[#2C5E4F] pt-4 border-t border-[#8AB8C9]/40">
          ¿Consulta urgente? Llámanos o escríbenos al{" "}
          <a
            href={companyInfo.phoneHref}
            className="font-bold text-[#154726] hover:underline"
          >
            {companyInfo.phoneDisplay}
          </a>
        </p>
      </div>
    </main>
  );
}
