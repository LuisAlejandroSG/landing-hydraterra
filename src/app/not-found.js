import Link from "next/link";
import { IconArrowRight } from "@/components/BrandIcons";

export const metadata = {
  title: "Página no encontrada",
  description: "La página que buscas no existe o fue movida en andesgreentech.cl.",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <main className="py-24 sm:py-32 px-4 sm:px-6 max-w-2xl mx-auto text-center space-y-6">
      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#1F6332]">
        Error 404
      </p>
      <h1
        id="contenido-principal"
        tabIndex={-1}
        className="font-display text-3xl sm:text-5xl font-bold text-[#2F742C] focus:outline-none"
      >
        Página no encontrada
      </h1>
      <p className="text-base text-[#425247] leading-relaxed prose-measure mx-auto">
        El enlace que visitaste no está disponible o cambió de dirección. Puedes
        volver al inicio o explorar HydraTerra®.
      </p>
      <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
        <Link
          href="/"
          className="inline-flex items-center justify-center btn-brand-gradient text-white font-semibold text-sm px-6 py-3 min-h-11 rounded-md shadow-xs"
        >
          Volver al inicio
        </Link>
        <Link
          href="/hydraterra"
          className="inline-flex items-center gap-2 border border-[#1F6332] text-[#1F6332] hover:bg-[#EAF4EC] hover:text-[#2F742C] font-semibold text-sm px-6 py-3 min-h-11 rounded-md transition-colors"
        >
          <span>Conocer HydraTerra®</span>
          <IconArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </main>
  );
}
