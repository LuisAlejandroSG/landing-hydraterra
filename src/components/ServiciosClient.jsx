"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { IconArrowRight } from "@/components/BrandIcons";
import { HydraEmoji } from "@/components/HydraEmojis";
import { OrganicWaveDivider } from "@/components/OrganicWaves";

const SERVICES = [
  {
    id: "consultoria",
    num: "01",
    emoji: "bioshield",
    tag: "Consultoría",
    tagColor: "bg-[#47A7D3]",
    title: "Consultoría Científico-Tecnológica",
    desc: "Evaluamos aplicabilidad, escalabilidad y hoja de ruta para reemplazar insumos sintéticos.",
    features: [
      "Análisis técnico de aplicabilidad",
      "Comparativo frente a sintéticos",
      "Hoja de ruta regulatoria y escalamiento",
    ],
    interest: "Consultoría Técnica",
    cta: "Solicitar consultoría",
  },
  {
    id: "laboratorio",
    num: "02",
    emoji: "cienciaPct",
    tag: "Laboratorio",
    tagColor: "bg-[#58A646]",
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
    emoji: "biopolimero",
    tag: "I+D Aplicada",
    tagColor: "bg-[#DDA83F]",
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
    emoji: "dosificar",
    tag: "Capacitación",
    tagColor: "bg-[#154726]",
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
  {
    step: "01",
    emoji: "cienciaPct",
    title: "Diagnóstico técnico",
    desc: "Analizamos tu proceso actual y viabilidad de la biosolución.",
  },
  {
    step: "02",
    emoji: "biopolimero",
    title: "Prototipado",
    desc: "Formulación a medida comparada con el estándar actual.",
  },
  {
    step: "03",
    emoji: "raizViva",
    title: "Piloto en terreno",
    desc: "Validación real documentada en condiciones productivas.",
  },
  {
    step: "04",
    emoji: "industria",
    title: "Escalamiento",
    desc: "Producción industrial y transferencia completa a tu equipo.",
  },
];

const MARKETS = [
  { emoji: "gotasBrote", title: "Producción vegetal", desc: "Estabilidad hídrica y salina en agricultura y viveros." },
  { emoji: "biodegradable", title: "Sustratos y compostaje", desc: "Mejora física y retención en mezclas orgánicas." },
  { emoji: "mineria", title: "Gestión de residuos", desc: "Solidificación de derrames y manejo de lodos." },
  { emoji: "riego", title: "Paisajismo y áreas verdes", desc: "Menor frecuencia de riego en parques y restauración." },
  { emoji: "industria", title: "Procesos industriales", desc: "Control de humedad y absorbentes biodegradables." },
  { emoji: "acuicultura", title: "Co-creación sostenible", desc: "Nuevas soluciones biobasadas junto a tu empresa." },
];

export default function ServiciosClient() {
  return (
    <main className="overflow-x-hidden">
      {/* Editorial Hero */}
      <section className="relative py-14 sm:py-20 px-4 sm:px-8 lg:px-12 overflow-hidden">
        <div
          aria-hidden="true"
          className="absolute -top-24 -left-24 w-96 h-96 rounded-full bg-[#47A7D3]/15 pointer-events-none"
        />
        <div
          aria-hidden="true"
          className="absolute -bottom-24 -right-24 w-80 h-80 rounded-full bg-[#58A646]/15 pointer-events-none"
        />

        <div className="relative z-10 max-w-4xl mx-auto text-center space-y-4">
          <span className="inline-block bg-[#58A646] text-white text-xs font-extrabold uppercase tracking-widest px-4 py-1.5 rounded-full">
            Servicios B2B · Andes GreenTech
          </span>
          <h1
            id="contenido-principal"
            tabIndex={-1}
            className="font-display text-4xl sm:text-5xl lg:text-6xl text-[#154726] leading-[1.08] focus:outline-none"
          >
            Soluciones basadas en{" "}
            <span className="text-[#58A646]">ciencia aplicada</span>
          </h1>
          <p className="text-base sm:text-lg text-[#2C5E4F] leading-relaxed max-w-2xl mx-auto">
            Diseñamos y transferimos <strong>tecnologías biobasadas</strong> desde el diagnóstico técnico hasta el escalamiento industrial.
          </p>
        </div>
      </section>

      {/* 4 Service Pillars */}
      <section id="biotecnologia" className="pb-14 px-4 sm:px-8 lg:px-12 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {SERVICES.map((svc, idx) => (
            <motion.article
              key={svc.id}
              id={svc.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              className="bg-white rounded-3xl p-6 sm:p-8 shadow-[0_16px_38px_rgba(21,71,38,0.09)] border-2 border-white hover:border-[#58A646] transition-all flex flex-col justify-between scroll-mt-24"
            >
              <div>
                <div className="flex items-center justify-between gap-3 mb-4">
                  <div className="flex items-center gap-3">
                    <HydraEmoji name={svc.emoji} size="md" ring="mist" />
                    <span
                      className={`${svc.tagColor} text-white text-xs font-extrabold uppercase tracking-wider px-3.5 py-1 rounded-full`}
                    >
                      {svc.tag}
                    </span>
                  </div>
                  <span className="font-display text-3xl text-[#58A646]/35">
                    {svc.num}
                  </span>
                </div>

                <h2 className="font-sans text-xl sm:text-2xl font-extrabold text-[#154726] mb-2">
                  {svc.title}
                </h2>
                <p className="text-sm text-[#2C5E4F] leading-relaxed mb-5">
                  {svc.desc}
                </p>

                <div className="flex flex-wrap gap-2 mb-6">
                  {svc.features.map((feat) => (
                    <span
                      key={feat}
                      className="text-xs font-semibold bg-[#E8F3F8] text-[#154726] px-3 py-1.5 rounded-full"
                    >
                      ✓ {feat}
                    </span>
                  ))}
                </div>
              </div>

              <Link
                href={`/contacto?interes=${encodeURIComponent(svc.interest)}`}
                className="inline-flex items-center gap-2 bg-[#154726] hover:bg-[#58A646] text-white font-bold text-sm px-6 py-3 min-h-11 rounded-full transition-colors self-start"
              >
                <span>{svc.cta}</span>
                <IconArrowRight className="w-4 h-4 text-[#DDA83F]" />
              </Link>
            </motion.article>
          ))}
        </div>
      </section>

      {/* Metodología 4 Etapas in Vibrant Green Wave */}
      <OrganicWaveDivider
        topColor="#E8F3F8"
        bottomColor="#58A646"
        accentColor="#DDA83F"
      />
      <section className="bg-[#58A646] py-12 sm:py-16 px-4 sm:px-8 lg:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="inline-block bg-white/20 text-white text-xs font-extrabold uppercase tracking-widest px-4 py-1 rounded-full mb-3">
              Metodología
            </span>
            <h2 className="text-3xl sm:text-5xl font-serif text-white">
              Cómo trabajamos contigo
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {PROCESS.map((p) => (
              <div
                key={p.step}
                className="bg-white rounded-3xl p-6 text-center shadow-lg flex flex-col items-center"
              >
                <HydraEmoji name={p.emoji} size="md" ring="green" className="mb-3" />
                <span className="text-xs font-extrabold text-[#47A7D3] uppercase tracking-widest mb-1">
                  Paso {p.step}
                </span>
                <h3 className="font-sans text-base font-extrabold text-[#154726] mb-1.5">
                  {p.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#2C5E4F] leading-relaxed">
                  {p.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <OrganicWaveDivider
        topColor="#58A646"
        bottomColor="#E8F3F8"
        accentColor="#47A7D3"
        flip
      />

      {/* Mercados + CTA */}
      <section className="py-14 px-4 sm:px-8 lg:px-12 max-w-7xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="inline-block bg-[#47A7D3] text-white text-xs font-extrabold uppercase tracking-widest px-4 py-1 rounded-full mb-3">
            Mercados y aplicaciones
          </span>
          <h2 className="text-3xl sm:text-4xl font-serif text-[#154726]">
            Dónde aplicamos la tecnología
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-14">
          {MARKETS.map((mkt) => (
            <div
              key={mkt.title}
              className="bg-white rounded-3xl p-5 shadow-md border-2 border-white hover:border-[#58A646] transition-all flex items-start gap-4"
            >
              <HydraEmoji name={mkt.emoji} size="md" ring="mist" />
              <div>
                <h3 className="font-sans text-base font-extrabold text-[#154726] mb-1">
                  {mkt.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#2C5E4F] leading-relaxed">
                  {mkt.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="hydra-forest-surface text-white rounded-3xl p-8 sm:p-12 text-center space-y-4 shadow-xl">
          <h2 className="font-serif text-2xl sm:text-4xl">
            ¿Evaluamos una biosolución para tu proceso?
          </h2>
          <p className="text-sm sm:text-base text-white/85 max-w-xl mx-auto">
            Contáctanos para una evaluación técnica sin compromiso con nuestro equipo en Concepción.
          </p>
          <div className="flex flex-wrap justify-center gap-3 pt-2">
            <Link
              href="/contacto"
              className="inline-flex items-center gap-2 bg-[#DDA83F] hover:bg-[#C89D3C] text-[#154726] font-extrabold text-sm px-7 py-3.5 min-h-12 rounded-full transition-colors"
            >
              <span>Contactar ahora</span>
              <IconArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/hydraterra"
              className="inline-flex items-center gap-2 bg-white/15 hover:bg-white/25 border border-white/30 text-white font-bold text-sm px-6 py-3.5 min-h-12 rounded-full transition-colors"
            >
              <span>Conocer HydraTerra®</span>
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
