"use client";

import Link from "next/link";
import { VISUAL_GALLERY_ITEMS } from "@/data/visualMediaCatalog";
import { OrganicWaveDivider } from "@/components/OrganicWaves";
import SuperGallery from "@/components/SuperGallery";
import { FloatingCutout, SproutEyebrow } from "@/components/FloatingCutout";
import { ScrollReveal } from "@/components/ScrollReveal";

export default function GaleriaClient() {
  const photoCount = VISUAL_GALLERY_ITEMS.filter((i) => i.type === "photo").length;
  const videoCount = VISUAL_GALLERY_ITEMS.filter((i) => i.type === "video").length;
  const docCount = VISUAL_GALLERY_ITEMS.filter((i) => i.type === "pdf").length;

  return (
    <main className="bg-[#EAF4EC] text-[#111F17]">
      {/* 1. Botanical Green Photographic Header + Wave into Soft Mint */}
      <section className="relative pt-14 pb-10 sm:pt-20 sm:pb-12 px-4 sm:px-6 lg:px-8 bg-[#348536] text-white overflow-clip">
        <img
          src="/media/photos/uso-cenital-macetas.webp"
          width={1280}
          height={1920}
          decoding="async"
          alt=""
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover opacity-15 mix-blend-multiply pointer-events-none select-none"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#348536] pointer-events-none"
        />
        <ScrollReveal className="relative z-10 max-w-7xl mx-auto flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl space-y-3">
            <h1
              id="contenido-principal"
              tabIndex={-1}
              className="font-display text-4xl sm:text-5xl font-bold text-white leading-[1.08] focus:outline-none"
            >
              Galería Visual HydraTerra®
            </h1>
            <p className="text-base text-[#E5F3E8] leading-relaxed prose-measure">
              Fotografías reales de laboratorio, aplicación paso a paso, reels de
              campaña, empaques oficiales y fichas técnicas. Haz clic en
              cualquier tarjeta para abrir el visor con zoom.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 text-xs font-semibold text-[#2F742C]">
            <span className="bg-white px-3.5 py-2 rounded-md shadow-xs">
              {photoCount} Fotos e Infografías
            </span>
            <span className="bg-white px-3.5 py-2 rounded-md shadow-xs">
              {videoCount} Videos y Reels
            </span>
            <span className="bg-white px-3.5 py-2 rounded-md shadow-xs">
              {docCount} Documentos PDF
            </span>
          </div>
        </ScrollReveal>
      </section>
      <OrganicWaveDivider
        topColor="#348536"
        bottomColor="#EAF4EC"
        accentColor="#DDA83F"
        flip
      />

      {/* 2. Soft Mint Full Gallery Body */}
      <SuperGallery variant="full" />

      {/* 3. Deep Forest CTA Band with Overlapping Doypack Cutout */}
      <section className="relative py-18 sm:py-20 px-4 sm:px-6 lg:px-8 bg-[#2F742C] text-white overflow-clip">
        <FloatingCutout
          src="/media/cutouts/cutout-doypack-kit.webp"
          parallax="subtle"
          width={280}
          height={230}
          className="hidden lg:block absolute bottom-4 left-8 w-56 z-10"
        />
        <ScrollReveal className="relative z-10 max-w-3xl mx-auto text-center space-y-4">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-white">
            ¿Necesitas muestras o fichas técnicas para tu operación?
          </h2>
          <p className="text-base text-[#D7E8DD]">
            Escríbenos para coordinar muestras de HydraTerra® 250 g, material
            para viveros o evaluación técnica de BioShield.
          </p>
          <div className="flex flex-wrap justify-center gap-3.5 pt-2">
            <Link
              href="/hydraterra"
              className="inline-flex items-center justify-center bg-white hover:bg-[#EAF4EC] text-[#2F742C] font-semibold text-sm px-7 py-3.5 rounded-md transition-colors shadow-md"
            >
              Explorar HydraTerra® y BioShield
            </Link>
            <Link
              href="/contacto"
              className="inline-flex items-center justify-center bg-transparent hover:bg-white/12 border border-white/75 text-white font-semibold text-sm px-7 py-3.5 rounded-md transition-colors"
            >
              Contactar equipo
            </Link>
          </div>
        </ScrollReveal>
      </section>
    </main>
  );
}
