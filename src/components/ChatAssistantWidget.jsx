"use client";

import { useCallback, useEffect, useId, useRef, useState } from "react";
import {
  MessageSquare,
  SendHorizontal,
  X,
  ExternalLink,
  Maximize2,
  PhoneCall,
  RotateCcw,
} from "lucide-react";
import { companyInfo } from "@/data/landingData";
import {
  BOT_API_URL,
  BOT_TENANT_SLUG,
  captureLeadInCrm,
  submitToWeb3Forms,
} from "@/lib/web3forms";
import { trackEvent } from "@/lib/analytics";
import AssistantMessage from "@/components/AssistantMessage";

const STORAGE_SESSION_KEY = "andes_chat_session_id_v1";

const QUICK_PROMPTS = [
  "¿Cuál es la dosis para maceteros?",
  "Diferencia entre HydraTerra® y BioShield",
  "¿Qué respaldo ambiental (ISO 20200 / OECD 208) tiene HydraTerra®?",
  "Quiero cotizar para mi cultivo o vivero",
];

const INITIAL_WELCOME_MESSAGE = {
  id: "welcome-msg",
  role: "assistant",
  text: "¡Hola! Soy el asistente virtual de **Andes GreenTech**.\n\nPuedo ayudarte con información oficial sobre:\n- **HydraTerra®** y **HydraTerra® BioShield**\n- Dosis y pasos de aplicación para tus plantas o cultivos\n- Cotizaciones y contacto con nuestro equipo\n\n¿Qué estás cultivando o qué te gustaría saber?",
  sources: [],
};

function getOrCreateSessionId() {
  if (typeof window === "undefined") return "web_ssr";
  try {
    const existing = window.localStorage.getItem(STORAGE_SESSION_KEY);
    if (existing && existing.length >= 8) return existing;
    const generated = `web_${Date.now().toString(36)}_${Math.random()
      .toString(36)
      .slice(2, 10)}`;
    window.localStorage.setItem(STORAGE_SESSION_KEY, generated);
    return generated;
  } catch {
    return `web_${Date.now().toString(36)}`;
  }
}

export default function ChatAssistantWidget() {
  const dialogRef = useRef(null);
  const inputRef = useRef(null);
  const messagesEndRef = useRef(null);
  const warmedUpRef = useRef(false);

  const titleId = useId();
  const inputId = useId();

  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([INITIAL_WELCOME_MESSAGE]);
  const [inputValue, setInputValue] = useState("");
  const [calculatorContext, setCalculatorContext] = useState("");
  const [isSending, setIsSending] = useState(false);
  const [isWakingUp, setIsWakingUp] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [lastFailedPrompt, setLastFailedPrompt] = useState("");

  // Mini formulario voluntario de contacto/lead con consentimiento Ley 21.719
  const [showLeadForm, setShowLeadForm] = useState(false);
  const [leadData, setLeadData] = useState({
    name: "",
    email: "",
    phone: "",
    consentAccepted: false,
    botcheck: false,
  });
  const [leadSubmitting, setLeadSubmitting] = useState(false);
  const [leadFeedback, setLeadFeedback] = useState("");

  const warmUpApi = useCallback(() => {
    if (warmedUpRef.current || typeof window === "undefined") return;
    warmedUpRef.current = true;
    fetch(`${BOT_API_URL}/health`, { method: "GET", mode: "cors" }).catch(() => {
      warmedUpRef.current = false;
    });
  }, []);

  const openChat = useCallback(
    (options = {}) => {
      warmUpApi();
      setIsOpen(true);
      trackEvent("open_technical_chat", {
        source: options.calculatorContext ? "calculator" : "floating_launcher",
      });
      if (options.calculatorContext) {
        setCalculatorContext(options.calculatorContext);
      }
      if (options.prefill) {
        setInputValue(options.prefill);
      }
    },
    [warmUpApi]
  );

  const closeChat = useCallback(() => {
    setIsOpen(false);
  }, []);

  // Sincroniza estado abierto con <dialog>.show() no-modal (permite seguir interactuando con la página)
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen) {
      if (!dialog.open) {
        dialog.show();
      }
      const focusTimer = setTimeout(() => {
        inputRef.current?.focus();
      }, 60);
      return () => clearTimeout(focusTimer);
    } else if (dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  // Cierre con Escape cuando el foco está dentro del panel no-modal
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  // Puente global para triggers contextuales (HydraRoiCalculator, FaqAccordion, etc.)
  useEffect(() => {
    if (typeof window === "undefined") return;

    const handleCustomOpen = (event) => {
      openChat(event.detail || {});
    };

    window.AndesChat = {
      open: openChat,
      close: closeChat,
    };
    window.addEventListener("andes-chat:open", handleCustomOpen);

    return () => {
      window.removeEventListener("andes-chat:open", handleCustomOpen);
    };
  }, [openChat, closeChat]);

  // Desplazamiento suave al último mensaje
  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
    }
  }, [messages, isSending, isOpen]);

  const sendMessage = useCallback(
    async (rawText) => {
      const text = rawText.trim();
      if (!text || isSending) return;

      const userMsg = {
        id: `u_${Date.now()}`,
        role: "user",
        text,
        sources: [],
      };

      setMessages((prev) => [...prev, userMsg]);
      trackEvent("chat_message_sent", { channel: "web_widget" });
      setInputValue("");
      setErrorMsg("");
      setLastFailedPrompt("");
      setIsSending(true);
      setIsWakingUp(false);

      // Aviso amigable si Render Free está despertando tras inactividad (>3.5 s)
      const coldStartTimer = setTimeout(() => {
        setIsWakingUp(true);
      }, 3500);

      try {
        const sessionId = getOrCreateSessionId();
        const response = await fetch(`${BOT_API_URL}/api/v1/chat/messages`, {
          method: "POST",
          signal: AbortSignal.timeout(25000),
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            tenantSlug: BOT_TENANT_SLUG,
            sessionId,
            message: text,
            pageUrl: typeof window !== "undefined" ? window.location.href : undefined,
            calculatorContext: calculatorContext || undefined,
          }),
        });

        if (!response.ok) {
          throw new Error(`HTTP ${response.status}`);
        }

        const data = await response.json();
        const assistantMsg = {
          id: `a_${Date.now()}`,
          role: "assistant",
          text:
            data.answerText ||
            "No pude procesar la respuesta en este momento. Puedes escribirnos a contacto@andesgreentech.cl.",
          sources: Array.isArray(data.sources) ? data.sources : [],
          needsHumanHandoff: Boolean(data.needsHumanHandoff),
        };

        setMessages((prev) => [...prev, assistantMsg]);
        if (calculatorContext) {
          setCalculatorContext("");
        }
      } catch {
        setErrorMsg(
          "No pudimos conectar con el servidor del asistente en este momento. Puedes reintentar o continuar directo por WhatsApp."
        );
        setLastFailedPrompt(text);
      } finally {
        clearTimeout(coldStartTimer);
        setIsSending(false);
        setIsWakingUp(false);
      }
    },
    [isSending, calculatorContext]
  );

  const handleFormSubmit = (e) => {
    e.preventDefault();
    sendMessage(inputValue);
  };

  const handleLeadSubmit = async (e) => {
    e.preventDefault();
    if (!leadData.consentAccepted) return;
    if (!leadData.email.trim() && !leadData.phone.trim()) {
      setLeadFeedback("Indica al menos un correo o WhatsApp para poder contactarte.");
      return;
    }
    setLeadSubmitting(true);
    setLeadFeedback("");
    try {
      const lastUserQuestion = [...messages]
        .reverse()
        .find((m) => m.role === "user")?.text;

      const notesText = lastUserQuestion
        ? `Consulta desde chat web: ${lastUserQuestion}`
        : "Solicitud 'Quiero que me contacten' desde chat web";

      const [w3Result, crmResult] = await Promise.allSettled([
        submitToWeb3Forms({
          subject: "Quiero que me contacten (Chat Técnico) — Andes GreenTech",
          from_name: "Chat Técnico — Andes GreenTech",
          name: leadData.name.trim(),
          email: leadData.email.trim() || "contacto@andesgreentech.cl",
          phone: leadData.phone.trim() || "No indicado",
          message: notesText,
          consent_ley_21719: "Aceptado",
          botcheck: leadData.botcheck,
        }),
        leadData.botcheck
          ? Promise.resolve({ ok: true })
          : captureLeadInCrm({
              name: leadData.name,
              email: leadData.email,
              phone: leadData.phone,
              notes: notesText,
            }),
      ]);

      const w3Ok = w3Result.status === "fulfilled" && w3Result.value?.ok;
      const crmOk = crmResult.status === "fulfilled" && crmResult.value?.ok;

      if (!w3Ok && !crmOk) throw new Error("Error guardando datos");

      setLeadFeedback(
        "¡Listo! Registramos tus datos con tu consentimiento. Un especialista de Andes GreenTech te contactará."
      );
      setLeadData({
        name: "",
        email: "",
        phone: "",
        consentAccepted: false,
        botcheck: false,
      });
      setTimeout(() => setShowLeadForm(false), 2600);
    } catch {
      setLeadFeedback(
        "No pudimos guardar tus datos ahora. Puedes escribirnos directamente por WhatsApp o en /contacto."
      );
    } finally {
      setLeadSubmitting(false);
    }
  };

  const lastUserPrompt =
    [...messages].reverse().find((m) => m.role === "user")?.text ||
    "Hola Andes GreenTech, me gustaría recibir asesoría técnica sobre HydraTerra®.";

  const whatsappHandoffHref = `${companyInfo.whatsappUrl}?text=${encodeURIComponent(
    `Hola Andes GreenTech, vengo del asistente web con esta consulta:\n"${lastUserPrompt}"`
  )}`;

  return (
    <div className="fixed bottom-14 right-5 z-40 flex flex-col items-end gap-2.5">
      {/* Panel de chat no-modal usando <dialog> nativo (modern-web-guidance `dialog` Rule 2) */}
      <dialog
        ref={dialogRef}
        aria-labelledby={titleId}
        className="andes-chat-dialog fixed bottom-28 right-4 sm:right-5 z-50 w-[calc(100vw-2rem)] sm:w-[395px] max-h-[min(76vh,600px)] rounded-md bg-white border border-neutral-300 shadow-[0_20px_50px_rgba(14,22,16,0.26)] overflow-hidden"
      >
        {/* Header del asistente */}
        <header className="bg-gradient-to-r from-[#3D8E3C] via-[#247D54] to-[#165B8C] text-white px-4 py-3.5 flex items-center justify-between gap-2 shrink-0">
          <div className="min-w-0">
            <h2
              id={titleId}
              className="font-display text-sm sm:text-[15px] font-bold text-white leading-tight truncate"
            >
              Asistente Técnico
            </h2>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            <a
              href={companyInfo.chatAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              title="Abrir chat completo en otra pantalla (chat.andesgreentech.cl)"
              aria-label="Abrir chat completo en otra pantalla"
              className="inline-flex items-center gap-1 h-8 px-2.5 rounded bg-white/10 hover:bg-[#5BAE38] text-white text-[11px] font-semibold transition-colors"
            >
              <Maximize2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span className="hidden sm:inline">Otra pantalla</span>
            </a>

            <button
              type="button"
              onClick={closeChat}
              aria-label="Cerrar asistente técnico"
              className="w-8 h-8 rounded bg-white/10 hover:bg-white/20 text-white flex items-center justify-center shrink-0 transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </header>

        {/* Barra de acceso rápido a pantalla completa / WhatsApp / Quiero que me contacten */}
        <div className="bg-[#F5F6F5] border-b border-neutral-200 px-3.5 py-2 flex flex-wrap items-center justify-between gap-2 text-[11px] shrink-0">
          <a
            href={companyInfo.chatAppUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 font-semibold text-neutral-800 hover:text-[#3B7D20] transition-colors"
          >
            <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>Abrir chat completo</span>
          </a>
          <a
            href={whatsappHandoffHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 font-semibold text-neutral-800 hover:text-[#3B7D20] transition-colors"
          >
            <span>WhatsApp</span>
          </a>
          <button
            type="button"
            onClick={() => {
              setShowLeadForm((prev) => !prev);
              setLeadFeedback("");
            }}
            className="inline-flex items-center gap-1 font-bold text-[#2F6B18] hover:underline cursor-pointer"
          >
            <PhoneCall className="w-3 h-3 shrink-0" aria-hidden="true" />
            <span>{showLeadForm ? "Volver al chat" : "Quiero que me contacten"}</span>
          </button>
        </div>

        {/* Formulario compacto opcional "Quiero que me contacten" (Web3Forms + CRM, Ley 21.719) */}
        {showLeadForm && (
          <form
            onSubmit={handleLeadSubmit}
            className="p-4 bg-[#F9FAF9] border-b border-neutral-200 space-y-2.5 text-xs shrink-0"
          >
            <input
              type="checkbox"
              name="botcheck"
              tabIndex={-1}
              aria-hidden="true"
              checked={leadData.botcheck}
              onChange={(e) => setLeadData({ ...leadData, botcheck: e.target.checked })}
              className="hidden"
            />
            <p className="font-bold text-[#181D1A]">
              Quiero que me contacten — déjanos tus datos:
            </p>
            <input
              type="text"
              required
              minLength={2}
              placeholder="Tu nombre *"
              value={leadData.name}
              onChange={(e) => setLeadData({ ...leadData, name: e.target.value })}
              className="w-full px-3 py-2 rounded border border-neutral-300 focus:border-[#5BAE38] bg-white text-[#181D1A] text-xs"
            />
            <div className="grid grid-cols-2 gap-2">
              <input
                type="email"
                placeholder="Correo electrónico"
                value={leadData.email}
                onChange={(e) => setLeadData({ ...leadData, email: e.target.value })}
                className="w-full px-3 py-2 rounded border border-neutral-300 focus:border-[#5BAE38] bg-white text-[#181D1A] text-xs"
              />
              <input
                type="tel"
                placeholder="WhatsApp (+56 9...)"
                value={leadData.phone}
                onChange={(e) => setLeadData({ ...leadData, phone: e.target.value })}
                className="w-full px-3 py-2 rounded border border-neutral-300 focus:border-[#5BAE38] bg-white text-[#181D1A] text-xs"
              />
            </div>
            <label className="flex items-start gap-2 text-[11px] text-neutral-700 leading-snug cursor-pointer">
              <input
                type="checkbox"
                required
                checked={leadData.consentAccepted}
                onChange={(e) =>
                  setLeadData({ ...leadData, consentAccepted: e.target.checked })
                }
                className="mt-0.5 accent-[#5BAE38]"
              />
              <span>
                Autorizo a Andes GreenTech SpA a contactarme para responder mi consulta (Ley 21.719).
              </span>
            </label>
            {leadFeedback && (
              <p role="status" className="text-[11px] font-semibold text-[#2F6B18]">
                {leadFeedback}
              </p>
            )}
            <button
              type="submit"
              disabled={leadSubmitting}
              className="w-full bg-[#5BAE38] hover:bg-[#4B972C] text-white font-bold py-2.5 rounded transition-colors cursor-pointer disabled:opacity-60"
            >
              {leadSubmitting ? "Enviando..." : "Solicitar contacto técnico"}
            </button>
          </form>
        )}

        {/* Historial de mensajes con región aria-live accesible */}
        <div
          role="log"
          aria-live="polite"
          aria-relevant="additions"
          className="flex-1 overflow-y-auto px-3.5 py-3.5 space-y-3 bg-[#F7F8F7] min-h-[240px]"
        >
          {messages.map((msg) => {
            const isUser = msg.role === "user";
            return (
              <div
                key={msg.id}
                className={`flex flex-col ${isUser ? "items-end" : "items-start"}`}
              >
                <div
                  className={`max-w-[88%] rounded-md px-3.5 py-2.5 text-xs sm:text-[13px] leading-relaxed shadow-xs ${
                    isUser
                      ? "whitespace-pre-line bg-[#26733A] text-white"
                      : "bg-white text-[#181D1A] border border-neutral-200"
                  }`}
                >
                  {isUser ? msg.text : <AssistantMessage text={msg.text} compact />}
                </div>

                {/* Citas verificadas en texto */}
                {!isUser && msg.sources && msg.sources.length > 0 && (
                  <div className="mt-1.5 max-w-[90%] space-y-1">
                    {msg.sources.map((src) => (
                      <a
                        key={`${msg.id}_${src.chunkId}`}
                        href={src.officialUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1.5 text-[11px] text-[#181D1A] bg-white hover:bg-[#F2F6F1] border border-neutral-200 hover:border-[#5BAE38] px-2.5 py-1 rounded transition-colors"
                      >
                        <ExternalLink className="w-3 h-3 shrink-0 text-[#5BAE38]" />
                        <span className="truncate font-medium">
                          Fuente: {src.documentTitle} ({src.sectionTitle})
                        </span>
                      </a>
                    ))}
                  </div>
                )}

                {!isUser && msg.needsHumanHandoff && (
                  <a
                    href={whatsappHandoffHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1.5 inline-flex items-center gap-1.5 text-[11px] font-bold btn-brand-gradient text-white px-2.5 py-1.5 rounded"
                  >
                    <span>Continuar con un especialista por WhatsApp</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                )}
              </div>
            );
          })}

          {/* Chips rápidos al inicio de la conversación */}
          {messages.length === 1 && !isSending && (
            <div className="pt-1 space-y-1.5">
              <p className="text-[11px] font-semibold text-neutral-600">
                Consultas frecuentes:
              </p>
              <div className="flex flex-wrap gap-1.5">
                {QUICK_PROMPTS.map((prompt) => (
                  <button
                    key={prompt}
                    type="button"
                    onClick={() => sendMessage(prompt)}
                    className="text-left text-[11px] font-medium bg-white hover:border-[#5BAE38] hover:text-[#2F6B18] text-neutral-800 border border-neutral-300 px-2.5 py-1.5 rounded transition-colors cursor-pointer"
                  >
                    {prompt}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Indicador de escritura / arranque en frío Render Free */}
          {isSending && (
            <div className="flex items-start">
              <div className="bg-white border border-neutral-200 text-neutral-700 rounded-md px-3.5 py-2.5 text-xs shadow-xs">
                <span className="font-medium">
                  {isWakingUp
                    ? "Conectando con la base técnica oficial (puede tardar unos segundos en la primera consulta)..."
                    : "Consultando documentación oficial..."}
                </span>
              </div>
            </div>
          )}

          {/* Error recuperable */}
          {errorMsg && (
            <div
              role="alert"
              className="bg-[#FDF2F2] border border-[#F5C2C2] text-[#8A1C1C] rounded-md p-3 text-xs space-y-2"
            >
              <p>{errorMsg}</p>
              <div className="flex flex-wrap gap-2">
                {lastFailedPrompt && (
                  <button
                    type="button"
                    onClick={() => sendMessage(lastFailedPrompt)}
                    className="inline-flex items-center gap-1 font-bold bg-[#26733A] hover:bg-[#165B8C] text-white px-2.5 py-1 rounded cursor-pointer transition-colors"
                  >
                    <RotateCcw className="w-3 h-3" />
                    <span>Reintentar</span>
                  </button>
                )}
                <a
                  href={whatsappHandoffHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-bold bg-[#5BAE38] text-white px-2.5 py-1 rounded"
                >
                  <span>Ir a WhatsApp</span>
                </a>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Barra de entrada de texto (regla estricta: solo texto, sin subida de archivos) */}
        <form
          onSubmit={handleFormSubmit}
          className="p-3 bg-white border-t border-neutral-200 flex items-center gap-2 shrink-0"
        >
          <label htmlFor={inputId} className="visually-hidden">
            Escribe tu consulta técnica sobre HydraTerra o Andes GreenTech
          </label>
          <input
            ref={inputRef}
            id={inputId}
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder="Escribe tu consulta en texto..."
            maxLength={1200}
            disabled={isSending}
            className="flex-1 min-h-10 bg-[#F5F6F5] border border-neutral-300 focus:border-[#5BAE38] focus:bg-white rounded px-3.5 py-2 text-xs sm:text-sm text-[#181D1A] transition-colors"
          />
          <button
            type="submit"
            disabled={isSending || !inputValue.trim()}
            aria-label="Enviar mensaje"
            className="w-10 h-10 rounded btn-brand-gradient disabled:opacity-50 text-white flex items-center justify-center shrink-0 cursor-pointer"
          >
            <SendHorizontal className="w-4 h-4" />
          </button>
        </form>
      </dialog>

      {/* Launcher flotante con el gradiente azul-verde del logo Andes GreenTech */}
      <button
        type="button"
        onClick={() => (isOpen ? closeChat() : openChat())}
        onMouseEnter={warmUpApi}
        onFocus={warmUpApi}
        aria-expanded={isOpen}
        aria-label={
          isOpen
            ? "Cerrar asistente técnico de Andes GreenTech"
            : "Abrir asistente técnico de Andes GreenTech"
        }
        className="group inline-flex items-center gap-2.5 btn-brand-gradient text-white font-bold text-xs uppercase tracking-[0.07em] px-4 py-3 min-h-11 rounded-md border border-white/20 shadow-[0_10px_28px_rgba(22,59,107,0.32)] cursor-pointer"
      >
        {isOpen ? (
          <X className="w-4 h-4 text-white shrink-0" aria-hidden="true" />
        ) : (
          <MessageSquare className="w-4 h-4 text-white/95 shrink-0" aria-hidden="true" />
        )}
        <span>{isOpen ? "Cerrar" : "Asistente Técnico"}</span>
      </button>
    </div>
  );
}
