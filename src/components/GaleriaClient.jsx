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
    <main className="bg-[#ECF5E8] text-[#141815]">
      {/* 1. Green Photographic Header + Wave into Botanical Mint */}
      <section className="relative pt-14 pb-10 sm:pt-20 sm:pb-12 px-4 sm:px-6 lg:px-8 bg-[#5BAE38] text-white overflow-hidden">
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
          className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#5BAE38] pointer-events-none"
        />
        <ScrollReveal className="relative z-10 max-w-7xl mx-auto flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl space-y-3">
            <h1
              id="contenido-principal"
              tabIndex={-1}
              className="font-display text-4xl sm:text-5xl font-extrabold text-white leading-[1.06] focus:outline-none"
            >
              Galería Visual HydraTerra®
            </h1>
            <p className="text-sm sm:text-base text-white/92 leading-relaxed">
              Fotografías reales de laboratorio, aplicación paso a paso, reels de
              campaña, empaques oficiales y fichas técnicas. Haz clic en
              cualquier tarjeta para abrir el visor con zoom.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 text-xs font-bold text-[#3B7D20]">
            <span className="bg-white px-3.5 py-2 rounded shadow-sm">
              {photoCount} Fotos e Infografías
            </span>
            <span className="bg-white px-3.5 py-2 rounded shadow-sm">
              {videoCount} Videos y Reels
            </span>
            <span className="bg-white px-3.5 py-2 rounded shadow-sm">
              {docCount} Documentos PDF
            </span>
          </div>
        </ScrollReveal>
      </section>
      <OrganicWaveDivider
        topColor="#5BAE38"
        bottomColor="#ECF5E8"
        accentColor="#DDA83F"
        flip
      />

      {/* 2. Botanical Mint Full Gallery Body */}
      <SuperGallery variant="full" />

      {/* 3. Dark Charcoal CTA Band with Overlapping Doypack Cutout */}
      <section className="relative py-18 sm:py-20 px-4 sm:px-6 lg:px-8 bg-[#191E1B] text-white overflow-hidden">
        <FloatingCutout
          src="/media/cutouts/cutout-doypack-kit.webp"
          parallax="subtle"
          width={280}
          height={230}
          className="hidden lg:block absolute bottom-4 left-8 w-56 z-10"
        />
        <ScrollReveal className="relative z-10 max-w-3xl mx-auto text-center space-y-4">
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-white">
            ¿Necesitas muestras o fichas técnicas para tu operación?
          </h2>
          <p className="text-sm sm:text-base text-white/80">
            Escríbenos para coordinar muestras de HydraTerra® 250 g, material
            para viveros o evaluación técnica de BioShield.
          </p>
          <div className="flex flex-wrap justify-center gap-3.5 pt-2">
            <Link
              href="/hydraterra"
              className="inline-flex items-center justify-center bg-[#5BAE38] hover:bg-[#4B972C] text-white font-bold text-sm px-7 py-3.5 rounded transition-colors shadow-md"
            >
              Explorar HydraTerra® y BioShield
            </Link>
            <Link
              href="/contacto"
              className="inline-flex items-center justify-center bg-transparent hover:bg-white hover:text-neutral-950 border-[1.5px] border-white text-white font-bold text-sm px-7 py-3.5 rounded transition-colors"
            >
              Contactar equipo
            </Link>
          </div>
        </ScrollReveal>
      </section>
    </main>
  );
}
