// Fuente de verdad oficial Andes GreenTech SpA & HydraTerra® (Ficha Técnica v2.0 — Mayo 2026)

export const companyInfo = {
  name: "Andes GreenTech SpA",
  brand: "Andes GreenTech",
  productBrand: "HydraTerra®",
  tagline: "Ciencia aplicada. Productos reales.",
  patent: "PCT/CL2023/050098",
  address: "Colo Colo 222 Of. 205, Concepción, Chile",
  city: "Concepción, Chile",
  region: "Región del Biobío",
  email: "contacto@andesgreentech.cl",
  phoneDisplay: "+56 9 7861 0220",
  phoneHref: "tel:+56978610220",
  whatsappNumber: "56978610220",
  whatsappUrl: "https://wa.me/56978610220",
  instagram: "@hydraterracl",
  instagramUrl: "https://www.instagram.com/hydraterracl",
  linkedinUrl: "https://www.linkedin.com/company/andesgreentech",
  website: "https://andesgreentech.cl",
  web3formsKey: "c1167fba-2a86-49ec-aaf5-26cf4c59dc71",
};

export const navigationConfig = {
  mainLinks: [
    { name: "Inicio", href: "/" },
    { name: "Nosotros", href: "/nosotros" },
    { name: "Servicios", href: "/servicios" },
    { name: "HydraTerra", href: "/hydraterra", highlight: true },
  ],
  hydraterraAnchors: [
    { name: "¿Cómo funciona?", href: "#como-funciona" },
    { name: "¿Cómo se usa?", href: "#como-se-usa" },
    { name: "Aplicaciones", href: "#usos" },
    { name: "Ciencia y Datos", href: "#resultados" },
    { name: "Fichas PDF", href: "#documentacion" },
  ],
  footerServices: [
    { name: "Desarrollo de biopolímeros", href: "/servicios#biotecnologia" },
    { name: "Consultoría técnico-científica", href: "/servicios#consultoria" },
    { name: "I+D Aplicada y formulación", href: "/servicios#investigacion" },
    { name: "Capacitación y transferencia", href: "/servicios#capacitacion" },
  ],
};

export const officialProducts = {
  hydraterra: {
    id: "hydraterra",
    name: "HydraTerra®",
    subtitle: "Retenedor de humedad inteligente de origen vegetal",
    tagline: "La forma inteligente de regar.",
    category: "Bioestimulante No Microbiano",
    presentation: "250 g",
    presentationDetail: "Doypack Kraft con ventana de control (y formatos agrícolas a pedido)",
    absorption: "Hasta 300× p/p",
    persistence: "Hasta ~30 días",
    ph: "5,79",
    ec: "3,52 mS/cm",
    bulkDensity: "311,3 g/L",
    organicMatter: "66,4%",
    shelfLife: "24 meses",
    patent: "PCT/CL2023/050098",
    pdfUrl: "/docs/Ficha-Tecnica-HydraTerra.pdf",
    image: "/images/pack-hydraterra-250g.jpg",
    fallbackImage: "/images/hydraterra-bag-250g.png",
    composition: [
      {
        component: "Polisacáridos de origen vegetal",
        percentage: "99,2%",
        role: "Éteres de celulosa superabsorbentes de origen vegetal. Constituyen la matriz de retención y liberación hídrica controlada.",
      },
      {
        component: "Materia orgánica total",
        percentage: "66,4%",
        role: "Carbono orgánico funcional de origen vegetal. Se integra al suelo al biodegradarse el producto.",
      },
      {
        component: "Ácidos orgánicos naturales",
        percentage: "0,8%",
        role: "Compuestos quelantes y reticulantes de ocurrencia natural.",
      },
    ],
  },
};

export const dosageTable = [
  {
    id: "maceteros",
    label: "Maceteros y plantas de hogar",
    unit: "maceteros",
    min: 2,
    max: 10,
    unitLabel: "g/macetero",
    notes: "Mezclar en el sustrato previo a la plantación o incorporar alrededor del sistema radicular.",
  },
  {
    id: "cesped",
    label: "Césped y áreas verdes",
    unit: "m²",
    min: 30,
    max: 50,
    unitLabel: "g/m²",
    notes: "Incorporar al suelo antes de la siembra o previo a la instalación de césped en rollo.",
  },
  {
    id: "viveros",
    label: "Viveros (plantines en bandeja)",
    unit: "litros de sustrato",
    min: 5,
    max: 10,
    unitLabel: "g/L sustrato",
    notes: "Mezclar homogéneamente con el sustrato previo al llenado de bandejas.",
  },
  {
    id: "hortalizas",
    label: "Hortalizas (cebolla, tomate, lechuga)",
    unit: "plantas",
    min: 0.3,
    max: 0.5,
    unitLabel: "g/planta",
    notes: "Aplicar directamente al hoyo de plantación durante el trasplante.",
  },
  {
    id: "frutales",
    label: "Árboles frutales",
    unit: "árboles",
    min: 30,
    max: 150,
    unitLabel: "g/planta",
    notes: "Aplicar al hoyo de plantación o mediante drench localizado. Dosis mayor para árboles adultos.",
  },
  {
    id: "forestal",
    label: "Forestal (pino, eucaliptus, nativo)",
    unit: "plantas",
    min: 1,
    max: 2,
    unitLabel: "g/planta",
    notes: "Aplicar directamente al hoyo de plantación o vía drench en el momento del establecimiento.",
  },
  {
    id: "extensivos",
    label: "Cultivos extensivos (papa, trigo)",
    unit: "hectáreas",
    min: 20000,
    max: 40000,
    unitLabel: "kg/ha",
    displayRange: "20 – 40 kg/ha",
    notes: "Aplicar al surco o mezclar con el suelo previo o durante la siembra. Ajustar según textura del suelo.",
  },
];

export const docContent = {
  "ficha-agricola": {
    badge: "Ficha Técnica Oficial v2.0",
    title: "Ficha Técnica HydraTerra® — 250 g",
    pdfUrl: "/docs/Ficha-Tecnica-HydraTerra.pdf",
    sections: [
      {
        label: "Identificación y Patente",
        text: "Bioestimulante No Microbiano fabricado en Chile por Andes GreenTech SpA. Protegido por Patente Internacional PCT/CL2023/050098.",
      },
      {
        label: "Composición Oficial",
        text: "99,2% polisacáridos de origen vegetal (éteres de celulosa superabsorbentes) + 0,8% ácidos orgánicos naturales (66,4% materia orgánica total). 100% libre de acrilatos, polímeros petroquímicos y microplásticos.",
      },
      {
        label: "Desempeño Hídrico",
        text: "Absorbe hasta 300× su peso en agua (p/p) manteniendo humedad disponible estable en la zona radicular durante hasta ~30 días entre riegos.",
      },
      {
        label: "Propiedades Físico-Químicas",
        text: "pH (1% p/v): 5,79 · Conductividad eléctrica: 3,52 mS/cm · Densidad aparente: 311,3 g/L · Clasificación DS 57/2019 / NCh 2245: No peligroso.",
      },
      {
        label: "Pre-hidratación y Almacenamiento",
        text: "Mezclar hasta 1 g por 300 mL de agua limpia (usar antes de 24 horas). Vida útil en envase original cerrado: 24 meses.",
      },
    ],
  },
  "ficha-jardin": {
    badge: "Guía Casa & Jardín",
    title: "Guía de Dosificación — Maceteros, Huerto y Césped",
    pdfUrl: "/docs/Ficha-Tecnica-HydraTerra.pdf",
    sections: [
      {
        label: "Maceteros",
        text: "Incorporar 2 a 10 g por macetero mezclados en el sustrato previo a la plantación o alrededor del sistema radicular.",
      },
      {
        label: "Hortalizas de huerto",
        text: "0,3 a 0,5 g por planta aplicados directamente en el hoyo de plantación durante el trasplante.",
      },
      {
        label: "Césped y áreas verdes",
        text: "30 a 50 g/m² incorporados al suelo antes de la siembra o previo a la instalación de césped en rollo.",
      },
      {
        label: "Inocuidad",
        text: "No considerado peligroso para la salud humana (DS 57/2019 / NCh 2245), libre de microplásticos y sin períodos de carencia.",
      },
    ],
  },
  "ficha-viveros": {
    badge: "Guía Agro, Viveros y Forestal",
    title: "Dosis para Cultivos, Frutales, Viveros y Forestación",
    pdfUrl: "/docs/Ficha-Tecnica-HydraTerra.pdf",
    sections: [
      {
        label: "Viveros (bandejas)",
        text: "5 a 10 g/L de sustrato mezclados homogéneamente previo al llenado de bandejas.",
      },
      {
        label: "Árboles frutales",
        text: "30 a 150 g/planta aplicados al hoyo de plantación o mediante drench localizado.",
      },
      {
        label: "Forestal y cultivos extensivos",
        text: "1 a 2 g/planta en establecimiento forestal y 20 a 40 kg/ha en cultivos extensivos.",
      },
    ],
  },
  flyer: {
    badge: "Resumen Técnico-Comercial",
    title: "Propiedad Intelectual e Inocuidad HydraTerra®",
    pdfUrl: "/docs/Ficha-Tecnica-HydraTerra.pdf",
    sections: [
      {
        label: "Presentación Oficial",
        text: "HydraTerra® 250 g (hasta 300× absorción, ~30 días de estabilidad hídrica) y formatos para proyectos agrícolas a pedido.",
      },
      {
        label: "Respaldo Científico",
        text: "Desarrollado en Concepción, Chile por Andes GreenTech SpA bajo Patente Internacional PCT/CL2023/050098.",
      },
    ],
  },
};

export const videoContent = {
  animacion: {
    badge: "Ciclo de Acción en Rizosfera",
    title: "Absorción, Estabilidad Hídrica y Biodegradación HydraTerra®",
    phases: [
      {
        title: "Etapa 1: Captura Hídrica (Hasta 300× p/p)",
        text: "Al contacto con el agua de riego o lluvia, la matriz de éteres de celulosa vegetal se hidrata formando un reservorio en gel que frena las pérdidas por drenaje rápido y evaporación.",
        tone: "green",
      },
      {
        title: "Etapa 2: Liberación Gradual (Hasta ~30 días)",
        text: "Entrega humedad estable según la demanda de la planta sin reemplazar el programa de riego, ampliando la ventana de agua útil en la rizosfera.",
        tone: "blue",
      },
      {
        title: "Etapa 3: Biodegradación 100% en Carbono Orgánico",
        text: "Al concluir su ciclo funcional, se biodegrada completamente aportando 66,4% de materia orgánica funcional de origen vegetal al suelo, sin microplásticos ni residuos persistentes.",
        tone: "gold",
      },
    ],
  },
  "ensayo-campo": {
    badge: "Validación Agronómica",
    title: "Establecimiento de Cultivos con HydraTerra®",
    sections: [
      {
        text: "Aplicación en hoyo de plantación y vía drench localizado en cultivos agrícolas y frutales para estabilizar la humedad radicular durante la etapa crítica de prendimiento.",
      },
    ],
  },
  "comparativa-riego": {
    badge: "Evidencia de Laboratorio",
    title: "Comparativa de Retención Hídrica en Sustrato",
    sections: [
      {
        text: "Ensayo comparativo entre suelo testigo sin aditivos y sustrato con biopolímero superabsorbente vegetal HydraTerra®, evidenciando mayor estabilidad de agua útil en la rizosfera.",
      },
    ],
  },
  laboratorio: {
    badge: "Laboratorio I+D Concepción",
    title: "Prueba de Pre-hidratación 300× (1 g en 300 mL)",
    sections: [
      {
        text: "Ensayo gravimétrico en laboratorio Andes GreenTech demostrando la formación de gel homogéneo de origen 100% vegetal sin polímeros sintéticos derivados del petróleo.",
      },
    ],
  },
  reforestacion: {
    badge: "Aplicación Forestal y Viveros",
    title: "Establecimiento en Plantaciones y Viveros",
    sections: [
      {
        text: "Uso de 1–2 g/planta en establecimiento forestal y 5–10 g/L de sustrato en bandejas de vivero para reducir mortalidad por estrés hídrico en trasplante y transporte.",
      },
    ],
  },
  "huerto-urbano": {
    badge: "Casa & Jardín",
    title: "Aplicación Práctica en Maceteros y Césped",
    sections: [
      {
        text: "Dosificación oficial de 2–10 g por macetero y 30–50 g/m² en césped y áreas verdes para mantener plantas más sanas y espaciar la frecuencia de riego.",
      },
    ],
  },
};
