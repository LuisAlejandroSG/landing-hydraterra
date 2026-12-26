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
  Flame,
  AlertTriangle,
  Check,
  ArrowRight,
  FileDown,
  Award,
  Play,
} from "lucide-react";
import {
  claimsCopy,
  companyInfo,
  durationDisclaimer,
  durationFacts,
} from "@/data/landingData";
import { AVONNI_DOCUMENTARY_VIDEO } from "@/data/visualMediaCatalog";
import {
  captureLeadInCrm,
  submitToWeb3Forms as sendWeb3Form,
} from "@/lib/web3forms";
import RequestCallbackButton from "@/components/RequestCallbackButton";
import { PRESS_MILESTONES } from "@/data/pressData";
import { OrganicWaveDivider } from "@/components/OrganicWaves";
import HeroCarousel from "@/components/HeroCarousel";
import ProductComparison from "@/components/ProductComparison";
import SuperGallery from "@/components/SuperGallery";
import PromoVideoSection from "@/components/PromoVideoSection";
import ScientistBadge from "@/components/ScientistBadge";
import { FloatingCutout } from "@/components/FloatingCutout";
import {
  ScrollReveal,
  ScrollStaggerGrid,
  ScrollStaggerItem,
} from "@/components/ScrollReveal";

const PROBLEM_CARDS = [
  {
    icon: Droplets,
    title: "El agua se pierde antes de que la raíz la aproveche",
    desc: "En suelos arenosos, sustratos livianos o macetas, gran parte del riego percola rápido o se evapora en horas, dejando la zona radicular seca.",
  },
  {
    icon: Flame,
    title: "Regar más seguido cuesta tiempo, energía y dinero",
    desc: "Las olas de calor y la menor disponibilidad hídrica obligan a multiplicar turnos de riego, elevar el gasto operativo y perder margen en viveros y campo.",
  },
  {
    icon: AlertTriangle,
    title: "El estrés hídrico mata plantines y frena el crecimiento",
    desc: "Trasplantes recién establecidos, almácigos en despacho y plantas sin riego por unos días pierden vigor o mueren, mientras los geles sintéticos dejan microplásticos.",
  },
];

const HOW_IT_WORKS_STEPS = [
  {
    n: "01",
    title: "Absorbe",
    color: "bg-[#2C7FB8]",
    desc: "Al regar o llover, el gránulo seco de polisacáridos vegetales captura agua (hasta 300× su peso en HydraTerra® y hasta 200× en BioShield).",
  },
  {
    n: "02",
    title: "Retiene",
    color: "bg-[#3B7D20]",
    desc: "Forma un hidrogel estable junto a las raíces que reduce la pérdida de agua por drenaje rápido y evaporación.",
  },
  {
    n: "03",
    title: "Libera",
    color: "bg-[#191E1B]",
    desc: "Entrega el agua poco a poco a medida que el sustrato se seca: hasta ~30 días entre riegos con HydraTerra® y hasta ~70 días de persistencia en sustrato con BioShield.",
  },
  {
    n: "04",
    title: "Se degrada",
    color: "bg-[#B86A22]",
    desc: "Al cumplir su ciclo, la matriz vegetal se desintegra sin dejar microplásticos y aporta materia orgánica al suelo.",
  },
];

const APPLICATIONS = [
  {
    id: "jardin",
    title: "Casa & Jardín",
    icon: Flower2,
    img: "/media/photos/uso-cenital-macetas.webp",
    badgeLabel: "5 g/L de sustrato",
    headline: "Hidratación estable para macetas, jardines y césped",
    desc: "HydraTerra® 250 g almacena el agua de riego junto a las raíces y la entrega gradualmente a medida que el sustrato se seca, ayudando a espaciar riegos y proteger plantas ante olas de calor.",
    bullets: [
      "Espacia la frecuencia de riego habitual",
      "Origen 100% vegetal, sin acrilatos ni microplásticos",
      "Aplicación directa en trasplante o maceta (2–10 g)",
      "Clasificado como no peligroso (DS 57/2019 · NCh 2245)",
    ],
    href: "/hydraterra#usos-y-dosis",
    ctaLabel: "Ver usos y dosis",
  },
  {
    id: "viveros",
    title: "Viveros y Plantines",
    icon: Sprout,
    img: "/media/photos/vivero-riego-tecnificado-plantines.webp",
    badgeLabel: "5–10 g/L en bandejas",
    headline: "Uniformidad hídrica en propagación, despacho y trasplante",
    desc: "Protege cepellones, almácigos y bolsas de vivero frente a deshidratación rápida en invernadero y transporte, mejorando la retención de humedad en bandejas.",
    bullets: [
      "Mayor homogeneidad de tamaño y desarrollo",
      "Menores pérdidas en producción y trasplante",
      "Hasta +31,9% más agua retenida en bandejas de lechuga",
      "Aporta materia orgánica vegetal (66,4% en formulación)",
    ],
    href: "/hydraterra#usos-y-dosis",
    ctaLabel: "Ver dosis para viveros",
  },
  {
    id: "agricultura",
    title: "Agricultura y Frutales",
    icon: Tractor,
    img: "/media/photos/campo-aplicacion-hoyo-plantacion.webp",
    badgeLabel: "4–10 kg/ha · 20–30 g/planta",
    headline: "Eficiencia hídrica radicular y soporte en fertirriego",
    desc: "Optimiza el bulbo húmedo en hortalizas, berries y frutales. Nuestra línea profesional BioShield incorpora complejos polifenólicos que extienden la persistencia en sustrato hasta ~70 días.",
    bullets: [
      "Hasta 6× más agua útil en suelos arenosos",
      "50% menos frecuencia de riego en ensayo de albahaca",
      "BioShield apto para drench y fertirriego",
      "Respaldo técnico directo desde Concepción",
    ],
    href: "/hydraterra#productos",
    ctaLabel: "Comparar línea agrícola",
  },
  {
    id: "forestal",
    title: "Forestal y Secano",
    icon: Trees,
    img: "/media/photos/campo-plantador-mecanizado-forestal.webp",
    badgeLabel: "1–10 g/planta · CMPC 7,80 ha",
    headline: "Validado en plantación mecanizada sin obstrucciones",
    desc: "Evaluado en 7,80 ha de Pinus radiata en suelo Trumao: flujo estable sin grumos en cabezal plantador mecanizado y sobre 98% de sobrevivencia.",
    bullets: [
      ">98% sobrevivencia en ensayo forestal CMPC",
      "Sin obstrucciones ni tiempos muertos en maquinaria",
      "100% desintegración en compostaje (ensayado según ISO 20200)",
      "Sin acrilatos ni derivados petroquímicos",
    ],
    href: "/hydraterra#evidencia",
    ctaLabel: "Ver validación forestal",
  },
  {
    id: "industrial",
    title: "Industria y Minería",
    icon: Factory,
    img: "/images/escala-mineria.jpg",
    badgeLabel: "Formulaciones B2B",
    headline: "Biopolímeros funcionales a medida para procesos críticos",
    desc: "Desarrollamos y escalamos matrices vegetales absorbentes para control de humedad, manejo de lodos y transferencia tecnológica industrial.",
    bullets: [
      "I+D aplicada y formulación a medida",
      "Caracterización fisicoquímica en laboratorio",
      "Alternativa vegetal a polímeros sintéticos",
      claimsCopy.patent,
    ],
    href: "/servicios",
    ctaLabel: "Explorar servicios B2B",
  },
];

// 3 piezas curadas para la portada (ensayo con/sin, campo y laboratorio)
const CURATED_TRIO = [
  {
    tag: "Ensayo controlado",
    title: "Albahaca sin vs. con HydraTerra®",
    caption:
      "Bajo restricción hídrica: +13 días antes del punto de marchitez permanente y 50% menos eventos de riego.",
    src: "/media/photos/ensayo-albahaca-con-vs-sin.webp",
    alt: "Comparativa de albahaca sin HydraTerra frente a albahaca con HydraTerra",
  },
  {
    tag: "Campo · CMPC 7,80 ha",
    title: "Plantación forestal mecanizada",
    caption:
      "Evaluado en Pinus radiata en suelo Trumao: flujo homogéneo sin obstrucciones y >98% de sobrevivencia.",
    src: "/media/photos/campo-plantador-mecanizado-forestal.webp",
    alt: "Maquinaria de plantación forestal mecanizada en ensayo de 7,80 hectáreas con HydraTerra",
  },
  {
    tag: "Laboratorio UdeC",
    title: "Gránulo seco vs. hidrogel hidratado",
    caption:
      "Caracterización fisicoquímica en laboratorio: absorción hasta 300× p/p y pH 5,79 (ligeramente ácido).",
    src: "/media/photos/lab-comparativa-seco-vs-gel.webp",
    alt: "Comparativa en laboratorio entre gránulos secos e hidrogel vegetal hidratado HydraTerra",
  },
];

const PRESS_IMAGES = [
  "/media/photos/campo-plantador-mecanizado-forestal.webp",
  "/media/photos/udec-investigadora-pesaje-analitico.webp",
  "/media/photos/ensayo-albahaca-con-vs-sin.webp",
];

const PRESS_BADGES = [
  { top: "2026", bottom: "Avonni" },
  { top: "2026", bottom: "Prensa" },
  { top: "2026", bottom: "Startup" },
];

export default function CorporateHomeClient() {
  const [activeAppId, setActiveAppId] = useState(APPLICATIONS[0].id);
  const activeApp =
    APPLICATIONS.find((a) => a.id === activeAppId) || APPLICATIONS[0];

  // Priorizar Premio Avonni primero en la portada
  const avonniItem = PRESS_MILESTONES.find((m) => m.id === "premio-avonni-2026");
  const otherPress = PRESS_MILESTONES.filter(
    (m) => m.featured && m.id !== "premio-avonni-2026"
  ).slice(0, 2);
  const featuredPress = avonniItem ? [avonniItem, ...otherPress] : otherPress;

  const [contactForm, setContactForm] = useState({
    name: "",
    email: "",
    phone: "",
    interest: "HydraTerra® 250 g (Hogar / Viveros)",
    message: "",
    botcheck: "",
  });
  const [contactStatus, setContactStatus] = useState("idle");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setContactStatus("sending");
    try {
      const payload = {
        subject: `Cotización / Consulta (${contactForm.interest}) — Inicio`,
        ...contactForm,
      };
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
        setContactStatus("ok");
        setContactForm({
          name: "",
          email: "",
          phone: "",
          interest: "HydraTerra® 250 g (Hogar / Viveros)",
          message: "",
          botcheck: "",
        });
      } else {
        setContactStatus("error");
      }
    } catch {
      setContactStatus("error");
    }
  };

  return (
    <main className="bg-white text-[#141815]">
      {/* 1. HERO: qué es y para quién */}
      <HeroCarousel />

      {/* 2. EL PROBLEMA + VIDEO DEL DR. BRUNO URBANO EXPLICANDO */}
      <section
        id="el-problema"
        className="relative py-18 sm:py-22 px-4 sm:px-6 lg:px-8 bg-[#F9FBF8] border-b border-neutral-200/80 overflow-hidden scroll-mt-18"
      >
        <FloatingCutout
          src="/media/cutouts/cutout-hojas-esquina.webp"
          parallax="down"
          width={300}
          height={300}
          className="hidden md:block absolute -top-16 -right-16 w-56 lg:w-68 opacity-85 z-0 rotate-180"
        />

        <div className="relative z-10 max-w-7xl mx-auto space-y-12">
          <ScrollReveal className="max-w-3xl space-y-2.5">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#3B7D20]">
              El problema
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-neutral-950 leading-tight">
              Regar no basta si el agua se escapa antes de llegar a la raíz
            </h2>
            <p className="text-sm sm:text-base text-neutral-600 leading-relaxed">
              Entre drenaje rápido, evaporación y olas de calor, gran parte del
              agua aplicada nunca es aprovechada por la planta. Y los hidrogeles
              petroquímicos tradicionales resuelven una parte dejando residuos
              plásticos en el suelo.
            </p>
          </ScrollReveal>

          <ScrollStaggerGrid className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {PROBLEM_CARDS.map((card) => {
              const Icon = card.icon;
              return (
                <ScrollStaggerItem key={card.title}>
                  <article className="h-full bg-white rounded-md border border-neutral-200 p-6 sm:p-7 space-y-3 shadow-2xs">
                    <div className="w-11 h-11 rounded bg-[#ECF5E8] text-[#2F6B18] flex items-center justify-center">
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <h3 className="font-display text-lg font-bold text-neutral-950 leading-snug">
                      {card.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed">
                      {card.desc}
                    </p>
                  </article>
                </ScrollStaggerItem>
              );
            })}
          </ScrollStaggerGrid>

          {/* Video del Dr. Bruno Urbano explicando el problema y la solución vegetal */}
          <ScrollReveal delay={0.05}>
            <div className="bg-[#191E1B] text-white rounded-md overflow-hidden shadow-xl border border-white/10">
              <div className="grid grid-cols-1 lg:grid-cols-12 items-center">
                <div className="lg:col-span-7 bg-black">
                  <video
                    src={AVONNI_DOCUMENTARY_VIDEO.src}
                    poster={AVONNI_DOCUMENTARY_VIDEO.poster}
                    width={AVONNI_DOCUMENTARY_VIDEO.width}
                    height={AVONNI_DOCUMENTARY_VIDEO.height}
                    loading="lazy"
                    controls
                    playsInline
                    preload="none"
                    className="w-full aspect-video object-contain bg-black block"
                    aria-label={AVONNI_DOCUMENTARY_VIDEO.title}
                  />
                </div>
                <div className="lg:col-span-5 p-6 sm:p-8 space-y-4">
                  <span className="inline-block text-xs font-bold uppercase tracking-[0.14em] text-[#8CE563]">
                    {AVONNI_DOCUMENTARY_VIDEO.eyebrow}
                  </span>
                  <h3 className="font-display text-xl sm:text-2xl font-extrabold text-white leading-snug">
                    {AVONNI_DOCUMENTARY_VIDEO.speaker} explica el desafío hídrico y cómo nace HydraTerra®
                  </h3>
                  <p className="text-xs sm:text-sm text-white/80 leading-relaxed">
                    {AVONNI_DOCUMENTARY_VIDEO.subtitle}
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
                    {AVONNI_DOCUMENTARY_VIDEO.highlights.slice(0, 2).map((hl) => (
                      <div
                        key={hl.label}
                        className="bg-white/[0.06] border border-white/12 rounded p-3 space-y-1"
                      >
                        <span className="block text-[11px] font-bold uppercase tracking-wider text-[#8CE563]">
                          {hl.label}
                        </span>
                        <p className="text-[11px] text-white/80 leading-relaxed">
                          {hl.text}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* 3. CÓMO FUNCIONA, EN 4 PASOS (con fondo fotográfico y transformación seco -> gel) */}
      <OrganicWaveDivider
        topColor="#F9FBF8"
        bottomColor="#5BAE38"
        accentColor="#DDA83F"
      />
      <section
        id="como-funciona"
        className="relative py-16 sm:py-22 px-4 sm:px-6 lg:px-8 bg-[#5BAE38] text-white overflow-hidden scroll-mt-18"
      >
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

        <div className="relative z-10 max-w-7xl mx-auto space-y-10">
          <ScrollReveal className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
            <div className="lg:col-span-7 space-y-2">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-white/85">
                Cómo funciona
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-white">
                Cuatro pasos para retener agua junto a la raíz
              </h2>
            </div>
            <p className="lg:col-span-5 text-sm sm:text-base text-white/92 leading-relaxed">
              No reemplaza el riego: captura el agua que aplicas o cae por
              lluvia, la mantiene disponible en la rizosfera y la libera
              gradualmente.
            </p>
          </ScrollReveal>

          <ScrollStaggerGrid className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {HOW_IT_WORKS_STEPS.map((st) => (
              <ScrollStaggerItem key={st.n}>
                <article className="h-full bg-white text-neutral-950 rounded-md p-6 shadow-md space-y-3">
                  <span
                    className={`inline-flex items-center justify-center w-9 h-9 rounded ${st.color} text-white font-display font-extrabold text-sm`}
                  >
                    {st.n}
                  </span>
                  <h3 className="font-display text-lg font-extrabold text-neutral-950">
                    {st.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed">
                    {st.desc}
                  </p>
                </article>
              </ScrollStaggerItem>
            ))}
          </ScrollStaggerGrid>

          {/* Transformación visual real en placas Petri + explicación de duración */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
            <div className="lg:col-span-6 grid grid-cols-2 gap-3.5">
              <figure className="rounded-md overflow-hidden bg-white shadow-md flex flex-col">
                <div className="aspect-[16/10] overflow-hidden">
                  <img
                    src="/media/photos/udec-petri-granulos-secos.webp"
                    alt="Gránulos secos de HydraTerra en placa Petri"
                    width={800}
                    height={500}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover"
                  />
                </div>
                <figcaption className="px-3 py-2 text-xs font-bold text-neutral-900 text-center">
                  1. Gránulo seco (envase 250 g)
                </figcaption>
              </figure>
              <figure className="rounded-md overflow-hidden bg-white shadow-md flex flex-col">
                <div className="aspect-[16/10] overflow-hidden">
                  <img
                    src="/media/photos/udec-petri-hidrogel-hidratado.webp"
                    alt="Hidrogel vegetal HydraTerra hidratado hasta 300 veces su peso"
                    width={800}
                    height={500}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover"
                  />
                </div>
                <figcaption className="px-3 py-2 text-xs font-bold text-[#2F6B18] bg-[#ECF5E8] text-center">
                  2. Hidrogel activado (hasta 300×)
                </figcaption>
              </figure>
            </div>

            <div className="lg:col-span-6 flex flex-col justify-between gap-3">
              {durationFacts.map((item) => (
                <div
                  key={item.id}
                  className="flex-1 bg-[#191E1B]/80 border border-white/20 rounded-md px-5 py-3.5 text-xs sm:text-sm text-white/95 flex flex-col justify-center"
                >
                  <strong className="text-[#8CE563]">
                    {item.product} ({item.value}):
                  </strong>{" "}
                  <span>
                    {item.what}. {item.condition}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
      <OrganicWaveDivider
        topColor="#5BAE38"
        bottomColor="#191E1B"
        accentColor="#3FA9D6"
      />

      {/* 4. HYDRATERRA VS. BIOSHIELD, COMPARADOS */}
      <ProductComparison id="productos" quoteHref="#cotizar" />

      {/* 5. SOLUCIONES POR TIPO DE CLIENTE */}
      <section
        id="aplicaciones"
        className="relative py-20 sm:py-24 px-4 sm:px-6 lg:px-8 bg-white scroll-mt-18"
      >
        <div className="max-w-7xl mx-auto">
          <ScrollReveal className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div className="space-y-1.5">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#3B7D20]">
                Soluciones por tipo de cliente
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-neutral-950">
                Del macetero a la plantación forestal
              </h2>
            </div>
            <p className="text-sm text-neutral-600 max-w-md">
              Selecciona tu entorno para ver dosis de referencia, beneficios
              principales y formulación recomendada.
            </p>
          </ScrollReveal>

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
                    className={`group relative min-h-[118px] sm:min-h-[132px] rounded-md overflow-hidden p-4 text-left flex flex-col justify-between transition-all cursor-pointer border ${
                      isActive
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
                      className={`relative z-10 w-9 h-9 rounded flex items-center justify-center transition-colors ${
                        isActive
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

          <AnimatePresence mode="wait">
            <motion.div
              key={activeApp.id}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center"
            >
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
                <div className="mt-3 sm:mt-0 sm:absolute sm:top-1/2 sm:-translate-y-1/2 sm:right-0 bg-[#5BAE38] text-white px-5 py-3.5 rounded shadow-lg max-w-[215px]">
                  <span className="block font-display text-sm sm:text-base font-bold leading-tight">
                    {activeApp.title}
                  </span>
                  <span className="block text-xs text-white/90 mt-0.5">
                    {activeApp.badgeLabel}
                  </span>
                </div>
              </div>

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

        {/* Recorte flotante Doypack */}
        <FloatingCutout
          src="/media/cutouts/cutout-doypack-kit.webp"
          parallax="up"
          width={320}
          height={260}
          className="hidden xl:block absolute -bottom-16 left-6 w-60 z-20"
        />
      </section>

      {/* 6. EVIDENCIA EN PORTADA: CMPC (7,80 ha, >98%) + ENSAYO DE ALBAHACA */}
      <section
        id="evidencia"
        className="py-20 sm:py-24 px-4 sm:px-6 lg:px-8 bg-[#F9FBF8] border-t border-neutral-200/70 scroll-mt-18"
      >
        <div className="max-w-7xl mx-auto space-y-12">
          <ScrollReveal className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-1.5 max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#2F6B18]">
                Evidencia en campo y ensayo controlado
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-neutral-950">
                Resultados medidos en CMPC y en ensayos agronómicos
              </h2>
            </div>
            <Link
              href="/hydraterra#evidencia"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-[#2F6B18] hover:underline shrink-0"
            >
              <span>Ver todos los ensayos</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </ScrollReveal>

          {/* Dos pruebas principales: CMPC (con clip real en terreno) + Ensayo de albahaca */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Prueba 1: Caso CMPC */}
            <ScrollReveal
              direction="left"
              className="lg:col-span-7 bg-[#191E1B] text-white rounded-md overflow-hidden shadow-lg flex flex-col justify-between"
            >
              <div className="aspect-[16/9] bg-black overflow-hidden">
                <video
                  src="/media/videos/clip-avonni-campo-cmpc.mp4"
                  poster="/media/photos/campo-plantador-mecanizado-forestal.webp"
                  width={960}
                  height={540}
                  loading="lazy"
                  controls
                  muted
                  playsInline
                  preload="none"
                  className="w-full h-full object-cover block"
                  aria-label="Video real en terreno de plantación forestal mecanizada CMPC con HydraTerra"
                />
              </div>
              <div className="p-6 sm:p-8 space-y-4">
                <span className="inline-block text-xs font-bold uppercase tracking-[0.14em] text-[#8CE563]">
                  Validación operacional · CMPC Forestal
                </span>
                <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-white leading-tight">
                  7,80 ha mecanizadas con más de 98% de sobrevivencia
                </h3>
                <p className="text-xs sm:text-sm text-white/80 leading-relaxed">
                  En suelo Trumao con <em>Pinus radiata</em>, HydraTerra® y
                  BioShield fueron los únicos hidrogeles evaluados con flujo
                  estable y sin obstrucción del cabezal plantador frente a dos
                  polímeros sintéticos, recomendados por Gerencia I+D Forestal
                  CMPC para la campaña 2026/2027.
                </p>
                <div className="grid grid-cols-3 gap-3 pt-1">
                  <div className="bg-white/8 rounded p-3">
                    <span className="block font-display text-xl sm:text-2xl font-extrabold text-[#8CE563]">
                      7,80 ha
                    </span>
                    <span className="block text-[11px] text-white/75">
                      Superficie evaluada
                    </span>
                  </div>
                  <div className="bg-white/8 rounded p-3">
                    <span className="block font-display text-xl sm:text-2xl font-extrabold text-[#8CE563]">
                      &gt;98%
                    </span>
                    <span className="block text-[11px] text-white/75">
                      Sobrevivencia
                    </span>
                  </div>
                  <div className="bg-white/8 rounded p-3">
                    <span className="block font-display text-xl sm:text-2xl font-extrabold text-[#8CE563]">
                      0
                    </span>
                    <span className="block text-[11px] text-white/75">
                      Obstrucciones
                    </span>
                  </div>
                </div>
                <div className="pt-2">
                  <a
                    href="/media/docs/informe-validacion-forestal-cmpc.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-[#5BAE38] hover:bg-[#4B972C] text-white font-bold text-xs sm:text-sm px-5 py-2.5 rounded transition-colors"
                  >
                    <FileDown className="w-4 h-4" />
                    <span>Descargar informe CMPC (PDF)</span>
                  </a>
                </div>
              </div>
            </ScrollReveal>

            {/* Prueba 2: Ensayo de albahaca */}
            <ScrollReveal
              direction="right"
              delay={0.06}
              className="lg:col-span-5 bg-white text-neutral-950 rounded-md border border-neutral-200 overflow-hidden shadow-md flex flex-col justify-between"
            >
              <div className="aspect-[16/10] bg-neutral-100 overflow-hidden">
                <img
                  src="/media/photos/ensayo-albahaca-con-vs-sin.webp"
                  alt="Ensayo comparativo de albahaca sin HydraTerra versus con HydraTerra"
                  width={1200}
                  height={750}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6 sm:p-7 space-y-4 flex-1 flex flex-col justify-between">
                <div className="space-y-3">
                  <span className="inline-block text-xs font-bold uppercase tracking-[0.14em] text-[#2F6B18]">
                    Ensayo controlado · Albahaca
                  </span>
                  <h3 className="font-display text-xl sm:text-2xl font-extrabold text-neutral-950 leading-tight">
                    50% menos riegos y +13 días antes de marchitez
                  </h3>
                  <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed">
                    En ensayo comparativo de albahaca se mantuvo un desarrollo
                    vegetativo equivalente pasando de 8 a 4 riegos, y bajo
                    restricción hídrica el punto de marchitez permanente se
                    retrasó 13 días frente al testigo sin producto.
                  </p>
                </div>

                <div className="space-y-2.5 pt-2 border-t border-neutral-200 text-xs text-neutral-600">
                  <p>
                    <strong className="text-neutral-900">
                      Ensayos ambientales (UDT–UdeC):
                    </strong>{" "}
                    {claimsCopy.standards}.
                  </p>
                  <p className="text-[11px] text-neutral-500">
                    {claimsCopy.iso20200Scope}
                  </p>
                </div>
              </div>
            </ScrollReveal>
          </div>

          {/* 3 piezas visuales clave en vez de la galería completa de 90 piezas */}
          <div className="space-y-5 pt-2">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
              <h3 className="font-display text-xl sm:text-2xl font-extrabold text-neutral-950">
                Tres vistas rápidas: ensayo, campo y laboratorio
              </h3>
              <Link
                href="/galeria"
                className="inline-flex items-center gap-1.5 text-sm font-bold text-[#2F6B18] hover:underline"
              >
                <span>Ver galería completa</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <ScrollStaggerGrid className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {CURATED_TRIO.map((item) => (
                <ScrollStaggerItem key={item.title}>
                  <figure className="h-full bg-white rounded-md border border-neutral-200 overflow-hidden shadow-2xs flex flex-col">
                    <div className="aspect-[16/10] bg-neutral-100 overflow-hidden">
                      <img
                        src={item.src}
                        alt={item.alt}
                        width={800}
                        height={500}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <figcaption className="p-5 space-y-1.5 flex-1">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-[#3B7D20]">
                        {item.tag}
                      </span>
                      <h4 className="font-display text-base font-bold text-neutral-950">
                        {item.title}
                      </h4>
                      <p className="text-xs text-neutral-600 leading-relaxed">
                        {item.caption}
                      </p>
                    </figcaption>
                  </figure>
                </ScrollStaggerItem>
              ))}
            </ScrollStaggerGrid>
          </div>
        </div>
      </section>

      {/* 6.5. GALERÍA VISUAL INTERACTIVA (con filtros, preview de video y zoom) */}
      <SuperGallery variant="preview" />

      {/* 6.8. VIDEOS OFICIALES Y REELS PROMOCIONALES EN ACCIÓN */}
      <OrganicWaveDivider
        topColor="#ECF5E8"
        bottomColor="#5BAE38"
        accentColor="#DDA83F"
      />
      <PromoVideoSection />
      <OrganicWaveDivider
        topColor="#5BAE38"
        bottomColor="#FFFFFF"
        accentColor="#47A7D3"
        flip
      />

      {/* 7. PREMIO Y PRENSA */}
      <section
        id="prensa"
        className="relative py-20 sm:py-24 px-4 sm:px-6 lg:px-8 bg-white overflow-hidden scroll-mt-18"
      >
        <FloatingCutout
          src="/media/cutouts/cutout-pala-sustrato-brote.webp"
          parallax="subtle"
          width={300}
          height={230}
          className="hidden lg:block absolute -top-10 right-6 w-56 xl:w-64 z-20"
        />
        <div className="relative z-10 max-w-7xl mx-auto space-y-10">
          <ScrollReveal className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-1.5 max-w-2xl">
              <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.16em] text-[#3B7D20]">
                <Award className="w-4 h-4" aria-hidden="true" />
                <span>Premio y prensa</span>
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-neutral-950">
                Premio Nacional Avonni 2026 y cobertura en medios
              </h2>
            </div>
            <Link
              href="/nosotros#video-avonni"
              className="inline-flex items-center gap-2 text-sm font-bold text-[#2F6B18] hover:underline shrink-0"
            >
              <Play className="w-4 h-4" aria-hidden="true" />
              <span>Ver documental Avonni en Nosotros</span>
            </Link>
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
                        height={375}
                        decoding="async"
                        alt={item.title}
                        loading="lazy"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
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
                          {item.source} · {item.date}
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
                            <span>Leer publicación</span>
                            <ArrowRight className="w-3.5 h-3.5" />
                          </a>
                        ) : (
                          <Link
                            href="/nosotros"
                            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#3B7D20] hover:text-[#5BAE38]"
                          >
                            <span>Ver trayectoria</span>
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

      {/* 8. QUIÉNES SOMOS (VERSIÓN CORTA, CON EL DR. URBANO) */}
      <section
        id="quienes-somos"
        className="relative pt-16 sm:pt-20 pb-0 px-4 sm:px-6 lg:px-8 bg-[#F9FBF8] border-t border-neutral-200/70 overflow-hidden scroll-mt-18"
      >
        <div className="relative z-10 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-end">
          <ScrollReveal
            direction="left"
            className="lg:col-span-5 relative flex flex-col items-center justify-end pt-4 order-2 lg:order-1"
          >
            <div className="relative w-full max-w-[360px] mx-auto flex justify-center">
              <img
                src="/media/cutouts/cutout-cientifico.webp"
                alt="Dr. Bruno Urbano Cantillana — Fundador y Director Científico de Andes GreenTech"
                width={520}
                height={700}
                loading="lazy"
                decoding="async"
                className="relative z-10 w-[76%] sm:w-[80%] h-auto object-contain drop-shadow-[0_18px_28px_rgba(0,0,0,0.14)]"
              />
              <div className="absolute bottom-6 sm:bottom-8 left-1/2 -translate-x-1/2 z-30 w-max max-w-[92%]">
                <ScientistBadge role="Fundador & Director Científico · UdeC" />
              </div>
            </div>
            <div className="relative z-20 w-[112%] -mx-[6%] -mt-10 sm:-mt-12 pointer-events-none select-none">
              <img
                src="/media/cutouts/grass-strip.webp"
                alt=""
                aria-hidden="true"
                width={900}
                height={220}
                loading="lazy"
                className="w-full h-14 sm:h-18 object-cover object-top"
              />
            </div>
          </ScrollReveal>

          <ScrollReveal
            direction="right"
            delay={0.08}
            className="lg:col-span-7 pb-14 lg:pb-18 space-y-5 order-1 lg:order-2"
          >
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#3B7D20]">
              Quiénes somos
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-neutral-950 leading-tight">
              Nacimos en Concepción para llevar la química de biopolímeros al suelo real
            </h2>
            <p className="text-sm sm:text-base text-neutral-600 leading-relaxed">
              <strong>Andes GreenTech</strong> es una empresa de base
              científico-tecnológica fundada por el{" "}
              <strong>Dr. Bruno Urbano Cantillana</strong> a partir de
              investigación iniciada en 2021 en la Universidad de Concepción
              (Fondef IDeA), con respaldo de CORFO y Start-Up Chile.
            </p>
            <p className="text-sm sm:text-base text-neutral-600 leading-relaxed">
              Nuestra tecnología cuenta con{" "}
              <strong>{claimsCopy.patent}</strong> y ha sido{" "}
              {claimsCopy.standards.toLowerCase()}.
            </p>
            <div className="pt-1 flex flex-wrap gap-3">
              <Link
                href="/nosotros"
                className="inline-flex items-center gap-2 btn-brand-gradient text-white font-bold text-sm px-6 py-3 rounded shadow-sm"
              >
                <span>Conocer nuestra historia y video Avonni</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/servicios"
                className="inline-flex items-center justify-center border border-neutral-300 hover:border-[#5BAE38] text-neutral-800 hover:text-[#2F6B18] font-bold text-sm px-6 py-3 rounded transition-colors"
              >
                Servicios I+D B2B
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* 9. COTIZACIÓN Y CONTACTO (UNIFICADO AL FINAL) */}
      <section
        id="cotizar"
        className="relative py-20 sm:py-24 px-4 sm:px-6 lg:px-8 bg-[#191E1B] text-white overflow-hidden scroll-mt-18"
      >
        <FloatingCutout
          src="/media/cutouts/cutout-cuchara-granulos.webp"
          parallax="down"
          width={250}
          height={200}
          className="hidden lg:block absolute top-6 right-8 w-44 xl:w-52 opacity-90 z-10"
        />

        <div className="relative z-10 max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <ScrollReveal direction="left" className="lg:col-span-5 space-y-5">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#8CE563]">
                Cotización y contacto
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-white leading-tight">
                Te ayudamos a elegir producto y dosis
              </h2>
              <p className="text-sm text-white/80 leading-relaxed">
                Cuéntanos si buscas <strong>HydraTerra® 250 g</strong> (jardín,
                vivero, forestal) o <strong>BioShield</strong> (agricultura y
                fertirriego), tu cultivo y volumen aproximado.
              </p>

              <div className="flex flex-col items-center lg:items-start pt-2">
                <img
                  src="/media/cutouts/cutout-mujer-doypack.webp"
                  alt="Especialista con envase Doypack HydraTerra 250 g"
                  width={360}
                  height={400}
                  loading="lazy"
                  decoding="async"
                  className="w-56 sm:w-64 h-auto object-contain drop-shadow-[0_18px_28px_rgba(0,0,0,0.45)]"
                />
              </div>

              <div className="text-xs text-white/70 space-y-1">
                <p>
                  Teléfono y WhatsApp:{" "}
                  <a
                    href={companyInfo.phoneHref}
                    className="text-[#8CE563] font-bold hover:underline"
                  >
                    {companyInfo.phoneDisplay}
                  </a>
                </p>
                <p>
                  Correo:{" "}
                  <a
                    href={`mailto:${companyInfo.email}`}
                    className="text-white hover:text-[#8CE563]"
                  >
                    {companyInfo.email}
                  </a>
                </p>
              </div>
            </ScrollReveal>

            <ScrollReveal
              direction="right"
              delay={0.08}
              className="lg:col-span-7 bg-white text-neutral-950 p-6 sm:p-9 rounded-md shadow-xl"
            >
              <form onSubmit={handleSubmit} className="space-y-4">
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
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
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
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input
                    type="tel"
                    aria-label="Teléfono o WhatsApp"
                    placeholder="Teléfono / WhatsApp (opcional)"
                    value={contactForm.phone}
                    onChange={(e) =>
                      setContactForm({ ...contactForm, phone: e.target.value })
                    }
                    className="w-full min-h-12 bg-[#F2F4F2] border border-transparent focus:border-[#5BAE38] focus:bg-white text-neutral-950 placeholder-neutral-500 text-sm px-4 py-3 rounded transition-colors"
                  />
                  <select
                    aria-label="Producto o servicio de interés"
                    value={contactForm.interest}
                    onChange={(e) =>
                      setContactForm({
                        ...contactForm,
                        interest: e.target.value,
                      })
                    }
                    className="w-full min-h-12 bg-[#F2F4F2] border border-transparent focus:border-[#5BAE38] focus:bg-white text-neutral-950 text-sm px-4 py-3 rounded transition-colors"
                  >
                    <option value="HydraTerra® 250 g (Hogar / Viveros)">
                      HydraTerra® 250 g (Hogar, Jardín y Viveros)
                    </option>
                    <option value="HydraTerra® BioShield (Agrícola / Fertirriego)">
                      HydraTerra® BioShield (Agrícola / Fertirriego)
                    </option>
                    <option value="Distribución / Punto de Venta">
                      Distribución / Punto de Venta
                    </option>
                    <option value="Servicios B2B e I+D">
                      Servicios B2B e I+D Industrial
                    </option>
                  </select>
                </div>

                <textarea
                  rows={4}
                  required
                  aria-label="Detalles de tu cultivo o consulta"
                  placeholder="Cuéntanos cultivo, superficie o número de plantas, y tu consulta..."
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
                      : "Solicitar cotización"}
                  </button>
                  <RequestCallbackButton
                    source="Cotización y Contacto (Inicio)"
                    variant="light"
                    className="min-h-12"
                  />

                  {contactStatus === "ok" && (
                    <span className="text-xs sm:text-sm font-bold text-[#3B7D20]">
                      ¡Solicitud recibida! Te responderemos en menos de 24 h.
                    </span>
                  )}
                  {contactStatus === "error" && (
                    <span className="text-xs sm:text-sm font-bold text-[#b3261e]">
                      No se pudo enviar. Escríbenos por WhatsApp abajo a la
                      derecha.
                    </span>
                  )}
                </div>
                <p className="text-[11px] text-neutral-500">
                  {durationDisclaimer}
                </p>
              </form>
            </ScrollReveal>
          </div>
        </div>
      </section>
    </main>
  );
}
