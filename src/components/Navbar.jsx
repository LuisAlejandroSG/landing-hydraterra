"use client";

import { useCallback, useEffect, useId, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { navigationConfig } from "@/data/landingData";
import {
  AndesGreenTechLogo,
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
      className={`site-header sticky top-0 z-50 transition-all duration-200 ${
        isWide ? "is-wide" : ""
      } ${
        isScrolled
          ? "bg-white/97 backdrop-blur-md border-b border-[#DDE5DF] shadow-[0_4px_18px_rgba(18,53,36,0.07)]"
          : "bg-white border-b border-[#E5ECE7]"
      }`}
    >
      <div className="h-[2px] w-full brand-gradient-bar" aria-hidden="true" />
      <div
        ref={innerRef}
        className="header-inner max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4"
      >
        {/* Unified Brand Logo: Always Andes GreenTech across all routes */}
        <Link
          href="/"
          className="inline-flex items-center rounded-sm shrink-0 group"
          aria-label="Andes GreenTech | Inicio"
        >
          <AndesGreenTechLogo
            variant="light"
            className="h-8 sm:h-9 w-auto transition-transform duration-200 group-hover:scale-[1.01]"
          />
        </Link>

        {/* Single Semantic Navigation Tree */}
        <nav aria-label="Principal" className="site-nav flex items-center">
          <button
            type="button"
            className="menu-button inline-flex items-center gap-2 min-h-10 px-3.5 py-2 rounded-md border border-[#CFD9D2] bg-white text-[#111F17] font-semibold text-sm hover:bg-[#F4F8F5] transition-colors cursor-pointer"
            popoverTarget={menuId}
            popoverTargetAction="toggle"
            aria-controls={menuId}
            onClick={handleMenuButtonClick}
          >
            <IconMenu className="w-4 h-4" />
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
              if (link.cta) {
                return (
                  <li key={link.href} className="site-nav-cta-item">
                    <Link
                      href={link.href}
                      aria-current={isCurrent ? "page" : undefined}
                      onClick={handleCloseMenu}
                      className="inline-flex items-center justify-center btn-brand-gradient text-white font-semibold text-sm px-4.5 py-2 min-h-10 rounded-md shadow-xs"
                    >
                      <span>{link.name}</span>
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
                    className={`relative inline-flex items-center px-3 py-2 text-sm transition-colors rounded-md ${
                      isCurrent
                        ? "text-[#2F742C] font-bold after:content-[''] after:absolute after:left-3 after:right-3 after:bottom-0.5 after:h-[2px] after:bg-[#1F6332]"
                        : link.highlight
                        ? "text-[#1F6332] font-semibold hover:bg-[#F4F8F5] hover:text-[#2F742C]"
                        : "text-[#425247] font-medium hover:text-[#111F17] hover:bg-[#F7F9F7]"
                    }`}
                  >
                    <span>{link.highlight ? `${link.name}®` : link.name}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
      {/* Native CSS Scroll-Driven Reading Progress Indicator */}
      <div
        aria-hidden="true"
        className="scroll-progress-bar absolute inset-x-0 bottom-0 h-[2.5px] brand-gradient-bar"
      />
    </header>
  );
}
