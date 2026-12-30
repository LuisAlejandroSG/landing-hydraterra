"use client";

import { Download, Eye } from "lucide-react";
import { SproutEyebrow } from "@/components/FloatingCutout";
import {
  ScrollReveal,
  ScrollStaggerGrid,
  ScrollStaggerItem,
} from "@/components/ScrollReveal";

const DOCS = [
  {
    id: "ppt-agronomica-hydraterra",
    badge: "PPT Oficial · 22 Láminas",
    title: "PPT Agronómica & Ensayos",
    pdfUrl: "/media/docs/ppt-agronomica-hydraterra.pdf",
    cover: "/media/thumbs/ppt-agronomica-hydraterra-p1.webp",
    desc: "Presentación agronómica completa con dosis, beneficios y 5 ensayos de campo y laboratorio.",
  },
  {
    id: "informe-tecnico-hydraterra-udec",
    badge: "Informe UDT – UdeC",
    title: "Informe Técnico Científico",
    pdfUrl: "/media/docs/informe-tecnico-hydraterra-udec.pdf",
    cover: "/media/thumbs/informe-tecnico-hydraterra-udec-p1.webp",
    desc: "Fundamento molecular, ensayos en tomate/lechuga y ensayos según ISO 20200 / OECD 208.",
  },
  {
    id: "informe-validacion-forestal-cmpc",
    badge: "Validación CMPC · 7,8 ha",
    title: "Informe Forestal Mecanizado",
    pdfUrl: "/media/docs/informe-validacion-forestal-cmpc.pdf",
    cover: "/media/thumbs/informe-validacion-forestal-cmpc-p1.webp",
    desc: "Evaluación operacional en Pino radiata (suelo Trumao): cero obstrucciones y >98% sobrevivencia.",
  },
  {
    id: "one-page-hydraterra-2026",
    badge: "One-Pager 2026",
    title: "Resumen Ejecutivo (1 Pág.)",
    pdfUrl: "/media/docs/one-page-hydraterra-2026.pdf",
    cover: "/media/thumbs/one-page-hydraterra-2026-p1.webp",
    desc: "Hoja resumen con mecanismo de acción, composición, aplicaciones y métricas clave.",
  },
  {
    id: "ficha-agricola",
    badge: "HydraTerra® 250 g",
    title: "Ficha Técnica HydraTerra®",
    pdfUrl: "/docs/Ficha-Tecnica-HydraTerra.pdf",
    cover: "/media/thumbs/ficha-tecnica-hydraterra-p1.webp",
    desc: "Composición 99,2% vegetal, absorción hasta 300× y propiedades fisicoquímicas v2.0.",
  },
  {
    id: "ficha-bioshield",
    badge: "BioShield® 250 g",
    title: "Ficha Técnica BioShield®",
    pdfUrl: "/docs/Ficha-Tecnica-BioShield.pdf",
    cover: "/media/thumbs/ficha-tecnica-bioshield-p1.webp",
    desc: "Refuerzo polifenólico, modulación de estrés hídrico y salino y apto fertirriego.",
  },
  {
    id: "guia-que-es-y-como-se-usa",
    badge: "Guía Práctica",
    title: "Qué es, Aplicación y Carrier",
    pdfUrl: "/media/docs/guia-que-es-y-como-se-usa.pdf",
    cover: "/media/thumbs/guia-que-es-y-como-se-usa-p1.webp",
    desc: "Uso en hogar, agricultura, prehidratación al 0,5–1% y matriz carrier de insumos.",
  },
  {
    id: "etiqueta-oficial",
    badge: "Normativa & Dosis",
    title: "Etiqueta Reglamentaria B.2",
    pdfUrl: "/media/docs/etiqueta-hydraterra.pdf",
    cover: "/media/thumbs/etiqueta-hydraterra-p1.webp",
    desc: "Tabla oficial de dosificación por cultivo, prehidratación y almacenaje.",
  },
];

export default function TechDocs({ onOpenModal }) {
  return (
    <section
      id="documentacion"
      className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto scroll-mt-18"
    >
      <ScrollReveal className="space-y-2 max-w-2xl mb-10">
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#1F6332]">
          Documentación oficial
        </p>
        <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#111F17]">
          PPT Agronómica, Informes UdeC/CMPC y Fichas PDF
        </h2>
      </ScrollReveal>

      <ScrollStaggerGrid className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {DOCS.map((doc) => (
          <ScrollStaggerItem key={doc.id}>
            <article className="interactive-card group h-full bg-white rounded-lg border border-[#DDE5DF] overflow-hidden flex flex-col justify-between">
              <div>
                <div className="h-44 bg-[#F7F9F7] overflow-hidden border-b border-[#E4ECE6]">
                  <img
                    src={doc.cover}
                    width={600}
                    height={800}
                    decoding="async"
                    alt={`Portada de ${doc.title}`}
                    loading="lazy"
                    className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-4.5 space-y-1.5">
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#1F6332]">
                    {doc.badge}
                  </span>
                  <h3 className="font-display text-base font-bold text-[#111F17] leading-snug">
                    {doc.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#425247] leading-relaxed">
                    {doc.desc}
                  </p>
                </div>
              </div>

              <div className="px-4.5 pb-4.5 flex items-center gap-2">
                <a
                  href={doc.pdfUrl}
                  download
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 bg-[#1F6332] hover:bg-[#2F742C] text-white font-semibold text-xs sm:text-sm py-2.5 px-3 rounded-md text-center transition-colors inline-flex items-center justify-center gap-1.5"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>PDF</span>
                </a>
                <button
                  type="button"
                  onClick={() => onOpenModal && onOpenModal("doc", doc.id)}
                  className="flex-1 bg-[#F4F8F5] hover:bg-[#EAF4EC] text-[#2F742C] border border-[#DDE5DF] font-semibold text-xs sm:text-sm py-2.5 px-3 rounded-md text-center transition-colors cursor-pointer inline-flex items-center justify-center gap-1.5"
                >
                  <Eye className="w-3.5 h-3.5" />
                  <span>Resumen</span>
                </button>
              </div>
            </article>
          </ScrollStaggerItem>
        ))}
      </ScrollStaggerGrid>
    </section>
  );
}
