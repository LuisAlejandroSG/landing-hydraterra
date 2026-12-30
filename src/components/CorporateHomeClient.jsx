"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Sprout,
  Trees,
  Flower2,
  Tractor,
  Factory,
  Droplets,
  Flame,
  AlertTriangle,
  ArrowRight,
  FileDown,
  Award,
  Play,
} from "lucide-react";
import {
  claimsCopy,
  companyInfo,
  durationDisclaimer,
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
import SectorCarousel from "@/components/SectorCarousel";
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
    <main className="bg-white text-[#111F17]">
      {/* 1. HERO: Editorial fijo con fotografía dinámica */}
      <HeroCarousel />

      {/* 2. EL PROBLEMA + VIDEO DEL DR. BRUNO URBANO */}
      <section
        id="el-problema"
        className="relative py-18 sm:py-22 px-4 sm:px-6 lg:px-8 bg-[#F7F9F7] border-b border-[#DDE5DF] overflow-clip scroll-mt-18"
      >
        <FloatingCutout
          src="/media/cutouts/cutout-hojas-esquina.webp"
          parallax="down"
          width={300}
          height={300}
          className="hidden md:block absolute -top-16 -right-16 w-56 lg:w-68 opacity-85 z-0 rotate-180"
        />

        <div className="relative z-10 max-w-7xl mx-auto space-y-12">
          <ScrollReveal className="max-w-3xl space-y-3">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#1F6332]">
              El problema
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#111F17] leading-tight">
              Regar no basta si el agua se escapa antes de llegar a la raíz
            </h2>
            <p className="text-base text-[#425247] leading-relaxed prose-measure">
              Entre drenaje rápido, evaporación y olas de calor, gran parte del
              riego se pierde. Y los hidrogeles petroquímicos tradicionales dejan
              residuos plásticos en el suelo.
            </p>
          </ScrollReveal>

          <ScrollStaggerGrid className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {PROBLEM_CARDS.map((card) => {
              const Icon = card.icon;
              return (
                <ScrollStaggerItem key={card.title}>
                  <article className="interactive-card h-full bg-white rounded-lg border border-[#DDE5DF] p-6 sm:p-7 space-y-3 shadow-2xs">
                    <div className="interactive-icon-pop w-11 h-11 rounded-md bg-[#EAF4EC] text-[#1F6332] flex items-center justify-center">
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <h3 className="font-display text-lg font-bold text-[#111F17] leading-snug">
                      {card.title}
                    </h3>
                    <p className="text-sm text-[#425247] leading-relaxed">
                      {card.desc}
                    </p>
                  </article>
                </ScrollStaggerItem>
              );
            })}
          </ScrollStaggerGrid>

          {/* Video del Dr. Bruno Urbano explicando el problema y la solución vegetal */}
          <ScrollReveal delay={0.05}>
            <div className="interactive-card-dark bg-[#2F742C] text-white rounded-lg overflow-hidden shadow-xl border border-[#3F8A3B]">
              <div className="grid grid-cols-1 lg:grid-cols-12 items-center">
                <div className="lg:col-span-7 bg-[#286426]">
                  <video
                    src={AVONNI_DOCUMENTARY_VIDEO.src}
                    poster={AVONNI_DOCUMENTARY_VIDEO.poster}
                    width={AVONNI_DOCUMENTARY_VIDEO.width}
                    height={AVONNI_DOCUMENTARY_VIDEO.height}
                    loading="lazy"
                    controls
                    playsInline
                    preload="none"
                    className="w-full aspect-video object-cover bg-[#286426] block"
                    aria-label={AVONNI_DOCUMENTARY_VIDEO.title}
                  />
                </div>
                <div className="lg:col-span-5 p-6 sm:p-8 space-y-4">
                  <span className="inline-block text-xs font-semibold uppercase tracking-[0.14em] text-[#D2F8C6]">
                    {AVONNI_DOCUMENTARY_VIDEO.eyebrow}
                  </span>
                  <h3 className="font-display text-xl sm:text-2xl font-bold text-white leading-snug">
                    {AVONNI_DOCUMENTARY_VIDEO.speaker} explica cómo nace HydraTerra®
                  </h3>
                  <p className="text-sm text-[#D7E8DD] leading-relaxed">
                    {AVONNI_DOCUMENTARY_VIDEO.subtitle}
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                    {AVONNI_DOCUMENTARY_VIDEO.highlights.slice(0, 2).map((hl) => (
                      <div
                        key={hl.label}
                        className="interactive-callout-dark bg-white/[0.08] border border-white/15 rounded-md p-3.5 space-y-1"
                      >
                        <span className="block text-xs font-semibold uppercase tracking-wider text-[#D2F8C6]">
                          {hl.label}
                        </span>
                        <p className="text-xs text-[#DFECE3] leading-relaxed">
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

      {/* 3. HYDRATERRA VS. BIOSHIELD, COMPARADOS */}
      <OrganicWaveDivider
        topColor="#F7F9F7"
        bottomColor="#2F742C"
        accentColor="#DDA83F"
      />
      <ProductComparison id="productos" quoteHref="#cotizar" />

      {/* 4. SOLUCIONES POR SECTOR (CARRUSEL NATIVO) */}
      <SectorCarousel items={APPLICATIONS} />

      {/* 6. EVIDENCIA EN PORTADA: CMPC (7,80 ha, >98%) + ENSAYO DE ALBAHACA */}
      <section
        id="evidencia"
        className="py-20 sm:py-24 px-4 sm:px-6 lg:px-8 bg-[#F7F9F7] border-t border-[#DDE5DF] scroll-mt-18"
      >
        <div className="max-w-7xl mx-auto space-y-10">
          <ScrollReveal className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2 max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#1F6332]">
                Evidencia en campo y laboratorio
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#111F17]">
                Resultados medidos en CMPC y ensayos agronómicos
              </h2>
            </div>
            <Link
              href="/hydraterra#evidencia"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1F6332] hover:text-[#2F742C] hover:underline shrink-0"
            >
              <span>Ver los 5 ensayos completos</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </ScrollReveal>

          {/* Dos pruebas principales: CMPC (video real) + Ensayo de albahaca */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Prueba 1: Caso CMPC */}
            <ScrollReveal
              direction="left"
              className="interactive-card-dark lg:col-span-7 bg-[#2F742C] text-white rounded-lg overflow-hidden shadow-lg border border-[#3F8A3B] flex flex-col justify-between"
            >
              <div className="aspect-[16/9] bg-[#286426] overflow-hidden">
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
                <span className="inline-block text-xs font-semibold uppercase tracking-[0.14em] text-[#D2F8C6]">
                  Validación operacional · CMPC Forestal
                </span>
                <h3 className="font-display text-2xl sm:text-3xl font-bold text-white leading-tight">
                  7,80 ha mecanizadas con más de 98% de sobrevivencia
                </h3>
                <p className="text-sm text-[#D7E8DD] leading-relaxed">
                  En suelo Trumao con <em>Pinus radiata</em>, HydraTerra® y
                  BioShield lograron flujo estable y cero obstrucciones frente a
                  dos polímeros sintéticos, recomendados por Gerencia I+D
                  Forestal CMPC para la campaña 2026/2027.
                </p>
                <div className="grid grid-cols-3 gap-3 pt-1">
                  <div className="interactive-callout-dark bg-white/8 border border-white/12 rounded-md p-3.5">
                    <span className="block font-display text-xl sm:text-2xl font-bold text-[#D2F8C6]">
                      7,80 ha
                    </span>
                    <span className="block text-xs text-[#CFE2D5]">
                      Superficie evaluada
                    </span>
                  </div>
                  <div className="interactive-callout-dark bg-white/8 border border-white/12 rounded-md p-3.5">
                    <span className="block font-display text-xl sm:text-2xl font-bold text-[#D2F8C6]">
                      &gt;98%
                    </span>
                    <span className="block text-xs text-[#CFE2D5]">
                      Sobrevivencia
                    </span>
                  </div>
                  <div className="interactive-callout-dark bg-white/8 border border-white/12 rounded-md p-3.5">
                    <span className="block font-display text-xl sm:text-2xl font-bold text-[#D2F8C6]">
                      0
                    </span>
                    <span className="block text-xs text-[#CFE2D5]">
                      Obstrucciones
                    </span>
                  </div>
                </div>
                <div className="pt-2">
                  <a
                    href="/media/docs/informe-validacion-forestal-cmpc.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-white hover:bg-[#EAF4EC] text-[#2F742C] font-semibold text-sm px-5 py-2.5 rounded-md transition-colors"
                  >
                    <FileDown className="w-4 h-4 text-[#1F6332]" />
                    <span>Descargar informe CMPC (PDF)</span>
                  </a>
                </div>
              </div>
            </ScrollReveal>

            {/* Prueba 2: Ensayo de albahaca */}
            <ScrollReveal
              direction="right"
              delay={0.06}
              className="interactive-card lg:col-span-5 bg-white text-[#111F17] rounded-lg border border-[#DDE5DF] overflow-hidden shadow-sm flex flex-col justify-between"
            >
              <div className="interactive-media aspect-[16/10] bg-[#F7F9F7] overflow-hidden">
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
                  <span className="inline-block text-xs font-semibold uppercase tracking-[0.14em] text-[#1F6332]">
                    Ensayo controlado · Albahaca
                  </span>
                  <h3 className="font-display text-xl sm:text-2xl font-bold text-[#111F17] leading-tight">
                    50% menos riegos y +13 días antes de marchitez
                  </h3>
                  <p className="text-sm text-[#425247] leading-relaxed">
                    Desarrollo vegetativo equivalente pasando de 8 a 4 riegos, y
                    13 días adicionales antes del punto de marchitez permanente
                    frente al testigo sin producto.
                  </p>
                </div>

                <div className="space-y-2.5 pt-3 border-t border-[#E4ECE6] text-xs sm:text-sm text-[#425247]">
                  <p>
                    <strong className="text-[#111F17]">
                      Ensayos UDT–UdeC:
                    </strong>{" "}
                    {claimsCopy.standards}.
                  </p>
                  <p className="text-xs text-[#54655A]">
                    {claimsCopy.iso20200Scope}
                  </p>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* 6.5. GALERÍA VISUAL INTERACTIVA (con filtros, preview de video y zoom) */}
      <SuperGallery variant="preview" />

      {/* 6.8. VIDEOS OFICIALES Y REELS PROMOCIONALES (sin duplicar el clip CMPC ya mostrado arriba) */}
      <OrganicWaveDivider
        topColor="#EAF4EC"
        bottomColor="#348536"
        accentColor="#DDA83F"
      />
      <PromoVideoSection showBrollClips={false} />
      <OrganicWaveDivider
        topColor="#348536"
        bottomColor="#FFFFFF"
        accentColor="#47A7D3"
        flip
      />

      {/* 7. PREMIO Y PRENSA */}
      <section
        id="prensa"
        className="relative py-20 sm:py-24 px-4 sm:px-6 lg:px-8 bg-white overflow-clip scroll-mt-18"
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
            <div className="space-y-2 max-w-2xl">
              <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#1F6332]">
                <Award className="w-4 h-4" aria-hidden="true" />
                <span>Premio y prensa</span>
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#111F17]">
                Premio Nacional Avonni 2026 y cobertura en medios
              </h2>
            </div>
            <Link
              href="/nosotros#video-avonni"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#1F6332] hover:text-[#2F742C] hover:underline shrink-0"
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
                  <article className="interactive-card group h-full bg-white rounded-lg border border-[#DDE5DF] shadow-2xs overflow-hidden flex flex-col">
                    <div className="relative aspect-[16/10] bg-[#F7F9F7] overflow-hidden">
                      <img
                        src={photo}
                        width={600}
                        height={375}
                        decoding="async"
                        alt={item.title}
                        loading="lazy"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute bottom-3 left-3 bg-[#2F742C]/92 backdrop-blur-xs text-white px-3 py-1.5 rounded-md text-center leading-tight shadow-md border border-white/15">
                        <span className="block font-display text-sm font-bold">
                          {badge.top}
                        </span>
                        <span className="block text-[10px] uppercase tracking-wider font-semibold text-[#D2F8C6]">
                          {badge.bottom}
                        </span>
                      </div>
                    </div>

                    <div className="p-6 flex-1 flex flex-col justify-between gap-4">
                      <div className="space-y-2">
                        <span className="text-xs font-semibold text-[#1F6332]">
                          {item.source} · {item.date}
                        </span>
                        <h3 className="font-display text-lg font-bold text-[#111F17] leading-snug">
                          {item.title}
                        </h3>
                        <p className="text-sm text-[#425247] leading-relaxed line-clamp-3">
                          {item.summary}
                        </p>
                      </div>

                      <div className="pt-2">
                        {item.url ? (
                          <a
                            href={item.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1F6332] hover:text-[#2F742C]"
                          >
                            <span>Leer publicación</span>
                            <ArrowRight className="w-3.5 h-3.5" />
                          </a>
                        ) : (
                          <Link
                            href="/nosotros"
                            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1F6332] hover:text-[#2F742C]"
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
        className="relative pt-16 sm:pt-20 pb-0 px-4 sm:px-6 lg:px-8 bg-[#F7F9F7] border-t border-[#DDE5DF] overflow-clip scroll-mt-18"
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
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#1F6332]">
              Quiénes somos
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#111F17] leading-tight">
              Nacimos en Concepción para llevar la química de biopolímeros al suelo real
            </h2>
            <p className="text-base text-[#425247] leading-relaxed prose-measure">
              <strong>Andes GreenTech</strong> es una empresa de base
              científico-tecnológica fundada por el{" "}
              <strong>Dr. Bruno Urbano Cantillana</strong> a partir de
              investigación en la Universidad de Concepción (Fondef IDeA), con
              respaldo de CORFO y Start-Up Chile.
            </p>
            <p className="text-base text-[#425247] leading-relaxed prose-measure">
              Nuestra tecnología cuenta con{" "}
              <strong>{claimsCopy.patent}</strong> y ha sido{" "}
              {claimsCopy.standards.toLowerCase()}.
            </p>
            <div className="pt-1 flex flex-wrap gap-3">
              <Link
                href="/nosotros"
                className="inline-flex items-center gap-2 btn-brand-gradient text-white font-semibold text-sm px-6 py-3 rounded-md shadow-sm"
              >
                <span>Conocer nuestra historia y video Avonni</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/servicios"
                className="inline-flex items-center justify-center border border-[#CBD6CE] hover:border-[#1F6332] bg-white text-[#2F742C] hover:text-[#1F6332] font-semibold text-sm px-6 py-3 rounded-md transition-colors"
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
        className="relative py-20 sm:py-24 px-4 sm:px-6 lg:px-8 bg-[#2F742C] text-white overflow-clip scroll-mt-18"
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
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#D2F8C6]">
                Cotización y contacto
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-white leading-tight">
                Te ayudamos a elegir producto y dosis
              </h2>
              <p className="text-sm sm:text-base text-[#D7E8DD] leading-relaxed">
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
                  className="w-56 sm:w-64 h-auto object-contain drop-shadow-[0_18px_28px_rgba(0,0,0,0.4)]"
                />
              </div>

              <div className="text-sm text-[#CFE2D5] space-y-1">
                <p>
                  Teléfono y WhatsApp:{" "}
                  <a
                    href={companyInfo.phoneHref}
                    className="text-[#D2F8C6] font-semibold hover:underline"
                  >
                    {companyInfo.phoneDisplay}
                  </a>
                </p>
                <p>
                  Correo:{" "}
                  <a
                    href={`mailto:${companyInfo.email}`}
                    className="text-white hover:text-[#D2F8C6] transition-colors"
                  >
                    {companyInfo.email}
                  </a>
                </p>
              </div>
            </ScrollReveal>

            <ScrollReveal
              direction="right"
              delay={0.08}
              className="lg:col-span-7 bg-white text-[#111F17] p-6 sm:p-9 rounded-lg shadow-xl border border-white/15"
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
                  <div className="space-y-1.5">
                    <label
                      htmlFor="home-contact-name"
                      className="block text-xs font-semibold text-[#2F742C]"
                    >
                      Nombre completo *
                    </label>
                    <input
                      id="home-contact-name"
                      type="text"
                      required
                      autoComplete="name"
                      placeholder="Ej. María González"
                      value={contactForm.name}
                      onChange={(e) =>
                        setContactForm({ ...contactForm, name: e.target.value })
                      }
                      className="w-full min-h-12 bg-[#F7F9F7] border border-[#CFD9D2] focus:border-[#1F6332] focus:bg-white text-[#111F17] placeholder-[#6B7D72] text-sm px-4 py-3 rounded-md transition-colors"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label
                      htmlFor="home-contact-email"
                      className="block text-xs font-semibold text-[#2F742C]"
                    >
                      Correo electrónico *
                    </label>
                    <input
                      id="home-contact-email"
                      type="email"
                      required
                      autoComplete="email"
                      placeholder="nombre@empresa.cl"
                      value={contactForm.email}
                      onChange={(e) =>
                        setContactForm({ ...contactForm, email: e.target.value })
                      }
                      className="w-full min-h-12 bg-[#F7F9F7] border border-[#CFD9D2] focus:border-[#1F6332] focus:bg-white text-[#111F17] placeholder-[#6B7D72] text-sm px-4 py-3 rounded-md transition-colors"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label
                      htmlFor="home-contact-phone"
                      className="block text-xs font-semibold text-[#2F742C]"
                    >
                      Teléfono / WhatsApp <span className="font-normal text-[#54655A]">(opcional)</span>
                    </label>
                    <input
                      id="home-contact-phone"
                      type="tel"
                      autoComplete="tel"
                      placeholder="+56 9 1234 5678"
                      value={contactForm.phone}
                      onChange={(e) =>
                        setContactForm({ ...contactForm, phone: e.target.value })
                      }
                      className="w-full min-h-12 bg-[#F7F9F7] border border-[#CFD9D2] focus:border-[#1F6332] focus:bg-white text-[#111F17] placeholder-[#6B7D72] text-sm px-4 py-3 rounded-md transition-colors"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label
                      htmlFor="home-contact-interest"
                      className="block text-xs font-semibold text-[#2F742C]"
                    >
                      Producto o servicio *
                    </label>
                    <select
                      id="home-contact-interest"
                      value={contactForm.interest}
                      onChange={(e) =>
                        setContactForm({
                          ...contactForm,
                          interest: e.target.value,
                        })
                      }
                      className="w-full min-h-12 bg-[#F7F9F7] border border-[#CFD9D2] focus:border-[#1F6332] focus:bg-white text-[#111F17] text-sm px-4 py-3 rounded-md transition-colors"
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
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="home-contact-message"
                    className="block text-xs font-semibold text-[#2F742C]"
                  >
                    Detalles de tu cultivo o consulta *
                  </label>
                  <textarea
                    id="home-contact-message"
                    rows={4}
                    required
                    placeholder="Cuéntanos cultivo, superficie o número de plantas, y tu consulta..."
                    value={contactForm.message}
                    onChange={(e) =>
                      setContactForm({ ...contactForm, message: e.target.value })
                    }
                    className="w-full bg-[#F7F9F7] border border-[#CFD9D2] focus:border-[#1F6332] focus:bg-white text-[#111F17] placeholder-[#6B7D72] text-sm px-4 py-3 rounded-md transition-colors resize-y"
                  />
                </div>

                <div className="pt-2 flex flex-wrap items-center gap-3">
                  <button
                    type="submit"
                    disabled={contactStatus === "sending"}
                    className="btn-brand-gradient text-white font-semibold text-sm px-8 py-3.5 min-h-12 rounded-md cursor-pointer disabled:opacity-70 shadow-sm"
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
                    <span
                      role="status"
                      className="text-sm font-semibold text-[#1F6332]"
                    >
                      ¡Solicitud recibida! Te responderemos en menos de 24 h hábiles.
                    </span>
                  )}
                  {contactStatus === "error" && (
                    <span role="alert" className="text-sm font-semibold text-[#b3261e]">
                      No se pudo enviar.{" "}
                      <a
                        href={companyInfo.whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="underline font-bold"
                      >
                        Escríbenos directamente por WhatsApp
                      </a>
                      .
                    </span>
                  )}
                </div>
                <p className="text-xs text-[#54655A]">{durationDisclaimer}</p>
              </form>
            </ScrollReveal>
          </div>
        </div>
      </section>
    </main>
  );
}
