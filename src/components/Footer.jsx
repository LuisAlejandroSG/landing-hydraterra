import Link from "next/link";
import { MapPin, Mail, Phone, FileDown, ArrowRight } from "lucide-react";
import { companyInfo, navigationConfig } from "@/data/landingData";
import {
  AndesGreenTechLogo,
  IconInstagram,
  IconLinkedin,
} from "@/components/BrandIcons";

export default function Footer() {
  return (
    <footer className="relative bg-[#0E1610] text-white overflow-hidden">
      {/* Real Chilean Forest Photographic Backdrop (Nature Vista 00:47–00:49) */}
      <img
        src="/media/cutouts/footer-bosque-chile.webp"
        alt=""
        aria-hidden="true"
        width={1600}
        height={900}
        loading="lazy"
        decoding="async"
        className="absolute inset-0 w-full h-full object-cover object-center opacity-30 pointer-events-none select-none"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-[#0F1912]/82 via-[#0C140E]/88 to-[#09100B]/95 pointer-events-none"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-10">
        {/* UPPER CONTACT BAR — 3 Columns (Ubicación, Escríbenos, Teléfono) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pb-10 mb-12 border-b border-white/15">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-white">
              <MapPin className="w-4 h-4 text-[#6FD046] shrink-0" />
              <span>Ubicación</span>
            </div>
            <p className="text-sm text-white/80 leading-relaxed pl-6">
              {companyInfo.address}
              <br />
              {companyInfo.region}, Chile
            </p>
          </div>

          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-white">
              <Mail className="w-4 h-4 text-[#6FD046] shrink-0" />
              <span>Escríbenos</span>
            </div>
            <div className="text-sm text-white/80 space-y-1 pl-6">
              <a
                href={`mailto:${companyInfo.email}`}
                className="block hover:text-[#6FD046] transition-colors"
              >
                {companyInfo.email}
              </a>
              <span className="block text-xs text-white/60">
                Atención comercial y soporte agronómico
              </span>
            </div>
          </div>

          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-white">
              <Phone className="w-4 h-4 text-[#6FD046] shrink-0" />
              <span>Teléfono &amp; WhatsApp</span>
            </div>
            <div className="text-sm text-white/80 space-y-1 pl-6">
              <a
                href={companyInfo.phoneHref}
                className="block hover:text-[#6FD046] transition-colors font-medium"
              >
                {companyInfo.phoneDisplay}
              </a>
              <a
                href={companyInfo.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="block text-xs text-[#6FD046] hover:underline"
              >
                Abrir chat directo por WhatsApp →
              </a>
            </div>
          </div>
        </div>

        {/* LOWER 3-BLOCK GRID (Brand + 2-Col Pages + Direct Action Box) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-10 border-b border-white/12">
          {/* Col 1: Brand & Socials */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-3 pt-1">
              <a
                href={companyInfo.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram oficial de HydraTerra"
                className="w-9 h-9 rounded border border-white/30 hover:border-[#5BAE38] hover:bg-[#5BAE38] flex items-center justify-center transition-colors text-white"
              >
                <IconInstagram className="w-4 h-4" />
              </a>
              <a
                href={companyInfo.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn oficial de Andes GreenTech"
                className="w-9 h-9 rounded border border-white/30 hover:border-[#5BAE38] hover:bg-[#5BAE38] flex items-center justify-center transition-colors text-white"
              >
                <IconLinkedin className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Col 2: Páginas en 2 subcolumnas (como Nature Vista 00:49) */}
          <div className="lg:col-span-4 space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-white">
              Páginas
            </h3>
            <div className="grid grid-cols-2 gap-x-6 gap-y-2.5 text-sm text-white/80">
              {navigationConfig.mainLinks.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="hover:text-[#6FD046] transition-colors"
                >
                  {item.highlight ? `${item.name}®` : item.name}
                </Link>
              ))}
              <Link
                href="/hydraterra#que-es"
                className="hover:text-[#6FD046] transition-colors"
              >
                HydraTerra vs. BioShield
              </Link>
              <Link
                href="/hydraterra#documentacion"
                className="hover:text-[#6FD046] transition-colors"
              >
                Fichas Técnicas PDF
              </Link>
              <Link
                href="/hydraterra#preguntas-frecuentes"
                className="hover:text-[#6FD046] transition-colors"
              >
                Preguntas Frecuentes
              </Link>
              <Link
                href="/hydraterra#distribuidores"
                className="hover:text-[#6FD046] transition-colors"
              >
                Distribuidores
              </Link>
            </div>
          </div>


        </div>

        {/* Bottom Copyright */}
        <div className="pt-6 flex flex-wrap items-center justify-between gap-3 text-xs text-white/60">
          <p>© 2026 {companyInfo.name}. Todos los derechos reservados.</p>
          <p>Concepción, Chile</p>
        </div>
      </div>
    </footer>
  );
}
