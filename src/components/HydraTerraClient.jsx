"use client";

import { useState } from "react";
import Hero from "@/components/Hero";
import ProductShowcase from "@/components/ProductShowcase";
import WhatIsIt from "@/components/WhatIsIt";
import PromoVideoSection from "@/components/PromoVideoSection";
import HowItWorks from "@/components/HowItWorks";
import HowToUseInteractive from "@/components/HowToUseInteractive";
import UsesSection from "@/components/UsesSection";
import WhatIsItFor from "@/components/WhatIsItFor";
import ScienceBehind from "@/components/ScienceBehind";
import TechDocs from "@/components/TechDocs";
import Gallery from "@/components/Gallery";
import StoresLocations from "@/components/StoresLocations";
import CtaBanner from "@/components/CtaBanner";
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
      <main>
        <Hero />
        <ProductShowcase />
        <WhatIsIt />
        <PromoVideoSection />
        <HowItWorks />
        <HowToUseInteractive />
        <UsesSection />
        <WhatIsItFor />
        <ScienceBehind />
        <TechDocs onOpenModal={handleOpenModal} />
        <Gallery onOpenModal={handleOpenModal} />
        <StoresLocations />
        <CtaBanner />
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
