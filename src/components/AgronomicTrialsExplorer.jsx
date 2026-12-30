"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  Droplets,
  CalendarClock,
  Layers,
  Trees,
  ShieldCheck,
  ChevronLeft,
  ChevronRight,
  FileDown,
} from "lucide-react";
import { claimsCopy } from "@/data/landingData";
import { ScrollReveal } from "@/components/ScrollReveal";

const SOIL_BARS = [
  { name: "Suelo arenoso", factor: "6,0× más agua", pct: 100 },
  { name: "Areno-francoso", factor: "3,9× más agua", pct: 65 },
  { name: "Franco-limoso", factor: "1,2× más agua", pct: 24 },
  { name: "Franco-arenoso", factor: "1,1× más agua", pct: 20 },
];

const TRIAL_SLIDES = [
  {
    id: "persistencia",
    badge: "Duración sin riego",
    icon: CalendarClock,
    headline: "Tus plantas aguantan 13 días más antes de marchitarse",
    summary:
      "Con un solo riego inicial, las plantas sin producto se marchitaron al día 9. Con HydraTerra® se mantuvieron hidratadas y sanas hasta el día 22.",
    metrics: [
      { value: "+13 días", label: "más sin marchitarse" },
      { value: "+46%", label: "más agua disponible en raíz" },
    ],
    photo: "/media/photos/ensayo-albahaca-marchitez-dia-21.webp",
    photoAlt:
      "Comparación al día 21 sin riego: albahaca sin gel marchita frente a albahaca viva con HydraTerra",
    caption: "Día 21 después de un único riego (ensayo en albahaca).",
  },
  {
    id: "riego50",
    badge: "Ahorro de riego",
    icon: Droplets,
    headline: "El mismo crecimiento regando la mitad de veces",
    summary:
      "Al regar cada 15 días con HydraTerra® (4 riegos) se logró el mismo tamaño y vigor que regando todas las semanas sin producto (8 riegos).",
    metrics: [
      { value: "50% menos", label: "frecuencia de riego" },
      { value: "4 vs. 8", label: "riegos en igual período" },
    ],
    photo: "/media/photos/ensayo-albahaca-50-menos-riego.webp",
    photoAlt:
      "Plantas de albahaca vigorosas con 50% menos frecuencia de riego usando HydraTerra",
    caption: "Igual desarrollo vegetativo con la mitad de agua aplicada.",
  },
  {
    id: "suelos",
    badge: "Suelos difíciles",
    icon: Layers,
    headline: "Hasta 6 veces más agua útil en suelos arenosos",
    summary:
      "En suelos livianos o arenosos donde el agua se escapa rápido, HydraTerra® retiene la humedad junto a las raíces donde la planta sí la aprovecha.",
    metrics: [
      { value: "Hasta 6×", label: "más agua en suelo arenoso" },
      { value: "3,9×", label: "en suelo areno-francoso" },
    ],
    bars: SOIL_BARS,
    caption: "Evaluado en 4 suelos de la Región de Ñuble (dosis 7 g/L).",
  },
  {
    id: "viveros-cmpc",
    badge: "Campo real y viveros",
    icon: Trees,
    headline: "Probado en 7,8 hectáreas forestales sin tapar maquinaria",
    summary:
      "En plantación mecanizada de Pino radiata (CMPC), HydraTerra® y BioShield fluyeron sin grumos ni detenciones. En almácigos de vivero retuvieron +31,9% más agua.",
    metrics: [
      { value: ">98%", label: "sobrevivencia en campo" },
      { value: "0", label: "obstrucciones en maquinaria" },
    ],
    photo: "/media/photos/campo-plantador-mecanizado-forestal.webp",
    photoAlt:
      "Plantación forestal mecanizada CMPC en 7,8 hectáreas con HydraTerra",
    caption: "Recomendado por Gerencia I+D Forestal CMPC para campaña 2026/2027.",
  },
  {
    id: "ambiental",
    badge: "Seguro y vegetal · UdeC",
    icon: ShieldCheck,
    headline: "Sin microplásticos y sin dañar tus plantas ni el agua",
    summary:
      "Libre de acrilatos derivados del petróleo. Evaluado en la UDT–Universidad de Concepción con germinación normal (97–98%) y probado en aguas de 4 cuencas de Chile.",
    metrics: [
      { value: "100%", label: "desintegración en compostaje" },
      { value: "97–98%", label: "germinación sin toxicidad" },
    ],
    photo: "/media/photos/lab-comparativa-seco-vs-gel.webp",
    photoAlt:
      "Comparación en laboratorio entre gránulos vegetales secos e hidrogel HydraTerra",
    caption: `${claimsCopy.standardsShort}.`,
    footnote: `${claimsCopy.iso20200Scope} ${claimsCopy.oecd208Scope}`,
  },
];

export default function AgronomicTrialsExplorer() {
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

  const count = TRIAL_SLIDES.length;

  const getSlideElements = useCallback(() => {
    const track = trackRef.current;
    if (!track) return [];
    return Array.from(track.children);
  }, []);

  const getVisualOrderedSlides = useCallback(() => {
    return getSlideElements()
      .map((el, domIndex) => ({ el, domIndex, offsetLeft: el.offsetLeft }))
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

      const nextValue = String(targetIdx);
      if (track.style.getPropertyValue("--current") === nextValue) return;

      const beforeOffset = currentSlide.offsetLeft;
      isCompensatingRef.current = true;
      track.style.scrollSnapType = "none";
      if (lockOverflow) track.style.overflowX = "hidden";

      track.style.setProperty("--current", nextValue);

      const delta = currentSlide.offsetLeft - beforeOffset;
      if (delta !== 0) track.scrollLeft += delta;

      track.style.scrollSnapType = "";

      if (lockOverflow) {
        requestAnimationFrame(() => {
          requestAnimationFrame(() => {
            if (trackRef.current) trackRef.current.style.overflowX = "";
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

      if (count >= 3 && currentSlide) {
        const beforeOffset = currentSlide.offsetLeft;
        isCompensatingRef.current = true;
        track.style.scrollSnapType = "none";
        track.style.setProperty("--current", "initial");
        const delta = currentSlide.offsetLeft - beforeOffset;
        if (delta !== 0) track.scrollLeft += delta;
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
        const slide = TRIAL_SLIDES[settledIdx];
        if (slide) {
          setStatusText(
            `Resultado ${settledIdx + 1} de ${count}: ${slide.badge}`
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
  }, [applyParking, count, getNearestDomIndex, navigateStep]);

  const currentSlide = TRIAL_SLIDES[activeIndex] || TRIAL_SLIDES[0];

  return (
    <section
      id="evidencia"
      className="py-20 sm:py-24 px-4 sm:px-6 lg:px-8 bg-white scroll-mt-18"
    >
      <span id="resultados" className="sr-only" aria-hidden="true" />
      <div className="max-w-7xl mx-auto space-y-16">
        {/* PART 1: VISUAL COMPARISON — "La diferencia se ve en la planta" */}
        <div className="space-y-6">
          <ScrollReveal className="space-y-2 max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#2F742C]">
              Evidencia visual
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#111F17]">
              HydraTerra®: la diferencia se ve en la planta
            </h2>
          </ScrollReveal>

          <ScrollReveal delay={0.05}>
            <div className="bg-[#F7F9F7] border border-[#DDE5DF] rounded-xl p-5 sm:p-7 space-y-5 shadow-2xs">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                <div className="lg:col-span-7 space-y-2.5">
                  <div className="grid grid-cols-2 gap-3 text-center">
                    <div className="bg-[#54655A] text-white font-display font-semibold text-xs sm:text-sm py-2 rounded-md">
                      SIN HydraTerra®
                    </div>
                    <div className="bg-[#2F742C] text-white font-display font-semibold text-xs sm:text-sm py-2 rounded-md">
                      CON HydraTerra®
                    </div>
                  </div>
                  <div className="interactive-media rounded-lg overflow-hidden border border-[#DDE5DF] bg-white">
                    <img
                      src="/media/photos/ensayo-albahaca-con-vs-sin.webp"
                      width={1600}
                      height={900}
                      decoding="async"
                      alt="Comparativa real de albahaca sin HydraTerra versus con HydraTerra bajo restricción hídrica"
                      loading="lazy"
                      className="w-full h-64 sm:h-72 object-cover"
                    />
                  </div>
                </div>

                <div className="lg:col-span-5 flex flex-col items-center text-center gap-4">
                  <img
                    src="/media/cutouts/cutout-albahaca-comparativa.webp"
                    alt="Comparación visual entre maceta sin hidrogel marchita y maceta vigorosa con HydraTerra"
                    width={460}
                    height={340}
                    loading="lazy"
                    className="w-full max-w-[330px] h-auto object-contain"
                  />
                  <p className="text-sm sm:text-base text-[#425247] max-w-sm leading-relaxed">
                    Más agua retenida junto a la raíz se traduce en plantas más
                    sanas y menos riegos semanales.
                  </p>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>

        {/* PART 2: FRIENDLY, SIMPLIFIED RESULTS CAROUSEL */}
        <div
          role="region"
          aria-roledescription="carousel"
          aria-label="Resultados verificados en laboratorio y campo"
          className="space-y-6"
        >
          {/* Header + Controls (before track in DOM order) */}
          <ScrollReveal className="flex flex-col md:flex-row md:items-end justify-between gap-5">
            <div className="space-y-1.5 max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#2F742C]">
                Resultados comprobados
              </p>
              <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#111F17]">
                Lo que logras con HydraTerra®, en datos simples
              </h3>
              <p className="text-sm sm:text-base text-[#425247]">
                Recorre los 5 resultados clave medidos en pruebas reales de
                laboratorio, invernadero y campo.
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
                aria-label="Resultado anterior"
                className="w-11 h-11 rounded-md border border-[#CFD9D2] bg-white hover:bg-[#EAF4EC] hover:border-[#2F742C] text-[#111F17] hover:text-[#2F742C] flex items-center justify-center transition-colors shadow-2xs cursor-pointer"
                style={{ touchAction: "manipulation" }}
              >
                <ChevronLeft className="w-5 h-5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => navigateStep("next")}
                aria-label="Resultado siguiente"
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
            aria-label="Tarjetas de resultados verificados"
            className="sector-carousel-track pb-2"
          >
            {TRIAL_SLIDES.map((slide, idx) => {
              const Icon = slide.icon;
              return (
                <article
                  key={slide.id}
                  role="group"
                  aria-roledescription="slide"
                  aria-label={`${idx + 1} de ${count}: ${slide.badge}`}
                  className="sector-carousel-slide bg-[#F7F9F7] border border-[#DDE5DF] rounded-xl p-5 sm:p-8 lg:p-10 shadow-2xs"
                >
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
                    {/* Left: Clear human-friendly copy + 2 big numbers */}
                    <div className="lg:col-span-6 space-y-5">
                      <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md bg-[#EAF4EC] border border-[#C6DEC9] text-[#2F742C] text-xs font-semibold">
                        <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
                        <span>{slide.badge}</span>
                      </div>

                      <h4 className="font-display text-2xl sm:text-3xl font-bold text-[#111F17] leading-tight">
                        {slide.headline}
                      </h4>

                      <p className="text-base text-[#425247] leading-relaxed prose-measure">
                        {slide.summary}
                      </p>

                      {/* Just 2 big, clean, easy-to-scan numbers */}
                      <div className="grid grid-cols-2 gap-4 pt-1">
                        {slide.metrics.map((m) => (
                          <div
                            key={m.label}
                            className="interactive-card bg-white rounded-lg border border-[#DDE5DF] p-4 space-y-1 shadow-2xs"
                          >
                            <span className="block font-display text-2xl sm:text-3xl font-bold text-[#2F742C]">
                              {m.value}
                            </span>
                            <span className="block text-xs sm:text-sm font-medium text-[#425247] leading-snug">
                              {m.label}
                            </span>
                          </div>
                        ))}
                      </div>

                      {slide.footnote && (
                        <p className="text-xs text-[#54655A] leading-relaxed">
                          {slide.footnote}
                        </p>
                      )}
                    </div>

                    {/* Right: Real Photo OR Clean 4-Bar Soil Visual */}
                    <div className="lg:col-span-6">
                      {slide.bars ? (
                        <div className="interactive-card bg-white rounded-xl border border-[#DDE5DF] p-6 sm:p-7 space-y-5 shadow-2xs">
                          <h5 className="font-display text-base font-bold text-[#111F17]">
                            Agua útil retenida según tipo de suelo
                          </h5>
                          <div className="space-y-4">
                            {slide.bars.map((bar) => (
                              <div key={bar.name} className="space-y-1.5">
                                <div className="flex items-center justify-between text-sm font-semibold">
                                  <span className="text-[#111F17]">
                                    {bar.name}
                                  </span>
                                  <span className="text-[#2F742C]">
                                    {bar.factor}
                                  </span>
                                </div>
                                <div className="w-full h-3.5 bg-[#EAF4EC] rounded-full overflow-hidden">
                                  <div
                                    className="h-full bg-[#2F742C] rounded-full"
                                    style={{ width: `${bar.pct}%` }}
                                  />
                                </div>
                              </div>
                            ))}
                          </div>
                          <p className="text-xs text-[#54655A] pt-1">
                            {slide.caption}
                          </p>
                        </div>
                      ) : (
                        <figure className="interactive-media bg-white rounded-xl border border-[#DDE5DF] overflow-hidden shadow-sm">
                          <div className="aspect-[16/10] overflow-hidden bg-[#EAF4EC]">
                            <img
                              src={slide.photo}
                              alt={slide.photoAlt}
                              width={900}
                              height={560}
                              loading={idx === 0 ? undefined : "lazy"}
                              decoding="async"
                              className="w-full h-full object-cover"
                            />
                          </div>
                          <figcaption className="px-4 py-3 text-xs sm:text-sm font-medium text-[#425247] bg-white border-t border-[#E4ECE6]">
                            {slide.caption}
                          </figcaption>
                        </figure>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          <p className="visually-hidden" role="status" aria-live="polite">
            {statusText}
          </p>

          {/* Bottom Markers + Full Technical PDF Link for Specialists */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-1">
            <nav
              aria-label="Elegir resultado"
              className="flex items-center gap-3"
            >
              <div className="flex items-center gap-1.5">
                {TRIAL_SLIDES.map((s, idx) => {
                  const isCurrent = idx === activeIndex;
                  return (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => navigateToMarker(idx)}
                      aria-label={`Ver resultado ${idx + 1} de ${count}: ${s.badge}`}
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
              {currentSlide && (
                <span className="text-xs sm:text-sm font-medium text-[#54655A]">
                  {currentSlide.badge}
                </span>
              )}
            </nav>

            <a
              href="/media/docs/ppt-agronomica-hydraterra.pdf"
              download
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#2F742C] hover:underline"
            >
              <FileDown className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>¿Buscas los datos técnicos completos? Descargar PPT (PDF)</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
