"use client";

import Link from "next/link";
import { OrganicWaveDivider } from "@/components/OrganicWaves";
import { FloatingCutout, SproutEyebrow } from "@/components/FloatingCutout";
import ScientistBadge from "@/components/ScientistBadge";
import {
  ScrollReveal,
  ScrollStaggerGrid,
  ScrollStaggerItem,
} from "@/components/ScrollReveal";

const SERVICES = [
  {
    id: "consultoria",
    num: "01",
    tag: "Consultoría",
    title: "Consultoría Científico-Tecnológica",
    desc: "Evaluamos aplicabilidad, escalabilidad y hoja de ruta para reemplazar insumos sintéticos.",
    features: [
      "Análisis técnico de aplicabilidad",
      "Comparativo frente a polímeros sintéticos",
      "Hoja de ruta regulatoria y escalamiento",
    ],
    interest: "Consultoría Técnica",
    cta: "Solicitar consultoría",
  },
  {
    id: "laboratorio",
    num: "02",
    tag: "Laboratorio",
    title: "Laboratorio de Ensayos y Caracterización",
    desc: "Análisis fisicoquímico, desempeño hídrico y ensayos de biodegradación bajo estándares industriales.",
    features: [
      "Caracterización de biopolímeros",
      "Ensayos de absorción y biodegradación",
      "Informes con validación experimental",
    ],
    interest: "I+D aplicada",
    cta: "Solicitar análisis",
  },
  {
    id: "investigacion",
    num: "03",
    tag: "I+D Aplicada",
    title: "I+D y Desarrollo de Formulaciones",
    desc: "Co-creamos materiales absorbentes y biopolímeros a medida desde prototipo a planta.",
    features: [
      "Optimización de hidroabsorbentes",
      "Mezclado, secado y granularidad",
      "Pilotos en terreno y transferencia",
    ],
    interest: "I+D aplicada",
    cta: "Iniciar proyecto",
  },
  {
    id: "capacitacion",
    num: "04",
    tag: "Capacitación",
    title: "Capacitación Técnica y Transferencia",
    desc: "Formación operativa y documentación técnica oficial para adopción exitosa en campo.",
    features: [
      "Programas para equipos técnicos",
      "Protocolos de uso y dosificación",
      "Soporte continuo post-implementación",
    ],
    interest: "Transferencia Tecnológica",
    cta: "Ver programas",
  },
];

const PROCESS = [
  { step: "01", title: "Diagnóstico técnico", desc: "Analizamos tu proceso actual y viabilidad de la biosolución." },
  { step: "02", title: "Prototipado", desc: "Formulación a medida comparada con el estándar actual." },
  { step: "03", title: "Piloto en terreno", desc: "Validación real documentada en condiciones productivas." },
  { step: "04", title: "Escalamiento", desc: "Producción industrial y transferencia completa a tu equipo." },
];

export default function ServiciosClient() {
  return (
    <main className="bg-white text-neutral-950">
      {/* Editorial Hero with Botanical Leaves Cutout */}
      <section className="relative py-16 sm:py-24 px-4 sm:px-6 lg:px-8 overflow-hidden bg-white">
        <FloatingCutout
          src="/media/cutouts/cutout-hojas-esquina.webp"
          parallax="down"
          width={280}
          height={280}
          className="hidden md:block absolute -top-16 -right-16 w-56 opacity-90 z-0 rotate-180"
        />
        <div className="relative z-10 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <ScrollReveal direction="left" className="lg:col-span-6 space-y-4">
            <h1
              id="contenido-principal"
              tabIndex={-1}
              className="font-display text-4xl sm:text-5xl font-extrabold text-neutral-950 leading-[1.06] focus:outline-none"
            >
              Soluciones basadas en ciencia aplicada.
            </h1>
            <p className="text-base sm:text-lg text-neutral-600 leading-relaxed max-w-xl">
              Diseñamos y transferimos tecnologías biobasadas desde el diagnóstico técnico hasta el escalamiento industrial.
            </p>
          </ScrollReveal>
          <ScrollReveal direction="right" delay={0.08} className="lg:col-span-6">
            <div className="relative group rounded-md overflow-hidden bg-neutral-100 border border-neutral-200 shadow-md aspect-[16/10]">
              <img
                src="/media/photos/lab-investigacion-meson.webp"
                width={1920}
                height={1280}
                decoding="async"
                alt="Dr. Bruno Urbano Cantillana en laboratorio de caracterización fisicoquímica y biopolímeros Andes GreenTech"
                fetchPriority="high"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute bottom-3 left-3 z-10 pointer-events-none">
                <ScientistBadge role="Fundador & Director Científico · UdeC" />
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* 2. 4 Service Pillars — Green Wave Band */}
      <OrganicWaveDivider topColor="#FFFFFF" bottomColor="#5BAE38" accentColor="#DDA83F" />
      <section
        id="biotecnologia"
        className="relative py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-[#5BAE38] overflow-hidden"
      >
        <ScrollStaggerGrid className="relative z-10 max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">
          {SERVICES.map((svc) => (
            <ScrollStaggerItem key={svc.id}>
              <article
                id={svc.id}
                className="h-full bg-white rounded-md shadow-md p-7 flex flex-col justify-between gap-6 scroll-mt-24 hover:-translate-y-1 transition-transform duration-300"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-xs font-semibold">
                    <span className="uppercase tracking-wider text-[#3F8230]">
                      {svc.tag}
                    </span>
                    <span className="text-neutral-400">{svc.num}</span>
                  </div>
                  <h2 className="font-display text-xl sm:text-2xl font-bold text-neutral-950">
                    {svc.title}
                  </h2>
                  <p className="text-sm text-neutral-600 leading-relaxed">
                    {svc.desc}
                  </p>
                  <ul className="space-y-1.5 pt-2 text-xs sm:text-sm text-neutral-700">
                    {svc.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2">
                        <span className="text-[#58A646] font-bold">✓</span>
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  href={`/contacto?interes=${encodeURIComponent(svc.interest)}`}
                  className="inline-flex items-center justify-center bg-[#5BAE38] hover:bg-[#4B972C] text-white font-bold text-sm px-5 py-2.5 rounded transition-colors self-start shadow-sm"
                >
                  {svc.cta}
                </Link>
              </article>
            </ScrollStaggerItem>
          ))}
        </ScrollStaggerGrid>
      </section>
      <OrganicWaveDivider topColor="#5BAE38" bottomColor="#FFFFFF" accentColor="#47A7D3" flip />

      {/* 3. Metodología 4 Etapas + Caso Real CMPC con Recorte Pino & Doypack */}
      <section className="relative py-18 sm:py-22 px-4 sm:px-6 lg:px-8 bg-white overflow-hidden">
        <FloatingCutout
          src="/media/cutouts/cutout-pino-doypack.webp"
          parallax="subtle"
          width={290}
          height={230}
          className="hidden lg:block absolute top-6 right-8 w-56 xl:w-64 z-10"
        />
        <div className="relative z-10 max-w-7xl mx-auto space-y-14">
          <div>
            <ScrollReveal className="space-y-2 mb-10">
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-neutral-950">
                Cómo trabajamos contigo
              </h2>
            </ScrollReveal>

            <ScrollStaggerGrid className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {PROCESS.map((p) => (
                <ScrollStaggerItem key={p.step}>
                  <div className="h-full bg-white rounded-md border border-neutral-200 border-t-3 border-t-[#5BAE38] p-6 space-y-2 shadow-sm">
                    <span className="text-xs font-bold text-[#3B7D20]">
                      Paso {p.step}
                    </span>
                    <h3 className="font-display text-base font-bold text-neutral-950">
                      {p.title}
                    </h3>
                    <p className="text-sm text-neutral-600 leading-relaxed">
                      {p.desc}
                    </p>
                  </div>
                </ScrollStaggerItem>
              ))}
            </ScrollStaggerGrid>
          </div>

          {/* Real B2B Field Validation Case: CMPC 7.8 ha Mechanized Forestry + Avonni Field Clip */}
          <ScrollReveal className="bg-[#191E1B] text-white rounded-md overflow-hidden shadow-lg grid grid-cols-1 lg:grid-cols-12 items-center">
            <div className="lg:col-span-5 aspect-[16/10] lg:aspect-auto lg:h-full bg-black relative">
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
                aria-label="Clip real en terreno de maquinaria forestal CMPC y viveros aplicando HydraTerra"
              />
            </div>
            <div className="lg:col-span-7 p-7 sm:p-10 space-y-4">
              <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#8CE563]">
                Caso Real de Validación Operacional · 7,80 ha
              </span>
              <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-white">
                Plantación Forestal Mecanizada (CMPC · Pino radiata)
              </h3>
              <p className="text-sm text-white/80 leading-relaxed">
                Evaluamos HydraTerra® y BioShield® en cabezal plantador
                mecanizado sobre suelo Trumao frente a polímeros sintéticos:
                fueron los únicos productos con flujo estable sin grumos ni
                obstrucciones, superando el 98% de sobrevivencia y recomendados
                por Gerencia I+D Forestal CMPC para la campaña 2026/2027.
              </p>
              <div className="flex flex-wrap gap-3 pt-1">
                <a
                  href="/media/docs/informe-validacion-forestal-cmpc.pdf"
                  download
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center bg-[#5BAE38] hover:bg-[#4B972C] text-white font-bold text-xs sm:text-sm px-5 py-2.5 rounded transition-colors"
                >
                  Descargar Informe CMPC (PDF)
                </a>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </main>
  );
}
