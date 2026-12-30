import Link from "next/link";
import { companyInfo } from "@/data/landingData";
import { IconArrowRight } from "@/components/BrandIcons";
import { HydraEmoji } from "@/components/HydraEmojis";
import { HydraLeafPill } from "@/components/OrganicWaves";

export const metadata = {
  title: "¡Mensaje Recibido!",
  description: "Hemos recibido tu mensaje y nuestro equipo técnico te responderá pronto.",
  robots: { index: false, follow: false },
};

export default function GraciasPage() {
  return (
    <main className="relative py-20 sm:py-28 px-4 sm:px-6 max-w-2xl mx-auto text-center overflow-hidden">
      <div className="bg-white rounded-lg p-8 sm:p-12 space-y-6 shadow-[0_20px_50px_rgba(18,53,36,0.1)] border border-[#DDE5DF]">
        <div className="flex flex-col items-center gap-4">
          <HydraLeafPill />
          <HydraEmoji name="biodegradable" size="lg" ring="green" />
        </div>

        <h1
          id="contenido-principal"
          tabIndex={-1}
          className="font-display text-3xl sm:text-4xl font-bold text-[#2F742C] focus:outline-none"
        >
          ¡Mensaje recibido!
        </h1>

        <p className="text-base text-[#425247] leading-relaxed prose-measure mx-auto">
          Gracias por escribir a <strong>{companyInfo.name}</strong>. Nuestro equipo técnico revisará tu consulta y te responderá en menos de 24 horas hábiles.
        </p>

        <div className="flex flex-wrap justify-center gap-3 pt-2">
          <Link
            href="/"
            className="inline-flex items-center gap-2 btn-brand-gradient text-white font-semibold text-sm px-6 py-3 min-h-12 rounded-md shadow-xs"
          >
            <span>Volver al Inicio</span>
          </Link>
          <Link
            href="/hydraterra"
            className="inline-flex items-center gap-2 border border-[#1F6332] text-[#1F6332] hover:bg-[#EAF4EC] hover:text-[#2F742C] font-semibold text-sm px-6 py-3 min-h-12 rounded-md transition-colors"
          >
            <span>Explorar HydraTerra®</span>
            <IconArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <p className="text-sm text-[#54655A] pt-4 border-t border-[#E4ECE6]">
          ¿Consulta urgente? Llámanos o escríbenos al{" "}
          <a
            href={companyInfo.phoneHref}
            className="font-semibold text-[#2F742C] hover:underline"
          >
            {companyInfo.phoneDisplay}
          </a>
        </p>
      </div>
    </main>
  );
}
