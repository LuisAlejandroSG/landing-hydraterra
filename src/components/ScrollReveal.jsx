"use client";

import { useEffect, useRef, useState } from "react";

/**
 * ScrollReveal — Aparición progresiva (fade-in) al hacer scroll.
 *
 * - En navegadores modernos usa CSS Scroll-Driven Animations nativo
 *   (`animation-timeline: view()` + `animation-range: entry 0% entry 36%`)
 *   para que los elementos aparezcan gradualmente en el hilo compositor
 *   al ritmo del scroll del usuario.
 * - En navegadores sin soporte completo cae a un fallback suave con
 *   IntersectionObserver, respetando siempre `prefers-reduced-motion`.
 */
export function ScrollReveal({
  children,
  className = "",
  delay = 0,
  y = 22,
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

    // Respetar preferencia de movimiento reducido
    if (
      typeof IntersectionObserver === "undefined" ||
      !window.matchMedia("(prefers-reduced-motion: no-preference)").matches
    ) {
      return undefined;
    }

    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.92) {
      return undefined;
    }

    const hideRaf = window.requestAnimationFrame(() => setFallbackState("hidden"));

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setFallbackState("visible");
          observer.disconnect();
        }
      },
      { threshold: 0.1, rootMargin: "0px 0px -48px 0px" }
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
      ? "translate3d(-20px, 0, 0)"
      : direction === "right"
      ? "translate3d(20px, 0, 0)"
      : `translate3d(0, ${y}px, 0)`;

  const fallbackStyle =
    fallbackState === "hidden"
      ? {
          opacity: 0,
          transform: hiddenTransform,
          transition: `opacity 0.7s cubic-bezier(0.22, 1, 0.36, 1) ${delay}s, transform 0.7s cubic-bezier(0.22, 1, 0.36, 1) ${delay}s`,
        }
      : fallbackState === "visible"
      ? {
          opacity: 1,
          transform: "translate3d(0, 0, 0)",
          transition: `opacity 0.7s cubic-bezier(0.22, 1, 0.36, 1) ${delay}s, transform 0.7s cubic-bezier(0.22, 1, 0.36, 1) ${delay}s`,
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
  return <div className={className}>{children}</div>;
}

export function ScrollStaggerItem({ children, className = "", delay = 0 }) {
  return (
    <ScrollReveal
      className={`scroll-fade-stagger ${className}`.trim()}
      delay={delay}
      y={20}
    >
      {children}
    </ScrollReveal>
  );
}
