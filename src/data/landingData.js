// Fuente de verdad oficial Andes GreenTech SpA & HydraTerra® (Ficha Técnica v2.0 — Mayo 2026)

export const companyInfo = {
  name: "Andes GreenTech SpA",
  brand: "Andes GreenTech",
  productBrand: "HydraTerra®",
  tagline: "Ciencia aplicada. Productos reales.",
  // Número de SOLICITUD internacional PCT (no es una patente concedida).
  patent: "PCT/CL2023/050098",
  patentLabel: "Solicitud de patente PCT/CL2023/050098",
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
  chatAppUrl:
    process.env.NEXT_PUBLIC_CHAT_APP_URL || "https://chat.andesgreentech.cl",
  web3formsKey: "c1167fba-2a86-49ec-aaf5-26cf4c59dc71",
};

export const navigationConfig = {
  mainLinks: [
    { name: "Inicio", href: "/" },
    { name: "HydraTerra", href: "/hydraterra", highlight: true },
    { name: "Servicios", href: "/servicios" },
    { name: "Galería", href: "/galeria" },
    { name: "Nosotros", href: "/nosotros" },
    { name: "Contacto", href: "/contacto", cta: true },
  ],
  // Orden de la página /hydraterra: qué es → cómo funciona → evidencia →
  // usos y dosis → fichas → preguntas frecuentes → distribuidores → contacto
  hydraterraAnchors: [
    { name: "Qué es", href: "#que-es" },
    { name: "Cómo funciona", href: "#como-funciona" },
    { name: "Evidencia", href: "#evidencia" },
    { name: "Usos y dosis", href: "#usos-y-dosis" },
    { name: "Fichas PDF", href: "#documentacion" },
    { name: "Preguntas frecuentes", href: "#preguntas-frecuentes" },
    { name: "Distribuidores", href: "#distribuidores" },
    { name: "Contacto", href: "#contacto" },
  ],
  footerServices: [
    { name: "Desarrollo de biopolímeros", href: "/servicios#biotecnologia" },
    { name: "Consultoría técnico-científica", href: "/servicios#consultoria" },
    { name: "I+D Aplicada y formulación", href: "/servicios#investigacion" },
    { name: "Capacitación y transferencia", href: "/servicios#capacitacion" },
  ],
};

/**
 * Redacción verificada de afirmaciones sensibles. Usar SIEMPRE estas frases
 * en lugar de escribirlas a mano en cada componente.
 */
export const claimsCopy = {
  // Un número PCT identifica una solicitud internacional, no una patente concedida.
  patent: "Solicitud de patente PCT/CL2023/050098",
  patentShort: "Solicitud PCT",
  // ISO 20200 y OECD 208 son métodos de ensayo, no certificaciones.
  standards:
    "Ensayado según ISO 20200 (desintegración en compostaje) y OECD 208 (efectos sobre el crecimiento de plantas)",
  standardsShort: "Ensayado según ISO 20200 y OECD 208",
  // ISO 20200 mide desintegración en compostaje de laboratorio; no demuestra
  // por sí sola biodegradación en suelo.
  iso20200Scope:
    "ISO 20200 mide la desintegración en condiciones de compostaje de laboratorio (58 °C); no demuestra por sí sola la biodegradación en suelo.",
  oecd208Scope:
    "OECD 208 evalúa efectos sobre la germinación y el crecimiento de plantas; no evalúa efectos en personas ni animales.",
  // Contexto regulatorio europeo, redactado sin exagerar su alcance.
  euRegulation:
    "La Unión Europea restringe los microplásticos añadidos intencionalmente (Reglamento UE 2023/2055), con plazos de transición para usos agrícolas y hortícolas que comienzan a vencer en 2028. Esto alcanza a muchos polímeros sintéticos no biodegradables usados para retener agua.",
  euRegulationShort:
    "Restricción UE de microplásticos (Reglamento 2023/2055): plazos agrícolas desde 2028.",
};

/**
 * Cada cifra de duración con su producto y condición. Fuente: Fichas Técnicas v2.0.
 */
export const durationFacts = [
  {
    id: "hydraterra",
    product: "HydraTerra® 250 g",
    value: "Hasta ~30 días",
    what: "Humedad disponible en la zona de raíces entre riegos",
    condition:
      "Referencia de Ficha Técnica v2.0. Depende del suelo o sustrato, el clima y el manejo de riego.",
  },
  {
    id: "bioshield",
    product: "HydraTerra® BioShield",
    value: "Hasta ~70 días",
    what: "Persistencia de la matriz en el sustrato",
    condition:
      "El refuerzo polifenólico la hace más duradera. Referencia de Ficha Técnica BioShield; depende de suelo, clima y riego.",
  },
];

export const durationDisclaimer =
  "Las duraciones son referencias de las fichas técnicas y cambian según tipo de suelo, clima y frecuencia de riego.";

export const officialProducts = {
  hydraterra: {
    id: "hydraterra",
    name: "HydraTerra®",
    subtitle: "Retenedor de humedad inteligente de origen vegetal",
    tagline: "La forma inteligente de regar.",
    category: "Bioestimulante No Microbiano",
    presentation: "250 g",
    presentationDetail: "Formato único Doypack Kraft 250 g con ventana de control",
    absorption: "Hasta 300× p/p",
    persistence: "Hasta ~30 días de humedad entre riegos",
    ph: "5,79 (ligeramente ácido)",
    ec: "3,52 mS/cm",
    bulkDensity: "311,3 g/L",
    organicMatter: "66,4%",
    shelfLife: "24 meses",
    patent: "PCT/CL2023/050098",
    pdfUrl: "/docs/Ficha-Tecnica-HydraTerra.pdf",
    image: "/images/pack-hydraterra-250g.jpg",
    lifestyleImage: "/media/photos/uso-doypack-250g-jardin.webp",
    fallbackImage: "/media/photos/uso-doypack-250g-jardin.webp",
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
  bioshield: {
    id: "bioshield",
    name: "HydraTerra® BioShield",
    subtitle: "Modulador vegetal del estrés hídrico y salino de larga persistencia",
    tagline: "Protección avanzada para agricultura y operación intensiva.",
    category: "Bioestimulante No Microbiano · Línea Profesional",
    presentation: "250 g",
    presentationDetail: "Formato 250 g · Mayor persistencia y apto fertirriego",
    absorption: "Hasta 200× p/p",
    persistence: "Hasta ~70 días de persistencia en sustrato",
    ph: "5,8 (ligeramente ácido)",
    ec: "Modulación salina",
    bulkDensity: "Polvo / granulado técnico",
    organicMatter: "66,4%",
    shelfLife: "24 meses",
    patent: "PCT/CL2023/050098",
    pdfUrl: "/docs/Ficha-Tecnica-BioShield.pdf",
    image: "/images/pack-bioshield-4kg.jpg",
    lifestyleImage: "/media/photos/empaque-mockup-saco-hydraterra.webp",
    fallbackImage: "/images/pack-bioshield-4kg.jpg",
    composition: [
      {
        component: "Complejos polifenólicos bioestimulantes",
        percentage: "65,5%",
        role: "Refuerzan la matriz vegetal por puentes de hidrógeno, extendiendo la persistencia en suelo y mitigando estrés salino.",
      },
      {
        component: "Polisacáridos de origen vegetal",
        percentage: "33,1%",
        role: "Red tridimensional superabsorbente libre de acrilatos y microplásticos.",
      },
      {
        component: "Ácidos orgánicos y polioles",
        percentage: "1,4%",
        role: "Reticulación química permanente 100% biodegradable.",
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
    previewImage: "/media/doc-previews/ficha-tecnica-hydraterra-p1.webp",
    sections: [
      {
        label: "Identificación y Patente",
        text: "Bioestimulante No Microbiano fabricado en Chile por Andes GreenTech SpA. Tecnología con solicitud de patente internacional PCT/CL2023/050098.",
      },
      {
        label: "Composición Oficial",
        text: "99,2% polisacáridos de origen vegetal (éteres de celulosa superabsorbentes) + 0,8% ácidos orgánicos naturales (66,4% materia orgánica total). 100% libre de acrilatos, polímeros petroquímicos y microplásticos.",
      },
      {
        label: "Desempeño Hídrico",
        text: "Absorbe hasta 300× su peso en agua (p/p) y mantiene humedad disponible en la zona radicular hasta ~30 días entre riegos (referencia; depende de suelo, clima y riego).",
      },
      {
        label: "Propiedades Físico-Químicas",
        text: "pH (1% p/v): 5,79, ligeramente ácido · Conductividad eléctrica: 3,52 mS/cm · Densidad aparente: 311,3 g/L · Clasificación DS 57/2019 / NCh 2245: No peligroso.",
      },
      {
        label: "Pre-hidratación y Almacenamiento",
        text: "Mezclar hasta 1 g por 300 mL de agua limpia (usar antes de 24 horas). Vida útil en envase original cerrado: 24 meses.",
      },
    ],
  },
  "ppt-agronomica-hydraterra": {
    badge: "Presentación Agronómica · 22 Láminas",
    title: "PPT Agronómica HydraTerra® & Anexo de Ensayos",
    pdfUrl: "/media/docs/ppt-agronomica-hydraterra.pdf",
    previewImage: "/media/doc-previews/ppt-agronomica-hydraterra-p1.webp",
    sections: [
      {
        label: "Plataforma y Mecanismo",
        text: "Composición 100% origen vegetal (polisacáridos, complejos polifenólicos y ácidos orgánicos), mecanismo de acción Absorbe–Retiene–Libera–Se biodegrada y beneficios radiculares.",
      },
      {
        label: "Resultados de Ensayos Agronómicos",
        text: "+30,5% más agua retenida en lechuga, 50% menos frecuencia de riego en albahaca, +13 días antes del punto de marchitez, hasta 6× agua útil en suelo arenoso y >98% sobrevivencia en plantación forestal mecanizada CMPC.",
      },
      {
        label: "Validación Ambiental Independiente",
        text: "Ensayado según ISO 20200: 100% de desintegración en compostaje de laboratorio (0 g residual). Ensayado según OECD 208: sin fitotoxicidad en plantas. Estabilidad de pH/CE en aguas de 4 cuencas.",
      },
    ],
  },
  "informe-tecnico-hydraterra-udec": {
    badge: "Documento Técnico · UDT UdeC",
    title: "Informe Técnico Científico HydraTerra® & BioShield",
    pdfUrl: "/media/docs/informe-tecnico-hydraterra-udec.pdf",
    previewImage: "/media/doc-previews/informe-tecnico-hydraterra-udec-p1.webp",
    sections: [
      {
        label: "Fundamento Científico",
        text: "Arquitectura de reticulación dual (química covalente + física por puentes de hidrógeno polifenólicos), mecanismos de absorción osmótica y biodegradación enzimática completa.",
      },
      {
        label: "Ensayos independientes UDT – Universidad de Concepción",
        text: "Informe emitido el 23 de diciembre de 2025: 100% de desintegración en compostaje de laboratorio (ensayado según ISO 20200) y sin fitotoxicidad en plantas (ensayado según OECD 208).",
      },
    ],
  },
  "informe-validacion-forestal-cmpc": {
    badge: "Validación en Campo · 7,8 ha",
    title: "Validación Operacional en Plantación Forestal (CMPC)",
    pdfUrl: "/media/docs/informe-validacion-forestal-cmpc.pdf",
    previewImage: "/media/doc-previews/informe-validacion-forestal-cmpc-p1.webp",
    sections: [
      {
        label: "Diseño de Campo",
        text: "Ensayo de plantación mecanizada sobre 7,80 ha de suelo Trumao con Pinus radiata (Fundo Sanmarkanda), comparando HydraTerra® y BioShield frente a dos polímeros sintéticos.",
      },
      {
        label: "Conclusión Operacional",
        text: "Únicos productos sin formación de grumos ni obstrucción de cabezal plantador, con >98% de sobrevivencia y recomendación de Gerencia I+D Forestal CMPC para la campaña 2026/2027.",
      },
    ],
  },
  "one-page-hydraterra-2026": {
    badge: "One-Pager Oficial 2026",
    title: "Resumen Ejecutivo HydraTerra® (1 Página)",
    pdfUrl: "/media/docs/one-page-hydraterra-2026.pdf",
    previewImage: "/media/doc-previews/one-page-hydraterra-2026-p1.webp",
    sections: [
      {
        label: "Resumen de Valor",
        text: "Guía en una sola hoja con composición, beneficios, formas de aplicación (sustrato, pre-hidratado, vía riego) y métricas respaldadas en ensayos.",
      },
    ],
  },
  "guia-que-es-y-como-se-usa": {
    badge: "Guía Práctica de Uso",
    title: "HydraTerra®: Qué es, Formas de Aplicación y Carrier",
    pdfUrl: "/media/docs/guia-que-es-y-como-se-usa.pdf",
    previewImage: "/media/doc-previews/guia-que-es-y-como-se-usa-p1.webp",
    sections: [
      {
        label: "Modalidades de Aplicación",
        text: "Instrucciones detalladas para maceteros, mezcla con sustrato (5–10 g/L), hoyo de plantación, prehidratación al 0,5–1%, fertirriego y uso como matriz carrier.",
      },
    ],
  },
  "ficha-bioshield": {
    badge: "Ficha Técnica Oficial · Línea Profesional",
    title: "Ficha Técnica HydraTerra® BioShield",
    pdfUrl: "/docs/Ficha-Tecnica-BioShield.pdf",
    previewImage: "/media/doc-previews/ficha-tecnica-bioshield-p1.webp",
    sections: [
      {
        label: "Modulación de Estrés Hídrico y Salino",
        text: "Formulación avanzada con 65,5% de complejos polifenólicos bioestimulantes + 33,1% polisacáridos vegetales que extiende la persistencia de la matriz en el sustrato hasta ~70 días (referencia; depende de suelo, clima y riego).",
      },
      {
        label: "Compatible con Fertirriego y Drench",
        text: "Aplicable en agricultura tecnificada (2–10 kg/ha vía riego/drench al 1–2% p/v) y cultivos extensivos o frutales establecidos.",
      },
      {
        label: "Origen vegetal y desintegración",
        text: "Sin acrilatos ni microplásticos; 100% de desintegración en compostaje de laboratorio (ensayado según ISO 20200). Aporta 66,4% de materia orgánica al suelo.",
      },
    ],
  },
  "afiche-one-pager": {
    badge: "One-Pager Técnico-Comercial",
    title: "Resumen Ejecutivo HydraTerra® (Afiche Oficial)",
    pdfUrl: "/images/HYDRATERRA-AFICHE.pdf",
    previewImage: "/media/doc-previews/one-pager-hydraterra-afiche-p1.webp",
    sections: [
      {
        label: "Resumen en 1 Página",
        text: "Presenta el ciclo completo de acción (Absorbe, Retiene, Libera, Se biodegrada), composición vegetal, beneficios clave y métodos de aplicación.",
      },
      {
        label: "Desempeño Respaldado",
        text: "Hasta 300× su peso en agua, +31% agua retenida, 50% menos frecuencia de riego, +8 días de sobrevida con un riego y hasta 99% sobrevivencia forestal (ensayos de campo).",
      },
      {
        label: "Métodos de ensayo",
        text: "Ensayado según ISO 20200 (100% desintegración en compostaje) y OECD 208 (sin fitotoxicidad en plantas). Sin acrilatos ni microplásticos.",
      },
    ],
  },
  "etiqueta-oficial": {
    badge: "Etiqueta Reglamentaria & Metales Pesados",
    title: "Etiqueta Oficial, Dosis B.2 y Cumplimiento SAC 551/2005",
    pdfUrl: "/media/docs/etiqueta-hydraterra.pdf",
    previewImage: "/media/doc-previews/etiqueta-hydraterra-p1.webp",
    sections: [
      {
        label: "Dosis Oficiales (Sección B.2)",
        text: "Cultivos agrícolas y frutales: 4–10 kg/ha · Trasplante árboles/arbustos: 20–30 g/planta · Forestales: 2–10 g/planta · Viveros: 5–10 g/L sustrato · Maceteros: 5 g/L sustrato.",
      },
      {
        label: "Prehidratación y Compatibilidad",
        text: "Dispersión al 1% p/v (10 g/L de agua limpia, usar dentro de 24 h). Compatible con fertilizantes y fitosanitarios convencionales; sin período de carencia.",
      },
      {
        label: "Límites de Metales Pesados (Res. SAC 551/2005)",
        text: "Plomo <0,5 mg/kg · Cadmio <0,1 mg/kg · Arsénico <0,2 mg/kg · Mercurio <0,5 mg/kg · Cromo VI <0,5 mg/kg · Níquel <10 mg/kg.",
      },
    ],
  },
  "stopper-tiendas": {
    badge: "Material POP Distribuidores",
    title: "Afiche Stopper para Viveros y Puntos de Venta",
    pdfUrl: "/media/docs/stopper-hydraterra.pdf",
    previewImage: "/media/doc-previews/stopper-hydraterra-p1.webp",
    sections: [
      {
        label: "Listo para Viveros y Garden Centers",
        text: "Afiche promocional oficial diseñado para exhibición en góndolas y mesones de puntos de venta junto al Doypack HydraTerra® 250 g.",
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
        title: "Etapa 2: Liberación Gradual (HydraTerra®: hasta ~30 días entre riegos)",
        text: "Entrega humedad estable según la demanda de la planta sin reemplazar el programa de riego, ampliando la ventana de agua útil en la rizosfera.",
        tone: "blue",
      },
      {
        title: "Etapa 3: Se degrada como materia orgánica",
        text: "Al concluir su ciclo funcional, la matriz vegetal se degrada y aporta materia orgánica al suelo (66,4% de materia orgánica en la formulación), sin microplásticos.",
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
