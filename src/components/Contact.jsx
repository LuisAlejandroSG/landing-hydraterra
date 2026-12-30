"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { companyInfo } from "@/data/landingData";
import { captureLeadInCrm, submitToWeb3Forms } from "@/lib/web3forms";
import RequestCallbackButton from "@/components/RequestCallbackButton";
import { FloatingCutout, SproutEyebrow } from "@/components/FloatingCutout";

export default function Contact() {
  const formRef = useRef(null);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [announcement, setAnnouncement] = useState("");
  const announceTimerRef = useRef(null);

  // Synchronize aria-invalid & aria-describedby with CSS :user-invalid (plus fallback where unsupported)
  useEffect(() => {
    const form = formRef.current;
    if (!form) return;

    const supportsUserInvalid =
      typeof CSS !== "undefined" &&
      typeof CSS.supports === "function" &&
      CSS.supports("selector(:user-invalid)");

    const dirtyState = new WeakMap();
    const flagged = new WeakSet();
    const announced = new WeakSet();

    const linkError = (el, shown) => {
      const errorId = el.dataset.error;
      if (!errorId) return;
      const ids = (el.getAttribute("aria-describedby") || "")
        .split(/\s+/)
        .filter((id) => id && id !== errorId);
      if (shown) ids.push(errorId);
      if (ids.length) el.setAttribute("aria-describedby", ids.join(" "));
      else el.removeAttribute("aria-describedby");
    };

    const announceFieldError = (el) => {
      const errorEl = document.getElementById(el.dataset.error);
      if (!errorEl) return;
      const labelText = el.labels?.[0]?.textContent?.replace(/\s+/g, " ").trim();
      const prefix = labelText ? `${labelText}: ` : "";
      const errorText = errorEl.textContent?.replace(/\s+/g, " ").trim() || "";
      clearTimeout(announceTimerRef.current);
      setAnnouncement("");
      announceTimerRef.current = setTimeout(() => {
        setAnnouncement(`${prefix}${errorText}`);
      }, 450);
    };

    const syncAria = (el, shouldAnnounce = false) => {
      if (!el?.matches?.("input, select, textarea")) return;
      const invalid = supportsUserInvalid
        ? el.matches(":user-invalid")
        : el.classList.contains("user-invalid-fallback");

      if (invalid) {
        if (shouldAnnounce && !announced.has(el)) {
          announceFieldError(el);
          announced.add(el);
        }
        el.setAttribute("aria-invalid", "true");
        linkError(el, true);
        flagged.add(el);
      } else if (flagged.has(el) || el.getAttribute("aria-invalid") !== "true") {
        el.setAttribute("aria-invalid", "false");
        linkError(el, false);
        flagged.delete(el);
        announced.delete(el);
      }
    };

    const updateFallback = (el, shouldAnnounce = false) => {
      const isValid = el.validity.valid;
      el.classList.toggle("user-invalid-fallback", !isValid);
      syncAria(el, shouldAnnounce);
    };

    // Start every field at aria-invalid="false" so Firefox/Safari don't announce empty required fields prematurely
    form.querySelectorAll("input, select, textarea").forEach((el) => {
      el.setAttribute("aria-invalid", "false");
    });

    const handleBlur = (e) => {
      const el = e.target;
      if (!el?.matches?.("input, select, textarea")) return;
      if (supportsUserInvalid) {
        syncAria(el, true);
      } else {
        const state = dirtyState.get(el) || { hasInteracted: false, hasBlurred: false };
        state.hasBlurred = true;
        dirtyState.set(el, state);
        if (state.hasInteracted) updateFallback(el, true);
      }
    };

    const handleInput = (e) => {
      const el = e.target;
      if (!el?.matches?.("input, select, textarea")) return;
      if (supportsUserInvalid) {
        if (el.hasAttribute("aria-invalid")) syncAria(el, false);
      } else {
        const state = dirtyState.get(el) || { hasInteracted: false, hasBlurred: false };
        state.hasInteracted = true;
        dirtyState.set(el, state);
        if (state.hasBlurred) updateFallback(el, false);
      }
    };

    const handleInvalid = (e) => {
      const el = e.target;
      if (!el?.matches?.("input, select, textarea")) return;
      announced.add(el);
      if (supportsUserInvalid) {
        syncAria(el, false);
      } else {
        dirtyState.set(el, { hasInteracted: true, hasBlurred: true });
        updateFallback(el, false);
      }
    };

    const handleReset = () => {
      setTimeout(() => {
        form.querySelectorAll("input, select, textarea").forEach((el) => {
          dirtyState.delete(el);
          el.classList.remove("user-invalid-fallback");
          syncAria(el, false);
        });
      });
    };

    form.addEventListener("blur", handleBlur, true);
    form.addEventListener("input", handleInput);
    form.addEventListener("invalid", handleInvalid, true);
    form.addEventListener("reset", handleReset, true);

    return () => {
      clearTimeout(announceTimerRef.current);
      form.removeEventListener("blur", handleBlur, true);
      form.removeEventListener("input", handleInput);
      form.removeEventListener("invalid", handleInvalid, true);
      form.removeEventListener("reset", handleReset, true);
    };
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const form = formRef.current;
    if (form && !form.checkValidity()) {
      const firstInvalid = form.querySelector(":invalid");
      firstInvalid?.focus();
      return;
    }

    setIsSubmitting(true);
    setSubmitError("");
    try {
      const botcheck = Boolean(form?.elements?.namedItem("botcheck")?.checked);
      const res = await submitToWeb3Forms({
        subject: "Nueva consulta HydraTerra — Web Andes GreenTech",
        from_name: "Landing HydraTerra — Andes GreenTech",
        name: formData.name,
        email: formData.email,
        interest: "HydraTerra",
        message: formData.message,
        botcheck,
      });
      if (res.ok) {
        if (!botcheck) {
          captureLeadInCrm({
            name: formData.name,
            email: formData.email,
            notes: `[Formulario /hydraterra] ${formData.message}`,
          }).catch(() => {});
        }
        setIsSubmitted(true);
        setFormData({ name: "", email: "", message: "" });
        form?.reset();
        setTimeout(() => setIsSubmitted(false), 6000);
      } else {
        setSubmitError(
          res.message || "No pudimos enviar tu mensaje. Intenta nuevamente o escríbenos por WhatsApp."
        );
      }
    } catch {
      setSubmitError(
        "Error de conexión al enviar. Puedes escribirnos directo por WhatsApp Técnico."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="contacto"
      className="relative py-20 px-4 sm:px-6 lg:px-8 bg-[#F7F9F7] border-t border-[#DDE5DF] overflow-clip"
    >
      <FloatingCutout
        src="/media/cutouts/cutout-cuchara-granulos.webp"
        parallax="down"
        width={260}
        height={210}
        className="hidden md:block absolute top-4 right-6 w-48 lg:w-56 z-10"
      />
      <div className="relative z-10 max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-center">
          {/* Left Column: Heading & Cutout */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="md:col-span-5 space-y-4"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#1F6332]">
              Asesoría directa
            </p>
            <h2
              id="contacto-heading"
              className="font-display text-3xl sm:text-4xl font-bold text-[#111F17]"
            >
              Contáctanos
            </h2>

            <p className="text-base text-[#425247] leading-relaxed">
              Déjanos tus datos y un especialista de nuestro equipo técnico te contactará en menos de 24 horas hábiles para resolver dudas o coordinar tu pedido.
            </p>

            <div className="pt-2 flex flex-col items-center md:items-start">
              <img
                src="/media/cutouts/cutout-mujer-doypack.webp"
                alt="Especialista sosteniendo el envase real de HydraTerra 250 g"
                width={380}
                height={420}
                loading="lazy"
                className="relative z-10 w-60 sm:w-72 h-auto object-contain drop-shadow-[0_16px_26px_rgba(0,0,0,0.14)]"
              />
              <img
                src="/media/cutouts/grass-strip.webp"
                alt=""
                aria-hidden="true"
                width={420}
                height={90}
                loading="lazy"
                className="relative z-20 w-72 sm:w-80 h-10 object-cover object-top -mt-5 pointer-events-none select-none"
              />
            </div>
          </motion.div>

          {/* Right Column: Accessible Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="md:col-span-7 bg-white p-6 sm:p-8 rounded-lg border border-[#DDE5DF] shadow-sm"
          >
            <form
              ref={formRef}
              onSubmit={handleSubmit}
              aria-labelledby="contacto-heading"
              className="space-y-4"
            >
              <input
                type="checkbox"
                name="botcheck"
                tabIndex={-1}
                aria-hidden="true"
                className="hidden"
              />
              <div>
                <label
                  htmlFor="contact-name"
                  className="block text-xs font-semibold text-[#2F742C] mb-1.5"
                >
                  Nombre y Apellido <span aria-hidden="true">*</span>
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  required
                  autoComplete="name"
                  enterKeyHint="next"
                  data-error="contact-name-error"
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  placeholder="Ej. María González"
                  className="contact-field-control w-full min-h-12 bg-[#F7F9F7] border border-[#CFD9D2] text-[#111F17] placeholder-[#6B7D72] text-sm font-medium px-4 py-3 rounded-md focus:bg-white focus:border-[#1F6332] transition-colors"
                />
                <p
                  id="contact-name-error"
                  className="contact-error-msg items-center gap-1.5 text-xs font-semibold text-[#b3261e] mt-1"
                >
                  <span role="img" aria-label="Error">
                    ⚠
                  </span>
                  <span>Ingresa tu nombre y apellido para poder contactarte.</span>
                </p>
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="block text-xs font-semibold text-[#2F742C] mb-1.5"
                >
                  Correo electrónico <span aria-hidden="true">*</span>
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  autoCorrect="off"
                  autoCapitalize="none"
                  spellCheck={false}
                  enterKeyHint="next"
                  data-error="contact-email-error"
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                  placeholder="ejemplo@correo.cl"
                  className="contact-field-control w-full min-h-12 bg-[#F7F9F7] border border-[#CFD9D2] text-[#111F17] placeholder-[#6B7D72] text-sm font-medium px-4 py-3 rounded-md focus:bg-white focus:border-[#1F6332] transition-colors"
                />
                <p
                  id="contact-email-error"
                  className="contact-error-msg items-center gap-1.5 text-xs font-semibold text-[#b3261e] mt-1"
                >
                  <span role="img" aria-label="Error">
                    ⚠
                  </span>
                  <span>
                    Ingresa un correo válido en el formato nombre@dominio.cl.
                  </span>
                </p>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-semibold text-[#2F742C] mb-1.5"
                >
                  Mensaje / Tipo de cultivo o consulta <span aria-hidden="true">*</span>
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={3}
                  required
                  enterKeyHint="send"
                  data-error="contact-message-error"
                  value={formData.message}
                  onChange={(e) =>
                    setFormData({ ...formData, message: e.target.value })
                  }
                  placeholder="Cuéntanos sobre tu cultivo, hectáreas o consulta"
                  className="contact-field-control w-full min-h-24 bg-[#F7F9F7] border border-[#CFD9D2] text-[#111F17] placeholder-[#6B7D72] text-sm font-medium px-4 py-3 rounded-md focus:bg-white focus:border-[#1F6332] transition-colors resize-y"
                />
                <p
                  id="contact-message-error"
                  className="contact-error-msg items-center gap-1.5 text-xs font-semibold text-[#b3261e] mt-1"
                >
                  <span role="img" aria-label="Error">
                    ⚠
                  </span>
                  <span>Cuéntanos brevemente tu consulta antes de enviar.</span>
                </p>
              </div>

              <div className="pt-1.5 flex flex-wrap items-center gap-3">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="btn-brand-gradient text-white font-semibold text-sm px-7 py-3 min-h-11 rounded-md cursor-pointer disabled:opacity-75 inline-flex items-center gap-2 shadow-sm"
                >
                  <span>{isSubmitting ? "Enviando..." : "Enviar consulta"}</span>
                </button>

                <RequestCallbackButton source="Landing HydraTerra" variant="light" />

                <a
                  href={`${companyInfo.whatsappUrl}?text=${encodeURIComponent("Hola Andes GreenTech, quiero consultar por HydraTerra®.")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm font-semibold text-[#1F6332] hover:text-[#2F742C] hover:underline px-2 py-2 transition-colors inline-flex items-center gap-1"
                >
                  <span>WhatsApp Técnico →</span>
                </a>

                <div role="status" aria-live="polite" className="min-h-6 w-full">
                  <AnimatePresence>
                    {isSubmitted && (
                      <motion.span
                        initial={{ opacity: 0, x: 10 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 10 }}
                        className="text-sm font-semibold text-[#1F6332] inline-flex items-center gap-1.5"
                      >
                        <span>¡Mensaje enviado con éxito! Te responderemos en menos de 24 horas hábiles.</span>
                      </motion.span>
                    )}
                    {submitError && (
                      <motion.span
                        initial={{ opacity: 0, x: 10 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 10 }}
                        className="text-sm font-semibold text-[#b3261e] inline-flex items-center gap-1.5"
                      >
                        <span>{submitError}</span>
                      </motion.span>
                    )}
                  </AnimatePresence>
                </div>
              </div>

              {/* Single polite live region for field validation error announcements */}
              <div aria-live="polite" className="visually-hidden">
                {announcement}
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
