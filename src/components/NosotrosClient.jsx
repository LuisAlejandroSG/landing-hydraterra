"use client";

import Link from "next/link";
import { companyInfo } from "@/data/landingData";
import { AVONNI_DOCUMENTARY_VIDEO } from "@/data/visualMediaCatalog";
import { OrganicWaveDivider } from "@/components/OrganicWaves";
import PressTimeline from "@/components/PressTimeline";
import { FloatingCutout, SproutEyebrow } from "@/components/FloatingCutout";
import ScientistBadge from "@/components/ScientistBadge";
import {
  ScrollReveal,
  ScrollStaggerGrid,
  ScrollStaggerItem,
} from "@/components/ScrollReveal";

const TIMELINE = [
  {
    step: "01",
    title: "Origen en investigación",
    desc: "Biopolímeros vegetales diseñados como alternativa real a polímeros derivados del petróleo.",
  },
  {
    step: "02",
    title: "Validaciones experimentales",
    desc: "Ensayos fisicoquímicos de laboratorio y pilotos en agricultura, forestal y viveros.",
  },
  {
    step: "03",
    title: "Protección intelectual (solicitud PCT)",
    desc: `Solicitud de patente internacional ${companyInfo.patent} y marca registrada HydraTerra®.`,
  },
  {
    step: "04",
    title: "Escalamiento industrial",
    desc: "Transferencia tecnológica y producción escalable desde Concepción para Chile y Latam.",
  },
];

const EXPERTISE = [
  {
    num: "01",
    title: "Ingeniería de biopolímeros",
    desc: "Redes de polisacáridos vegetales y complejos polifenólicos.",
  },
  {
    num: "02",
    title: "Formulación y producción",
    desc: "Prototipado, secado, granularidad y escalamiento industrial.",
  },
  {
    num: "03",
    title: "Investigación aplicada",
    desc: "Equipo I+D dedicado a validación y nuevas líneas de biomateriales.",
  },
  {
    num: "04",
    title: "Análisis y caracterización",
    desc: "Ensayos de retención hídrica, desintegración en compostaje (ISO 20200) y fitotoxicidad en plantas (OECD 208).",
  },
  {
    num: "05",
    title: "Consultoría tecnológica",
    desc: "Evaluación de aplicabilidad y hoja de ruta regulatoria.",
  },
  {
    num: "06",
    title: "Transferencia tecnológica",
    desc: "Capacitación, protocolos y acompañamiento en terreno.",
  },
];

export default function NosotrosClient() {
  return (
    <main className="bg-white text-[#111F17]">
      {/* 1. Editorial Hero with Real Scientist Cutout on Grass Strip & Corner Leaves */}
      <section className="relative pt-16 sm:pt-22 pb-0 px-4 sm:px-6 lg:px-8 overflow-clip bg-white">
        <FloatingCutout
          src="/media/cutouts/cutout-hojas-esquina.webp"
          parallax="down"
          width={300}
          height={300}
          className="hidden md:block absolute -top-16 -right-16 w-56 lg:w-72 opacity-90 z-0 rotate-180"
        />
        <div className="relative z-10 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-end">
          <ScrollReveal direction="left" className="lg:col-span-6 pb-14 lg:pb-20 space-y-5">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#1F6332]">
              Quiénes somos
            </p>
            <h1
              id="contenido-principal"
              tabIndex={-1}
              className="font-display text-4xl sm:text-5xl font-bold text-[#111F17] leading-[1.08] focus:outline-none"
            >
              Empresa de base científico-tecnológica.
            </h1>
            <p className="text-base sm:text-lg text-[#425247] leading-relaxed prose-measure">
              Diseñamos y fabricamos <strong>biomateriales funcionales biodegradables</strong> en Concepción para proteger el agua, el suelo y los procesos productivos.
            </p>
          </ScrollReveal>

          <ScrollReveal direction="right" delay={0.08} className="lg:col-span-6 relative flex flex-col items-center justify-end">
            <div className="relative w-full max-w-[380px] mx-auto flex justify-center">
              <img
                src="/media/cutouts/cutout-cientifico.webp"
                width={556}
                height={1007}
                decoding="async"
                alt="Dr. Bruno Urbano Cantillana — Fundador y Director Científico de Andes GreenTech"
                fetchPriority="high"
                className="relative z-10 w-[78%] h-auto object-contain drop-shadow-[0_18px_28px_rgba(0,0,0,0.14)]"
              />
              <div className="absolute bottom-6 sm:bottom-8 left-1/2 -translate-x-1/2 z-30 w-max max-w-[92%]">
                <ScientistBadge role="Fundador & Director Científico · UdeC" />
              </div>
            </div>
            <div className="relative z-20 w-[112%] -mx-[6%] -mt-10 sm:-mt-14 pointer-events-none select-none">
              <img
                src="/media/cutouts/grass-strip.webp"
                width={1344}
                height={349}
                decoding="async"
                alt=""
                aria-hidden="true"
                className="w-full h-16 sm:h-20 object-cover object-top"
              />
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* 1.5. Video Oficial Premio Avonni — La empresa y sus logros en voz de su fundador */}
      <OrganicWaveDivider topColor="#FFFFFF" bottomColor="#2F742C" accentColor="#DDA83F" />
      <section
        id="video-avonni"
        className="relative py-16 sm:py-22 px-4 sm:px-6 lg:px-8 bg-[#2F742C] text-white overflow-clip"
      >
        <div className="relative z-10 max-w-6xl mx-auto space-y-8">
          <ScrollReveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <div className="space-y-2 max-w-3xl">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#D2F8C6]">
                {AVONNI_DOCUMENTARY_VIDEO.eyebrow}
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-white leading-tight">
                {AVONNI_DOCUMENTARY_VIDEO.title}
              </h2>
              <p className="text-base text-[#D7E8DD] leading-relaxed prose-measure">
                {AVONNI_DOCUMENTARY_VIDEO.subtitle}
              </p>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.06}>
            <div className="rounded-lg overflow-hidden border border-white/15 bg-[#286426] shadow-2xl">
              <video
                src={AVONNI_DOCUMENTARY_VIDEO.src}
                poster={AVONNI_DOCUMENTARY_VIDEO.poster}
                width={AVONNI_DOCUMENTARY_VIDEO.width}
                height={AVONNI_DOCUMENTARY_VIDEO.height}
                loading="lazy"
                controls
                playsInline
                preload="none"
                className="w-full max-h-[580px] object-contain bg-[#286426] block"
                aria-label={AVONNI_DOCUMENTARY_VIDEO.title}
              />
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.1}>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {AVONNI_DOCUMENTARY_VIDEO.highlights.map((hl) => (
                <div
                  key={hl.label}
                  className="interactive-callout-dark bg-white/[0.08] border border-white/15 rounded-lg p-4.5 space-y-1.5"
                >
                  <span className="block text-xs font-semibold uppercase tracking-wider text-[#D2F8C6]">
                    {hl.label}
                  </span>
                  <p className="text-sm text-[#DFECE3] leading-relaxed">
                    {hl.text}
                  </p>
                </div>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* 2. Misión & Visión — Botanical Green Wave Band */}
      <OrganicWaveDivider topColor="#2F742C" bottomColor="#348536" accentColor="#47A7D3" />
      <section className="relative py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-[#348536] overflow-clip">
        <ScrollStaggerGrid className="relative z-10 max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">
          <ScrollStaggerItem>
            <div className="interactive-card h-full bg-white rounded-lg border border-white/20 shadow-md p-8 space-y-3">
              <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#1F6332]">
                Misión
              </span>
              <h2 className="font-display text-2xl font-bold text-[#111F17]">
                Reemplazar lo sintético con lo natural
              </h2>
              <p className="text-base text-[#425247] leading-relaxed">
                Sustituir polímeros derivados del petróleo por biopolímeros funcionales de origen vegetal que optimizan suelos, sustratos y procesos industriales.
              </p>
            </div>
          </ScrollStaggerItem>

          <ScrollStaggerItem>
            <div className="interactive-card-dark h-full bg-[#2F742C] text-white rounded-lg shadow-md p-8 space-y-3 border border-white/15">
              <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#D2F8C6]">
                Visión
              </span>
              <h2 className="font-display text-2xl font-bold text-white">
                Liderar la nueva generación de biomateriales
              </h2>
              <p className="text-base text-[#DFECE3] leading-relaxed">
                Ser la plataforma tecnológica referente en América Latina para materiales industriales basados en biomasa con desempeño verificable.
              </p>
            </div>
          </ScrollStaggerItem>
        </ScrollStaggerGrid>
      </section>
      <OrganicWaveDivider topColor="#348536" bottomColor="#FFFFFF" accentColor="#47A7D3" flip />

      {/* 3. Historia + 4 Etapas */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 space-y-4">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#1F6332]">
              Nuestra Historia
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#111F17]">
              Desde la ciencia hacia la industria
            </h2>
            <p className="text-base text-[#425247] leading-relaxed">
              Nacimos como puente entre la investigación científica y los desafíos productivos reales, avanzando desde el laboratorio hacia manufactura escalable.
            </p>
            <div className="grid grid-cols-2 gap-3 pt-2">
              <div className="interactive-media rounded-lg overflow-hidden bg-[#F7F9F7] aspect-[4/3] border border-[#DDE5DF]">
                <img
                  src="/media/photos/udec-investigadora-pesaje-analitico.webp"
                  width={1920}
                  height={1280}
                  decoding="async"
                  alt="Investigadora en laboratorio de la Universidad de Concepción pesando biopolímeros"
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="interactive-media relative rounded-lg overflow-hidden bg-[#F7F9F7] aspect-[4/3] border border-[#DDE5DF]">
                <img
                  src="/media/photos/udec-cientifico-formulacion-reactor.webp"
                  width={1920}
                  height={1280}
                  decoding="async"
                  alt="Dr. Bruno Urbano Cantillana formulando biopolímeros en laboratorio UdeC"
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
            <p className="text-xs sm:text-sm font-semibold text-[#1F6332]">
              Ensayos independientes UDT – Universidad de Concepción · Respaldo CORFO y Start-Up Chile.
            </p>
          </div>

          <div className="lg:col-span-7 divide-y divide-[#DDE5DF] border-y border-[#DDE5DF]">
            {TIMELINE.map((item) => (
              <div key={item.step} className="interactive-row rounded-md px-3 py-6 flex items-start gap-5">
                <span className="font-display text-sm font-bold text-[#1F6332] w-8 shrink-0 pt-1">
                  {item.step}
                </span>
                <div>
                  <h3 className="font-display text-lg font-bold text-[#111F17]">
                    {item.title}
                  </h3>
                  <p className="text-sm sm:text-base text-[#425247] leading-relaxed mt-1">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Áreas de Especialización — Botanical Green Wave Band */}
      <OrganicWaveDivider topColor="#FFFFFF" bottomColor="#348536" accentColor="#DDA83F" />
      <section className="relative py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-[#348536] text-white overflow-clip">
        <div className="relative z-10 max-w-7xl mx-auto">
          <ScrollReveal className="space-y-2 mb-10">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#C8F2B8]">
              Capacidades Técnicas
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-white">
              Áreas de especialización
            </h2>
          </ScrollReveal>

          <ScrollStaggerGrid className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-12">
            {EXPERTISE.map((exp) => (
              <ScrollStaggerItem key={exp.num}>
                <div className="interactive-card h-full bg-white text-[#111F17] rounded-lg shadow-md p-6 space-y-2 border border-white/20">
                  <span className="text-xs font-bold text-[#1F6332]">{exp.num}</span>
                  <h3 className="font-display text-base sm:text-lg font-bold text-[#111F17]">
                    {exp.title}
                  </h3>
                  <p className="text-sm text-[#425247] leading-relaxed">
                    {exp.desc}
                  </p>
                </div>
              </ScrollStaggerItem>
            ))}
          </ScrollStaggerGrid>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/contacto"
              className="inline-flex items-center justify-center bg-[#2F742C] hover:bg-[#286426] text-white font-semibold text-sm px-6 py-3.5 rounded-md transition-colors shadow-sm"
            >
              Solicitar evaluación
            </Link>
            <Link
              href="/servicios"
              className="inline-flex items-center justify-center bg-white hover:bg-[#EAF4EC] text-[#2F742C] font-semibold text-sm px-6 py-3.5 rounded-md transition-colors shadow-sm"
            >
              Ver servicios B2B
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
