export const VIDEO_WIDTH = 1080;
export const VIDEO_HEIGHT = 1920;
export const VIDEO_FPS = 30;

export const SCENE_DURATIONS = {
  hook: 165,        // 5.5s
  whatIs: 225,      // 7.5s
  howToUse: 270,    // 9.0s
  howItWorks: 360,  // 12.0s
  benefits: 210,    // 7.0s
  cta: 150,         // 5.0s
} as const;

export const TRANSITION_FRAMES = 24;

export const TOTAL_DURATION_FRAMES =
  Object.values(SCENE_DURATIONS).reduce((acc, v) => acc + v, 0) -
  TRANSITION_FRAMES * 5; // 1260 frames = 42.0s

/* Paleta oficial Andes GreenTech & HydraTerra® (Afiches + Landing) */
export const COLORS = {
  bgTop: "#F4FBEF",
  bgMid: "#E6F5DF",
  bgBottom: "#CBEBC3",
  skyTint: "#E8F3F8",

  forest: "#154726",
  forestDeep: "#0D381E",
  green: "#2E9B4F",
  leaf: "#58A646",
  leafLight: "#7BC964",
  mintPill: "#DCF2D5",

  blueDeep: "#0B4F8A",
  blue: "#1E6FD9",
  water: "#3FA9D6",
  waterLight: "#7ED0F5",
  waterGlow: "#C2ECFF",

  soilTop: "#8B5A33",
  soilMid: "#6B4121",
  soilDeep: "#462812",
  soilDry: "#A88462",
  soilDryDeep: "#7E5D40",

  gold: "#D4A843",
  goldLight: "#E8C76E",
  granule: "#DFB974",
  granuleStroke: "#B08642",

  ink: "#16382A",
  inkMuted: "#365B4C",
  white: "#FFFFFF",
  glass: "rgba(255, 255, 255, 0.90)",
  glassSoft: "rgba(255, 255, 255, 0.78)",
} as const;

export const ASSETS = {
  logoAndes: "assets/logo-andesgt.png",
  logoHydraColor: "assets/logo-hydraterra-color.png",
  logoHydraLight: "assets/logo-hydraterra-light.png",
  bag250g: "assets/bag-250g.png",
  propScoop: "assets/prop-scoop.png",
  propTrowel: "assets/prop-trowel.png",
  propWateringCan: "assets/prop-watering-can.png",
  useHomePots: "assets/use-home-pots.jpg",
  useNursery: "assets/use-nursery.jpg",
  useAgriculture: "assets/use-agriculture.jpg",
  useForestry: "assets/use-forestry.jpg",
} as const;
