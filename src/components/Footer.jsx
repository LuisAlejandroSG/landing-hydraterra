import Link from "next/link";
import { MapPin, Mail, Phone, ArrowUpRight } from "lucide-react";
import { claimsCopy, companyInfo, navigationConfig } from "@/data/landingData";
import {
  AndesGreenTechLogo,
  IconInstagram,
  IconLinkedin,
} from "@/components/BrandIcons";

export default function Footer() {
  return (
    <footer className="relative bg-[#2F742C] text-white overflow-hidden">
      {/* Real Chilean Forest Photographic Backdrop */}
      <img
        src="/media/cutouts/footer-bosque-chile.webp"
        alt=""
        aria-hidden="true"
        width={1600}
        height={900}
        loading="lazy"
        decoding="async"
        className="absolute inset-0 w-full h-full object-cover object-center opacity-22 pointer-events-none select-none"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-[#2F742C]/88 via-[#2B6B29]/92 to-[#235921]/96 pointer-events-none"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-10">
        {/* UPPER CONTACT BAR — 3 Columns */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pb-10 mb-12 border-b border-white/15">
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#D2F8C6]">
              <MapPin className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Ubicación</span>
            </div>
            <p className="text-sm text-[#E2EFE6] leading-relaxed pl-6">
              {companyInfo.address}
              <br />
              {companyInfo.region}, Chile
            </p>
          </div>

          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#D2F8C6]">
              <Mail className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Escríbenos</span>
            </div>
            <div className="text-sm text-[#E2EFE6] space-y-1 pl-6">
              <a
                href={`mailto:${companyInfo.email}`}
                className="block font-medium text-white hover:text-[#D2F8C6] transition-colors"
              >
                {companyInfo.email}
              </a>
              <span className="block text-xs text-[#BFD4C6]">
                Atención comercial y soporte agronómico
              </span>
            </div>
          </div>

          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#D2F8C6]">
              <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Teléfono y WhatsApp</span>
            </div>
            <div className="text-sm text-[#E2EFE6] space-y-1 pl-6">
              <a
                href={companyInfo.phoneHref}
                className="block font-medium text-white hover:text-[#D2F8C6] transition-colors"
              >
                {companyInfo.phoneDisplay}
              </a>
              <a
                href={companyInfo.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#D2F8C6] hover:underline"
              >
                <span>Abrir chat directo por WhatsApp</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        {/* LOWER BALANCED 12-COL GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 pb-10 border-b border-white/15">
          {/* Col 1: Brand Identity & Socials */}
          <div className="sm:col-span-2 lg:col-span-4 space-y-4">
            <Link
              href="/"
              className="inline-block rounded-md"
              aria-label="Andes GreenTech | Inicio"
            >
              <AndesGreenTechLogo variant="dark" className="h-8 w-auto" />
            </Link>
            <p className="text-sm text-[#CFE2D5] leading-relaxed max-w-sm">
              Biomateriales funcionales 100% vegetales desarrollados desde
              Concepción para agricultura, viveros, forestal e industria.
            </p>
            <div className="flex items-center gap-2.5 pt-1">
              <a
                href={companyInfo.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram oficial de HydraTerra"
                className="w-10 h-10 rounded-md border border-white/25 hover:border-[#D2F8C6] hover:bg-white/10 flex items-center justify-center transition-colors text-white"
              >
                <IconInstagram className="w-4 h-4" />
              </a>
              <a
                href={companyInfo.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn oficial de Andes GreenTech"
                className="w-10 h-10 rounded-md border border-white/25 hover:border-[#D2F8C6] hover:bg-white/10 flex items-center justify-center transition-colors text-white"
              >
                <IconLinkedin className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Col 2: Navegación Principal */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-[#D2F8C6]">
              Sitio
            </h3>
            <ul className="space-y-2 text-sm text-[#DCEBE1]">
              {navigationConfig.mainLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="hover:text-white hover:underline underline-offset-4 transition-colors"
                  >
                    {item.highlight ? `${item.name}®` : item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: HydraTerra & Recursos */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-[#D2F8C6]">
              HydraTerra® y Recursos
            </h3>
            <ul className="space-y-2 text-sm text-[#DCEBE1]">
              <li>
                <Link
                  href="/hydraterra#productos"
                  className="hover:text-white hover:underline underline-offset-4 transition-colors"
                >
                  HydraTerra® vs. BioShield
                </Link>
              </li>
              <li>
                <Link
                  href="/hydraterra#evidencia"
                  className="hover:text-white hover:underline underline-offset-4 transition-colors"
                >
                  Evidencia en campo y laboratorio
                </Link>
              </li>
              <li>
                <Link
                  href="/hydraterra#usos-y-dosis"
                  className="hover:text-white hover:underline underline-offset-4 transition-colors"
                >
                  Usos y dosis oficiales
                </Link>
              </li>
              <li>
                <Link
                  href="/hydraterra#documentacion"
                  className="hover:text-white hover:underline underline-offset-4 transition-colors"
                >
                  Fichas Técnicas PDF
                </Link>
              </li>
              <li>
                <Link
                  href="/hydraterra#preguntas-frecuentes"
                  className="hover:text-white hover:underline underline-offset-4 transition-colors"
                >
                  Preguntas Frecuentes
                </Link>
              </li>
              <li>
                <Link
                  href="/hydraterra#distribuidores"
                  className="hover:text-white hover:underline underline-offset-4 transition-colors"
                >
                  Distribuidores y viveros
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 4: Respaldo Científico */}
          <div className="sm:col-span-2 lg:col-span-3 space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-[#D2F8C6]">
              Respaldo Científico
            </h3>
            <ul className="space-y-2.5 text-sm text-[#CFE2D5] leading-snug">
              <li>{claimsCopy.patent}</li>
              <li>{claimsCopy.standardsShort} (UDT–UdeC)</li>
              <li>Premio Nacional de Innovación Avonni 2026</li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="pt-6 flex flex-wrap items-center justify-between gap-3 text-xs text-[#B8D0C0]">
          <p>© 2026 {companyInfo.name}. Todos los derechos reservados.</p>
          <p>{companyInfo.city}</p>
        </div>
      </div>
    </footer>
  );
}
