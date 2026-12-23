"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  Sprout,
  Trees,
  Flower2,
  Tractor,
  Factory,
  Droplets,
  Leaf,
  Clock,
  Award,
  Check,
  ArrowRight,
  FileDown,
  Target,
  Compass,
} from "lucide-react";
import { companyInfo, officialProducts } from "@/data/landingData";
import {
  captureLeadInCrm,
  submitToWeb3Forms as sendWeb3Form,
} from "@/lib/web3forms";
import RequestCallbackButton from "@/components/RequestCallbackButton";
import {
  AVONNI_DOCUMENTARY_VIDEO,
  CORPORATE_ETM_VIDEO,
} from "@/data/visualMediaCatalog";
import { PRESS_MILESTONES } from "@/data/pressData";
import { OrganicWaveDivider } from "@/components/OrganicWaves";
import HeroCarousel from "@/components/HeroCarousel";
import SuperGallery from "@/components/SuperGallery";
import ScientistBadge from "@/components/ScientistBadge";
import {
  BotanicalWatermark,
  FloatingCutout,
  SproutEyebrow,
} from "@/components/FloatingCutout";
import {
  ScrollReveal,
  ScrollStaggerGrid,
  ScrollStaggerItem,
} from "@/components/ScrollReveal";

const APPLICATIONS = [
  {
    id: "jardin",
    title: "Casa & Jardín",
    icon: Flower2,
    img: "/media/photos/uso-cenital-macetas.webp",
    badgeLabel: "5 g/L de sustrato",
    headline: "Hidratación estable para macetas, jardines y césped",
    desc: "HydraTerra® 250 g almacena el agua de riego directamente en la zona de raíces y la entrega poco a poco a medida que el sustrato se seca, evitando estrés por golpes de calor o días fuera de casa.",
    bullets: [
      "Espacia la frecuencia de riego habitual",
      "100% inocuo para niños, mascotas y huertos",
      "Aplicación rápida en trasplante o maceta",
      "Biodegradable sin dejar microplásticos",
    ],
    href: "/hydraterra#como-se-usa",
    ctaLabel: "Ver guía de uso",
  },
  {
    id: "viveros",
    title: "Viveros y Plantines",
    icon: Sprout,
    img: "/media/photos/vivero-riego-tecnificado-plantines.webp",
    badgeLabel: "5–10 g/L en bandejas",
    headline: "Uniformidad hídrica en propagación, despacho y trasplante",
    desc: "Protege cepellones, almácigos y bolsas de vivero frente a deshidratación rápida en invernadero y transporte, aumentando el vigor radicular al llegar a terreno definitivo.",
    bullets: [
      "Mayor homogeneidad de tamaño y desarrollo",
      "Menores pérdidas en producción y trasplante",
      "Hasta +31,9% más agua retenida en bandejas",
      "Aporta 66,4% de materia orgánica al suelo",
    ],
    href: "/hydraterra#usos",
    ctaLabel: "Explorar uso en viveros",
  },
  {
    id: "agricultura",
    title: "Agricultura y Frutales",
    icon: Tractor,
    img: "/media/photos/campo-aplicacion-hoyo-plantacion.webp",
    badgeLabel: "4–10 kg/ha · 20–30 g/planta",
    headline: "Eficiencia hídrica radicular y soporte en fertirriego",
    desc: "Optimiza el bulbo húmedo en hortalizas, berries y frutales. Nuestra línea profesional BioShield® incorpora complejos polifenólicos que extienden la persistencia bajo estrés hídrico y salino.",
    bullets: [
      "Hasta 6× más agua útil en suelos arenosos",
      "50% menos frecuencia de riego en ensayos",
      "Compatible con fertilizantes y sin carencia",
      "Respaldo técnico directo desde Concepción",
    ],
    href: "/hydraterra#productos",
    ctaLabel: "Ver línea agrícola",
  },
  {
    id: "forestal",
    title: "Forestal y Secano",
    icon: Trees,
    img: "/media/photos/campo-plantador-mecanizado-forestal.webp",
    badgeLabel: "1–10 g/planta · CMPC 7,8 ha",
    headline: "Validado en plantación mecanizada sin obstrucciones",
    desc: "Evaluado en 7,8 ha de Pino radiata en suelo Trumao: únicos hidrogeles con flujo homogéneo sin grumos en cabezal mecanizado, >98% sobrevivencia y 100% biodegradables.",
    bullets: [
      ">98% sobrevivencia en ensayo forestal CMPC",
      "Flujo estable sin obstrucciones en maquinaria",
      "Desintegración 100% validada (ISO 20200)",
      "Sin acrilatos ni derivados petroquímicos",
    ],
    href: "/hydraterra#resultados",
    ctaLabel: "Ver validación forestal",
  },
  {
    id: "industrial",
    title: "Industria y Minería",
    icon: Factory,
    img: "/images/escala-mineria.jpg",
    badgeLabel: "Formulaciones B2B",
    headline: "Biopolímeros funcionales a medida para procesos críticos",
    desc: "Desarrollamos y escalamos matrices vegetales absorbentes para control de humedad, manejo de lodos en acuicultura, minería y transferencia tecnológica industrial.",
    bullets: [
      "I+D aplicada y formulación a medida",
      "Caracterización fisicoquímica en laboratorio",
      "Alternativa circular a polímeros sintéticos",
      "Patente Internacional PCT/CL2023/050098",
    ],
    href: "/servicios",
    ctaLabel: "Explorar servicios B2B",
  },
];

const WHY_CHOOSE_PILLARS = [
  {
    icon: Droplets,
    title: "Retención hasta 300×",
    desc: "Captura hasta 300 veces su peso en agua limpia formando una reserva activa junto a las raíces.",
  },
  {
    icon: Leaf,
    title: "100% Origen Vegetal",
    desc: "Biodegradable bajo norma ISO 20200 y libre de microplásticos o poliacrilatos derivados del petróleo.",
  },
  {
    icon: Clock,
    title: "Estabilidad 30–70 Días",
    desc: "Entrega gradual con HydraTerra® 250 g (~30 días) o persistencia extendida con BioShield (~70 días).",
  },
  {
    icon: Award,
    title: "Ciencia Premiada",
    desc: "Tecnología chilena con Patente Internacional PCT y ganadora del Premio Nacional Avonni.",
  },
];

const PRESS_IMAGES = [
  "/media/photos/campo-plantador-mecanizado-forestal.webp",
  "/media/photos/udec-investigadora-pesaje-analitico.webp",
  "/media/photos/ensayo-albahaca-con-vs-sin.webp",
];

const PRESS_BADGES = [
  { top: "2026", bottom: "Avonni" },
  { top: "PCT", bottom: "Global" },
  { top: "I+D", bottom: "Biobío" },
];

export default function CorporateHomeClient() {
  const [activeAppId, setActiveAppId] = useState(APPLICATIONS[0].id);
  const [activeVideoKey, setActiveVideoKey] = useState("avonni");
  const activeApp =
    APPLICATIONS.find((a) => a.id === activeAppId) || APPLICATIONS[0];
  const activeVideo =
    activeVideoKey === "avonni"
      ? AVONNI_DOCUMENTARY_VIDEO
      : CORPORATE_ETM_VIDEO;
  const featuredPress = PRESS_MILESTONES.filter((m) => m.featured).slice(0, 3);

  // Quick Quote Dark Section State (00:21–00:23)
  const [quoteForm, setQuoteForm] = useState({
    name: "",
    email: "",
    interest: "HydraTerra® 250 g (Hogar / Viveros)",
    message: "",
    botcheck: "",
  });
  const [quoteStatus, setQuoteStatus] = useState("idle");

  // Bottom Contact Form State (00:44–00:46)
  const [contactForm, setContactForm] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
    botcheck: "",
  });
  const [contactStatus, setContactStatus] = useState("idle");

  const submitToWeb3Forms = async (payload, setStatus, resetFn) => {
    setStatus("sending");
    try {
      const result = await sendWeb3Form(payload);
      if (result.ok) {
        if (!result.spamFiltered) {
          captureLeadInCrm({
            name: payload.name,
            email: payload.email,
            phone: payload.phone,
            notes: [
              payload.subject,
              payload.interest ? `Interés: ${payload.interest}` : null,
              payload.message,
            ]
              .filter(Boolean)
              .join(" | "),
            channel: "web",
          }).catch(() => {});
        }
        setStatus("ok");
        resetFn();
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  return (
    <main className="bg-white text-[#141815]">
      {/* 1. FULL-BLEED AUTOPLAY HERO SLIDER (Nature Vista 00:00–00:16) */}
      <HeroCarousel />

      {/* 2. ABOUT US — SCIENTIST CUTOUT ON GRASS STRIP + CORNER LEAVES (00:17–00:18) */}
      <section className="relative pt-16 sm:pt-24 pb-0 px-4 sm:px-6 lg:px-8 bg-white overflow-hidden">
        {/* Top-Right Decorative Botanical Leaves Cutout */}
        <FloatingCutout
          src="/media/cutouts/cutout-hojas-esquina.webp"
          parallax="down"
          width={320}
          height={320}
          className="hidden md:block absolute -top-16 -right-16 w-56 lg:w-72 opacity-90 z-0 rotate-180"
        />

        <div className="relative z-10 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-end">
          {/* Left: Real Scientist Transparent Cutout Anchored Over Grass Turf Strip */}
          <ScrollReveal
            direction="left"
            className="lg:col-span-5 relative flex flex-col items-center justify-end pt-4 order-2 lg:order-1"
          >
            <div className="relative w-full max-w-[390px] mx-auto flex justify-center">
              <img
                src="/media/cutouts/cutout-cientifico.webp"
                alt="Dr. Bruno Urbano Cantillana — Fundador y Director Científico de Andes GreenTech"
                width={520}
                height={700}
                loading="lazy"
                decoding="async"
                className="relative z-10 w-[78%] sm:w-[82%] h-auto object-contain drop-shadow-[0_18px_28px_rgba(0,0,0,0.14)]"
              />
              <div className="absolute bottom-6 sm:bottom-8 left-1/2 -translate-x-1/2 z-30 w-max max-w-[92%]">
                <ScientistBadge role="Fundador & Director Científico · UdeC" />
              </div>
            </div>
            {/* Grass turf strip overlapping the bottom of the cutout (Nature Vista 00:18) */}
            <div className="relative z-20 w-[115%] -mx-[7.5%] -mt-10 sm:-mt-14 pointer-events-none select-none">
              <img
                src="/media/cutouts/grass-strip.webp"
                alt=""
                aria-hidden="true"
                width={900}
                height={220}
                loading="lazy"
                className="w-full h-16 sm:h-22 object-cover object-top"
              />

            </div>
          </ScrollReveal>

          {/* Right: Editorial Story + Side-by-Side Mission & Vision Blocks */}
          <ScrollReveal
            direction="right"
            delay={0.08}
            className="lg:col-span-7 pb-14 lg:pb-20 space-y-5 order-1 lg:order-2"
          >

            <h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-extrabold text-neutral-950 leading-[1.1]">
              Biotecnología vegetal creada en Chile para cuidar cada gota
            </h2>

            <p className="text-sm sm:text-base text-neutral-600 leading-relaxed">
              En <strong>Andes GreenTech</strong> diseñamos y fabricamos
              biopolímeros superabsorbentes 100% de origen vegetal desde
              Concepción, protegidos bajo Patente Internacional{" "}
              <strong>{companyInfo.patent}</strong>.
            </p>
            <p className="text-sm sm:text-base text-neutral-600 leading-relaxed">
              Nuestras formulaciones reemplazan los hidrogeles sintéticos
              derivados del petróleo por matrices biodegradables certificadas
              (ISO 20200 y OECD 208) que retienen agua útil en la raíz y nutren
              el suelo al degradarse.
            </p>

            {/* 2 Feature Blocks: Nuestra Misión & Nuestra Visión (00:18) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-3 border-t border-neutral-200/80">
              <div className="flex items-start gap-3.5">
                <div>
                  <h3 className="font-display text-base font-bold text-neutral-950">
                    Nuestra Misión
                  </h3>
                  <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed mt-0.5">
                    Sustituir polímeros petroquímicos por biosoluciones reales y
                    accesibles.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div>
                  <h3 className="font-display text-base font-bold text-neutral-950">
                    Nuestra Visión
                  </h3>
                  <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed mt-0.5">
                    Liderar los biomateriales hídricos sostenibles desde Chile
                    hacia Latinoamérica.
                  </p>
                </div>
              </div>
            </div>

            <div className="pt-2">
              <Link
                href="/nosotros"
                className="inline-flex items-center gap-2 btn-brand-gradient text-white font-bold text-sm px-6 py-3 rounded shadow-sm"
              >
                <span>Conocer nuestra historia</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* 3. WHY CHOOSE US — GREEN PHOTOGRAPHIC BANNER + ORGANIC WAVE (00:19–00:20) */}
      <OrganicWaveDivider
        topColor="#FFFFFF"
        bottomColor="#5BAE38"
        accentColor="#DDA83F"
      />
      <section className="relative py-16 sm:py-22 px-4 sm:px-6 lg:px-8 bg-[#5BAE38] text-white overflow-hidden">
        <img
          src="/media/photos/manos-frutilla-gel.webp"
          width={1280}
          height={1920}
          decoding="async"
          alt=""
          aria-hidden="true"
          loading="lazy"
          className="absolute inset-0 w-full h-full object-cover opacity-18 mix-blend-multiply pointer-events-none select-none"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[#5BAE38] via-transparent to-[#5BAE38] pointer-events-none"
        />

        <div className="relative z-10 max-w-7xl mx-auto">
          <ScrollReveal className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end pb-8 mb-10 border-b border-white/25">
            <div className="lg:col-span-6 space-y-1.5">

              <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-white">
                ¡Hacemos que cada riego rinda al máximo!
              </h2>
            </div>
            <p className="lg:col-span-6 text-sm sm:text-base text-white/92 leading-relaxed">
              Combinamos química verde de polisacáridos vegetales con validación
              agronómica en terreno para entregar seguridad hídrica sin residuos
              plásticos.
            </p>
          </ScrollReveal>

          <ScrollStaggerGrid className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {WHY_CHOOSE_PILLARS.map((item) => {
              const Icon = item.icon;
              return (
                <ScrollStaggerItem key={item.title}>
                  <div className="space-y-3">
                    <div className="w-14 h-14 rounded border border-white/35 bg-white/12 flex items-center justify-center text-white">
                      <Icon className="w-7 h-7 stroke-[1.75]" />
                    </div>
                    <h3 className="font-display text-xl font-bold text-white pt-1">
                      {item.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-white/90 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </ScrollStaggerItem>
              );
            })}
          </ScrollStaggerGrid>
        </div>
      </section>
      <OrganicWaveDivider
        topColor="#5BAE38"
        bottomColor="#191E1B"
        accentColor="#3FA9D6"
      />

      {/* 4. DARK CHARCOAL QUOTE & 2 OFFICIAL PRODUCTS SHOWCASE (00:21–00:23) */}
      <section
        id="cotizar"
        className="relative py-20 sm:py-24 px-4 sm:px-6 lg:px-8 bg-[#191E1B] text-white overflow-hidden scroll-mt-18"
      >
        {/* Faint Giant Watering-Can / Sprout Line-Art Watermark (00:21) */}
        <BotanicalWatermark className="absolute left-4 sm:left-12 top-6 w-72 h-72 sm:w-96 sm:h-96" />

        <div className="relative z-10 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left: Dark Minimalist Quote Form */}
          <ScrollReveal direction="left" className="lg:col-span-6 space-y-6">
            <div className="space-y-2">
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-white">
                Solicita una Cotización
              </h2>
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                submitToWeb3Forms(
                  {
                    subject: `Cotización rápida (${quoteForm.interest}) — Inicio`,
                    ...quoteForm,
                  },
                  setQuoteStatus,
                  () =>
                    setQuoteForm({
                      name: "",
                      email: "",
                      interest: "HydraTerra® 250 g (Hogar / Viveros)",
                      message: "",
                      botcheck: "",
                    })
                );
              }}
              className="space-y-3.5"
            >
              <input
                type="checkbox"
                name="botcheck"
                checked={Boolean(quoteForm.botcheck)}
                onChange={(e) =>
                  setQuoteForm({
                    ...quoteForm,
                    botcheck: e.target.checked ? "1" : "",
                  })
                }
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                className="hidden"
              />
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <input
                  type="text"
                  required
                  aria-label="Nombre completo"
                  placeholder="Nombre completo"
                  value={quoteForm.name}
                  onChange={(e) =>
                    setQuoteForm({ ...quoteForm, name: e.target.value })
                  }
                  className="w-full min-h-12 bg-[#232A26] border border-white/10 focus:border-[#5BAE38] text-white placeholder-white/45 text-sm px-4 py-3 rounded transition-colors"
                />
                <input
                  type="email"
                  required
                  aria-label="Correo electrónico"
                  placeholder="Correo electrónico"
                  value={quoteForm.email}
                  onChange={(e) =>
                    setQuoteForm({ ...quoteForm, email: e.target.value })
                  }
                  className="w-full min-h-12 bg-[#232A26] border border-white/10 focus:border-[#5BAE38] text-white placeholder-white/45 text-sm px-4 py-3 rounded transition-colors"
                />
              </div>

              <select
                aria-label="Producto o servicio de interés"
                value={quoteForm.interest}
                onChange={(e) =>
                  setQuoteForm({ ...quoteForm, interest: e.target.value })
                }
                className="w-full min-h-12 bg-[#232A26] border border-white/10 focus:border-[#5BAE38] text-white text-sm px-4 py-3 rounded transition-colors"
              >
                <option value="HydraTerra® 250 g (Hogar / Viveros)">
                  HydraTerra® 250 g (Hogar, Jardín y Viveros)
                </option>
                <option value="HydraTerra® BioShield (Agrícola / Fertirriego)">
                  HydraTerra® BioShield (Línea Profesional Agrícola)
                </option>
                <option value="Distribución Comercial">
                  Distribución / Punto de Venta
                </option>
                <option value="Servicios B2B e I+D">
                  Consultoría e I+D Industrial
                </option>
              </select>

              <textarea
                rows={3}
                required
                aria-label="Detalles de tu cultivo o consulta"
                placeholder="Cuéntanos cultivo, volumen estimado o consulta técnica..."
                value={quoteForm.message}
                onChange={(e) =>
                  setQuoteForm({ ...quoteForm, message: e.target.value })
                }
                className="w-full bg-[#232A26] border border-white/10 focus:border-[#5BAE38] text-white placeholder-white/45 text-sm px-4 py-3 rounded transition-colors resize-y"
              />

              <div className="pt-1 flex flex-wrap items-center gap-3">
                <button
                  type="submit"
                  disabled={quoteStatus === "sending"}
                  className="btn-brand-gradient text-white font-bold text-xs uppercase tracking-[0.1em] px-8 py-3.5 min-h-12 rounded cursor-pointer disabled:opacity-70 shadow-md"
                >
                  {quoteStatus === "sending"
                    ? "Enviando..."
                    : "Solicitar Cotización"}
                </button>
                <RequestCallbackButton
                  source="Cotización Rápida (Inicio)"
                  variant="dark"
                  className="min-h-12"
                />
                {quoteStatus === "ok" && (
                  <span className="text-xs font-semibold text-[#8CE563]">
                    ¡Solicitud recibida! Te contactaremos en breve.
                  </span>
                )}
                {quoteStatus === "error" && (
                  <span className="text-xs font-semibold text-amber-300">
                    No se pudo enviar; escríbenos al botón de WhatsApp.
                  </span>
                )}
              </div>
            </form>
          </ScrollReveal>

          {/* Right: 2 Official Products Cutout Composition + Direct PDF Downloads */}
          <ScrollReveal
            direction="right"
            delay={0.1}
            className="lg:col-span-6 space-y-5"
          >
            <div className="space-y-2">
              <h3 className="font-display text-2xl sm:text-3xl font-bold text-white">
                Cero Microplásticos
              </h3>
              <p className="text-sm text-white/75 leading-relaxed">
                <strong>HydraTerra® (250 g - 300×)</strong> de ciclo corto y
                efecto inmediato, junto a{" "}
                <strong>HydraTerra® BioShield® (250 g - 200×)</strong> con
                refuerzo polifenólico de mayor persistencia y soporte frente al
                estrés hídrico y salino.
              </p>
            </div>

            {/* Transparent Cutout of Both Real Pouches + Hydrated Gel Beaker on Grass */}
            <div className="relative flex justify-center py-2">
              <img
                src="/media/cutouts/cutout-bioshield-kit.webp"
                alt="Envases reales HydraTerra BioShield 4 kg e HydraTerra 250 g junto a gel hidratado"
                width={680}
                height={500}
                loading="lazy"
                decoding="async"
                className="w-full max-w-[460px] h-auto object-contain drop-shadow-[0_22px_36px_rgba(0,0,0,0.45)]"
              />
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <div className="pt-2">
                <Link
                  href="/hydraterra"
                  className="inline-flex items-center gap-2 bg-[#5BAE38] hover:bg-[#4B972C] text-white font-bold text-sm px-6 py-3 rounded transition-colors shadow-sm"
                >
                  <span>Conocer HydraTerra®</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* 5. SERVICES / APPLICATIONS — 5 PHOTO TABS + OVERLAPPING DOYPACK CUTOUT (00:24–00:28) */}
      <section
        id="aplicaciones"
        className="relative pt-20 pb-24 sm:pt-24 sm:pb-28 px-4 sm:px-6 lg:px-8 bg-white scroll-mt-18"
      >
        <div className="max-w-7xl mx-auto">
          <ScrollReveal className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div className="space-y-1.5">
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-neutral-950">
                Soluciones para cada escala productiva
              </h2>
            </div>
            <p className="text-sm text-neutral-600 max-w-md">
              Selecciona tu entorno para explorar dosis recomendadas, beneficios
              radiculares y modo de incorporación.
            </p>
          </ScrollReveal>

          {/* 5 Horizontal Rectangular Tab Cards (Active Tab Shows Photo Background like 00:25) */}
          <ScrollReveal delay={0.05}>
            <div
              role="tablist"
              aria-label="Entornos de aplicación"
              className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3.5 mb-12"
            >
              {APPLICATIONS.map((app) => {
                const Icon = app.icon;
                const isActive = app.id === activeApp.id;
                return (
                  <button
                    key={app.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveAppId(app.id)}
                    className={`group relative min-h-[118px] sm:min-h-[132px] rounded-md overflow-hidden p-4 text-left flex flex-col justify-between transition-all cursor-pointer border ${isActive
                      ? "border-[#5BAE38] text-white shadow-lg"
                      : "bg-[#F8FAF7] border-neutral-200/90 text-neutral-900 hover:border-[#5BAE38]"
                      }`}
                  >
                    {isActive && (
                      <>
                        <img
                          src={app.img}
                          width={600}
                          height={800}
                          decoding="async"
                          alt=""
                          aria-hidden="true"
                          className="absolute inset-0 w-full h-full object-cover"
                        />
                        <div
                          aria-hidden="true"
                          className="absolute inset-0 bg-gradient-to-t from-black/88 via-black/45 to-black/20"
                        />
                      </>
                    )}

                    <div
                      className={`relative z-10 w-9 h-9 rounded flex items-center justify-center transition-colors ${isActive
                        ? "bg-[#5BAE38] text-white"
                        : "bg-[#ECF5E8] text-[#3B7D20] group-hover:bg-[#5BAE38] group-hover:text-white"
                        }`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>

                    <span className="relative z-10 font-display text-sm font-bold leading-snug pt-3">
                      {app.title}
                    </span>
                  </button>
                );
              })}
            </div>
          </ScrollReveal>

          {/* Active Tab 2-Column Detail View (00:26–00:27) */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeApp.id}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center"
            >
              {/* Left Image with Overlapping Green Rectangular Label Box */}
              <div className="lg:col-span-5 relative sm:pr-6">
                <div className="rounded-md overflow-hidden aspect-[4/3.4] bg-neutral-100 shadow-md">
                  <img
                    src={activeApp.img}
                    width={600}
                    height={800}
                    decoding="async"
                    alt={activeApp.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="mt-3 sm:mt-0 sm:absolute sm:top-1/2 sm:-translate-y-1/2 sm:right-0 bg-[#5BAE38] text-white px-5 py-3.5 rounded shadow-lg max-w-[210px]">
                  <span className="block font-display text-sm sm:text-base font-bold leading-tight">
                    {activeApp.title}
                  </span>
                  <span className="block text-xs text-white/90 mt-0.5">
                    {activeApp.badgeLabel}
                  </span>
                </div>
              </div>

              {/* Right Text, 2-Column Bullets, Green Button & Big Green Phone Callout */}
              <div className="lg:col-span-7 space-y-5">
                <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-neutral-950 leading-tight">
                  {activeApp.headline}
                </h3>
                <p className="text-sm sm:text-base text-neutral-600 leading-relaxed">
                  {activeApp.desc}
                </p>

                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                  {activeApp.bullets.map((b) => (
                    <li
                      key={b}
                      className="flex items-start gap-2.5 text-xs sm:text-sm text-neutral-800 font-medium"
                    >
                      <span className="w-5 h-5 rounded border border-[#5BAE38] text-[#3B7D20] flex items-center justify-center shrink-0 mt-0.5">
                        <Check className="w-3 h-3 stroke-[2.5]" />
                      </span>
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap items-center gap-6 pt-4">
                  <Link
                    href={activeApp.href}
                    className="inline-flex items-center gap-2 btn-brand-gradient text-white font-bold text-sm px-7 py-3.5 rounded shadow-sm"
                  >
                    <span>{activeApp.ctaLabel}</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>

                  <div>
                    <span className="block text-xs text-neutral-500 font-medium">
                      ¿Consultas técnicas directas?
                    </span>
                    <a
                      href={companyInfo.phoneHref}
                      className="font-display text-lg sm:text-xl font-extrabold text-[#5BAE38] hover:text-[#3B7D20] transition-colors"
                    >
                      {companyInfo.phoneDisplay}
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Bottom-Left 3D Cutout Overlapping into Mint Gallery (Nature Vista 00:27–00:28) */}
        <FloatingCutout
          src="/media/cutouts/cutout-doypack-kit.webp"
          parallax="up"
          width={340}
          height={280}
          className="hidden xl:block absolute -bottom-16 left-6 w-64 z-20"
        />
      </section>

      {/* 6. GALLERY SECTION ON BOTANICAL MINT (#ECF5E8) WITH PORTRAIT OVERLAY CARDS (00:28–00:35) */}
      <SuperGallery variant="preview" />

      {/* 6.5. OFFICIAL VIDEO SHOWCASE — PREMIO AVONNI (DR. BRUNO URBANO) & EtM */}
      <section className="py-16 sm:py-22 px-4 sm:px-6 lg:px-8 bg-[#191E1B] text-white">
        <div className="max-w-6xl mx-auto space-y-6">
          <ScrollReveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <div className="space-y-1.5">
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-white">
                {activeVideo.title}
              </h2>
              <p className="text-xs sm:text-sm text-white/75 max-w-2xl leading-relaxed">
                {activeVideo.subtitle}
              </p>
            </div>

            {/* Video Switcher: Premio Avonni (Default) vs Cápsula EtM */}
            <div
              role="tablist"
              aria-label="Seleccionar video oficial"
              className="flex flex-wrap items-center gap-2 shrink-0"
            >
              <button
                type="button"
                role="tab"
                aria-selected={activeVideoKey === "avonni"}
                onClick={() => setActiveVideoKey("avonni")}
                className={`px-4 py-2 rounded text-xs font-bold transition-colors cursor-pointer border ${activeVideoKey === "avonni"
                  ? "bg-[#5BAE38] border-[#5BAE38] text-white shadow-sm"
                  : "bg-white/5 border-white/20 text-white/80 hover:bg-white/10"
                  }`}
              >
                Premio Avonni · Dr. Bruno Urbano (2m 05s)
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeVideoKey === "etm"}
                onClick={() => setActiveVideoKey("etm")}
                className={`px-4 py-2 rounded text-xs font-bold transition-colors cursor-pointer border ${activeVideoKey === "etm"
                  ? "bg-[#5BAE38] border-[#5BAE38] text-white shadow-sm"
                  : "bg-white/5 border-white/20 text-white/80 hover:bg-white/10"
                  }`}
              >
                Video Oficial EtM (3m 55s)
              </button>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.05}>
            <div className="rounded-md overflow-hidden border border-white/15 bg-black shadow-2xl">
              <video
                key={activeVideo.id}
                src={activeVideo.src}
                poster={activeVideo.poster}
                width={activeVideo.width}
                height={activeVideo.height}
                loading="lazy"
                controls
                playsInline
                preload="none"
                className="w-full max-h-[560px] object-contain bg-black block"
                aria-label={activeVideo.title}
              />
            </div>
          </ScrollReveal>

          {/* Key Highlights from the Avonni Documentary */}
          <ScrollReveal delay={0.08}>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 pt-1">
              {AVONNI_DOCUMENTARY_VIDEO.highlights.map((hl) => (
                <div
                  key={hl.label}
                  className="bg-white/[0.05] border border-white/12 rounded-md p-4 space-y-1"
                >
                  <span className="block text-[11px] font-bold uppercase tracking-wider text-[#8CE563]">
                    {hl.label}
                  </span>
                  <p className="text-xs text-white/82 leading-relaxed">
                    {hl.text}
                  </p>
                </div>
              ))}
            </div>
          </ScrollReveal>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            <p className="text-xs text-white/65">
              Presentado por{" "}
              <strong className="text-white">
                {AVONNI_DOCUMENTARY_VIDEO.speaker}
              </strong>{" "}
              · {AVONNI_DOCUMENTARY_VIDEO.speakerRole}
            </p>
            <Link
              href="/hydraterra#resultados"
              className="text-sm font-bold text-[#8CE563] hover:underline shrink-0"
            >
              Ver ensayos científicos →
            </Link>
          </div>
        </div>
      </section>

      {/* 7. PRESS, MILESTONES & VALIDATION WITH GREEN SQUARE DATE BADGES (00:43) */}
      <section className="relative py-20 sm:py-24 px-4 sm:px-6 lg:px-8 bg-white overflow-hidden">
        {/* Top-Right Overlapping Trowel + Soil + Strawberry Sprout Cutout (00:37) */}
        <FloatingCutout
          src="/media/cutouts/cutout-pala-sustrato-brote.webp"
          parallax="subtle"
          width={300}
          height={230}
          className="hidden lg:block absolute -top-10 right-6 w-56 xl:w-64 z-20"
        />

        <div className="relative z-10 max-w-7xl mx-auto">
          <ScrollReveal className="text-center max-w-2xl mx-auto mb-12 space-y-2">
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-neutral-950">
              Respaldo científico e institucional
            </h2>
          </ScrollReveal>

          <ScrollStaggerGrid className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {featuredPress.map((item, idx) => {
              const badge = PRESS_BADGES[idx] || { top: "2026", bottom: "Hito" };
              const photo = PRESS_IMAGES[idx % PRESS_IMAGES.length];
              return (
                <ScrollStaggerItem key={item.id}>
                  <article className="group h-full bg-white rounded-md border border-neutral-200/90 shadow-sm hover:shadow-lg transition-all overflow-hidden flex flex-col">
                    <div className="relative aspect-[16/10] bg-neutral-100 overflow-hidden">
                      <img
                        src={photo}
                        width={600}
                        height={800}
                        decoding="async"
                        alt={item.title}
                        loading="lazy"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      {/* Nature Vista Signature Green Square Date Badge (00:43) */}
                      <div className="absolute bottom-3 left-3 bg-[#5BAE38] text-white px-3 py-2 rounded text-center leading-tight shadow-md">
                        <span className="block font-display text-sm font-extrabold">
                          {badge.top}
                        </span>
                        <span className="block text-[10px] uppercase tracking-wider font-semibold">
                          {badge.bottom}
                        </span>
                      </div>
                    </div>

                    <div className="p-6 flex-1 flex flex-col justify-between gap-4">
                      <div className="space-y-2">
                        <span className="text-xs font-semibold text-[#3B7D20]">
                          {item.source} · {item.dateLabel}
                        </span>
                        <h3 className="font-display text-lg font-bold text-neutral-950 leading-snug">
                          {item.title}
                        </h3>
                        <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed line-clamp-3">
                          {item.summary}
                        </p>
                      </div>

                      <div className="pt-2">
                        {item.url ? (
                          <a
                            href={item.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#3B7D20] hover:text-[#5BAE38]"
                          >
                            <span>Leer publicación oficial</span>
                            <ArrowRight className="w-3.5 h-3.5" />
                          </a>
                        ) : (
                          <Link
                            href="/nosotros#prensa"
                            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#3B7D20] hover:text-[#5BAE38]"
                          >
                            <span>Ver trayectoria completa</span>
                            <ArrowRight className="w-3.5 h-3.5" />
                          </Link>
                        )}
                      </div>
                    </div>
                  </article>
                </ScrollStaggerItem>
              );
            })}
          </ScrollStaggerGrid>
        </div>
      </section>

      {/* 8. GET IN TOUCH SECTION WITH POTTED PLANT & SPOON/GRANULES CUTOUTS (00:44–00:46) */}
      <section className="relative py-20 sm:py-24 px-4 sm:px-6 lg:px-8 bg-[#F9FBF8] border-t border-neutral-200/70 overflow-hidden">
        {/* Top-Right Hand Tools & Plant Granules Cutout (00:44) */}
        <FloatingCutout
          src="/media/cutouts/cutout-cuchara-granulos.webp"
          parallax="down"
          width={270}
          height={220}
          className="hidden md:block absolute top-4 right-4 lg:right-10 w-48 lg:w-60 z-10"
        />

        <div className="relative z-10 max-w-6xl mx-auto">
          <ScrollReveal className="text-center max-w-xl mx-auto mb-12 space-y-2">
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-neutral-950 leading-tight">
              Llámanos o escríbenos en el formulario
            </h2>
          </ScrollReveal>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Left Column: Smiling Woman Holding Real HydraTerra 250g Cutout Over Grass Strip */}
            <ScrollReveal
              direction="left"
              className="lg:col-span-5 flex flex-col items-center justify-end"
            >
              <img
                src="/media/cutouts/cutout-mujer-doypack.webp"
                alt="Especialista sonriendo con el envase real Doypack de HydraTerra 250 g"
                width={460}
                height={500}
                loading="lazy"
                decoding="async"
                className="relative z-10 w-[85%] max-w-[360px] h-auto object-contain drop-shadow-[0_18px_28px_rgba(0,0,0,0.14)]"
              />
              <img
                src="/media/cutouts/grass-strip.webp"
                alt=""
                aria-hidden="true"
                width={540}
                height={110}
                loading="lazy"
                className="relative z-20 w-full max-w-[400px] h-12 sm:h-14 object-cover object-top -mt-6 pointer-events-none select-none"
              />
            </ScrollReveal>

            {/* Right Column: Clean Minimalist Contact Form (00:45–00:46) */}
            <ScrollReveal
              direction="right"
              delay={0.08}
              className="lg:col-span-7 bg-white p-6 sm:p-9 rounded-md shadow-sm border border-neutral-200/80"
            >
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  submitToWeb3Forms(
                    {
                      subject: "Nuevo mensaje desde Inicio - Andes GreenTech",
                      ...contactForm,
                    },
                    setContactStatus,
                    () =>
                      setContactForm({
                        name: "",
                        email: "",
                        phone: "",
                        message: "",
                        botcheck: "",
                      })
                  );
                }}
                className="space-y-4"
              >
                <input
                  type="checkbox"
                  name="botcheck"
                  checked={Boolean(contactForm.botcheck)}
                  onChange={(e) =>
                    setContactForm({
                      ...contactForm,
                      botcheck: e.target.checked ? "1" : "",
                    })
                  }
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                  className="hidden"
                />
                <input
                  type="text"
                  required
                  aria-label="Nombre completo"
                  placeholder="Nombre completo"
                  value={contactForm.name}
                  onChange={(e) =>
                    setContactForm({ ...contactForm, name: e.target.value })
                  }
                  className="w-full min-h-12 bg-[#F2F4F2] border border-transparent focus:border-[#5BAE38] focus:bg-white text-neutral-950 placeholder-neutral-500 text-sm px-4 py-3 rounded transition-colors"
                />
                <input
                  type="email"
                  required
                  aria-label="Correo electrónico"
                  placeholder="Correo electrónico"
                  value={contactForm.email}
                  onChange={(e) =>
                    setContactForm({ ...contactForm, email: e.target.value })
                  }
                  className="w-full min-h-12 bg-[#F2F4F2] border border-transparent focus:border-[#5BAE38] focus:bg-white text-neutral-950 placeholder-neutral-500 text-sm px-4 py-3 rounded transition-colors"
                />
                <input
                  type="tel"
                  aria-label="Teléfono o WhatsApp"
                  placeholder="Teléfono / WhatsApp"
                  value={contactForm.phone}
                  onChange={(e) =>
                    setContactForm({ ...contactForm, phone: e.target.value })
                  }
                  className="w-full min-h-12 bg-[#F2F4F2] border border-transparent focus:border-[#5BAE38] focus:bg-white text-neutral-950 placeholder-neutral-500 text-sm px-4 py-3 rounded transition-colors"
                />
                <textarea
                  rows={4}
                  required
                  aria-label="Escribe tu mensaje"
                  placeholder="Escribe tu consulta técnica o comercial..."
                  value={contactForm.message}
                  onChange={(e) =>
                    setContactForm({ ...contactForm, message: e.target.value })
                  }
                  className="w-full bg-[#F2F4F2] border border-transparent focus:border-[#5BAE38] focus:bg-white text-neutral-950 placeholder-neutral-500 text-sm px-4 py-3 rounded transition-colors resize-y"
                />

                <div className="pt-2 flex flex-wrap items-center gap-3">
                  <button
                    type="submit"
                    disabled={contactStatus === "sending"}
                    className="btn-brand-gradient text-white font-bold text-sm px-8 py-3.5 min-h-12 rounded cursor-pointer disabled:opacity-70 shadow-sm"
                  >
                    {contactStatus === "sending"
                      ? "Enviando..."
                      : "Enviar mensaje"}
                  </button>
                  <RequestCallbackButton
                    source="Contacto (Inicio)"
                    variant="light"
                    className="min-h-12"
                  />

                  {contactStatus === "ok" && (
                    <span className="text-xs sm:text-sm font-bold text-[#3B7D20]">
                      ¡Mensaje enviado! Te responderemos en menos de 24 h.
                    </span>
                  )}
                  {contactStatus === "error" && (
                    <span className="text-xs sm:text-sm font-bold text-[#b3261e]">
                      Error al enviar. Usa el botón de WhatsApp abajo a la derecha.
                    </span>
                  )}
                </div>
              </form>
            </ScrollReveal>
          </div>
        </div>
      </section>
    </main>
  );
}
