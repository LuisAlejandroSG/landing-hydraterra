import Link from "next/link";
import { companyInfo, navigationConfig } from "@/data/landingData";
import {
  AndesGreenTechLogo,
  IconInstagram,
  IconLinkedin,
  IconMail,
  IconMapPin,
  IconPhone,
} from "@/components/BrandIcons";

export default function Footer() {
  return (
    <footer className="hydra-forest-surface text-white border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 pt-14 pb-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/15">
          {/* Col 1: Brand & Patent */}
          <div className="lg:col-span-4 space-y-4">
            <Link
              href="/"
              className="inline-block rounded-sm"
              aria-label="Andes GreenTech | Inicio"
            >
              <AndesGreenTechLogo variant="dark" className="h-11 w-auto" />
            </Link>
            <p className="text-sm text-white/80 leading-relaxed max-w-xs">
              {companyInfo.tagline} Biomateriales funcionales biodegradables para una nueva generación de industrias sostenibles.
            </p>
            <div className="inline-flex items-center gap-2 bg-white/10 border border-white/15 px-3 py-1.5 rounded-sm text-xs font-semibold text-[#D4A843]">
              <span>Patente Internacional {companyInfo.patent}</span>
            </div>
          </div>

          {/* Col 2: Navegación */}
          <div className="lg:col-span-2 space-y-3.5">
            <h2 className="font-sans text-xs font-bold uppercase tracking-widest text-[#D4A843]">
              Navegación
            </h2>
            <ul className="space-y-2.5 text-sm text-white/80">
              {navigationConfig.mainLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="hover:text-white transition-colors"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/contacto"
                  className="hover:text-white transition-colors"
                >
                  Contacto
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Servicios B2B */}
          <div className="lg:col-span-3 space-y-3.5">
            <h2 className="font-sans text-xs font-bold uppercase tracking-widest text-[#D4A843]">
              Servicios B2B
            </h2>
            <ul className="space-y-2.5 text-sm text-white/80">
              {navigationConfig.footerServices.map((service) => (
                <li key={service.href}>
                  <Link
                    href={service.href}
                    className="hover:text-white transition-colors"
                  >
                    {service.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Contacto Oficial */}
          <div className="lg:col-span-3 space-y-3.5">
            <h2 className="font-sans text-xs font-bold uppercase tracking-widest text-[#D4A843]">
              Contacto Oficial
            </h2>
            <ul className="space-y-2.5 text-sm text-white/85">
              <li>
                <a
                  href={`mailto:${companyInfo.email}`}
                  className="inline-flex items-center gap-2 hover:text-[#D4A843] transition-colors"
                >
                  <IconMail className="w-4 h-4 text-[#3FA9D6] shrink-0" />
                  <span>{companyInfo.email}</span>
                </a>
              </li>
              <li>
                <a
                  href={companyInfo.phoneHref}
                  className="inline-flex items-center gap-2 hover:text-[#D4A843] transition-colors"
                >
                  <IconPhone className="w-4 h-4 text-[#58A646] shrink-0" />
                  <span>{companyInfo.phoneDisplay}</span>
                </a>
              </li>
              <li className="inline-flex items-start gap-2 text-white/80">
                <IconMapPin className="w-4 h-4 text-[#D4A843] shrink-0 mt-0.5" />
                <span>
                  {companyInfo.address}
                  <br />
                  <span className="text-xs text-white/65">{companyInfo.region}</span>
                </span>
              </li>
            </ul>

            <div className="flex items-center gap-3 pt-2">
              <a
                href={companyInfo.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram oficial de HydraTerra"
                className="min-w-10 min-h-10 rounded-sm bg-white/10 hover:bg-[#58A646] border border-white/15 flex items-center justify-center transition-colors"
              >
                <IconInstagram className="w-4 h-4" />
              </a>
              <a
                href={companyInfo.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn oficial de Andes GreenTech"
                className="min-w-10 min-h-10 rounded-sm bg-white/10 hover:bg-[#3FA9D6] border border-white/15 flex items-center justify-center transition-colors"
              >
                <IconLinkedin className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="pt-6 flex flex-wrap items-center justify-between gap-3 text-xs text-white/65">
          <p>© 2026 {companyInfo.name}. Todos los derechos reservados.</p>
          <p>Hecho en Chile · andesgreentech.cl</p>
        </div>
      </div>
    </footer>
  );
}
