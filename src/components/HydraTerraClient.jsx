"use client";

import { useState } from "react";
import { OrganicWaveDivider } from "@/components/OrganicWaves";
import Hero from "@/components/Hero";
import WhatIsIt from "@/components/WhatIsIt";
import HowItWorks from "@/components/HowItWorks";
import CropBenefitsSection from "@/components/CropBenefitsSection";
import UsesSection from "@/components/UsesSection";
import ProductShowcase from "@/components/ProductShowcase";
import HowToUseInteractive from "@/components/HowToUseInteractive";
import AgronomicTrialsExplorer from "@/components/AgronomicTrialsExplorer";
import PromoVideoSection from "@/components/PromoVideoSection";
import TechDocs from "@/components/TechDocs";
import SuperGallery from "@/components/SuperGallery";
import FaqAccordion from "@/components/FaqAccordion";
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
        {/* 1. Hero de Producto: Envases reales HydraTerra® + BioShield® en primer plano */}
        <Hero />

        {/* 2. Primera Sección (Blanco): El producto por dentro (Doypack 250 g + Gránulo seco -> Hidrogel) */}
        <WhatIsIt />

        {/* 3. Segunda Sección (Banda Carbón #191E1B): Dos Formulaciones, Una Plataforma (HydraTerra® 300× vs BioShield® 200×) */}
        <ProductShowcase />

        {/* 4. Banda Verde #5BAE38 con Olas: ¿Qué hace HydraTerra®? + Mecanismo + 3 Resultados Clave */}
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

        {/* 5. Beneficios para el Cultivo + Diagrama de Rizosfera */}
        <CropBenefitsSection />

        {/* 6. Más Valor para cada Cultivo (Superficie Suave #F9FBF8) */}
        <UsesSection />

        {/* 7. Banda Verde #5BAE38 con Olas: Dosis y Aplicación + Recorte Cepellón */}
        <OrganicWaveDivider
          topColor="#F9FBF8"
          bottomColor="#5BAE38"
          accentColor="#DDA83F"
        />
        <HowToUseInteractive />
        <OrganicWaveDivider
          topColor="#5BAE38"
          bottomColor="#FFFFFF"
          accentColor="#47A7D3"
          flip
        />

        {/* 8. Slides 8 y 10–21 (Blanco): La Diferencia se Ve en la Planta + 5 Ensayos Interactivos */}
        <AgronomicTrialsExplorer />

        {/* 9. Banda Verde #5BAE38 con Olas: Video Oficial EtM + Reels Reales + Preguntas Frecuentes */}
        <OrganicWaveDivider
          topColor="#FFFFFF"
          bottomColor="#5BAE38"
          accentColor="#DDA83F"
        />
        <PromoVideoSection />
        <FaqAccordion />
        <OrganicWaveDivider
          topColor="#5BAE38"
          bottomColor="#ECF5E8"
          accentColor="#47A7D3"
          flip
        />

        {/* 10. Verde Menta (#ECF5E8): Galería Visual con Zoom */}
        <SuperGallery variant="section" />

        {/* 11. Blanco: Biblioteca Técnica Descargable (PPT, Informes UdeC/CMPC, Fichas v2.0) */}
        <TechDocs onOpenModal={handleOpenModal} />

        {/* 12. Contacto Directo con Recorte Real de Mujer con Doypack */}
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
