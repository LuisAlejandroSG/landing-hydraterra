"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Droplets,
  CalendarClock,
  Layers,
  Trees,
  ShieldCheck,
  Check,
  AlertTriangle,
  X,
} from "lucide-react";
import { SproutEyebrow } from "@/components/FloatingCutout";
import { ScrollReveal } from "@/components/ScrollReveal";

const TRIAL_TABS = [
  { id: "persistencia", label: "Persistencia (+13 días)", icon: CalendarClock },
  { id: "riego50", label: "50% Menos Riego", icon: Droplets },
  { id: "suelos", label: "Texturas de Suelo (6×)", icon: Layers },
  { id: "viveros-cmpc", label: "Viveros & Forestal CMPC", icon: Trees },
  { id: "ambiental", label: "ISO 20200, OECD 208 & Agua", icon: ShieldCheck },
];

const IRRIGATION_PROTOCOL = [
  { ht: "3/Nov · Riego 1", ctrl: "3/Nov · Riego 1" },
  { ht: "—", ctrl: "17/Nov · Riego 2" },
  { ht: "01/Dic · Riego 2", ctrl: "01/Dic · Riego 3" },
  { ht: "—", ctrl: "08/Dic · Riego 4" },
  { ht: "15/Dic · Riego 3", ctrl: "15/Dic · Riego 5" },
  { ht: "—", ctrl: "22/Dic · Riego 6" },
  { ht: "29/Dic · Riego 4", ctrl: "29/Dic · Riego 7" },
  { ht: "—", ctrl: "05/Ene · Riego 8" },
];

const SOIL_TEXTURES = [
  { name: "Arenoso", factor: "6,0×", pct: 100 },
  { name: "Areno-francoso", factor: "3,9×", pct: 65 },
  { name: "Franco-limoso", factor: "1,2×", pct: 20 },
  { name: "Franco-arenoso", factor: "1,1×", pct: 18 },
];

const CMPC_ROWS = [
  {
    name: "1 · Control (sin gel)",
    stability: "N/A (agua)",
    clogs: "Sin obstrucción",
    impact: "Funcionamiento normal",
    status: "ok",
  },
  {
    name: "2 · Polímero sintético 1",
    stability: "Grumos tras reposo",
    clogs: "Obstrucción de tuberías",
    impact: "Tiempo perdido en limpieza",
    status: "warn",
  },
  {
    name: "3 · HydraTerra®",
    stability: "Estable y homogéneo",
    clogs: "Sin obstrucción",
    impact: "Excelente rendimiento sin pérdidas",
    status: "ok",
    highlight: true,
  },
  {
    name: "4 · HydraTerra® BioShield®",
    stability: "Estable y homogéneo",
    clogs: "Sin obstrucción",
    impact: "Excelente rendimiento sin pérdidas",
    status: "ok",
    highlight: true,
  },
  {
    name: "5 · Polímero sintético 2",
    stability: "Alta viscosidad y grumos",
    clogs: "Obstrucción recurrente",
    impact: "Prueba finalizada antes de tiempo",
    status: "fail",
  },
];

export default function AgronomicTrialsExplorer() {
  const [activeTab, setActiveTab] = useState("persistencia");

  return (
    <section
      id="evidencia"
      className="py-20 sm:py-24 px-4 sm:px-6 lg:px-8 bg-white scroll-mt-18"
    >
      <span id="resultados" className="sr-only" aria-hidden="true" />
      <div className="max-w-7xl mx-auto space-y-14">
        {/* PART 1: PPT SLIDE 8 — "La diferencia se ve en la planta" */}
        <div className="space-y-6">
          <ScrollReveal className="space-y-2 max-w-2xl">
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-neutral-950">
              HydraTerra®: La diferencia se ve en la planta
            </h2>
          </ScrollReveal>

          <ScrollReveal delay={0.05}>
            <div className="bg-[#F9FBF8] border border-neutral-200 rounded-md p-5 sm:p-7 space-y-5 shadow-sm">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                {/* Real Basil Comparison Photo (Slide 8) */}
                <div className="lg:col-span-7 space-y-2">
                  <div className="grid grid-cols-2 gap-3 text-center">
                    <div className="bg-neutral-500 text-white font-display font-bold text-xs sm:text-sm py-2 rounded">
                      SIN HydraTerra®
                    </div>
                    <div className="bg-[#5BAE38] text-white font-display font-bold text-xs sm:text-sm py-2 rounded">
                      CON HydraTerra®
                    </div>
                  </div>
                  <div className="rounded-md overflow-hidden border border-neutral-200 bg-white">
                    <img
                      src="/media/photos/ensayo-albahaca-con-vs-sin.webp"
                      width={1600}
                      height={900}
                      decoding="async"
                      alt="Comparativa real de albahaca sin HydraTerra versus con HydraTerra bajo restricción hídrica"
                      loading="lazy"
                      className="w-full h-64 sm:h-72 object-cover"
                    />
                  </div>
                </div>

                {/* Clean 3D Studio Cutout + Key Message */}
                <div className="lg:col-span-5 flex flex-col items-center text-center gap-4">
                  <img
                    src="/media/cutouts/cutout-albahaca-comparativa.webp"
                    alt="Comparación visual entre maceta sin hidrogel marchita y maceta vigorosa con HydraTerra"
                    width={460}
                    height={340}
                    loading="lazy"
                    className="w-full max-w-[340px] h-auto object-contain"
                  />
                  <p className="text-xs sm:text-sm text-neutral-600 max-w-sm leading-relaxed">
                    Ensayos controlados en albahaca, lechuga, tomate, suelos de
                    Ñuble y 7,8 ha de plantación forestal mecanizada confirman
                    una mayor reserva de agua útil junto a la raíz.
                  </p>
                </div>
              </div>

              <div className="bg-[#191E1B] text-white rounded px-5 py-3.5 text-center font-display text-sm sm:text-base font-bold">
                Más agua disponible en la raíz. Mejor respuesta de la planta.
              </div>
            </div>
          </ScrollReveal>
        </div>

        {/* PART 2: PPT ANNEX SLIDES 10–21 — INTERACTIVE 5-TAB SCIENTIFIC EXPLORER */}
        <div className="space-y-6">
          <ScrollReveal className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-1.5">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#3B7D20]">
                Anexo de Ensayos Agronómicos y Ambientales
              </p>
              <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-neutral-950">
                Resultados verificados en laboratorio, invernadero y campo
              </h3>
            </div>
            <a
              href="/media/docs/ppt-agronomica-hydraterra.pdf"
              download
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs sm:text-sm font-bold text-[#3B7D20] hover:underline shrink-0"
            >
              Descargar PPT Agronómica completa (22 láminas) →
            </a>
          </ScrollReveal>

          {/* 5 Interactive Rectangular Tabs */}
          <div
            role="tablist"
            aria-label="Ensayos científicos HydraTerra"
            className="flex flex-wrap gap-2.5"
          >
            {TRIAL_TABS.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveTab(tab.id)}
                  className={`inline-flex items-center gap-2 px-4 py-2.5 rounded text-xs sm:text-sm font-bold transition-all cursor-pointer border ${isActive
                      ? "bg-[#5BAE38] border-[#5BAE38] text-white shadow-sm"
                      : "bg-[#F8FAF7] border-neutral-200 text-neutral-700 hover:border-[#5BAE38] hover:text-[#3B7D20]"
                    }`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          {/* Animated Tab Panels */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="bg-[#F9FBF8] border border-neutral-200 rounded-md p-6 sm:p-8"
            >
              {/* TAB 1: PERSISTENCIA HÍDRICA (Slides 10-11) */}
              {activeTab === "persistencia" && (
                <div className="space-y-6">
                  <div className="bg-[#ECF5E8] border-l-4 border-[#5BAE38] rounded px-4 py-3 text-xs sm:text-sm text-neutral-800">
                    <strong className="text-[#3B7D20]">OBJETIVO:</strong> Evaluar
                    el efecto de HydraTerra sobre la retención de humedad del
                    sustrato y la supervivencia de las plantas sin reposición de
                    riego (albahaca en suelo franco arcilloso, un único riego al
                    trasplante, seguimiento 27 días).
                  </div>

                  <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                    {[
                      { v: "+29%", t: "Mayor capacidad de retención", s: "30,5% → 39,4%" },
                      { v: "+46%", t: "Más agua disponible", s: "215 g → 314 g sobre PMP" },
                      { v: "0,2%", t: "Dosis de aplicación", s: "2 g/kg de sustrato" },
                      { v: "D9 vs D22", t: "Día en que alcanza el PMP", s: "Control vs. HydraTerra" },
                    ].map((k) => (
                      <div
                        key={k.t}
                        className="bg-white rounded-md border border-neutral-200 p-4 space-y-1"
                      >
                        <div className="font-display text-2xl sm:text-3xl font-extrabold text-[#3B7D20]">
                          {k.v}
                        </div>
                        <div className="text-xs font-bold text-neutral-950">
                          {k.t}
                        </div>
                        <div className="text-[11px] text-neutral-500">{k.s}</div>
                      </div>
                    ))}
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                    {/* Clean SVG Retention Curve (Slide 11) */}
                    <div className="lg:col-span-7 bg-white rounded-md border border-neutral-200 p-5 space-y-3">
                      <h4 className="font-display text-sm font-bold text-neutral-950 text-center">
                        Agua retenida en maceta (g) según días desde el riego
                      </h4>
                      <svg
                        viewBox="0 0 560 220"
                        className="w-full h-auto"
                        role="img"
                        aria-label="Curva de agua retenida: HydraTerra se mantiene sobre el umbral de marchitez de 120 g hasta el día 22, frente al día 9 del control"
                      >
                        {/* Horizontal grid */}
                        {[40, 80, 120, 160, 190].map((y, idx) => (
                          <g key={y}>
                            <line
                              x1="48"
                              y1={y}
                              x2="540"
                              y2={y}
                              stroke="#E5E7EB"
                              strokeWidth="1"
                            />
                            <text
                              x="40"
                              y={y + 4}
                              textAnchor="end"
                              fontSize="10"
                              fill="#6B7280"
                            >
                              {[400, 300, 200, 100, 0][idx]}
                            </text>
                          </g>
                        ))}
                        {/* PMP Threshold 120g dashed red line */}
                        <line
                          x1="48"
                          y1="145"
                          x2="540"
                          y2="145"
                          stroke="#B91C1C"
                          strokeWidth="1.8"
                          strokeDasharray="6 4"
                        />
                        <text x="536" y="138" textAnchor="end" fontSize="10" fontWeight="700" fill="#B91C1C">
                          PMP ≈ 120 g (Umbral marchitez)
                        </text>
                        {/* Control curve (gray) */}
                        <polyline
                          fill="none"
                          stroke="#7B878F"
                          strokeWidth="2.8"
                          points="55,66 85,84 115,96 165,105 190,118 215,130 235,145 260,158 340,166 420,174 460,180 530,185"
                        />
                        {/* HydraTerra curve (green) */}
                        <polyline
                          fill="none"
                          stroke="#5BAE38"
                          strokeWidth="3.2"
                          points="55,28 85,38 115,47 165,58 190,68 215,79 235,90 260,104 340,115 420,126 460,141 530,158"
                        />
                        {/* Day markers */}
                        {[
                          { x: 55, l: "0" },
                          { x: 125, l: "4" },
                          { x: 195, l: "8" },
                          { x: 265, l: "12" },
                          { x: 335, l: "16" },
                          { x: 405, l: "20" },
                          { x: 475, l: "24" },
                          { x: 535, l: "28 d" },
                        ].map((d) => (
                          <text
                            key={d.l}
                            x={d.x}
                            y="208"
                            textAnchor="middle"
                            fontSize="10"
                            fill="#6B7280"
                          >
                            {d.l}
                          </text>
                        ))}
                      </svg>
                      <div className="flex flex-wrap items-center justify-center gap-5 text-xs font-semibold">
                        <span className="inline-flex items-center gap-1.5 text-[#3B7D20]">
                          <span className="w-3 h-1 bg-[#5BAE38] inline-block" />
                          HydraTerra® (PMP Día 22)
                        </span>
                        <span className="inline-flex items-center gap-1.5 text-neutral-600">
                          <span className="w-3 h-1 bg-[#7B878F] inline-block" />
                          Control sin gel (PMP Día 9)
                        </span>
                      </div>
                    </div>

                    {/* Real Day 21 Photo */}
                    <figure className="lg:col-span-5 bg-white rounded-md border border-neutral-200 overflow-hidden">
                      <img
                        src="/media/photos/ensayo-albahaca-marchitez-dia-21.webp"
                        width={784}
                        height={589}
                        decoding="async"
                        alt="Ensayo de persistencia hídrica en albahaca día 21 post riego: control marchito vs HydraTerra viva"
                        loading="lazy"
                        className="w-full h-56 sm:h-60 object-cover"
                      />
                      <figcaption className="p-3.5 text-xs text-neutral-700 text-center">
                        <strong>Día 21 post riego:</strong> HydraTerra mantuvo el
                        agua sobre el umbral de marchitez{" "}
                        <strong className="text-[#3B7D20]">
                          13 días más que el control
                        </strong>
                        .
                      </figcaption>
                    </figure>
                  </div>
                </div>
              )}

              {/* TAB 2: 50% MENOS FRECUENCIA DE RIEGO (Slides 12-13) */}
              {activeTab === "riego50" && (
                <div className="space-y-6">
                  <div className="bg-[#ECF5E8] border-l-4 border-[#5BAE38] rounded px-4 py-3 text-xs sm:text-sm text-neutral-800">
                    <strong className="text-[#3B7D20]">METODOLOGÍA:</strong>{" "}
                    Albahaca en suelo franco arcilloso (2 g HydraTerra vs.
                    Control), volumen fijo de 180 cc por evento. HydraTerra
                    regado cada 15 días (4 riegos) frente a Control regado
                    semanalmente (8 riegos).
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                    <div className="lg:col-span-5 bg-white rounded-md border border-neutral-200 overflow-hidden">
                      <table className="w-full text-center text-xs sm:text-sm border-collapse">
                        <thead>
                          <tr>
                            <th className="py-3 px-3 bg-[#5BAE38] text-white font-bold">
                              HydraTerra® (4)
                            </th>
                            <th className="py-3 px-3 bg-neutral-500 text-white font-bold">
                              Control (8)
                            </th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-neutral-200">
                          {IRRIGATION_PROTOCOL.map((r, i) => (
                            <tr key={r.ctrl} className={i % 2 === 1 ? "bg-neutral-50" : "bg-white"}>
                              <td className={`py-2.5 px-3 font-semibold ${r.ht === "—" ? "text-neutral-400" : "text-[#3B7D20]"}`}>
                                {r.ht}
                              </td>
                              <td className="py-2.5 px-3 text-neutral-700 font-medium">
                                {r.ctrl}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>

                    <div className="lg:col-span-7 space-y-4">
                      <div className="rounded-md overflow-hidden border border-neutral-200 bg-white">
                        <img
                          src="/media/photos/ensayo-albahaca-50-menos-riego.webp"
                          width={784}
                          height={589}
                          decoding="async"
                          alt="Albahaca con 50% menos frecuencia de riego usando HydraTerra con igual vigor que el control"
                          loading="lazy"
                          className="w-full h-56 sm:h-64 object-cover"
                        />
                      </div>
                      <div className="grid grid-cols-3 gap-3">
                        <div className="bg-white rounded-md border border-neutral-200 p-3.5">
                          <div className="font-display text-2xl font-extrabold text-[#3B7D20]">
                            50%
                          </div>
                          <div className="text-xs font-bold text-neutral-900">
                            menos agua aplicada
                          </div>
                          <div className="text-[11px] text-neutral-500">
                            4 vs. 8 riegos
                          </div>
                        </div>
                        <div className="bg-white rounded-md border border-neutral-200 p-3.5">
                          <div className="font-display text-2xl font-extrabold text-[#3B7D20]">
                            Igual
                          </div>
                          <div className="text-xs font-bold text-neutral-900">
                            vigor y desarrollo
                          </div>
                          <div className="text-[11px] text-neutral-500">
                            visualmente comparables
                          </div>
                        </div>
                        <div className="bg-white rounded-md border border-neutral-200 p-3.5">
                          <div className="font-display text-2xl font-extrabold text-[#3B7D20]">
                            180 cc
                          </div>
                          <div className="text-xs font-bold text-neutral-900">
                            volumen por evento
                          </div>
                          <div className="text-[11px] text-neutral-500">
                            misma especie
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* TAB 3: TEXTURAS DE SUELO - ÑUBLE (Slides 14-16) */}
              {activeTab === "suelos" && (
                <div className="space-y-6">
                  <div className="bg-[#ECF5E8] border-l-4 border-[#5BAE38] rounded px-4 py-3 text-xs sm:text-sm text-neutral-800">
                    <strong className="text-[#3B7D20]">METODOLOGÍA:</strong>{" "}
                    Cuatro suelos de la Región de Ñuble (arenoso, areno-francoso,
                    franco-arenoso y franco-limoso) evaluados en olla de presión
                    entre capacidad de campo (33 kPa) y punto de marchitez
                    permanente (1.500 kPa) con dosis de 4, 7, 11 y 14 g/L.
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                    <div className="lg:col-span-5 space-y-4">
                      <div className="bg-[#191E1B] text-white rounded-md p-6 space-y-1.5">
                        <span className="font-display text-4xl font-extrabold text-[#7EE054]">
                          5,4× a 6,0×
                        </span>
                        <h4 className="font-display text-base font-bold text-white">
                          Más agua útil en suelo arenoso (7 g/L)
                        </h4>
                        <p className="text-xs text-white/80 leading-relaxed">
                          A capacidad de campo (33 kPa), el suelo arenoso con 7
                          g/L de HydraTerra retuvo{" "}
                          <strong>0,287 m³/m³</strong> frente a{" "}
                          <strong>0,053 m³/m³</strong> del suelo sin tratar.
                        </p>
                      </div>
                      <p className="text-xs sm:text-sm text-neutral-700 leading-relaxed">
                        <strong>Conclusión técnica:</strong> El beneficio es
                        máximo en suelos de textura gruesa (arenosos y
                        areno-francosos), donde el agua es el principal factor
                        limitante para los cultivos.
                      </p>
                    </div>

                    <div className="lg:col-span-7 bg-white rounded-md border border-neutral-200 p-6 space-y-4">
                      <h4 className="font-display text-sm sm:text-base font-bold text-neutral-950">
                        Agua útil respecto al control (veces) · Dosis 7 g/L
                      </h4>
                      <div className="space-y-4">
                        {SOIL_TEXTURES.map((soil) => (
                          <div key={soil.name} className="space-y-1.5">
                            <div className="flex items-center justify-between text-xs sm:text-sm font-bold">
                              <span className="text-neutral-800">{soil.name}</span>
                              <span className="text-[#3B7D20]">{soil.factor}</span>
                            </div>
                            <div className="w-full h-4 bg-neutral-100 rounded overflow-hidden">
                              <div
                                className="h-full bg-[#5BAE38] rounded"
                                style={{ width: `${soil.pct}%` }}
                              />
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* TAB 4: VIVEROS (LECHUGA/TOMATE) & VALIDACIÓN FORESTAL CMPC (Slides 17, 19-20) */}
              {activeTab === "viveros-cmpc" && (
                <div className="space-y-6">
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                    <div className="lg:col-span-7 space-y-4">
                      <div className="space-y-1">
                        <span className="text-xs font-bold uppercase tracking-wider text-[#3B7D20]">
                          Validación Operacional en Plantación Forestal · Febrero 2026
                        </span>
                        <h4 className="font-display text-xl font-extrabold text-neutral-950">
                          7,80 ha de Pino radiata en suelo Trumao (Fundo Sanmarkanda)
                        </h4>
                      </div>

                      <div className="bg-white rounded-md border border-neutral-200 overflow-x-auto">
                        <table className="w-full text-left text-xs border-collapse">
                          <thead>
                            <tr className="bg-[#191E1B] text-white">
                              <th className="py-2.5 px-3">Tratamiento</th>
                              <th className="py-2.5 px-3">Estabilidad</th>
                              <th className="py-2.5 px-3">Obstrucciones</th>
                              <th className="py-2.5 px-3 text-center">Resultado</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-neutral-200">
                            {CMPC_ROWS.map((row) => (
                              <tr
                                key={row.name}
                                className={row.highlight ? "bg-[#ECF5E8]/80 font-semibold" : "bg-white"}
                              >
                                <td className="py-2.5 px-3 text-neutral-950">{row.name}</td>
                                <td className="py-2.5 px-3 text-neutral-700">{row.stability}</td>
                                <td className="py-2.5 px-3 text-neutral-700">{row.clogs}</td>
                                <td className="py-2.5 px-3 text-center">
                                  {row.status === "ok" && (
                                    <Check className="w-4 h-4 text-[#3B7D20] mx-auto stroke-[2.6]" />
                                  )}
                                  {row.status === "warn" && (
                                    <AlertTriangle className="w-4 h-4 text-amber-600 mx-auto" />
                                  )}
                                  {row.status === "fail" && (
                                    <X className="w-4 h-4 text-red-600 mx-auto stroke-[2.6]" />
                                  )}
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>

                      <div className="bg-[#191E1B] text-white rounded-md p-4 text-xs sm:text-sm leading-relaxed">
                        <strong className="text-[#7EE054]">
                          Recomendación Gerencia I+D Forestal CMPC:
                        </strong>{" "}
                        utilizar HydraTerra® y/o BioShield® en la campaña de
                        plantación 2026/2027 (únicos geles sin obstrucción y{" "}
                        <strong>&gt;98% de sobrevivencia</strong> vs. límite
                        solicitado de 95%).
                      </div>
                    </div>

                    <div className="lg:col-span-5 space-y-4">
                      <figure className="bg-white rounded-md border border-neutral-200 overflow-hidden">
                        <img
                          src="/media/photos/campo-plantador-mecanizado-forestal.webp"
                          width={784}
                          height={589}
                          decoding="async"
                          alt="Cabezal plantador mecanizado en ensayo forestal de 7,8 hectáreas con HydraTerra"
                          loading="lazy"
                          className="w-full h-48 object-cover"
                        />
                        <figcaption className="p-3 text-xs text-neutral-600">
                          <strong>Ensayo mecanizado CMPC:</strong> continuidad
                          operacional sin tiempos muertos de limpieza.
                        </figcaption>
                      </figure>

                      <div className="grid grid-cols-2 gap-3">
                        <div className="bg-white rounded-md border border-neutral-200 p-3.5">
                          <div className="font-display text-2xl font-extrabold text-[#3B7D20]">
                            +31,9%
                          </div>
                          <div className="text-[11px] text-neutral-600 mt-0.5">
                            Retención en almácigos de lechuga a 10 g/L
                          </div>
                        </div>
                        <div className="bg-white rounded-md border border-neutral-200 p-3.5">
                          <div className="font-display text-2xl font-extrabold text-[#3B7D20]">
                            119%
                          </div>
                          <div className="text-[11px] text-neutral-600 mt-0.5">
                            Longitud de raíz en tomate vs. 41% sintético
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* TAB 5: ISO 20200, OECD 208 & CALIDAD DE AGUA (Slides 18 & 21) */}
              {activeTab === "ambiental" && (
                <div className="space-y-6">
                  <div className="bg-[#ECF5E8] border-l-4 border-[#5BAE38] rounded px-4 py-3 text-xs sm:text-sm text-neutral-800 space-y-1">
                    <p>
                      <strong className="text-[#3B7D20]">
                        ENSAYOS UDT – UNIVERSIDAD DE CONCEPCIÓN:
                      </strong>{" "}
                      Ensayado según ISO 20200 (desintegración en compostaje
                      aeróbico de laboratorio; 58 °C, 45 días), ensayado según
                      OECD 208 (efectos sobre germinación y crecimiento en
                      rabanito) y evaluación de agua en 4 cuencas de Chile.
                    </p>
                    <p className="text-xs text-neutral-600">
                      Nota metodológica: ISO 20200 mide desintegración en
                      compostaje y no demuestra por sí sola biodegradación en
                      suelo; OECD 208 evalúa efectos en plantas, no en personas
                      ni animales.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                    <div className="bg-white rounded-md border border-neutral-200 p-5 space-y-2">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-[#3B7D20]">
                        Desintegración en compostaje · ISO 20200
                      </span>
                      <div className="font-display text-3xl font-extrabold text-neutral-950">
                        100% · 0 g
                      </div>
                      <p className="text-xs text-neutral-600 leading-relaxed">
                        En condiciones de compostaje de laboratorio (58 °C, 45
                        días), HydraTerra® y BioShield alcanzan 100% de
                        desintegración sin masa residual recuperada (≥2 mm),
                        frente a 0% en control de polipropileno.
                      </p>
                    </div>

                    <div className="bg-white rounded-md border border-neutral-200 p-5 space-y-2">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-[#3B7D20]">
                        Fitotoxicidad en plantas · OECD 208
                      </span>
                      <div className="font-display text-3xl font-extrabold text-neutral-950">
                        93–102%
                      </div>
                      <p className="text-xs text-neutral-600 leading-relaxed">
                        Germinación (97–98%), altura de hipocótilo (93–102%) y
                        biomasa fresca/seca (100%): sin efectos tóxicos sobre
                        germinación ni crecimiento temprano de plantas.
                      </p>
                    </div>

                    <div className="bg-white rounded-md border border-neutral-200 p-5 space-y-2">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-[#3B7D20]">
                        Calidad de Agua (4 Cuencas)
                      </span>
                      <div className="font-display text-3xl font-extrabold text-neutral-950">
                        pH 6,5–8,4
                      </div>
                      <p className="text-xs text-neutral-600 leading-relaxed">
                        Evaluado en Quillón, Malloco, San Fernando y Colina
                        (0–0,8 g/L): variación de pH ≤0,5 y CE moderada (+0,3 a
                        +0,4 dS/m) sin afectar calidad del agua de riego.
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
