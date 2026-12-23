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
      <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#3B7D20]">
        Error 404
      </p>
      <h1
        id="contenido-principal"
        tabIndex={-1}
        className="font-display text-3xl sm:text-5xl font-extrabold text-[#181D1A] focus:outline-none"
      >
        Página no encontrada
      </h1>
      <p className="text-sm sm:text-base text-neutral-600 leading-relaxed">
        El enlace que visitaste no está disponible o cambió de dirección. Puedes
        volver al inicio o explorar HydraTerra®.
      </p>
      <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
        <Link
          href="/"
          className="inline-flex items-center justify-center bg-[#181D1A] hover:bg-[#5BAE38] text-white font-bold text-xs uppercase tracking-[0.06em] px-6 py-3 min-h-11 rounded transition-colors"
        >
          Volver al inicio
        </Link>
        <Link
          href="/hydraterra"
          className="inline-flex items-center gap-2 border-[1.5px] border-[#5BAE38] text-[#3B7D20] hover:bg-[#5BAE38] hover:text-white font-bold text-xs uppercase tracking-[0.06em] px-6 py-3 min-h-11 rounded transition-colors"
        >
          <span>Conocer HydraTerra®</span>
          <IconArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </main>
  );
}
