"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { companyInfo } from "@/data/landingData";
import { IconArrowRight } from "@/components/BrandIcons";
import { HydraEmoji } from "@/components/HydraEmojis";
import { OrganicWaveDivider } from "@/components/OrganicWaves";
import PressTimeline from "@/components/PressTimeline";

const TIMELINE = [
  {
    color: "bg-[#58A646]",
    title: "Origen en investigación",
    desc: "Biopolímeros vegetales diseñados como alternativa real a polímeros derivados del petróleo.",
  },
  {
    color: "bg-[#47A7D3]",
    title: "Validaciones experimentales",
    desc: "Ensayos fisicoquímicos de laboratorio y pilotos en agricultura, forestal y viveros.",
  },
  {
    color: "bg-[#DDA83F]",
    title: "Protección intelectual (PCT)",
    desc: `Patente Internacional ${companyInfo.patent} y marca registrada HydraTerra®. `,
  },
  {
    color: "bg-[#154726]",
    title: "Escalamiento industrial",
    desc: "Transferencia tecnológica y producción escalable desde Concepción para Chile y Latam.",
  },
];

const VALUES = [
  {
    emoji: "cienciaPct",
    title: "Innovación",
    desc: "Nuevas formulaciones biobasadas guiadas por ciencia aplicada.",
  },
  {
    emoji: "bioshield",
    title: "Integridad",
    desc: "Transparencia y rigor verificable en cada ficha técnica y ensayo.",
  },
  {
    emoji: "biodegradable",
    title: "Sostenibilidad",
    desc: "100% biodegradables, cero microplásticos y cero residuos.",
  },
  {
    emoji: "gotasBrote",
    title: "Colaboración",
    desc: "Co-creación directa con agricultores, viveros e industrias.",
  },
  {
    emoji: "perlas300x",
    title: "Excelencia técnica",
    desc: "Validación fisicoquímica previa a cada etapa de escalamiento.",
  },
  {
    emoji: "raizViva",
    title: "Impacto real",
    desc: "Eficiencia hídrica y operativa medible en cada proceso.",
  },
];

const EXPERTISE = [
  {
    num: "01",
    emoji: "biopolimero",
    title: "Ingeniería de biopolímeros",
    desc: "Redes de polisacáridos vegetales y complejos polifenólicos.",
  },
  {
    num: "02",
    emoji: "industria",
    title: "Formulación y producción",
    desc: "Prototipado, secado, granularidad y escalamiento industrial.",
  },
  {
    num: "03",
    emoji: "cienciaPct",
    title: "Investigación aplicada",
    desc: "Equipo I+D dedicado a validación y nuevas líneas de biomateriales.",
  },
  {
    num: "04",
    emoji: "perlas300x",
    title: "Análisis y caracterización",
    desc: "Ensayos de retención hídrica, biodegradación e inocuidad.",
  },
  {
    num: "05",
    emoji: "bioshield",
    title: "Consultoría tecnológica",
    desc: "Evaluación de aplicabilidad y hoja de ruta regulatoria.",
  },
  {
    num: "06",
    emoji: "dosificar",
    title: "Transferencia tecnológica",
    desc: "Capacitación, protocolos y acompañamiento en terreno.",
  },
];

export default function NosotrosClient() {
  return (
    <main className="overflow-x-hidden">
      {/* 1. Editorial Hero with Organic Background Semi-Circles */}
      <section className="relative py-14 sm:py-20 px-4 sm:px-8 lg:px-12 overflow-hidden">
        <div
          aria-hidden="true"
          className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-[#58A646]/15 pointer-events-none"
        />
        <div
          aria-hidden="true"
          className="absolute -bottom-24 -left-24 w-80 h-80 rounded-full bg-[#47A7D3]/15 pointer-events-none"
        />

        <div className="relative z-10 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-5">
            <h1
              id="contenido-principal"
              tabIndex={-1}
              className="font-display text-4xl sm:text-5xl lg:text-6xl text-[#154726] leading-[1.08] focus:outline-none"
            >
              Empresa de base{" "}
              <span className="text-[#58A646]">científico-tecnológica</span>
            </h1>
            <p className="text-base sm:text-lg text-[#2C5E4F] leading-relaxed max-w-2xl">
              Diseñamos y fabricamos <strong>biomateriales funcionales biodegradables</strong> en Concepción para proteger el agua, el suelo y los procesos productivos.
            </p>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-3xl overflow-hidden border-4 border-white shadow-[0_24px_55px_rgba(21,71,38,0.16)] aspect-[4/3]">
              <img
                src="/images/cientifico-lab.jpg"
                alt="Equipo de investigación Andes GreenTech en Concepción"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2. Misión y Visión inside Vibrant Green Wave Band */}
      <OrganicWaveDivider
        topColor="#E8F3F8"
        bottomColor="#58A646"
        accentColor="#DDA83F"
      />
      <section className="bg-[#58A646] py-10 sm:py-16 px-4 sm:px-8 lg:px-12 relative overflow-hidden">
        <div
          aria-hidden="true"
          className="absolute -bottom-24 -left-24 w-80 h-80 rounded-full bg-[#47A7D3]/45 pointer-events-none"
        />

        <div className="relative z-10 max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="inline-block bg-white/20 text-white text-xs font-extrabold uppercase tracking-widest px-4 py-1 rounded-full mb-3">
              Propósito
            </span>
            <h2 className="text-3xl sm:text-5xl font-serif text-white">
              Lo que nos mueve cada día
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white rounded-3xl p-7 sm:p-9 shadow-xl space-y-4">
              <div className="flex items-center justify-between">
                <span className="inline-block text-xs font-extrabold uppercase tracking-wider text-white bg-[#58A646] px-3.5 py-1 rounded-full">
                  Misión
                </span>
                <HydraEmoji name="biodegradable" size="md" ring="mist" />
              </div>
              <h3 className="font-sans text-2xl font-extrabold text-[#154726]">
                Reemplazar lo sintético con lo natural
              </h3>
              <p className="text-sm sm:text-base text-[#2C5E4F] leading-relaxed">
                Sustituir polímeros derivados del petróleo por <strong>biopolímeros funcionales de origen vegetal</strong> que optimizan suelos, sustratos y procesos industriales.
              </p>
            </div>

            <div className="hydra-forest-surface text-white rounded-3xl p-7 sm:p-9 shadow-xl space-y-4 border-2 border-white/15">
              <div className="flex items-center justify-between">
                <span className="inline-block text-xs font-extrabold uppercase tracking-wider text-[#154726] bg-[#DDA83F] px-3.5 py-1 rounded-full">
                  Visión
                </span>
                <HydraEmoji name="cienciaPct" size="md" ring="white" />
              </div>
              <h3 className="font-sans text-2xl font-extrabold text-white">
                Liderar la nueva generación de biomateriales
              </h3>
              <p className="text-sm sm:text-base text-white/90 leading-relaxed">
                Ser la <strong>plataforma tecnológica referente en América Latina</strong> para materiales industriales basados en biomasa con desempeño verificable.
              </p>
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

      {/* 3. Historia + Timeline */}
      <section className="py-14 sm:py-18 px-4 sm:px-8 lg:px-12 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5 space-y-4">
            <span className="inline-block bg-[#47A7D3] text-white text-xs font-extrabold uppercase tracking-widest px-4 py-1 rounded-full">
              Nuestra historia
            </span>
            <h2 className="text-3xl sm:text-4xl font-serif text-[#154726]">
              Desde la ciencia hacia la industria
            </h2>
            <p className="text-sm sm:text-base text-[#2C5E4F] leading-relaxed">
              Nacimos como puente entre la investigación científica y los desafíos productivos reales: avanzamos desde el laboratorio hacia <strong>manufactura escalable</strong>.
            </p>
          </div>

          <div className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-8 shadow-[0_16px_40px_rgba(21,71,38,0.09)] border border-[#8AB8C9]/35">
            <ol className="relative border-l-3 border-[#58A646]/35 pl-7 space-y-6">
              {TIMELINE.map((item, idx) => (
                <motion.li
                  key={item.title}
                  initial={{ opacity: 0, x: 14 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: idx * 0.08 }}
                  className="relative"
                >
                  <span
                    aria-hidden="true"
                    className={`absolute -left-[37px] top-1 w-4 h-4 rounded-full ${item.color} border-2 border-white shadow-sm`}
                  />
                  <h3 className="font-sans text-base sm:text-lg font-extrabold text-[#154726] mb-1">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#2C5E4F] leading-relaxed">
                    {item.desc}
                  </p>
                </motion.li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* 3B. Línea de Tiempo de Hitos, Premios y Prensa (2026 -> 2021) */}
      <PressTimeline />

      {/* 4. Valores + Especialidades con Medallones Ilustrados */}
      <section className="py-12 px-4 sm:px-8 lg:px-12 max-w-7xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="inline-block bg-[#58A646] text-white text-xs font-extrabold uppercase tracking-widest px-4 py-1 rounded-full mb-3">
            Valores
          </span>
          <h2 className="text-3xl sm:text-4xl font-serif text-[#154726]">
            Principios que guían cada decisión
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-16">
          {VALUES.map((val) => (
            <div
              key={val.title}
              className="bg-white rounded-3xl p-6 shadow-md border-2 border-white hover:border-[#58A646] transition-all flex items-start gap-4"
            >
              <HydraEmoji name={val.emoji} size="md" ring="mist" />
              <div>
                <h3 className="font-sans text-base font-extrabold text-[#154726] mb-1">
                  {val.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#2C5E4F] leading-relaxed">
                  {val.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="inline-block bg-[#DDA83F] text-[#154726] text-xs font-extrabold uppercase tracking-widest px-4 py-1 rounded-full mb-3">
            Equipo multidisciplinario
          </span>
          <h2 className="text-3xl sm:text-4xl font-serif text-[#154726]">
            Áreas de especialización
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-14">
          {EXPERTISE.map((exp) => (
            <div
              key={exp.num}
              className="bg-white rounded-3xl p-6 shadow-md border border-[#8AB8C9]/35 flex flex-col gap-3"
            >
              <div className="flex items-center justify-between">
                <HydraEmoji name={exp.emoji} size="sm" ring="mist" />
                <span className="font-display text-2xl text-[#58A646]/45">
                  {exp.num}
                </span>
              </div>
              <h3 className="font-sans text-base font-extrabold text-[#154726]">
                {exp.title}
              </h3>
              <p className="text-xs sm:text-sm text-[#2C5E4F] leading-relaxed">
                {exp.desc}
              </p>
            </div>
          ))}
        </div>

        {/* CTA Poster Box */}
        <div className="hydra-forest-surface text-white rounded-3xl p-8 sm:p-12 text-center space-y-4 shadow-xl">
          <h2 className="font-serif text-2xl sm:text-4xl">
            ¿Buscas incorporar biomateriales en tu industria?
          </h2>
          <p className="text-sm sm:text-base text-white/85 max-w-xl mx-auto">
            Evaluamos aplicabilidad, escalabilidad y transferencia tecnológica para tu proceso específico.
          </p>
          <div className="flex flex-wrap justify-center gap-3 pt-2">
            <Link
              href="/contacto"
              className="inline-flex items-center gap-2 bg-[#DDA83F] hover:bg-[#C89D3C] text-[#154726] font-extrabold text-sm px-7 py-3.5 min-h-12 rounded-full transition-colors"
            >
              <span>Solicitar evaluación</span>
              <IconArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/servicios"
              className="inline-flex items-center gap-2 bg-white/15 hover:bg-white/25 border border-white/30 text-white font-bold text-sm px-6 py-3.5 min-h-12 rounded-full transition-colors"
            >
              <span>Ver servicios</span>
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
