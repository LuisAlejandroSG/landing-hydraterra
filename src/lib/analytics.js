/**
 * Helper liviano y seguro para registrar eventos de conversión en:
 * - Google Analytics 4 (window.gtag)
 * - Google Tag Manager (window.dataLayer)
 * - Meta Pixel (window.fbq)
 *
 * Es 100% seguro en SSR y no-op cuando no hay IDs de analítica configurados.
 */

export function trackEvent(eventName, params = {}) {
  if (typeof window === "undefined" || !eventName) return;

  try {
    if (typeof window.gtag === "function") {
      window.gtag("event", eventName, params);
    }

    if (Array.isArray(window.dataLayer)) {
      window.dataLayer.push({
        event: eventName,
        ...params,
      });
    }

    if (typeof window.fbq === "function") {
      if (eventName === "generate_lead") {
        window.fbq("track", "Lead", {
          content_name: params.form_source || "web_form",
        });
      } else if (eventName === "whatsapp_click") {
        window.fbq("track", "Contact", {
          content_name: "whatsapp",
        });
      }
    }
  } catch {
    // Nunca interrumpir la UX por bloqueadores de rastreadores
  }
}

export function trackPageView(url) {
  if (typeof window === "undefined") return;
  const gaId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;
  if (!gaId) return;

  try {
    if (typeof window.gtag === "function") {
      window.gtag("config", gaId, {
        page_path: url,
      });
    }
  } catch {
    // ignore
  }
}
