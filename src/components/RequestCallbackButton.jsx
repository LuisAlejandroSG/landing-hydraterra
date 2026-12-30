"use client";

import { useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { PhoneCall, X, CheckCircle2 } from "lucide-react";
import { captureLeadInCrm, submitToWeb3Forms } from "@/lib/web3forms";

/**
 * Botón + modal nativo <dialog> "Quiero que me contacten".
 * Envía en paralelo a Web3Forms (notificación inmediata al correo) y al CRM de Andes GreenTech.
 */
export default function RequestCallbackButton({
  source = "Sitio Web",
  variant = "light",
  className = "",
}) {
  const dialogRef = useRef(null);
  const nameInputRef = useRef(null);
  const titleId = useId();
  const nameId = useId();
  const phoneId = useId();
  const emailId = useId();
  const noteId = useId();

  const [isOpen, setIsOpen] = useState(false);
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    note: "",
    consentAccepted: false,
    botcheck: false,
  });
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState("idle"); // idle | ok | error
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    if (!isOpen) return;
    const dialog = dialogRef.current;
    if (!dialog) return;

    const onClose = () => setIsOpen(false);
    dialog.addEventListener("close", onClose);

    if (!dialog.open) {
      dialog.showModal();
    }
    const timer = setTimeout(() => nameInputRef.current?.focus(), 60);

    return () => {
      clearTimeout(timer);
      dialog.removeEventListener("close", onClose);
      if (dialog.open) {
        dialog.close();
      }
    };
  }, [isOpen]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (!form.consentAccepted) return;
    if (!form.phone.trim() && !form.email.trim()) {
      setErrorMsg("Indica al menos un teléfono/WhatsApp o un correo para contactarte.");
      return;
    }

    setSubmitting(true);
    setErrorMsg("");
    setStatus("idle");

    try {
      const noteText =
        form.note.trim() ||
        `El usuario solicitó contacto directo desde: ${source}`;

      const [w3Result, crmResult] = await Promise.allSettled([
        submitToWeb3Forms({
          subject: `Quiero que me contacten (${source}) — Andes GreenTech`,
          from_name: "Quiero que me contacten — Andes GreenTech",
          source,
          name: form.name.trim(),
          phone: form.phone.trim() || "No indicado",
          email: form.email.trim() || "contacto@andesgreentech.cl",
          message: noteText,
          consent_ley_21719: "Aceptado",
          botcheck: form.botcheck,
        }),
        form.botcheck
          ? Promise.resolve({ ok: true })
          : captureLeadInCrm({
              name: form.name,
              email: form.email,
              phone: form.phone,
              notes: `[Quiero que me contacten · ${source}] ${noteText}`,
            }),
      ]);

      const w3Ok = w3Result.status === "fulfilled" && w3Result.value?.ok;
      const crmOk = crmResult.status === "fulfilled" && crmResult.value?.ok;

      if (w3Ok || crmOk) {
        setStatus("ok");
        setForm({
          name: "",
          phone: "",
          email: "",
          note: "",
          consentAccepted: false,
          botcheck: false,
        });
      } else {
        setStatus("error");
        setErrorMsg(
          "No pudimos registrar tu solicitud en este momento. Intenta nuevamente o escríbenos por WhatsApp."
        );
      }
    } catch {
      setStatus("error");
      setErrorMsg("Error de conexión. Intenta nuevamente en unos segundos.");
    } finally {
      setSubmitting(false);
    }
  };

  const buttonClasses =
    variant === "dark"
      ? "inline-flex items-center justify-center gap-2 border border-white/30 hover:border-[#D2F8C6] bg-white/8 hover:bg-[#1F6332] text-white font-semibold text-sm px-5 py-3 min-h-12 rounded-md transition-colors cursor-pointer"
      : "inline-flex items-center justify-center gap-2 border border-[#1F6332] text-[#1F6332] hover:bg-[#EAF4EC] hover:text-[#2F742C] font-semibold text-sm px-5 py-3 min-h-11 rounded-md transition-colors cursor-pointer";

  return (
    <>
      <button
        type="button"
        onClick={() => {
          setStatus("idle");
          setErrorMsg("");
          setIsOpen(true);
        }}
        className={`${buttonClasses} ${className}`}
      >
        <PhoneCall className="w-4 h-4 shrink-0" aria-hidden="true" />
        <span>Quiero que me contacten</span>
      </button>

      {isOpen &&
        createPortal(
          <dialog
            ref={dialogRef}
            aria-labelledby={titleId}
            closedby="any"
            onClick={(e) => {
              if (e.target === dialogRef.current) setIsOpen(false);
            }}
            className="hydra-dialog w-[calc(100%-2rem)] max-w-md rounded-lg border border-[#DDE5DF] bg-white p-0 text-left text-[#111F17] shadow-2xl overflow-hidden"
          >
            <div className="bg-[#2F742C] text-white px-5 py-4 flex items-center justify-between gap-3">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#D2F8C6]">
                  Andes GreenTech
                </p>
                <h2 id={titleId} className="font-display text-lg font-bold text-white">
                  Quiero que me contacten
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label="Cerrar ventana"
                className="w-9 h-9 rounded-md bg-white/10 hover:bg-white/20 text-white flex items-center justify-center cursor-pointer shrink-0 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-5 sm:p-6">
              {status === "ok" ? (
                <div role="status" className="space-y-4 py-3 text-center">
                  <CheckCircle2 className="w-10 h-10 text-[#1F6332] mx-auto" aria-hidden="true" />
                  <div className="space-y-1">
                    <p className="font-display font-bold text-lg text-[#111F17]">
                      ¡Solicitud enviada!
                    </p>
                    <p className="text-sm text-[#425247] leading-relaxed">
                      Recibimos tus datos. Un especialista de Andes GreenTech se pondrá en contacto contigo a la brevedad.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setIsOpen(false)}
                    className="inline-flex items-center justify-center btn-brand-gradient text-white font-semibold text-sm px-6 py-3 rounded-md cursor-pointer"
                  >
                    Cerrar
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <p className="text-sm text-[#425247] leading-relaxed">
                    Déjanos tus datos y nuestro equipo técnico o comercial te llamará o escribirá por WhatsApp o correo.
                  </p>

                  {/* Honeypot anti-spam Web3Forms */}
                  <input
                    type="checkbox"
                    name="botcheck"
                    tabIndex={-1}
                    aria-hidden="true"
                    checked={form.botcheck}
                    onChange={(e) => setForm({ ...form, botcheck: e.target.checked })}
                    className="hidden"
                  />

                  <div className="space-y-1">
                    <label htmlFor={nameId} className="block text-xs font-semibold text-[#2F742C]">
                      Tu nombre <span aria-hidden="true">*</span>
                    </label>
                    <input
                      ref={nameInputRef}
                      id={nameId}
                      name="name"
                      type="text"
                      required
                      minLength={2}
                      autoComplete="name"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="Ej. María González"
                      className="w-full min-h-11 px-3.5 py-2.5 rounded-md border border-[#CFD9D2] bg-[#F7F9F7] focus:bg-white focus:border-[#1F6332] text-sm text-[#111F17]"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="space-y-1">
                      <label htmlFor={phoneId} className="block text-xs font-semibold text-[#2F742C]">
                        Teléfono / WhatsApp
                      </label>
                      <input
                        id={phoneId}
                        name="phone"
                        type="tel"
                        autoComplete="tel"
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        placeholder="+56 9 1234 5678"
                        className="w-full min-h-11 px-3.5 py-2.5 rounded-md border border-[#CFD9D2] bg-[#F7F9F7] focus:bg-white focus:border-[#1F6332] text-sm text-[#111F17]"
                      />
                    </div>
                    <div className="space-y-1">
                      <label htmlFor={emailId} className="block text-xs font-semibold text-[#2F742C]">
                        Correo electrónico
                      </label>
                      <input
                        id={emailId}
                        name="email"
                        type="email"
                        autoComplete="email"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        placeholder="nombre@empresa.cl"
                        className="w-full min-h-11 px-3.5 py-2.5 rounded-md border border-[#CFD9D2] bg-[#F7F9F7] focus:bg-white focus:border-[#1F6332] text-sm text-[#111F17]"
                      />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label htmlFor={noteId} className="block text-xs font-semibold text-[#2F742C]">
                      ¿Sobre qué tema quieres que te contactemos? <span className="font-normal text-[#54655A]">(opcional)</span>
                    </label>
                    <input
                      id={noteId}
                      name="note"
                      type="text"
                      value={form.note}
                      onChange={(e) => setForm({ ...form, note: e.target.value })}
                      placeholder="Ej. Cotización HydraTerra 250 g / BioShield / Vivero"
                      className="w-full min-h-11 px-3.5 py-2.5 rounded-md border border-[#CFD9D2] bg-[#F7F9F7] focus:bg-white focus:border-[#1F6332] text-sm text-[#111F17]"
                    />
                  </div>

                  <label className="flex items-start gap-2.5 text-xs text-[#34443A] leading-snug cursor-pointer">
                    <input
                      type="checkbox"
                      required
                      checked={form.consentAccepted}
                      onChange={(e) => setForm({ ...form, consentAccepted: e.target.checked })}
                      className="mt-0.5 accent-[#1F6332]"
                    />
                    <span>
                      Autorizo a Andes GreenTech SpA a contactarme para responder mi consulta (Ley 21.719).
                    </span>
                  </label>

                  {errorMsg && (
                    <p role="alert" className="text-xs font-semibold text-[#b3261e]">
                      {errorMsg}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full min-h-12 btn-brand-gradient disabled:opacity-60 text-white font-semibold text-sm rounded-md cursor-pointer"
                  >
                    {submitting ? "Enviando solicitud..." : "Solicitar que me contacten"}
                  </button>
                </form>
              )}
            </div>
          </dialog>,
          document.body
        )}
    </>
  );
}
