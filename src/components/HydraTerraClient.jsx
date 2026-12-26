"use client";

import { useState } from "react";
import { OrganicWaveDivider } from "@/components/OrganicWaves";
import Hero from "@/components/Hero";
import WhatIsIt from "@/components/WhatIsIt";
import ProductComparison from "@/components/ProductComparison";
import HowItWorks from "@/components/HowItWorks";
import AgronomicTrialsExplorer from "@/components/AgronomicTrialsExplorer";
import UsesAndDosage from "@/components/UsesAndDosage";
import PromoVideoSection from "@/components/PromoVideoSection";
import SuperGallery from "@/components/SuperGallery";
import TechDocs from "@/components/TechDocs";
import FaqAccordion from "@/components/FaqAccordion";
import StoresLocations from "@/components/StoresLocations";
import Contact from "@/components/Contact";
import Modal from "@/components/Modal";
import { docContent, videoContent } from "@/data/landingData";

export default function HydraTerraClient() {
  const [modalState, setModalState] = useState({
    isOpen: false,
    data: null,
  });

  const handleOpenModal = (type, key, extra = {}) => {
    let item = null;
    if (type === "doc") {
      const base = docContent[key];
      if (base) {
        item = { ...base, pdfPreview: Boolean(base.pdfUrl), ...extra };
      }
    } else if (type === "video") {
      const base = videoContent[key] || videoContent["animacion"];
      if (base) {
        item = { ...base, ...extra };
      }
    }

    if (item) {
      setModalState({
        isOpen: true,
        data: item,
      });
    }
  };

  const handleCloseModal = () => {
    setModalState({
      isOpen: false,
      data: null,
    });
  };

  return (
    <>
      <main className="bg-white text-[#141815]">
        {/* Hero de producto */}
        <Hero />

        {/* 1. Qué es + comparativa HydraTerra vs. BioShield */}
        <WhatIsIt />
        <ProductComparison id="productos" quoteHref="#contacto" />

        {/* 2. Cómo funciona */}
        <OrganicWaveDivider
          topColor="#191E1B"
          bottomColor="#5BAE38"
          accentColor="#DDA83F"
        />
        <HowItWorks />
        <OrganicWaveDivider
          topColor="#5BAE38"
          bottomColor="#FFFFFF"
          accentColor="#47A7D3"
          flip
        />

        {/* 3. Evidencia */}
        <AgronomicTrialsExplorer />

        {/* 4. Usos y dosis (una sola sección) */}
        <OrganicWaveDivider
          topColor="#FFFFFF"
          bottomColor="#5BAE38"
          accentColor="#DDA83F"
        />
        <UsesAndDosage />
        <OrganicWaveDivider
          topColor="#5BAE38"
          bottomColor="#ECF5E8"
          accentColor="#47A7D3"
          flip
        />

        {/* 4.5. Galería visual interactiva con zoom y filtros */}
        <SuperGallery variant="section" />

        {/* 4.8. Video oficial EtM, clips macro/campo y reels promocionales */}
        <OrganicWaveDivider
          topColor="#ECF5E8"
          bottomColor="#5BAE38"
          accentColor="#DDA83F"
        />
        <PromoVideoSection />
        <OrganicWaveDivider
          topColor="#5BAE38"
          bottomColor="#FFFFFF"
          accentColor="#47A7D3"
          flip
        />

        {/* 5. Fichas técnicas PDF */}
        <TechDocs onOpenModal={handleOpenModal} />

        {/* 6. Preguntas frecuentes */}
        <OrganicWaveDivider
          topColor="#FFFFFF"
          bottomColor="#5BAE38"
          accentColor="#DDA83F"
        />
        <FaqAccordion />
        <OrganicWaveDivider
          topColor="#5BAE38"
          bottomColor="#ECF5E8"
          accentColor="#47A7D3"
          flip
        />

        {/* 7. Distribuidores */}
        <StoresLocations />

        {/* 8. Contacto */}
        <Contact />
      </main>

      <Modal
        isOpen={modalState.isOpen}
        onClose={handleCloseModal}
        data={modalState.data}
      />
    </>
  );
}
