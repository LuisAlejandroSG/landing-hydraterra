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
          className="contact-field-control w-full min-h-12 bg-[#E8F3F8]/60 border border-[#8AB8C9] text-[#154726] px-4 py-3 rounded-md text-sm font-medium focus:border-[#58A646] focus:bg-white"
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
            className="contact-field-control w-full min-h-12 bg-[#E8F3F8]/60 border border-[#8AB8C9] text-[#154726] px-4 py-3 rounded-md text-sm font-medium focus:border-[#58A646] focus:bg-white"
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
            className="w-full min-h-12 bg-[#E8F3F8]/60 border border-[#8AB8C9] text-[#154726] px-4 py-3 rounded-md text-sm font-medium focus:border-[#58A646] focus:bg-white"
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
            className="w-full min-h-12 bg-[#E8F3F8]/60 border border-[#8AB8C9] text-[#154726] px-4 py-3 rounded-md text-sm font-medium focus:border-[#58A646] focus:bg-white"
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
            className="contact-field-control w-full min-h-12 bg-[#E8F3F8]/60 border border-[#8AB8C9] text-[#154726] px-4 py-3 rounded-md text-sm font-medium focus:border-[#58A646] focus:bg-white"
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
          className="contact-field-control w-full bg-[#E8F3F8]/60 border border-[#8AB8C9] text-[#154726] px-4 py-3 rounded-md text-sm font-medium resize-y focus:border-[#58A646] focus:bg-white"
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
          className="inline-flex items-center gap-2 btn-brand-gradient text-white font-bold text-sm px-7 py-3.5 min-h-12 rounded shadow-md cursor-pointer disabled:opacity-70"
        >
          <span>{isSubmitting ? "Enviando..." : "Enviar mensaje"}</span>
          <IconArrowRight className="w-4 h-4" />
        </button>

        <RequestCallbackButton source="Página Contacto" variant="light" className="min-h-12" />

        <a
          href={`${companyInfo.whatsappUrl}?text=${encodeURIComponent("Hola Andes GreenTech, quiero hacer una consulta técnica.")}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 bg-[#236B36] hover:bg-[#165B8C] text-white font-bold text-sm px-6 py-3.5 min-h-12 rounded shadow-md transition-colors"
        >
          <span>Escribir por WhatsApp</span>
        </a>
      </div>
    </form>
  );
}

export default function ContactoClient() {
  return (
    <main className="bg-white text-neutral-950">
      {/* Hero — Green Wave Band */}
      <section className="relative py-14 sm:py-18 px-4 sm:px-6 lg:px-8 bg-[#5BAE38] text-white overflow-hidden">
        <ScrollReveal className="relative z-10 max-w-7xl mx-auto">
          <div className="max-w-3xl space-y-3">
            <h1
              id="contenido-principal"
              tabIndex={-1}
              className="font-display text-4xl sm:text-5xl font-extrabold text-white leading-[1.06] focus:outline-none"
            >
              Conversemos sobre tu proyecto.
            </h1>
            <p className="text-base text-white/92 leading-relaxed">
              Nuestro equipo técnico te asesora en dosis, distribución y pilotos en menos de 24 horas hábiles.
            </p>
          </div>
        </ScrollReveal>
      </section>
      <OrganicWaveDivider topColor="#5BAE38" bottomColor="#FFFFFF" accentColor="#47A7D3" flip />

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
          <div className="lg:col-span-7 bg-white rounded-md p-6 sm:p-8 border border-neutral-200">
            <div className="mb-6">
              <h2 className="font-display text-xl font-bold text-neutral-950">
                Envíanos un mensaje
              </h2>
              <p className="text-xs sm:text-sm text-neutral-500 mt-1">
                Respuesta directa en menos de 24 horas hábiles.
              </p>
            </div>
            <Suspense fallback={<div className="h-64" />}>
              <ContactFormInner />
            </Suspense>
          </div>

          <aside className="lg:col-span-5 space-y-6">
            <div className="rounded-md bg-[#191E1B] text-white p-7 sm:p-8 space-y-6 shadow-md">
              <div className="border-b border-white/15 pb-5">

                <h2 className="font-serif text-2xl sm:text-3xl text-white mt-1.5">
                  Atención técnica y comercial
                </h2>
                <p className="text-xs sm:text-sm text-white/80 mt-2 leading-relaxed">
                  Lunes a Viernes · 9:00 a 18:00 hrs. Respondemos cotizaciones, distribución y consultas agronómicas.
                </p>
              </div>

              <ul className="space-y-5 text-sm">
                <li className="flex items-start gap-3.5">
                  <span className="w-10 h-10 rounded bg-white/12 text-[#3FA9D6] flex items-center justify-center shrink-0">
                    <IconMail className="w-4 h-4" />
                  </span>
                  <div>
                    <span className="block text-[11px] uppercase tracking-wider text-white/65 font-bold">
                      Email
                    </span>
                    <a
                      href={`mailto:${companyInfo.email}`}
                      className="font-bold text-white hover:text-[#DDA83F] transition-colors"
                    >
                      {companyInfo.email}
                    </a>
                  </div>
                </li>

                <li className="flex items-start gap-3.5">
                  <span className="w-10 h-10 rounded bg-white/12 text-[#A6E28F] flex items-center justify-center shrink-0">
                    <IconPhone className="w-4 h-4" />
                  </span>
                  <div>
                    <span className="block text-[11px] uppercase tracking-wider text-white/65 font-bold">
                      Teléfono &amp; WhatsApp
                    </span>
                    <a
                      href={companyInfo.phoneHref}
                      className="font-bold text-white hover:text-[#DDA83F] transition-colors"
                    >
                      {companyInfo.phoneDisplay}
                    </a>
                  </div>
                </li>

                <li className="flex items-start gap-3.5">
                  <span className="w-10 h-10 rounded bg-white/12 text-[#DDA83F] flex items-center justify-center shrink-0">
                    <IconInstagram className="w-4 h-4" />
                  </span>
                  <div>
                    <span className="block text-[11px] uppercase tracking-wider text-white/65 font-bold">
                      Instagram Oficial
                    </span>
                    <a
                      href={companyInfo.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-bold text-white hover:text-[#DDA83F] transition-colors"
                    >
                      {companyInfo.instagram}
                    </a>
                  </div>
                </li>

                <li className="flex items-start gap-3.5">
                  <span className="w-10 h-10 rounded bg-white/12 text-[#DDA83F] flex items-center justify-center shrink-0">
                    <IconMapPin className="w-4 h-4" />
                  </span>
                  <div>
                    <span className="block text-[11px] uppercase tracking-wider text-white/65 font-bold">
                      Ubicación
                    </span>
                    <p className="font-bold text-white">{companyInfo.address}</p>
                    <p className="text-xs text-white/70">{companyInfo.region}</p>
                  </div>
                </li>
              </ul>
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
