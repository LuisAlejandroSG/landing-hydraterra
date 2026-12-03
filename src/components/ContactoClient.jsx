"use client";

import { Suspense, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { companyInfo } from "@/data/landingData";
import {
  IconArrowRight,
  IconInstagram,
  IconMail,
  IconMapPin,
  IconPhone,
} from "@/components/BrandIcons";
import { HydraEmoji } from "@/components/HydraEmojis";

const INTEREST_OPTIONS = [
  "HydraTerra® (250 g)",
  "HydraTerra® (Agrícola / Mayorista)",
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
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: companyInfo.web3formsKey,
          subject: `Nuevo contacto web (${formData.interest || "General"}) — Andes GreenTech`,
          from_name: "Formulario Web — Andes GreenTech",
          ...formData,
        }),
      });
      const result = await response.json();
      if (response.ok && result.success) {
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
      <div>
        <label
          htmlFor="corp-name"
          className="block text-xs font-bold text-[#154726] mb-1.5"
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
          className="contact-field-control w-full min-h-12 bg-[#E8F3F8]/60 border border-[#8AB8C9] text-[#154726] px-4 py-3 rounded-2xl text-sm font-medium focus:border-[#58A646] focus:bg-white"
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor="corp-email"
            className="block text-xs font-bold text-[#154726] mb-1.5"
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
            className="contact-field-control w-full min-h-12 bg-[#E8F3F8]/60 border border-[#8AB8C9] text-[#154726] px-4 py-3 rounded-2xl text-sm font-medium focus:border-[#58A646] focus:bg-white"
          />
        </div>

        <div>
          <label
            htmlFor="corp-phone"
            className="block text-xs font-bold text-[#154726] mb-1.5"
          >
            Teléfono / WhatsApp
          </label>
          <input
            id="corp-phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            value={formData.phone}
            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
            placeholder="+56 9 1234 5678"
            className="w-full min-h-12 bg-[#E8F3F8]/60 border border-[#8AB8C9] text-[#154726] px-4 py-3 rounded-2xl text-sm font-medium focus:border-[#58A646] focus:bg-white"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor="corp-company"
            className="block text-xs font-bold text-[#154726] mb-1.5"
          >
            Empresa / Predio / Vivero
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
            className="w-full min-h-12 bg-[#E8F3F8]/60 border border-[#8AB8C9] text-[#154726] px-4 py-3 rounded-2xl text-sm font-medium focus:border-[#58A646] focus:bg-white"
          />
        </div>

        <div>
          <label
            htmlFor="corp-interest"
            className="block text-xs font-bold text-[#154726] mb-1.5"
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
            className="contact-field-control w-full min-h-12 bg-[#E8F3F8]/60 border border-[#8AB8C9] text-[#154726] px-4 py-3 rounded-2xl text-sm font-medium focus:border-[#58A646] focus:bg-white"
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
          className="block text-xs font-bold text-[#154726] mb-1.5"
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
          className="contact-field-control w-full bg-[#E8F3F8]/60 border border-[#8AB8C9] text-[#154726] px-4 py-3 rounded-2xl text-sm font-medium resize-y focus:border-[#58A646] focus:bg-white"
        />
      </div>

      {errorMsg && (
        <p role="alert" className="text-xs font-bold text-[#b3261e]">
          {errorMsg}
        </p>
      )}

      <div className="flex flex-wrap items-center gap-3 pt-2">
        <button
          type="submit"
          disabled={isSubmitting}
          className="inline-flex items-center gap-2 bg-[#DDA83F] hover:bg-[#C89D3C] text-[#154726] font-extrabold text-sm px-7 py-3.5 min-h-12 rounded-full shadow-md transition-colors cursor-pointer disabled:opacity-70"
        >
          <span>{isSubmitting ? "Enviando..." : "Enviar mensaje"}</span>
          <IconArrowRight className="w-4 h-4" />
        </button>

        <a
          href={`${companyInfo.whatsappUrl}?text=${encodeURIComponent("Hola Andes GreenTech, quiero hacer una consulta técnica.")}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 bg-[#58A646] hover:bg-[#478c37] text-white font-bold text-sm px-6 py-3.5 min-h-12 rounded-full shadow-md transition-colors"
        >
          <span>Escribir por WhatsApp</span>
        </a>
      </div>
    </form>
  );
}

export default function ContactoClient() {
  return (
    <main className="relative overflow-x-hidden">
      <div
        aria-hidden="true"
        className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-[#58A646]/15 pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute top-64 -left-24 w-80 h-80 rounded-full bg-[#47A7D3]/15 pointer-events-none"
      />

      {/* Hero */}
      <section className="relative z-10 py-14 sm:py-16 px-4 sm:px-8 lg:px-12 max-w-7xl mx-auto">
        <div className="max-w-3xl">
          <span className="inline-block bg-[#58A646] text-white text-xs font-extrabold uppercase tracking-widest px-4 py-1.5 rounded-full mb-4">
            Contacto · Atención Técnica y Comercial
          </span>
          <h1
            id="contenido-principal"
            tabIndex={-1}
            className="font-display text-4xl sm:text-5xl text-[#154726] leading-[1.08] mb-4 focus:outline-none"
          >
            Conversemos sobre{" "}
            <span className="text-[#58A646]">biosoluciones</span> para tu proyecto.
          </h1>
          <p className="text-base text-[#2C5E4F] leading-relaxed">
            Nuestro equipo técnico en Concepción te asesora en <strong>dosis, distribución y pilotos</strong> en menos de 24 horas hábiles.
          </p>
        </div>
      </section>

      {/* Form + Info Cards */}
      <section className="relative z-10 pb-20 px-4 sm:px-8 lg:px-12 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-9 shadow-[0_18px_45px_rgba(21,71,38,0.1)] border-2 border-white">
            <div className="flex items-center gap-3 mb-5">
              <HydraEmoji name="gotasBrote" size="sm" ring="mist" />
              <div>
                <h2 className="font-sans text-xl font-extrabold text-[#154726]">
                  Envíanos un mensaje
                </h2>
                <p className="text-xs text-[#2C5E4F]">
                  Respuesta directa en menos de 24 horas hábiles.
                </p>
              </div>
            </div>
            <Suspense fallback={<div className="h-64" />}>
              <ContactFormInner />
            </Suspense>
          </div>

          <aside className="lg:col-span-5 space-y-4">
            <div className="bg-white rounded-3xl p-5 shadow-md border-2 border-white hover:border-[#58A646] transition-all flex items-start gap-4">
              <div className="w-12 h-12 rounded-full bg-[#47A7D3]/15 text-[#0B4F8A] flex items-center justify-center shrink-0">
                <IconMail className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-sans text-sm font-extrabold text-[#154726]">Email</h3>
                <a
                  href={`mailto:${companyInfo.email}`}
                  className="text-sm font-bold text-[#58A646] hover:underline"
                >
                  {companyInfo.email}
                </a>
                <p className="text-xs text-[#2C5E4F] mt-0.5">
                  Atención técnica y cotizaciones B2B/B2C
                </p>
              </div>
            </div>

            <div className="bg-white rounded-3xl p-5 shadow-md border-2 border-white hover:border-[#58A646] transition-all flex items-start gap-4">
              <div className="w-12 h-12 rounded-full bg-[#58A646]/15 text-[#154726] flex items-center justify-center shrink-0">
                <IconPhone className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-sans text-sm font-extrabold text-[#154726]">
                  Teléfono &amp; WhatsApp
                </h3>
                <a
                  href={companyInfo.phoneHref}
                  className="text-sm font-bold text-[#58A646] hover:underline"
                >
                  {companyInfo.phoneDisplay}
                </a>
                <p className="text-xs text-[#2C5E4F] mt-0.5">
                  Lunes a Viernes · 9:00 a 18:00 hrs
                </p>
              </div>
            </div>

            <div className="bg-white rounded-3xl p-5 shadow-md border-2 border-white hover:border-[#58A646] transition-all flex items-start gap-4">
              <div className="w-12 h-12 rounded-full bg-[#DDA83F]/20 text-[#154726] flex items-center justify-center shrink-0">
                <IconInstagram className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-sans text-sm font-extrabold text-[#154726]">
                  Instagram Oficial
                </h3>
                <a
                  href={companyInfo.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm font-bold text-[#58A646] hover:underline"
                >
                  {companyInfo.instagram}
                </a>
                <p className="text-xs text-[#2C5E4F] mt-0.5">
                  Ensayos, novedades y consejos de aplicación
                </p>
              </div>
            </div>

            <div className="bg-white rounded-3xl p-5 shadow-md border-2 border-white hover:border-[#58A646] transition-all flex items-start gap-4">
              <div className="w-12 h-12 rounded-full bg-[#154726]/10 text-[#154726] flex items-center justify-center shrink-0">
                <IconMapPin className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-sans text-sm font-extrabold text-[#154726]">
                  Ubicación
                </h3>
                <p className="text-sm font-bold text-[#154726]">
                  {companyInfo.address}
                </p>
                <p className="text-xs text-[#2C5E4F] mt-0.5">
                  {companyInfo.region}
                </p>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </main>
  );
}
