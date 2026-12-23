import { companyInfo } from "@/data/landingData";
import { trackEvent } from "@/lib/analytics";

export const BOT_API_URL = (
  process.env.NEXT_PUBLIC_BOT_API_URL ||
  (process.env.NODE_ENV === "production"
    ? "https://andes-bot-platform.onrender.com"
    : "http://localhost:4000")
).replace(/\/$/, "");

export const BOT_TENANT_SLUG =
  process.env.NEXT_PUBLIC_BOT_TENANT_SLUG || "andes-greentech";

/**
 * Envía un formulario a Web3Forms con timeout y protección anti-spam (botcheck).
 */
export async function submitToWeb3Forms(payload = {}) {
  if (payload.botcheck) {
    return { ok: true, spamFiltered: true };
  }

  const res = await fetch("https://api.web3forms.com/submit", {
    method: "POST",
    signal: AbortSignal.timeout(15000),
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify({
      access_key: companyInfo.web3formsKey,
      from_name: payload.from_name || "Web Andes GreenTech",
      botcheck: "",
      ...payload,
    }),
  });

  const data = await res.json().catch(() => ({}));
  if (res.ok && data.success) {
    trackEvent("generate_lead", {
      form_source: payload.source || payload.subject || "web_form",
    });
    return { ok: true, data };
  }
  return {
    ok: false,
    message:
      data.message ||
      "No pudimos enviar tu solicitud. Intenta nuevamente o escríbenos por WhatsApp.",
  };
}

/**
 * Envía copia del contacto/lead al CRM de la plataforma Andes Bot Platform.
 */
export async function captureLeadInCrm({
  name,
  email,
  phone,
  notes,
  channel = "web",
}) {
  const res = await fetch(`${BOT_API_URL}/api/v1/public/leads/capture`, {
    method: "POST",
    signal: AbortSignal.timeout(12000),
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      tenantSlug: BOT_TENANT_SLUG,
      channel,
      name: name?.trim() || undefined,
      email: email?.trim() || undefined,
      phone: phone?.trim() || undefined,
      consentAccepted: true,
      notes: notes?.trim() || "Solicitud de contacto desde web Andes GreenTech",
    }),
  });
  return { ok: res.ok };
}
