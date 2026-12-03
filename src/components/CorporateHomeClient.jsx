"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import CountUp from "react-countup";
import { useInView } from "react-intersection-observer";
import { companyInfo, officialProducts } from "@/data/landingData";
import { HydraTerraMark, IconArrowRight } from "@/components/BrandIcons";
import { HydraEmoji } from "@/components/HydraEmojis";
import {
  DistributorsPoster,
  HydraLeafPill,
  OrganicWaveDivider,
} from "@/components/OrganicWaves";
import PressCarousel from "@/components/PressCarousel";

const CAPABILITIES = [
  {
    emoji: "biopolimero",
    title: "Diseño de biopolímeros",
    desc: (
      <>
        Redes vegetales que <strong>reemplazan polímeros sintéticos</strong> en cada industria.
      </>
    ),
  },
  {
    emoji: "perlas300x",
    title: "Gestión hídrica avanzada",
    desc: (
      <>
        <strong>Captura, retiene y libera agua</strong> justo donde el proceso lo exige.
      </>
    ),
  },
  {
    emoji: "cienciaPct",
    title: "Ingeniería de formulación",
    desc: (
      <>
        Ciencia aplicada en Concepción con <strong>desempeño medible</strong> a escala real.
      </>
    ),
  },
  {
    emoji: "biodegradable",
    title: "Origen 100% vegetal",
    desc: (
      <>
        Biomasa natural <strong>libre de petróleo y microplásticos</strong> persistentes.
      </>
    ),
  },
  {
    emoji: "bioshield",
    title: "Desempeño verificable",
    desc: (
      <>
        Validado en <strong>laboratorio y pilotos en terreno</strong> bajo Patente PCT.
      </>
    ),
  },
  {
    emoji: "raizViva",
    title: "Transferencia tecnológica",
    desc: (
      <>
        Acompañamiento completo desde el <strong>prototipo hasta tu operación</strong>.
      </>
    ),
  },
];

const SECTORS = [
  {
    tag: "Casa & Jardín",
    title: "Maceteros y césped",
    img: "/images/uso-jardin.jpg",
    emoji: "gotasBrote",
    badgeColor: "bg-[#58A646]",
    desc: (
      <>
        <strong>2–10 g por macetero</strong> para espaciar riegos y proteger tus plantas.
      </>
    ),
  },
  {
    tag: "Viveros",
    title: "Producción de plantines",
    img: "/images/campo/campo-2.jpg",
    emoji: "dosificar",
    badgeColor: "bg-[#47A7D3]",
    desc: (
      <>
        <strong>5–10 g/L de sustrato</strong> para menos mortalidad en trasplante y envío.
      </>
    ),
  },
  {
    tag: "Agricultura",
    title: "Establecimiento agrícola",
    img: "/images/uso-agricola.jpg",
    emoji: "bioshield",
    badgeColor: "bg-[#DDA83F]",
    desc: (
      <>
        <strong>20–40 kg/ha o 30–150 g/frutal</strong> para estabilidad hídrica en raíz.
      </>
    ),
  },
  {
    tag: "Forestal",
    title: "Plantaciones y secano",
    img: "/images/uso-forestal.jpg",
    emoji: "biodegradable",
    badgeColor: "bg-[#154726]",
    desc: (
      <>
        <strong>1–2 g por planta</strong> en hoyo o drench sin residuos en el suelo.
      </>
    ),
  },
];

const SCALABILITY = [
  {
    num: "01",
    title: "Minería",
    img: "/images/escala-mineria.jpg",
    emoji: "mineria",
    chips: ["Relaves y lodos", "Recuperación hídrica", "Control de humedad"],
  },
  {
    num: "02",
    title: "Acuicultura",
    img: "/images/escala-acuicultura.jpg",
    emoji: "acuicultura",
    chips: ["Captura orgánica", "Lodos productivos", "Adsorción de amoníaco"],
  },
  {
    num: "03",
    title: "Procesos Industriales",
    img: "/images/escala-industria.jpg",
    emoji: "industria",
    chips: ["Control de derrames", "Deshidratación líquida", "Absorbentes a medida"],
  },
];

export default function CorporateHomeClient() {
  const prefersReducedMotion = useReducedMotion();
  const { ref: statsRef, inView: statsInView } = useInView({
    triggerOnce: true,
    threshold: 0.2,
  });

  return (
    <main className="overflow-x-hidden">
      {/* 1. HERO CORPORATIVO CON VIDEO + ONDA INFERIOR ORGÁNICA */}
      <section className="relative min-h-[610px] sm:min-h-[670px] flex items-center overflow-hidden bg-[#154726]">
        <video
          autoPlay
          muted
          playsInline
          preload="metadata"
          poster="/images/poster-hydraterra-video.jpg"
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover opacity-55 pointer-events-none select-none"
        >
          <source src="/videos/hero-video.mp4" type="video/mp4" />
        </video>

        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#154726]/92 via-[#154726]/72 to-[#154726]/40"
        />

        {/* Decorative Top-Right Organic Semi-Circle Accent */}
        <div
          aria-hidden="true"
          className="absolute -top-28 -right-28 w-96 h-96 rounded-full bg-[#58A646]/30 blur-2xl pointer-events-none"
        />

        <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-8 lg:px-12 pt-14 pb-28 sm:pt-20 sm:pb-32">
          <div className="max-w-3xl">

            <h1
              id="contenido-principal"
              tabIndex={-1}
              className="font-display text-4xl sm:text-5xl lg:text-[58px] text-white leading-[1.08] tracking-wide mb-5 focus:outline-none"
            >
              Soluciones biodegradables de alto desempeño{" "}
              <span className="text-[#A6E28F]">para múltiples industrias.</span>
            </h1>

            <p className="text-base sm:text-lg text-white/90 leading-relaxed max-w-2xl mb-8">
              Biopolímeros <strong>100% vegetales</strong> que capturan, retienen y gestionan agua en entornos agrícolas, forestales e industriales.
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <Link
                href="/hydraterra"
                className="group inline-flex items-center gap-3 bg-gradient-to-r from-[#2E9B4F] via-[#4BB051] to-[#3FA9D6] hover:from-[#37AF5B] hover:via-[#58BE5E] hover:to-[#4EB8E4] text-white font-extrabold text-sm sm:text-base pl-3 pr-3.5 py-2.5 min-h-13 rounded-full transition-all duration-200 shadow-[0_14px_34px_rgba(0,0,0,0.28)] hover:shadow-[0_18px_40px_rgba(88,166,70,0.4)] hover:-translate-y-0.5 border border-white/30"
              >
                <span className="w-9 h-9 rounded-full bg-white flex items-center justify-center shadow-sm shrink-0 transition-transform duration-200 group-hover:scale-105">
                  <HydraTerraMark className="w-6 h-6" variant="color" />
                </span>
                <span className="tracking-wide">Conoce HydraTerra®</span>
                <span className="w-7 h-7 rounded-full bg-white/20 group-hover:bg-white/30 flex items-center justify-center transition-transform duration-200 group-hover:translate-x-1">
                  <IconArrowRight className="w-4 h-4 text-white" />
                </span>
              </Link>
              <Link
                href="/contacto?interes=Consultoría+Técnica"
                className="inline-flex items-center gap-2 bg-white/15 hover:bg-white/25 backdrop-blur-md border-2 border-white/45 text-white font-bold text-sm sm:text-base px-6 py-3 min-h-13 rounded-full transition-all duration-200 hover:-translate-y-0.5"
              >
                <span>Solicitar consultoría</span>
              </Link>
            </div>
          </div>
        </div>

        {/* Sweeping Bottom Organic Wave into Page */}
        <OrganicWaveDivider
          topColor="transparent"
          bottomColor="#E8F3F8"
          accentColor="#58A646"
          className="absolute bottom-0 left-0 right-0 z-10"
        />
      </section>

      {/* 2. QUÉ HACEMOS — SEMI-CÍRCULO ORGÁNICO DE FONDO + MEDALLONES ILUSTRADOS */}
      <section className="relative py-14 sm:py-20 px-4 sm:px-8 lg:px-12 overflow-hidden">
        {/* Giant Soft Botanical Semi-Circles in Background */}
        <div
          aria-hidden="true"
          className="absolute -top-24 -left-32 w-[460px] h-[460px] rounded-full bg-[#58A646]/12 pointer-events-none"
        />
        <div
          aria-hidden="true"
          className="absolute -bottom-32 -right-24 w-[520px] h-[520px] rounded-full bg-[#47A7D3]/14 pointer-events-none"
        />

        <div className="relative z-10 max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="inline-block bg-[#58A646] text-white text-xs font-extrabold uppercase tracking-widest px-4 py-1.5 rounded-full mb-4">
              Qué hacemos
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif text-[#154726] leading-tight mb-3">
              Biomateriales funcionales para la industria
            </h2>
            <p className="text-sm sm:text-base text-[#2C5E4F]">
              Investigación aplicada y formulación vegetal con <strong>resultados verificables</strong> en campo e industria.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {CAPABILITIES.map((cap, idx) => (
              <motion.article
                key={cap.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.45,
                  delay: idx * 0.06,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="bg-white/95 rounded-3xl p-6 border-2 border-[#8AB8C9]/30 shadow-[0_14px_34px_rgba(21,71,38,0.08)] hover:border-[#58A646] hover:-translate-y-1 transition-all flex items-start gap-4"
              >
                <HydraEmoji name={cap.emoji} size="md" ring="mist" />
                <div>
                  <h3 className="font-sans text-base sm:text-lg font-extrabold text-[#154726] mb-1.5">
                    {cap.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#2C5E4F] leading-relaxed">
                    {cap.desc}
                  </p>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* 3. BLOQUE AFICHE VERDE VIVO: HYDRATERRA® & BIOSHIELD (Estilo imagenes_referencias 1 y 2) */}
      <OrganicWaveDivider
        topColor="#E8F3F8"
        bottomColor="#58A646"
        accentColor="#DDA83F"
      />
      <section className="relative bg-[#58A646] text-white py-10 sm:py-16 px-4 sm:px-8 lg:px-12 overflow-hidden">
        {/* Decorative Organic Corner Semi-Circles */}
        <div
          aria-hidden="true"
          className="absolute -bottom-32 -left-24 w-96 h-96 rounded-full bg-[#47A7D3]/55 pointer-events-none"
        />
        <div
          aria-hidden="true"
          className="absolute -top-24 -right-24 w-80 h-80 rounded-full bg-[#154726]/30 pointer-events-none"
        />

        <div className="relative z-10 max-w-7xl mx-auto">
          {/* Signature Poster Header */}
          <div className="text-center max-w-3xl mx-auto mb-10 space-y-4">
            <HydraLeafPill />
            <h2 className="text-3xl sm:text-5xl font-serif text-white leading-tight">
              ¿Qué es HydraTerra®?
            </h2>
            <p className="text-sm sm:text-lg text-white/95 leading-relaxed">
              Biomaterial superabsorbente de origen vegetal que <strong>captura el agua</strong>, forma una{" "}
              <strong>reserva hídrica</strong> y la <strong>libera gradualmente</strong> en las raíces.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Clean Video Player (Zero AI typos on poster!) */}
            <div className="lg:col-span-6 space-y-4">
              <div className="rounded-3xl overflow-hidden border-4 border-white/85 bg-[#154726] shadow-[0_24px_55px_rgba(21,71,38,0.3)]">
                <video
                  src="/videos/hydraterra-video-presentacion.mp4"
                  poster="/images/poster-hydraterra-video.jpg"
                  controls
                  playsInline
                  preload="metadata"
                  className="w-full aspect-video object-cover block"
                  aria-label="Video demostración oficial de HydraTerra"
                >
                  Tu navegador no soporta video HTML5.
                </video>
              </div>

              {/* 3 Iconic White Circular Medallions matching Reference Image 1 */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
                <div className="flex items-center gap-3 bg-[#154726]/25 rounded-full p-2 pr-4">
                  <HydraEmoji name="biodegradable" size="sm" />
                  <span className="text-xs font-semibold leading-tight">
                    100% biodegradable y vegetal
                  </span>
                </div>
                <div className="flex items-center gap-3 bg-[#154726]/25 rounded-full p-2 pr-4">
                  <HydraEmoji name="riego" size="sm" />
                  <span className="text-xs font-semibold leading-tight">
                    Espacia riegos (hasta ~30 días)
                  </span>
                </div>
                <div className="flex items-center gap-3 bg-[#154726]/25 rounded-full p-2 pr-4">
                  <HydraEmoji name="gotasBrote" size="sm" />
                  <span className="text-xs font-semibold leading-tight">
                    Macetas, agro y forestal
                  </span>
                </div>
              </div>
            </div>

            {/* Single Official HydraTerra® Packshot + Conversion CTAs */}
            <div className="lg:col-span-6 space-y-5">
              <Link
                href="/hydraterra"
                className="group bg-white rounded-3xl p-5 sm:p-6 shadow-xl hover:-translate-y-1 transition-transform grid grid-cols-1 sm:grid-cols-12 gap-5 items-center"
              >
                <div className="sm:col-span-5 aspect-[4/5] rounded-2xl overflow-hidden bg-[#E8F3F8]">
                  <img
                    src={officialProducts.hydraterra.image}
                    alt="HydraTerra® 250 g — Hidrogel de origen vegetal"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    loading="lazy"
                  />
                </div>
                <div className="sm:col-span-7 text-left space-y-2.5">
                  <span className="inline-block bg-[#DDA83F]/25 text-[#154726] text-[11px] font-extrabold uppercase tracking-wider px-3 py-1 rounded-full">
                    Presentación Oficial 250 g · Patente PCT
                  </span>
                  <h3 className="font-sans text-xl sm:text-2xl font-extrabold text-[#154726]">
                    HydraTerra®
                  </h3>
                  <p className="text-xs sm:text-sm text-[#2C5E4F] leading-relaxed">
                    <strong>99,2% polisacáridos vegetales</strong> que retienen hasta <strong>300× su peso en agua</strong> y aportan 66,4% de carbono orgánico al suelo.
                  </p>
                  <div className="flex flex-wrap gap-2 pt-1">
                    <span className="text-[11px] font-bold bg-[#E8F3F8] text-[#154726] px-2.5 py-1 rounded-full">
                      pH neutro 5,79
                    </span>
                    <span className="text-[11px] font-bold bg-[#58A646]/15 text-[#154726] px-2.5 py-1 rounded-full">
                      0% microplásticos
                    </span>
                  </div>
                </div>
              </Link>

              <div className="flex flex-wrap gap-3 pt-1">
                <Link
                  href="/hydraterra"
                  className="flex-1 inline-flex items-center justify-center gap-2 bg-[#DDA83F] hover:bg-[#C89D3C] text-[#154726] font-extrabold text-sm px-6 py-3.5 min-h-12 rounded-full shadow-md transition-colors"
                >
                  <span>Explorar HydraTerra®</span>
                  <IconArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/hydraterra#calculadora"
                  className="flex-1 inline-flex items-center justify-center gap-2 bg-[#154726] hover:bg-[#1e5c33] text-white font-bold text-sm px-6 py-3.5 min-h-12 rounded-full shadow-md transition-colors"
                >
                  <span>Calcular dosis oficial</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
      <OrganicWaveDivider
        topColor="#58A646"
        bottomColor="#E8F3F8"
        accentColor="#47A7D3"
        flip
      />

      {/* 4. APLICACIONES HYDRATERRA — 4 MINI-AFICHES FOTOGRÁFICOS CON EMOJIS PROPIOS */}
      <section className="py-14 sm:py-18 px-4 sm:px-8 lg:px-12 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <span className="inline-block bg-[#47A7D3] text-white text-xs font-extrabold uppercase tracking-widest px-4 py-1 rounded-full mb-3">
              Aplicaciones HydraTerra®
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif text-[#154726]">
              Una tecnología. Múltiples entornos.
            </h2>
          </div>
          <Link
            href="/hydraterra#documentacion"
            className="inline-flex items-center gap-2 bg-white text-[#154726] hover:bg-[#58A646] hover:text-white font-bold text-xs sm:text-sm px-5 py-2.5 rounded-full border border-[#8AB8C9]/60 shadow-sm transition-colors self-start md:self-auto"
          >
            <span>Ver Fichas Técnicas v2.0</span>
            <IconArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {SECTORS.map((sector) => (
            <article
              key={sector.tag}
              className="group bg-white rounded-3xl overflow-hidden shadow-[0_14px_34px_rgba(21,71,38,0.1)] border-2 border-white hover:border-[#58A646] hover:-translate-y-1.5 transition-all flex flex-col"
            >
              {/* Photo Header + Curved Bottom */}
              <div className="relative h-44 w-full overflow-hidden bg-[#154726]">
                <img
                  src={sector.img}
                  alt={sector.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
                <span
                  className={`absolute top-3 left-3 ${sector.badgeColor} text-white text-[11px] font-extrabold uppercase tracking-wider px-3 py-1 rounded-full shadow-sm`}
                >
                  {sector.tag}
                </span>
                <svg
                  viewBox="0 0 400 36"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                  className="absolute bottom-0 left-0 w-full h-6"
                >
                  <path d="M0 36C120 0 280 0 400 36H0Z" fill="#FFFFFF" />
                </svg>
              </div>

              {/* Floating Brand Emoji + Short Poster Copy */}
              <div className="px-5 pb-6 pt-1 text-center flex-1 flex flex-col items-center">
                <div className="-mt-10 relative z-10 mb-3">
                  <HydraEmoji name={sector.emoji} size="md" ring="green" />
                </div>
                <h3 className="font-sans text-base font-extrabold text-[#154726] mb-1.5">
                  {sector.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#2C5E4F] leading-relaxed">
                  {sector.desc}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 5. INVESTIGACIÓN & DESARROLLO (Editorial Magazine Spread) */}
      <section className="py-10 sm:py-16 px-4 sm:px-8 lg:px-12 max-w-7xl mx-auto">
        <div className="bg-white rounded-3xl overflow-hidden shadow-[0_20px_50px_rgba(21,71,38,0.1)] border border-[#8AB8C9]/35 grid grid-cols-1 lg:grid-cols-12 items-center">
          <div className="lg:col-span-6 h-72 sm:h-96 lg:h-full relative overflow-hidden">
            <img
              src="/images/cientifico-lab.jpg"
              alt="Laboratorio Andes GreenTech en Concepción — Investigación aplicada"
              className="w-full h-full object-cover"
              loading="lazy"
            />
            <div className="absolute bottom-4 left-4 bg-[#154726]/90 backdrop-blur-sm text-[#DDA83F] text-xs font-extrabold px-4 py-1.5 rounded-full">
              Patente Internacional {companyInfo.patent}
            </div>
          </div>
          <div className="lg:col-span-6 p-7 sm:p-10 lg:p-12 space-y-4">
            <div className="flex items-center gap-3">
              <HydraEmoji name="cienciaPct" size="sm" ring="mist" />
              <span className="text-xs font-extrabold uppercase tracking-widest text-[#47A7D3]">
                Investigación &amp; Desarrollo · Concepción
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-serif text-[#154726] leading-tight">
              Ciencia aplicada a soluciones reales
            </h2>
            <p className="text-sm sm:text-base text-[#2C5E4F] leading-relaxed">
              Validamos cada formulación con <strong>ensayos fisicoquímicos, análisis de inocuidad y pilotos en terreno</strong> antes de escalar a producción industrial.
            </p>
            <div className="pt-2">
              <Link
                href="/nosotros"
                className="inline-flex items-center gap-2 bg-[#154726] hover:bg-[#58A646] text-white font-bold text-sm px-6 py-3 min-h-11 rounded-full transition-colors"
              >
                <span>Conoce nuestra historia y equipo</span>
                <IconArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 5B. LOGROS, PREMIOS Y PRENSA (Carrusel compacto) */}
      <PressCarousel />

      {/* 6. AFICHE DISTRIBUIDORES ("SI VENDES PLANTAS, ESTO ES PARA TI" — Ref 4) */}
      <DistributorsPoster />

      {/* 7. ESCALABILIDAD MULTI-INDUSTRIA CON ONDA ORGÁNICA + FOTOS REALES */}
      <OrganicWaveDivider
        topColor="#E8F3F8"
        bottomColor="#154726"
        accentColor="#47A7D3"
      />
      <section className="hydra-forest-surface text-white py-12 sm:py-18 px-4 sm:px-8 lg:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="inline-block bg-[#DDA83F] text-[#154726] text-xs font-extrabold uppercase tracking-widest px-4 py-1 rounded-full mb-3">
              Escalabilidad Industrial
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif text-white mb-3">
              Más allá de la primera aplicación
            </h2>
            <p className="text-sm sm:text-base text-white/85">
              Biopolímeros a medida donde la <strong>gestión de agua y residuos</strong> es crítica.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {SCALABILITY.map((item) => (
              <article
                key={item.num}
                className="group rounded-3xl overflow-hidden bg-white/10 backdrop-blur-sm border border-white/20 hover:border-[#DDA83F] transition-all flex flex-col"
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={item.img}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                  <span className="absolute top-3 right-3 bg-[#154726]/85 text-[#DDA83F] font-display text-lg px-3 py-0.5 rounded-full">
                    {item.num}
                  </span>
                </div>

                <div className="p-6 pt-0 flex-1 flex flex-col">
                  <div className="-mt-8 relative z-10 mb-3">
                    <HydraEmoji name={item.emoji} size="md" ring="white" />
                  </div>
                  <h3 className="font-sans text-xl font-extrabold text-white mb-3">
                    {item.title}
                  </h3>
                  <div className="flex flex-wrap gap-2 mt-auto">
                    {item.chips.map((chip) => (
                      <span
                        key={chip}
                        className="text-xs font-semibold bg-white/15 border border-white/20 text-white px-3 py-1.5 rounded-full"
                      >
                        {chip}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              href="/servicios"
              className="inline-flex items-center gap-2 bg-[#DDA83F] hover:bg-[#C89D3C] text-[#154726] font-extrabold text-sm sm:text-base px-8 py-3.5 min-h-12 rounded-full shadow-lg transition-colors"
            >
              <span>Explorar servicios B2B e I+D</span>
              <IconArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
