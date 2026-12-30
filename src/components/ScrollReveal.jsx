"use client";

import { useEffect, useRef, useState } from "react";

/**
 * ScrollReveal — Aparición progresiva (fade + suave escala) al hacer scroll.
 *
 * - En navegadores modernos usa CSS Scroll-Driven Animations nativo
 *   (`animation-timeline: view(block)` + `animation-range: entry 0% cover 30%`)
 *   en el hilo compositor, con cascada por hijo dentro de `ScrollStaggerGrid`.
 * - En navegadores sin soporte completo cae a un fallback suave con
 *   IntersectionObserver, respetando siempre `prefers-reduced-motion`.
 */
export function ScrollReveal({
  children,
  className = "",
  delay = 0,
  y = 28,
  direction = "up",
}) {
  const ref = useRef(null);
  const [fallbackState, setFallbackState] = useState("idle"); // idle | hidden | visible

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof window === "undefined") return undefined;

    // En navegadores con soporte nativo de CSS Scroll-Driven Animations, CSS maneja todo sin JS
    const supportsScrollDriven =
      typeof CSS !== "undefined" &&
      typeof CSS.supports === "function" &&
      CSS.supports("(animation-timeline: view()) and (animation-range: entry)");

    if (supportsScrollDriven) {
      return undefined;
    }

    if (typeof IntersectionObserver === "undefined") {
      return undefined;
    }

    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.92) {
      return undefined;
    }

    const reduceMotion = !window.matchMedia(
      "(prefers-reduced-motion: no-preference)"
    ).matches;
    const hideRaf = window.requestAnimationFrame(() =>
      setFallbackState(reduceMotion ? "hidden-reduced" : "hidden")
    );

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setFallbackState("visible");
          observer.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -36px 0px" }
    );

    observer.observe(el);

    return () => {
      window.cancelAnimationFrame(hideRaf);
      observer.disconnect();
    };
  }, []);

  const cssRevealClass =
    direction === "left"
      ? "scroll-fade-left"
      : direction === "right"
      ? "scroll-fade-right"
      : "scroll-fade-up";

  const hiddenTransform =
    direction === "left"
      ? "translate3d(-26px, 0, 0) scale(0.98)"
      : direction === "right"
      ? "translate3d(26px, 0, 0) scale(0.98)"
      : `translate3d(0, ${y}px, 0) scale(0.97)`;

  const fallbackStyle =
    fallbackState === "hidden"
      ? {
          opacity: 0,
          transform: hiddenTransform,
          transition: `opacity 0.65s cubic-bezier(0.22, 1, 0.36, 1) ${delay}s, transform 0.65s cubic-bezier(0.22, 1, 0.36, 1) ${delay}s`,
        }
      : fallbackState === "hidden-reduced"
      ? {
          opacity: 0.08,
          transition: `opacity 0.4s ease-out ${delay}s`,
        }
      : fallbackState === "visible"
      ? {
          opacity: 1,
          transform: "translate3d(0, 0, 0) scale(1)",
          transition: `opacity 0.65s cubic-bezier(0.22, 1, 0.36, 1) ${delay}s, transform 0.65s cubic-bezier(0.22, 1, 0.36, 1) ${delay}s`,
        }
      : undefined;

  return (
    <div
      ref={ref}
      className={`${cssRevealClass} ${className}`.trim()}
      style={fallbackStyle}
    >
      {children}
    </div>
  );
}

export function ScrollStaggerGrid({ children, className = "" }) {
  return (
    <div className={`scroll-stagger-grid ${className}`.trim()}>{children}</div>
  );
}

export function ScrollStaggerItem({ children, className = "", delay = 0 }) {
  return (
    <ScrollReveal
      className={`scroll-fade-stagger ${className}`.trim()}
      delay={delay}
      y={28}
    >
      {children}
    </ScrollReveal>
  );
}
