"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { companyInfo } from "@/data/landingData";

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
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: companyInfo.web3formsKey,
          subject: "Nueva consulta HydraTerra — Web Andes GreenTech",
          from_name: "Landing HydraTerra — Andes GreenTech",
          name: formData.name,
          email: formData.email,
          interest: "HydraTerra",
          message: formData.message,
        }),
      });
      const json = await res.json();
      if (res.ok && json.success) {
        setIsSubmitted(true);
        setFormData({ name: "", email: "", message: "" });
        form?.reset();
        setTimeout(() => setIsSubmitted(false), 6000);
      } else {
        setSubmitError(
          json.message || "No pudimos enviar tu mensaje. Intenta nuevamente o escríbenos por WhatsApp."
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
    <section id="contacto" className="pt-8 pb-14 px-4 sm:px-6 max-w-4xl mx-auto">
      <div className="border-t border-[#2C5E4F]/20 pt-10 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          {/* Left Column: Large Gold Serif Heading & Subtext */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="md:col-span-5 space-y-3"
          >
            <div className="inline-flex items-center gap-2 bg-[#58A646]/15 px-3 py-1 rounded-sm text-[#154726] text-xs font-bold">
              <span>Atención Técnica y Comercial</span>
            </div>

            <h2
              id="contacto-heading"
              className="text-4xl sm:text-5xl font-serif font-normal text-[#154726] tracking-wide"
            >
              Contáctanos
            </h2>

            <p className="text-sm text-[#2C5E4F] font-medium leading-relaxed">
              Déjanos tus datos y un especialista de nuestro equipo técnico te contactará a la brevedad para resolver tus dudas o coordinar tu pedido.
            </p>
          </motion.div>

          {/* Right Column: Accessible Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="md:col-span-7"
          >
            <form
              ref={formRef}
              onSubmit={handleSubmit}
              aria-labelledby="contacto-heading"
              className="space-y-4"
            >
              <div>
                <label
                  htmlFor="contact-name"
                  className="block text-xs sm:text-sm font-bold text-[#154726] mb-1"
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
                  className="contact-field-control w-full min-h-12 bg-[#154726] text-white placeholder-white/75 text-base font-medium px-4 py-3 rounded-sm border-2 border-transparent transition-colors"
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
                  className="block text-xs sm:text-sm font-bold text-[#154726] mb-1"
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
                  className="contact-field-control w-full min-h-12 bg-[#154726] text-white placeholder-white/75 text-base font-medium px-4 py-3 rounded-sm border-2 border-transparent transition-colors"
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
                  className="block text-xs sm:text-sm font-bold text-[#154726] mb-1"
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
                  className="contact-field-control w-full min-h-24 bg-[#154726] text-white placeholder-white/75 text-base font-medium px-4 py-3 rounded-sm border-2 border-transparent transition-colors resize-y"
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
                  className="bg-[#D4A843] hover:bg-[#C89D3C] text-[#154726] font-extrabold text-sm px-8 py-3 min-h-12 rounded-sm transition-colors cursor-pointer disabled:opacity-75 inline-flex items-center gap-2"
                >
                  <span>{isSubmitting ? "Enviando..." : "Enviar consulta"}</span>
                </button>

                <a
                  href={`${companyInfo.whatsappUrl}?text=${encodeURIComponent("Hola Andes GreenTech, quiero consultar por HydraTerra®.")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-[#58A646] hover:bg-[#478c37] text-white font-bold text-sm px-5 py-3 min-h-12 rounded-sm transition-colors inline-flex items-center gap-2"
                >
                  <span>WhatsApp Técnico</span>
                </a>

                <div role="status" aria-live="polite" className="min-h-6 w-full">
                  <AnimatePresence>
                    {isSubmitted && (
                      <motion.span
                        initial={{ opacity: 0, x: 10 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 10 }}
                        className="text-xs sm:text-sm font-bold text-[#154726] inline-flex items-center gap-1.5"
                      >
                        <span>¡Mensaje enviado con éxito! Te responderemos en menos de 24 horas hábiles.</span>
                      </motion.span>
                    )}
                    {submitError && (
                      <motion.span
                        initial={{ opacity: 0, x: 10 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 10 }}
                        className="text-xs sm:text-sm font-bold text-[#b3261e] inline-flex items-center gap-1.5"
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
