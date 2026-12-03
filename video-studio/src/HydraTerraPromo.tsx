import React from "react";
import { AbsoluteFill, staticFile } from "remotion";
import { TransitionSeries, springTiming } from "@remotion/transitions";
import { SCENE_DURATIONS, TRANSITION_FRAMES } from "./theme";
import { HookScene } from "./scenes/HookScene";
import { WhatIsScene } from "./scenes/WhatIsScene";
import { HowToUseScene } from "./scenes/HowToUseScene";
import { HowItWorksScene } from "./scenes/HowItWorksScene";
import { BenefitsUsesScene } from "./scenes/BenefitsUsesScene";
import { CtaScene } from "./scenes/CtaScene";
import {
  botanicalCurtainUp,
  cameraDiveMorph,
  dropletIris,
  organicWaveWipe,
} from "./components/ModernTransitions";

const FONT_CSS = `
  @font-face {
    font-family: 'HydraPoppins';
    src: url('${staticFile("fonts/Poppins-Regular.ttf")}') format('truetype');
    font-weight: 100 900;
    font-style: normal;
  }
`;

export const HydraTerraPromo: React.FC = () => {
  const kineticSpring = springTiming({
    config: { damping: 20, stiffness: 115, mass: 0.9 },
    durationInFrames: TRANSITION_FRAMES,
  });

  return (
    <AbsoluteFill style={{ fontFamily: "'HydraPoppins', 'Poppins', 'Segoe UI', system-ui, sans-serif" }}>
      <style>{FONT_CSS}</style>
      <TransitionSeries>
        {/* ACTO 1: Hook — El desafío del riego y revelación de HydraTerra® */}
        <TransitionSeries.Sequence durationInFrames={SCENE_DURATIONS.hook}>
          <HookScene />
        </TransitionSeries.Sequence>

        {/* Expansión radial tipo gota de agua hacia el producto */}
        <TransitionSeries.Transition
          presentation={dropletIris()}
          timing={kineticSpring}
        />

        {/* ACTO 2: ¿Qué es HydraTerra®? — Envase Kraft 250g + 100% Vegetal */}
        <TransitionSeries.Sequence durationInFrames={SCENE_DURATIONS.whatIs}>
          <WhatIsScene />
        </TransitionSeries.Sequence>

        {/* Barrido botánico multicapa hacia la guía de aplicación */}
        <TransitionSeries.Transition
          presentation={organicWaveWipe()}
          timing={kineticSpring}
        />

        {/* ACTO 3: ¿Cómo se usa? — 4 pasos dinámicos con props ilustrados 2.5D */}
        <TransitionSeries.Sequence durationInFrames={SCENE_DURATIONS.howToUse}>
          <HowToUseScene />
        </TransitionSeries.Sequence>

        {/* Zoom inmersivo descendiendo hacia la rizósfera subterránea */}
        <TransitionSeries.Transition
          presentation={cameraDiveMorph()}
          timing={kineticSpring}
        />

        {/* ACTO 4: ¿Cómo funciona? — Plano secuencia subterráneo continuo */}
        <TransitionSeries.Sequence durationInFrames={SCENE_DURATIONS.howItWorks}>
          <HowItWorksScene />
        </TransitionSeries.Sequence>

        {/* Barrido curvo orgánico ascendente hacia resultados y usos */}
        <TransitionSeries.Transition
          presentation={botanicalCurtainUp()}
          timing={kineticSpring}
        />

        {/* ACTO 5: Beneficios respaldados y 4 escalas de aplicación */}
        <TransitionSeries.Sequence durationInFrames={SCENE_DURATIONS.benefits}>
          <BenefitsUsesScene />
        </TransitionSeries.Sequence>

        {/* Cortina orgánica envolvente hacia el cierre Verde Bosque */}
        <TransitionSeries.Transition
          presentation={botanicalCurtainUp()}
          timing={kineticSpring}
        />

        {/* ACTO 6: Cierre Andes GreenTech + HydraTerra® + CTA */}
        <TransitionSeries.Sequence durationInFrames={SCENE_DURATIONS.cta}>
          <CtaScene />
        </TransitionSeries.Sequence>
      </TransitionSeries>

      {/*
        Para agregar música de fondo:
        1. Coloca tu archivo .mp3 en video-studio/public/assets/musica.mp3
        2. Importa { Audio, staticFile } de "remotion" y descomenta:
        <Audio src={staticFile("assets/musica.mp3")} volume={0.45} />
      */}
    </AbsoluteFill>
  );
};
