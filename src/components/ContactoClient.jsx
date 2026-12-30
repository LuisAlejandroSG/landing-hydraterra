"use client";

import { Suspense, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { companyInfo } from "@/data/landingData";
import { captureLeadInCrm, submitToWeb3Forms } from "@/lib/web3forms";
import RequestCallbackButton from "@/components/RequestCallbackButton";
import { OrganicWaveDivider } from "@/components/OrganicWaves";
import { FloatingCutout, SproutEyebrow } from "@/components/FloatingCutout";
import { ScrollReveal } from "@/components/ScrollReveal";
import {
  IconArrowRight,
  IconInstagram,
  IconMail,
  IconMapPin,
  IconPhone,
} from "@/components/BrandIcons";

const INTEREST_OPTIONS = [
  "HydraTerra® (250 g)",
  "HydraTerra® BioShield (250 g · Agrícola / Fertirriego)",
  "Distribución / Puntos de Venta",
  "Biosoluciones / Biopolímeros",
  "I+D aplicada",
  "Transferencia Tecnológica",
  "Consultoría Técnica",
  "Otro",
];

function ContactFormInner() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const initialInterest = searchParams?.get("interes") || "";

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    interest: INTEREST_OPTIONS.includes(initialInterest) ? initialInterest : "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMsg("");

    try {
      const botcheck = Boolean(e.currentTarget.elements?.namedItem("botcheck")?.checked);
      const result = await submitToWeb3Forms({
        subject: `Nuevo contacto web (${formData.interest || "General"}) — Andes GreenTech`,
        from_name: "Formulario Web — Andes GreenTech",
        ...formData,
        botcheck,
      });
      if (result.ok) {
        if (!botcheck) {
          captureLeadInCrm({
            name: formData.name,
            email: formData.email,
            phone: formData.phone,
            notes: `[Contacto /contacto · ${formData.interest || "General"}] ${formData.company ? `Empresa: ${formData.company}. ` : ""}${formData.message}`,
          }).catch(() => {});
        }
        router.push("/gracias");
      } else {
        setErrorMsg(
          result.message || "No pudimos enviar el mensaje. Intenta nuevamente."
        );
      }
    } catch {
      setErrorMsg(
        "Error de red al enviar el formulario. Puedes escribirnos directamente por WhatsApp."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <input
        type="checkbox"
        name="botcheck"
        tabIndex={-1}
        aria-hidden="true"
        className="hidden"
      />
      <div>
        <label
          htmlFor="corp-name"
          className="block text-xs font-semibold text-[#2F742C] mb-1.5"
        >
          Nombre completo <span aria-hidden="true">*</span>
        </label>
        <input
          id="corp-name"
          name="name"
          type="text"
          required
          minLength={2}
          autoComplete="name"
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          placeholder="Juan Pérez"
          className="contact-field-control w-full min-h-12 bg-[#F7F9F7] border border-[#CFD9D2] text-[#111F17] placeholder-[#6B7D72] px-4 py-3 rounded-md text-sm font-medium focus:border-[#1F6332] focus:bg-white transition-colors"
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor="corp-email"
            className="block text-xs font-semibold text-[#2F742C] mb-1.5"
          >
            Email <span aria-hidden="true">*</span>
          </label>
          <input
            id="corp-email"
            name="email"
            type="email"
            required
            autoComplete="email"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            placeholder="nombre@empresa.cl"
            className="contact-field-control w-full min-h-12 bg-[#F7F9F7] border border-[#CFD9D2] text-[#111F17] placeholder-[#6B7D72] px-4 py-3 rounded-md text-sm font-medium focus:border-[#1F6332] focus:bg-white transition-colors"
          />
        </div>

        <div>
          <label
            htmlFor="corp-phone"
            className="block text-xs font-semibold text-[#2F742C] mb-1.5"
          >
            Teléfono / WhatsApp <span className="font-normal text-[#54655A]">(opcional)</span>
          </label>
          <input
            id="corp-phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            value={formData.phone}
            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
            placeholder="+56 9 1234 5678"
            className="w-full min-h-12 bg-[#F7F9F7] border border-[#CFD9D2] text-[#111F17] placeholder-[#6B7D72] px-4 py-3 rounded-md text-sm font-medium focus:border-[#1F6332] focus:bg-white transition-colors"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor="corp-company"
            className="block text-xs font-semibold text-[#2F742C] mb-1.5"
          >
            Empresa / Predio / Vivero <span className="font-normal text-[#54655A]">(opcional)</span>
          </label>
          <input
            id="corp-company"
            name="company"
            type="text"
            autoComplete="organization"
            value={formData.company}
            onChange={(e) =>
              setFormData({ ...formData, company: e.target.value })
            }
            placeholder="Agrícola / Institución"
            className="w-full min-h-12 bg-[#F7F9F7] border border-[#CFD9D2] text-[#111F17] placeholder-[#6B7D72] px-4 py-3 rounded-md text-sm font-medium focus:border-[#1F6332] focus:bg-white transition-colors"
          />
        </div>

        <div>
          <label
            htmlFor="corp-interest"
            className="block text-xs font-semibold text-[#2F742C] mb-1.5"
          >
            ¿En qué estás interesado? <span aria-hidden="true">*</span>
          </label>
          <select
            id="corp-interest"
            name="interest"
            required
            value={formData.interest}
            onChange={(e) =>
              setFormData({ ...formData, interest: e.target.value })
            }
            className="contact-field-control w-full min-h-12 bg-[#F7F9F7] border border-[#CFD9D2] text-[#111F17] px-4 py-3 rounded-md text-sm font-medium focus:border-[#1F6332] focus:bg-white transition-colors"
          >
            <option value="">Selecciona una opción</option>
            {INTEREST_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label
          htmlFor="corp-message"
          className="block text-xs font-semibold text-[#2F742C] mb-1.5"
        >
          Mensaje <span aria-hidden="true">*</span>
        </label>
        <textarea
          id="corp-message"
          name="message"
          rows={5}
          required
          minLength={15}
          value={formData.message}
          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
          placeholder="Cuéntanos sobre tu cultivo, hectáreas, proyecto industrial o consulta técnica..."
          className="contact-field-control w-full bg-[#F7F9F7] border border-[#CFD9D2] text-[#111F17] placeholder-[#6B7D72] px-4 py-3 rounded-md text-sm font-medium resize-y focus:border-[#1F6332] focus:bg-white transition-colors"
        />
      </div>

      {errorMsg && (
        <p role="alert" className="text-sm font-semibold text-[#b3261e]">
          {errorMsg}
        </p>
      )}

      <div className="flex flex-wrap items-center gap-3 pt-2">
        <button
          type="submit"
          disabled={isSubmitting}
          className="inline-flex items-center gap-2 btn-brand-gradient text-white font-semibold text-sm px-7 py-3.5 min-h-12 rounded-md shadow-sm cursor-pointer disabled:opacity-70"
        >
          <span>{isSubmitting ? "Enviando..." : "Enviar mensaje"}</span>
          <IconArrowRight className="w-4 h-4" />
        </button>

        <RequestCallbackButton source="Página Contacto" variant="light" className="min-h-12" />

        <a
          href={`${companyInfo.whatsappUrl}?text=${encodeURIComponent("Hola Andes GreenTech, quiero hacer una consulta técnica.")}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1F6332] hover:text-[#2F742C] hover:underline px-2 py-2 transition-colors"
        >
          <span>O escribir por WhatsApp →</span>
        </a>
      </div>
    </form>
  );
}

export default function ContactoClient() {
  return (
    <main className="bg-white text-[#111F17]">
      {/* Hero — Botanical Green Wave Band */}
      <section className="relative py-14 sm:py-18 px-4 sm:px-6 lg:px-8 bg-[#348536] text-white overflow-clip">
        <ScrollReveal className="relative z-10 max-w-7xl mx-auto">
          <div className="max-w-3xl space-y-3">
            <h1
              id="contenido-principal"
              tabIndex={-1}
              className="font-display text-4xl sm:text-5xl font-bold text-white leading-[1.08] focus:outline-none"
            >
              Conversemos sobre tu proyecto.
            </h1>
            <p className="text-base text-[#E5F3E8] leading-relaxed prose-measure">
              Nuestro equipo técnico te asesora en dosis, distribución y pilotos en menos de 24 horas hábiles.
            </p>
          </div>
        </ScrollReveal>
      </section>
      <OrganicWaveDivider topColor="#348536" bottomColor="#FFFFFF" accentColor="#47A7D3" flip />

      {/* Form + Info Card + Cutouts */}
      <section className="relative py-16 sm:py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <FloatingCutout
          src="/media/cutouts/cutout-cuchara-granulos.webp"
          parallax="down"
          width={240}
          height={190}
          className="hidden lg:block absolute -top-8 right-6 w-52 z-10"
        />
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 bg-white rounded-lg p-6 sm:p-8 border border-[#DDE5DF] shadow-2xs">
            <div className="mb-6">
              <h2 className="font-display text-xl sm:text-2xl font-bold text-[#111F17]">
                Envíanos un mensaje
              </h2>
              <p className="text-sm text-[#54655A] mt-1">
                Respuesta directa en menos de 24 horas hábiles. Campos marcados con * son obligatorios.
              </p>
            </div>
            <Suspense fallback={<div className="h-64" />}>
              <ContactFormInner />
            </Suspense>
          </div>

          <aside className="lg:col-span-5 space-y-6">
            <div className="rounded-lg bg-[#2F742C] text-white p-7 sm:p-8 space-y-6 shadow-md border border-[#3F8A3B]">
              <div className="border-b border-white/15 pb-5">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#D2F8C6]">
                  Canales directos
                </p>
                <h2 className="font-display text-2xl font-bold text-white mt-1.5">
                  Atención técnica y comercial
                </h2>
                <p className="text-sm text-[#D7E8DD] mt-2 leading-relaxed">
                  Lunes a Viernes · 9:00 a 18:00 hrs. Respondemos cotizaciones, distribución y consultas agronómicas.
                </p>
              </div>

              <ul className="space-y-5 text-sm">
                <li className="flex items-start gap-3.5">
                  <span className="w-10 h-10 rounded-md bg-white/10 text-[#D2F8C6] flex items-center justify-center shrink-0">
                    <IconMail className="w-4 h-4" />
                  </span>
                  <div>
                    <span className="block text-xs uppercase tracking-wider text-[#B8D0C0] font-semibold">
                      Email
                    </span>
                    <a
                      href={`mailto:${companyInfo.email}`}
                      className="font-semibold text-white hover:text-[#D2F8C6] transition-colors"
                    >
                      {companyInfo.email}
                    </a>
                  </div>
                </li>

                <li className="flex items-start gap-3.5">
                  <span className="w-10 h-10 rounded-md bg-white/10 text-[#D2F8C6] flex items-center justify-center shrink-0">
                    <IconPhone className="w-4 h-4" />
                  </span>
                  <div>
                    <span className="block text-xs uppercase tracking-wider text-[#B8D0C0] font-semibold">
                      Teléfono y WhatsApp
                    </span>
                    <a
                      href={companyInfo.phoneHref}
                      className="font-semibold text-white hover:text-[#D2F8C6] transition-colors"
                    >
                      {companyInfo.phoneDisplay}
                    </a>
                  </div>
                </li>

                <li className="flex items-start gap-3.5">
                  <span className="w-10 h-10 rounded-md bg-white/10 text-[#D2F8C6] flex items-center justify-center shrink-0">
                    <IconInstagram className="w-4 h-4" />
                  </span>
                  <div>
                    <span className="block text-xs uppercase tracking-wider text-[#B8D0C0] font-semibold">
                      Instagram Oficial
                    </span>
                    <a
                      href={companyInfo.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold text-white hover:text-[#D2F8C6] transition-colors"
                    >
                      {companyInfo.instagram}
                    </a>
                  </div>
                </li>

                <li className="flex items-start gap-3.5">
                  <span className="w-10 h-10 rounded-md bg-white/10 text-[#D2F8C6] flex items-center justify-center shrink-0">
                    <IconMapPin className="w-4 h-4" />
                  </span>
                  <div>
                    <span className="block text-xs uppercase tracking-wider text-[#B8D0C0] font-semibold">
                      Ubicación
                    </span>
                    <p className="font-semibold text-white">{companyInfo.address}</p>
                    <p className="text-xs text-[#C4DACB]">{companyInfo.region}</p>
                  </div>
                </li>
              </ul>

              <div className="pt-4 border-t border-white/15 text-xs text-[#CFE2D5]">
                ¿Necesitas fichas técnicas o tabla de dosis antes de escribirnos?{" "}
                <a
                  href="/hydraterra#documentacion"
                  className="font-semibold text-[#D2F8C6] hover:underline"
                >
                  Descargar fichas PDF →
                </a>
              </div>
            </div>
            <div className="hidden lg:flex flex-col items-center pt-2">
              <img
                src="/media/cutouts/cutout-mujer-doypack.webp"
                alt="Especialista sosteniendo el envase real de HydraTerra 250 g"
                width={300}
                height={340}
                loading="lazy"
                className="relative z-10 w-60 h-auto object-contain drop-shadow-[0_16px_24px_rgba(0,0,0,0.14)]"
              />
              <img
                src="/media/cutouts/grass-strip.webp"
                alt=""
                aria-hidden="true"
                width={340}
                height={80}
                loading="lazy"
                className="relative z-20 w-72 h-10 object-cover object-top -mt-5 pointer-events-none select-none"
              />
            </div>
          </aside>
        </div>
      </section>
    </main>
  );
}
