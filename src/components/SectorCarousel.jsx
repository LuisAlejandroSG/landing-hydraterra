"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Check,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { companyInfo } from "@/data/landingData";
import { ScrollReveal } from "@/components/ScrollReveal";
import { FloatingCutout } from "@/components/FloatingCutout";

/**
 * SectorCarousel — Carrusel horizontal nativo con scroll-snap y loop continuo
 * (modern-web-guidance `carousel`). Reemplaza la barra de botones gigantes por
 * navegación fluida con flechas, marcadores discretos y arrastre táctil.
 */
export default function SectorCarousel({ items = [] }) {
  const trackRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [statusText, setStatusText] = useState("");

  const currentIdxRef = useRef(0);
  const settledIdxRef = useRef(0);
  const pendingTargetRef = useRef(null);
  const pendingScrollPosRef = useRef(null);
  const queuedDirectionRef = useRef(null);
  const isCompensatingRef = useRef(false);
  const hasInteractedRef = useRef(false);
  const rafIdRef = useRef(null);
  const fallbackTimerRef = useRef(null);

  const count = items.length;

  const getSlideElements = useCallback(() => {
    const track = trackRef.current;
    if (!track) return [];
    return Array.from(track.children);
  }, []);

  const getVisualOrderedSlides = useCallback(() => {
    const slides = getSlideElements();
    return slides
      .map((el, domIndex) => ({
        el,
        domIndex,
        offsetLeft: el.offsetLeft,
      }))
      .sort((a, b) => a.offsetLeft - b.offsetLeft);
  }, [getSlideElements]);

  const getNearestDomIndex = useCallback(() => {
    const track = trackRef.current;
    if (!track) return 0;
    const slides = getSlideElements();
    if (!slides.length) return 0;

    const trackCenter = track.scrollLeft + track.clientWidth / 2;
    let bestIdx = 0;
    let bestDist = Infinity;

    slides.forEach((el, idx) => {
      const center = el.offsetLeft + el.offsetWidth / 2;
      const dist = Math.abs(center - trackCenter);
      if (dist < bestDist) {
        bestDist = dist;
        bestIdx = idx;
      }
    });

    return bestIdx;
  }, [getSlideElements]);

  const applyParking = useCallback(
    (targetIdx, { lockOverflow = true } = {}) => {
      const track = trackRef.current;
      if (!track || count < 3) return;
      const slides = getSlideElements();
      const currentSlide = slides[targetIdx];
      if (!currentSlide) return;

      const prevValue = track.style.getPropertyValue("--current");
      const nextValue = String(targetIdx);
      if (prevValue === nextValue) return;

      const beforeOffset = currentSlide.offsetLeft;
      isCompensatingRef.current = true;
      track.style.scrollSnapType = "none";
      if (lockOverflow) {
        track.style.overflowX = "hidden";
      }

      track.style.setProperty("--current", nextValue);

      const afterOffset = currentSlide.offsetLeft;
      const delta = afterOffset - beforeOffset;
      if (delta !== 0) {
        track.scrollLeft += delta;
      }

      track.style.scrollSnapType = "";

      if (lockOverflow) {
        requestAnimationFrame(() => {
          requestAnimationFrame(() => {
            if (trackRef.current) {
              trackRef.current.style.overflowX = "";
            }
            isCompensatingRef.current = false;
          });
        });
      } else {
        isCompensatingRef.current = false;
      }
    },
    [count, getSlideElements]
  );

  const scrollToSlideElement = useCallback((el) => {
    const track = trackRef.current;
    if (!track || !el) return;

    const targetScrollLeft =
      el.offsetLeft - (track.clientWidth - el.offsetWidth) / 2;
    const delta = targetScrollLeft - track.scrollLeft;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    track.scrollBy({
      left: delta,
      behavior: prefersReduced ? "instant" : "smooth",
    });
  }, []);

  const navigateStep = useCallback(
    (direction) => {
      const track = trackRef.current;
      if (!track || count < 2) return;

      hasInteractedRef.current = true;

      // If slides are temporarily unparked for a marker trip, queue wrap click
      if (count >= 3 && !track.style.getPropertyValue("--current")) {
        queuedDirectionRef.current = direction;
        return;
      }

      const visualSlides = getVisualOrderedSlides();
      const baseDomIdx =
        pendingTargetRef.current != null
          ? pendingTargetRef.current
          : getNearestDomIndex();

      const visualPos = visualSlides.findIndex(
        (s) => s.domIndex === baseDomIdx
      );
      if (visualPos < 0) return;

      const nextVisualPos =
        direction === "next"
          ? (visualPos + 1) % visualSlides.length
          : (visualPos - 1 + visualSlides.length) % visualSlides.length;

      const targetSlide = visualSlides[nextVisualPos];
      if (!targetSlide) return;

      pendingTargetRef.current = targetSlide.domIndex;
      pendingScrollPosRef.current = Math.round(track.scrollLeft);
      currentIdxRef.current = targetSlide.domIndex;
      setActiveIndex(targetSlide.domIndex);
      scrollToSlideElement(targetSlide.el);
    },
    [count, getNearestDomIndex, getVisualOrderedSlides, scrollToSlideElement]
  );

  const navigateToMarker = useCallback(
    (targetDomIdx) => {
      const track = trackRef.current;
      if (!track || targetDomIdx === currentIdxRef.current) return;
      const slides = getSlideElements();
      const currentSlide = slides[currentIdxRef.current];
      const targetSlide = slides[targetDomIdx];
      if (!targetSlide) return;

      hasInteractedRef.current = true;

      // Reset to DOM order without overflow lock so markers always travel in sequence
      if (count >= 3 && currentSlide) {
        const beforeOffset = currentSlide.offsetLeft;
        isCompensatingRef.current = true;
        track.style.scrollSnapType = "none";
        track.style.setProperty("--current", "initial");
        const afterOffset = currentSlide.offsetLeft;
        const delta = afterOffset - beforeOffset;
        if (delta !== 0) {
          track.scrollLeft += delta;
        }
        track.style.scrollSnapType = "";
        isCompensatingRef.current = false;
      }

      pendingTargetRef.current = targetDomIdx;
      pendingScrollPosRef.current = Math.round(track.scrollLeft);
      currentIdxRef.current = targetDomIdx;
      setActiveIndex(targetDomIdx);
      scrollToSlideElement(targetSlide);
    },
    [count, getSlideElements, scrollToSlideElement]
  );

  // Initialize sibling-count fallback, initial parking, and scroll/scrollend sync
  useEffect(() => {
    const track = trackRef.current;
    if (!track || count === 0) return undefined;

    if (
      typeof CSS !== "undefined" &&
      typeof CSS.supports === "function" &&
      !CSS.supports("order: sibling-count()")
    ) {
      track.style.setProperty("--children-count", String(count));
    }

    // Initial silent parking at slide 0
    if (count >= 3) {
      applyParking(0, { lockOverflow: false });
    }

    const handleSettled = () => {
      if (isCompensatingRef.current) return;

      const currentScrollRounded = Math.round(track.scrollLeft);
      if (
        pendingTargetRef.current != null &&
        pendingScrollPosRef.current != null &&
        Math.abs(currentScrollRounded - pendingScrollPosRef.current) < 2
      ) {
        return;
      }

      const settledIdx = getNearestDomIndex();
      pendingTargetRef.current = null;
      pendingScrollPosRef.current = null;
      currentIdxRef.current = settledIdx;
      setActiveIndex(settledIdx);

      const queuedDir = queuedDirectionRef.current;
      queuedDirectionRef.current = null;

      if (count >= 3) {
        applyParking(settledIdx, { lockOverflow: !queuedDir });
      }

      if (hasInteractedRef.current && settledIdx !== settledIdxRef.current) {
        settledIdxRef.current = settledIdx;
        const item = items[settledIdx];
        if (item) {
          setStatusText(
            `Sector ${settledIdx + 1} de ${count}: ${item.title}`
          );
        }
      }

      if (queuedDir) {
        requestAnimationFrame(() => navigateStep(queuedDir));
      }
    };

    const supportsScrollEnd = "onscrollend" in window;

    const handleScroll = () => {
      if (isCompensatingRef.current) return;

      if (pendingTargetRef.current == null) {
        hasInteractedRef.current = true;
        if (rafIdRef.current == null) {
          rafIdRef.current = requestAnimationFrame(() => {
            rafIdRef.current = null;
            const nearest = getNearestDomIndex();
            if (nearest !== currentIdxRef.current) {
              currentIdxRef.current = nearest;
              setActiveIndex(nearest);
            }
          });
        }
      }

      if (!supportsScrollEnd) {
        clearTimeout(fallbackTimerRef.current);
        fallbackTimerRef.current = setTimeout(handleSettled, 140);
      }
    };

    track.addEventListener("scroll", handleScroll, { passive: true });
    if (supportsScrollEnd) {
      track.addEventListener("scrollend", handleSettled);
    }

    return () => {
      track.removeEventListener("scroll", handleScroll);
      if (supportsScrollEnd) {
        track.removeEventListener("scrollend", handleSettled);
      }
      if (rafIdRef.current != null) cancelAnimationFrame(rafIdRef.current);
      clearTimeout(fallbackTimerRef.current);
    };
  }, [applyParking, count, getNearestDomIndex, items, navigateStep]);

  const currentItem = items[activeIndex] || items[0];

  return (
    <section
      id="aplicaciones"
      aria-roledescription="carousel"
      aria-label="Soluciones por sector"
      className="relative py-20 sm:py-24 px-4 sm:px-6 lg:px-8 bg-white scroll-mt-18"
    >
      <div className="max-w-7xl mx-auto">
        {/* Header + Controls (placed before track in DOM order) */}
        <ScrollReveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-9">
          <div className="space-y-2 max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#1F6332]">
              Soluciones por sector
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#111F17]">
              Del macetero a la plantación forestal
            </h2>
            <p className="text-sm sm:text-base text-[#425247]">
              Desliza o usa las flechas para recorrer cada sector, sus dosis de
              referencia y la formulación recomendada.
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0 self-start md:self-end">
            <span
              aria-hidden="true"
              className="text-sm font-semibold text-[#425247] tabular-nums pr-1"
            >
              <span className="text-[#2F742C] font-bold">
                {activeIndex + 1}
              </span>{" "}
              / {count}
            </span>
            <button
              type="button"
              onClick={() => navigateStep("previous")}
              aria-label="Sector anterior"
              className="w-11 h-11 rounded-md border border-[#CFD9D2] bg-white hover:bg-[#EAF4EC] hover:border-[#2F742C] text-[#111F17] hover:text-[#2F742C] flex items-center justify-center transition-colors shadow-2xs cursor-pointer"
              style={{ touchAction: "manipulation" }}
            >
              <ChevronLeft className="w-5 h-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => navigateStep("next")}
              aria-label="Sector siguiente"
              className="w-11 h-11 rounded-md btn-brand-gradient text-white flex items-center justify-center shadow-sm cursor-pointer"
              style={{ touchAction: "manipulation" }}
            >
              <ChevronRight className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
        </ScrollReveal>

        {/* Native Scroll-Snap Carousel Track */}
        <div
          ref={trackRef}
          tabIndex={0}
          role="group"
          aria-label="Sectores de aplicación"
          className="sector-carousel-track pb-2"
        >
          {items.map((app, idx) => {
            const Icon = app.icon;
            return (
              <article
                key={app.id}
                role="group"
                aria-roledescription="slide"
                aria-label={`${idx + 1} de ${count}: ${app.title}`}
                className="sector-carousel-slide bg-[#F7F9F7] border border-[#DDE5DF] rounded-xl p-5 sm:p-8 lg:p-10 shadow-2xs"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                  {/* Left: Editorial Photo + Dose Badge */}
                  <div className="lg:col-span-5 relative sm:pr-5">
                    <div className="interactive-media rounded-lg overflow-hidden aspect-[4/3.3] bg-white border border-[#DDE5DF] shadow-md">
                      <img
                        src={app.img}
                        width={600}
                        height={800}
                        decoding="async"
                        loading={idx === 0 ? undefined : "lazy"}
                        alt={app.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="interactive-callout-dark mt-3 sm:mt-0 sm:absolute sm:top-1/2 sm:-translate-y-1/2 sm:right-0 bg-[#2F742C] text-white px-5 py-3.5 rounded-lg shadow-lg border border-white/18 max-w-[225px]">
                      <span className="block font-display text-sm sm:text-base font-bold leading-tight">
                        {app.title}
                      </span>
                      <span className="block text-xs text-[#D2F8C6] font-medium mt-1">
                        {app.badgeLabel}
                      </span>
                    </div>
                  </div>

                  {/* Right: Details + Checklist + CTA */}
                  <div className="lg:col-span-7 space-y-5">
                    <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md bg-[#EAF4EC] border border-[#C6DEC9] text-[#2F742C] text-xs font-semibold">
                      <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>{app.title}</span>
                    </div>

                    <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#111F17] leading-tight">
                      {app.headline}
                    </h3>

                    <p className="text-base text-[#425247] leading-relaxed prose-measure">
                      {app.desc}
                    </p>

                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                      {app.bullets.map((b) => (
                        <li
                          key={b}
                          className="flex items-start gap-2.5 text-sm text-[#26352C] font-medium"
                        >
                          <span className="w-5 h-5 rounded-md bg-[#EAF4EC] border border-[#C6DEC9] text-[#2F742C] flex items-center justify-center shrink-0 mt-0.5">
                            <Check className="w-3 h-3 stroke-[2.5]" />
                          </span>
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="flex flex-wrap items-center gap-6 pt-3">
                      <Link
                        href={app.href}
                        className="inline-flex items-center gap-2 btn-brand-gradient text-white font-semibold text-sm px-6 py-3.5 rounded-md shadow-sm"
                      >
                        <span>{app.ctaLabel}</span>
                        <ArrowRight className="w-4 h-4" />
                      </Link>

                      <div>
                        <span className="block text-xs text-[#54655A] font-medium">
                          ¿Consultas técnicas directas?
                        </span>
                        <a
                          href={companyInfo.phoneHref}
                          className="font-display text-lg font-bold text-[#2F742C] hover:text-[#1F6332] transition-colors"
                        >
                          {companyInfo.phoneDisplay}
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Polite live status announcement for assistive technology */}
        <p className="visually-hidden" role="status" aria-live="polite">
          {statusText}
        </p>

        {/* Discreet Bottom Markers + Active Sector Label */}
        <nav
          aria-label="Elegir sector"
          className="mt-6 flex flex-col sm:flex-row items-center justify-between gap-3"
        >
          <div className="flex items-center gap-1.5">
            {items.map((app, idx) => {
              const isCurrent = idx === activeIndex;
              return (
                <button
                  key={app.id}
                  type="button"
                  onClick={() => navigateToMarker(idx)}
                  aria-label={`Ir a ${app.title} (${idx + 1} de ${count})`}
                  aria-current={isCurrent ? "true" : undefined}
                  className="sector-carousel-marker rounded-full"
                >
                  <span
                    aria-hidden="true"
                    className="sector-carousel-marker-dot"
                  />
                </button>
              );
            })}
          </div>

          {currentItem && (
            <p className="text-xs sm:text-sm font-medium text-[#54655A]">
              Mostrando:{" "}
              <span className="font-semibold text-[#111F17]">
                {currentItem.title}
              </span>
            </p>
          )}
        </nav>
      </div>

      {/* Recorte flotante Doypack */}
      <FloatingCutout
        src="/media/cutouts/cutout-doypack-kit.webp"
        parallax="up"
        width={320}
        height={260}
        className="hidden xl:block absolute -bottom-16 left-6 w-60 z-20"
      />
    </section>
  );
}
