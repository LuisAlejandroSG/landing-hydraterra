"use client";

import { useCallback, useEffect, useId, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { navigationConfig } from "@/data/landingData";
import {
  AndesGreenTechLogo,
  HydraTerraLogo,
  HydraTerraMark,
  IconArrowRight,
  IconMenu,
} from "@/components/BrandIcons";

export default function Navbar() {
  const pathname = usePathname() || "/";
  const menuId = useId();
  const headerRef = useRef(null);
  const innerRef = useRef(null);
  const menuRef = useRef(null);
  const isWideRef = useRef(false);
  const lastHeaderWidthRef = useRef(0);

  const [isScrolled, setIsScrolled] = useState(false);
  const [isWide, setIsWide] = useState(false);
  const [fallbackOpen, setFallbackOpen] = useState(false);

  const normalizedPath = pathname === "/" ? "/" : pathname.replace(/\/+$/, "");
  const isHydraTerraRoute = normalizedPath === "/hydraterra";

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 16);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const measureLayout = useCallback((force = false) => {
    const header = headerRef.current;
    const inner = innerRef.current;
    const menu = menuRef.current;
    if (!header || !inner || !menu) return;

    const supportsPopover =
      typeof HTMLElement !== "undefined" &&
      Object.hasOwn(HTMLElement.prototype, "popover");

    const currentWidth = header.clientWidth;
    const currentlyWide = isWideRef.current;

    // While collapsed, only remeasure when header grows to avoid resize thrash
    if (!force && !currentlyWide && currentWidth <= lastHeaderWidthRef.current) {
      lastHeaderWidthRef.current = currentWidth;
      return;
    }
    lastHeaderWidthRef.current = currentWidth;

    const wasOpen = supportsPopover && menu.matches(":popover-open");
    header.classList.add("is-measuring", "is-wide");
    menu.removeAttribute("popover");

    const fitsInline = inner.scrollWidth <= inner.clientWidth + 1;

    if (fitsInline) {
      isWideRef.current = true;
      header.classList.add("is-wide");
      menu.removeAttribute("popover");
      setIsWide(true);
      setFallbackOpen(false);
    } else {
      isWideRef.current = false;
      header.classList.remove("is-wide");
      menu.setAttribute("popover", "auto");
      setIsWide(false);
      if (wasOpen && supportsPopover) {
        try {
          menu.showPopover();
        } catch {
          // Ignore if already open
        }
      }
    }

    requestAnimationFrame(() => {
      header.classList.remove("is-measuring");
    });
  }, []);

  // Measure single semantic nav row on mount, resize, and font load
  useEffect(() => {
    const header = headerRef.current;
    if (!header) return;

    measureLayout(true);

    if (typeof document !== "undefined" && document.fonts?.ready) {
      document.fonts.ready.then(() => measureLayout(true));
    }

    const observer = new ResizeObserver(() => measureLayout(false));
    observer.observe(header);

    return () => observer.disconnect();
  }, [measureLayout]);

  // Keep DOM popover attribute synced whenever React renders isWide state
  useEffect(() => {
    const menu = menuRef.current;
    if (!menu) return;
    if (isWide) {
      menu.removeAttribute("popover");
    } else {
      menu.setAttribute("popover", "auto");
    }
  }, [isWide, isScrolled, normalizedPath]);

  const handleCloseMenu = () => {
    setFallbackOpen(false);
    const menu = menuRef.current;
    if (
      menu &&
      typeof HTMLElement !== "undefined" &&
      Object.hasOwn(HTMLElement.prototype, "popover") &&
      menu.hasAttribute("popover") &&
      menu.matches(":popover-open")
    ) {
      menu.hidePopover();
    }
  };

  const handleMenuButtonClick = () => {
    const supportsPopover =
      typeof HTMLElement !== "undefined" &&
      Object.hasOwn(HTMLElement.prototype, "popover");
    if (!supportsPopover) {
      setFallbackOpen((prev) => !prev);
      return;
    }
    // Ensure popover attribute is present before native toggle if clicked immediately
    const menu = menuRef.current;
    if (menu && !isWideRef.current && !menu.hasAttribute("popover")) {
      menu.setAttribute("popover", "auto");
      try {
        menu.togglePopover();
      } catch {
        // Native popoverTarget handles toggle when attribute already existed
      }
    }
  };

  return (
    <header
      ref={headerRef}
      className={`site-header sticky top-0 z-50 transition-colors duration-300 ${isWide ? "is-wide" : ""
        } ${isScrolled
          ? "bg-[#E8F3F8]/95 border-b border-[#8AB8C9]/45 shadow-[0_4px_20px_rgba(21,71,38,0.08)]"
          : "bg-[#E8F3F8] border-b border-[#8AB8C9]/20"
        }`}
    >
      <div
        ref={innerRef}
        className="header-inner max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4"
      >
        {/* Brand Logo: HydraTerra® en /hydraterra, Andes GreenTech en el resto del sitio */}
        <Link
          href="/"
          className="inline-flex items-center rounded-sm shrink-0 group"
          aria-label={
            isHydraTerraRoute
              ? "HydraTerra® por Andes GreenTech | Ir al inicio"
              : "Andes GreenTech | Inicio"
          }
        >
          {isHydraTerraRoute ? (
            <HydraTerraLogo
              variant="light"
              className="h-10 sm:h-11 w-auto transition-transform duration-200 group-hover:scale-[1.02]"
            />
          ) : (
            <AndesGreenTechLogo
              variant="light"
              className="h-10 sm:h-11 w-auto transition-transform duration-200 group-hover:scale-[1.02]"
            />
          )}
        </Link>

        {/* Single Semantic Navigation Tree */}
        <nav aria-label="Principal" className="site-nav flex items-center">
          <button
            type="button"
            className="menu-button inline-flex items-center gap-2 min-h-11 px-4 py-2 rounded-full border border-[#2C5E4F]/30 bg-white/90 text-[#154726] font-bold text-sm hover:bg-white transition-colors cursor-pointer"
            popoverTarget={menuId}
            popoverTargetAction="toggle"
            aria-controls={menuId}
            onClick={handleMenuButtonClick}
          >
            <IconMenu className="w-5 h-5" />
            <span>Menú</span>
          </button>

          <ul
            id={menuId}
            ref={menuRef}
            popover={isWide ? undefined : "auto"}
            data-fallback-open={fallbackOpen ? "true" : undefined}
            className="site-menu"
          >
            {navigationConfig.mainLinks.map((link) => {
              const isCurrent = normalizedPath === link.href;
              if (link.highlight) {
                return (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      aria-current={isCurrent ? "page" : undefined}
                      onClick={handleCloseMenu}
                      className={`group inline-flex items-center gap-2 px-4 py-2 min-h-11 rounded-full text-sm font-extrabold tracking-tight transition-all duration-200 border ${
                        isCurrent
                          ? "bg-gradient-to-r from-[#154726] via-[#1F6A3B] to-[#0B4F8A] text-white border-white/25 shadow-[0_8px_22px_rgba(21,71,38,0.28)]"
                          : "bg-gradient-to-r from-[#EAF7E4] via-[#EFF9F8] to-[#E2F2FB] text-[#154726] border-[#58A646]/40 hover:border-[#2E9B4F] hover:shadow-[0_6px_18px_rgba(46,155,79,0.2)] hover:-translate-y-0.5"
                      }`}
                    >
                      <span
                        className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:scale-110 ${
                          isCurrent ? "bg-white/15" : "bg-white shadow-xs"
                        }`}
                      >
                        <HydraTerraMark
                          className="w-4 h-4"
                          variant={isCurrent ? "white" : "color"}
                        />
                      </span>
                      <span>{link.name}®</span>
                    </Link>
                  </li>
                );
              }
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    aria-current={isCurrent ? "page" : undefined}
                    onClick={handleCloseMenu}
                    className="site-nav-link inline-flex items-center gap-1.5 px-3 py-2 rounded-full text-sm font-semibold transition-colors text-[#2C5E4F] hover:text-[#154726] hover:bg-white/70"
                  >
                    <span>{link.name}</span>
                  </Link>
                </li>
              );
            })}

            <li className="site-nav-cta-item">
              <Link
                href="/contacto"
                aria-current={normalizedPath === "/contacto" ? "page" : undefined}
                onClick={handleCloseMenu}
                className="group inline-flex items-center justify-center gap-2.5 bg-gradient-to-r from-[#154726] to-[#1E6638] hover:from-[#1B5B31] hover:to-[#2E9B4F] text-white font-bold text-sm pl-5 pr-2.5 py-2 min-h-11 rounded-full transition-all duration-200 shadow-[0_8px_20px_rgba(21,71,38,0.22)] hover:shadow-[0_10px_26px_rgba(46,155,79,0.3)] hover:-translate-y-0.5 border border-white/15"
              >
                <span>Hablar con el equipo</span>
                <span className="w-7 h-7 rounded-full bg-white/15 group-hover:bg-white/25 flex items-center justify-center transition-transform duration-200 group-hover:translate-x-0.5">
                  <IconArrowRight className="w-3.5 h-3.5 text-[#F4D06F]" />
                </span>
              </Link>
            </li>
          </ul>
        </nav>
      </div>

      {/* Contextual Product Sub-bar on /hydraterra */}
      {isHydraTerraRoute && (
        <div className="border-t border-[#8AB8C9]/30 bg-white/85 backdrop-blur-md">
          <nav
            aria-label="Secciones de HydraTerra"
            className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex items-center gap-2 sm:gap-5 overflow-x-auto no-scrollbar text-xs sm:text-sm font-semibold text-[#2C5E4F]"
          >
            <span className="text-[#58A646] uppercase tracking-wider text-[11px] font-extrabold shrink-0">
              HydraTerra®:
            </span>
            {navigationConfig.hydraterraAnchors.map((anchor) => (
              <a
                key={anchor.href}
                href={anchor.href}
                className="shrink-0 px-3 py-1 rounded-full hover:bg-[#58A646]/12 hover:text-[#154726] transition-colors"
              >
                {anchor.name}
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
