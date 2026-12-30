"use client";

import { useEffect } from "react";

const INTERACTIVE_SELECTOR =
  ".interactive-card, .interactive-card-dark, .interactive-callout, .interactive-callout-dark, .interactive-media, .interactive-row";
const NATIVE_CONTROL_SELECTOR =
  "a, button, input, select, textarea, summary, video, label, [role='tab']";

/**
 * Delegated click/tap zoom highlight for cards, text callouts, images, and rows.
 * Enables tactile zoom highlighting on touch/mobile devices (where :hover is absent)
 * and when users click directly on informational cards or images on desktop.
 */
export default function InteractiveFeedbackLayer() {
  useEffect(() => {
    let activeEl = null;

    const clearZoom = () => {
      if (activeEl) {
        activeEl.removeAttribute("data-zoomed");
        activeEl = null;
      }
    };

    const handleClick = (event) => {
      const target = event.target;
      if (!(target instanceof Element)) return;

      // Never interfere with native interactive controls inside cards
      if (target.closest(NATIVE_CONTROL_SELECTOR)) {
        clearZoom();
        return;
      }

      const card = target.closest(INTERACTIVE_SELECTOR);
      if (!card) {
        clearZoom();
        return;
      }

      if (activeEl === card) {
        clearZoom();
        return;
      }

      clearZoom();
      card.setAttribute("data-zoomed", "true");
      activeEl = card;
    };

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        clearZoom();
      }
    };

    document.addEventListener("click", handleClick);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      clearZoom();
      document.removeEventListener("click", handleClick);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  return null;
}
