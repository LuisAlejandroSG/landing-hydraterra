/**
 * Andes GreenTech & HydraTerra® — Catálogo Central de Medios Visuales
 *
 * Arquitectura escalable "content-driven":
 * 1. Importa automáticamente todos los archivos optimizados por `npm run media:build`
 *    desde `generatedMediaManifest.json`.
 * 2. Fusiona metadatos editoriales (títulos, descripciones, categorías, orden y destacado).
 * 3. Cualquier archivo NUEVO que subas a `visual-content-inbox/` y proceses con
 *    `npm run media:build` aparecerá automáticamente en la Super Galería sin tocar componentes.
 */

import generatedManifest from "@/data/generatedMediaManifest.json";

export const GALLERY_CATEGORIES = [
  { id: "all", label: "Todo el archivo", emoji: "biopolimero" },
  { id: "ensayos", label: "Ensayos & Resultados", emoji: "cienciaPct" },
  { id: "campo-forestal", label: "Campo & Forestal", emoji: "gotasBrote" },
  { id: "videos", label: "Videos & Reels", emoji: "riego" },
  { id: "modo-de-uso", label: "Modo de Uso Real", emoji: "dosificar" },
  { id: "laboratorio", label: "Laboratorio UdeC", emoji: "cienciaPct" },
  { id: "empaques", label: "Empaques & Etiquetas", emoji: "bioshield" },
  { id: "documentos", label: "Documentos & PPT", emoji: "biopolimero" },
  { id: "marketing", label: "Afiches & Infografías", emoji: "gotasBrote" },
];

/**
 * Curaduría editorial por ID de activo generado.
 * Los nuevos activos que no estén aquí reciben título y categoría automáticos.
 */
const EDITORIAL_METADATA = {
  // === VIDEOS & REELS REALES ===
  "video-avonni-bruno-urbano": {
    title: "Premio Avonni · Dr. Bruno Urbano Cantillana: De la Ciencia al Mercado",
    caption:
      "El Dr. Bruno Urbano Cantillana (Fundador de la spin-off UdeC Andes GreenTech) explica el origen de HydraTerra® desde Fondef IDeA 2021, el contexto de la restricción UE de microplásticos (plazos agrícolas desde 2028) y su llegada a CMPC, viveros y casa y jardín.",
    badge: "Premio Avonni · 2m 05s",
    category: "videos",
    featured: true,
    order: 0,
  },
  "clip-avonni-hidrogel-macro": {
    title: "Macro Real: Cristales de Hidrogel Vegetal HydraTerra®",
    caption:
      "Fragmento en primer plano del documental Avonni mostrando la matriz superabsorbente vegetal completamente hidratada en placa Petri.",
    badge: "Clip Macro · 7 s",
    category: "videos",
    featured: true,
    order: 1,
  },
  "clip-avonni-campo-cmpc": {
    title: "En Terreno: Plantación Forestal CMPC y Viveros Comerciales",
    caption:
      "Clip real extraído del video Avonni: operación forestal mecanizada (gentileza CMPC), producción en viveros comerciales y textura natural del hidrogel.",
    badge: "Clip Campo · 10 s",
    category: "videos",
    featured: true,
    order: 2,
  },
  "video-corporativo-etm": {
    title: "Andes GreenTech & HydraTerra® — Video Oficial EtM",
    caption:
      "Cápsula corporativa y técnica completa: crisis hídrica, mecanismo de acción 100% vegetal, ensayos en laboratorio, aplicación real y respaldo institucional (CORFO, Start-Up Chile y UdeC).",
    badge: "Video Oficial · 3m 55s",
    category: "videos",
    featured: true,
    order: 3,
  },
  "avonni-bruno-urbano-lab": {
    title: "Dr. Bruno Urbano Cantillana — Fundador de Andes GreenTech",
    caption:
      "Retrato en laboratorio de la Facultad de Ciencias Químicas de la Universidad de Concepción durante la grabación del documental Premio Avonni.",
    badge: "Dr. Bruno Urbano",
    category: "laboratorio",
    featured: true,
    order: 4,
  },
  "avonni-equipo-udec": {
    title: "Dr. Bruno Urbano Cantillana y Equipo I+D en UdeC",
    caption:
      "Trabajo colaborativo de formulación y caracterización de biopolímeros biodegradables en la Universidad de Concepción.",
    badge: "Dr. Bruno Urbano · UdeC",
    category: "laboratorio",
    order: 14,
  },
  "avonni-granulos-manos": {
    title: "Gránulos Vegetales 100% Naturales en Mano",
    caption:
      "Formulación seca de polisacáridos vegetales desarrollada desde 2021 para reemplazar polímeros petroquímicos en agricultura.",
    badge: "100% Vegetal",
    category: "modo-de-uso",
    order: 15,
  },
  "avonni-gel-hidratado-macro": {
    title: "Reserva Hídrica Activa en Placa Petri (Macro Avonni)",
    caption:
      "Cristales de hidrogel vegetal reteniendo agua disponible para entregarla gradualmente a la planta (en ensayo de laboratorio/documental ~20 días; HydraTerra® referencia hasta ~30 días entre riegos y BioShield hasta ~70 días de persistencia).",
    badge: "Hidrogel Activo",
    category: "laboratorio",
    order: 16,
  },
  "avonni-oktoberinvestfest-2026": {
    title: "Andes GreenTech en OktoberINVESTfest Latam 2026",
    caption:
      "Participación internacional en la 4ª edición Germany–Latin America Deeptech (06.10.2026, Bolsa de Comercio de Rosario, Argentina).",
    badge: "Latam 2026 · Rosario",
    category: "marketing",
    featured: true,
    order: 7,
  },
  "avonni-maquinaria-cmpc": {
    title: "Validación Forestal a Gran Escala (Gentileza CMPC)",
    caption:
      "Maquinaria forestal en operación en terreno aplicando HydraTerra® como alternativa biodegradable a los hidrogeles sintéticos.",
    badge: "Forestal · CMPC",
    category: "campo-forestal",
    order: 17,
  },
  "avonni-vivero-comercial": {
    title: "Adopción Comercial en Viveros de Chile",
    caption:
      "Producción de plantas ornamentales y hortícolas en viveros comerciales (incluyendo Talca) utilizando HydraTerra® para estabilidad hídrica.",
    badge: "Viveros Comerciales",
    category: "campo-forestal",
    order: 18,
  },
  "video-ensayo-bolsa-vivero": {
    title: "Aplicación Directa de Gránulos en Bolsa de Vivero",
    caption:
      "Registro real de dosificación directa de HydraTerra® sobre sustrato negro en contenedor de vivero antes del riego activador.",
    badge: "Video Vivero · 7 s",
    category: "videos",
    order: 15,
  },
  "ensayo-albahaca-con-vs-sin": {
    title: "La Diferencia se Ve en la Planta: Sin vs. Con HydraTerra®",
    caption:
      "Comparativa visual directa en albahaca bajo restricción hídrica: mayor agua disponible en la raíz y respuesta turgente con HydraTerra®.",
    badge: "Ensayo Albahaca",
    category: "ensayos",
    featured: true,
    order: 2,
  },
  "ensayo-albahaca-marchitez-dia-21": {
    title: "Persistencia Hídrica Día 21: Control vs. HydraTerra®",
    caption:
      "Con un único riego al trasplante, HydraTerra® mantuvo el agua disponible sobre el umbral de marchitez 13 días más que el control (D9 vs. D22).",
    badge: "+13 Días PMP",
    category: "ensayos",
    featured: true,
    order: 3,
  },
  "ensayo-albahaca-50-menos-riego": {
    title: "Ensayo 50% Menos Frecuencia de Riego (4 vs. 8 Riegos)",
    caption:
      "Albahaca regada cada 15 días con HydraTerra® alcanzó un desarrollo vegetativo visualmente comparable al control regado semanalmente.",
    badge: "50% Menos Riego",
    category: "ensayos",
    featured: true,
    order: 4,
  },
  "ensayo-hidrosiembra-con-vs-sin": {
    title: "Ensayo Hidrosiembra: Con vs. Sin HydraTerra® (25 g/m²)",
    caption:
      "Cobertura vegetal densa y homogénea en hidrosiembra tratada con HydraTerra® frente al testigo sin hidrogel.",
    badge: "Hidrosiembra",
    category: "ensayos",
    featured: true,
    order: 5,
  },
  "campo-plantador-mecanizado-forestal": {
    title: "Validación Operacional en Plantación Forestal Mecanizada (CMPC)",
    caption:
      "Cabezal plantador mecanizado en 7,8 ha de suelo Trumao (Fundo Sanmarkanda): flujo estable, cero obstrucciones y >98% sobrevivencia en Pino radiata.",
    badge: "Campo CMPC · 7,8 ha",
    category: "campo-forestal",
    featured: true,
    order: 6,
  },
  "vivero-riego-tecnificado-plantines": {
    title: "Invernadero Comercial y Producción de Plantines",
    caption:
      "Producción intensiva en bandejas de vivero con riego tecnificado: mayor homogeneidad de tamaño y menores pérdidas en trasplante.",
    badge: "Viveros",
    category: "campo-forestal",
    featured: true,
    order: 7,
  },
  "campo-hydraterra-pino-radiata": {
    title: "HydraTerra® en Establecimiento de Pino Radiata",
    caption:
      "Doypack oficial HydraTerra® junto a planta forestal recién establecida en suelo Trumao de la Región del Biobío.",
    badge: "Forestal Chile",
    category: "campo-forestal",
    order: 16,
  },
  "campo-aplicacion-hoyo-plantacion": {
    title: "Aplicación Localizada en Hoyo de Plantación Frutal",
    caption:
      "Incorporación directa de HydraTerra® hidratado en el hoyo de plantación para proteger el arraigo inicial de frutales.",
    badge: "Frutales",
    category: "modo-de-uso",
    order: 17,
  },
  "campo-operador-forestal-cmpc": {
    title: "Operación en Terreno: Campaña Forestal Mecanizada",
    caption:
      "Evaluación operacional en campo comparando HydraTerra® y BioShield frente a polímeros sintéticos en maquinaria forestal.",
    badge: "Campo CMPC",
    category: "campo-forestal",
    order: 24,
  },
  "campo-cabezal-plantador-trumao": {
    title: "Cabezal Plantador en Suelo Trumao sin Obstrucciones",
    caption:
      "HydraTerra® y BioShield fueron los únicos geles que mantuvieron continuidad operacional sin formar grumos en tuberías.",
    badge: "Cero Grumos",
    category: "campo-forestal",
    order: 25,
  },
  "vivero-invernadero-bandejas-industrial": {
    title: "Bandejas de Vivero a Escala Productiva",
    caption:
      "Estabilidad hídrica en sustrato para viveros comerciales con dosis de 5 a 10 g/L.",
    badge: "Viveros",
    category: "campo-forestal",
    order: 26,
  },
  "vivero-plantines-forestales-bandeja": {
    title: "Detalle de Plantines Vigorosos en Bandejas",
    caption:
      "Menor estrés hídrico en etapas críticas de propagación y despacho.",
    badge: "Plantines",
    category: "campo-forestal",
    order: 27,
  },
  "ensayo-bandejas-tomate-almacigo": {
    title: "Ensayo de Almácigos de Tomate bajo Riego Reducido",
    caption:
      "100% de supervivencia en todas las dosis evaluadas con 50% menos frecuencia de riego frente a polímero sintético (70–80%).",
    badge: "Ensayo Tomate",
    category: "ensayos",
    order: 28,
  },
  "ensayo-raiz-tomate-longitud": {
    title: "Desarrollo Radicular en Tomate: 119% vs. 41% Sintético",
    caption:
      "A 6,4 g/L HydraTerra® potenció la longitud de raíz principal al 119% del control, superando ampliamente al polímero sintético.",
    badge: "Raíz +119%",
    category: "ensayos",
    order: 29,
  },
  "ensayo-raiz-haba-hydraterra": {
    title: "Sistema Radicular en Habas con HydraTerra®",
    caption:
      "Mayor densidad, ramificación y volumen de raíces secundarias en sustrato tratado con HydraTerra®.",
    badge: "Ensayo Habas",
    category: "ensayos",
    order: 30,
  },
  "ensayo-raiz-haba-control": {
    title: "Sistema Radicular en Habas (Testigo Control)",
    caption:
      "Comparación de desarrollo radicular en planta testigo sin hidrogel vegetal bajo idénticas condiciones.",
    badge: "Testigo Control",
    category: "ensayos",
    order: 31,
  },
  "ensayo-habas-dia-28": {
    title: "Seguimiento Día 28 en Cultivo de Habas",
    caption:
      "Evolución de altura y vigor vegetativo a los 28 días de ensayo con distintas dosis de HydraTerra®.",
    badge: "Día 28 Habas",
    category: "ensayos",
    order: 32,
  },
  "ensayo-germinacion-fitotoxicidad": {
    title: "Ensayo de Germinación y No Fitotoxicidad (OECD 208)",
    caption:
      "Evaluación sobre rabanito con compost residual: 97–98% germinación y ausencia de fitotoxicidad en plantas (ensayado según OECD 208 por UDT–UdeC).",
    badge: "OECD 208",
    category: "ensayos",
    order: 33,
  },
  "ensayo-vivero-masterplant": {
    title: "Ensayo de Vivero Comercial (MasterPlant)",
    caption:
      "Evaluación de cepellones y desarrollo foliar en plantas comerciales bajo protocolo controlado.",
    badge: "Ensayo Vivero",
    category: "ensayos",
    order: 34,
  },
  "udec-investigadora-pesaje-analitico": {
    title: "Control Gravimétrico en Laboratorio UdeC",
    caption:
      "Pesaje analítico de precisión de polisacáridos vegetales en instalaciones de investigación en Concepción.",
    badge: "Laboratorio UdeC",
    category: "laboratorio",
    order: 19,
  },
  "udec-manos-plantin-cepellon": {
    title: "Cepellón con Reserva Hídrica HydraTerra®",
    caption:
      "Incorporación homogénea de gránulos vegetales en sustrato de vivero (imagen oficial de Dosis y Aplicación).",
    badge: "Sustrato Vivo",
    category: "modo-de-uso",
    order: 20,
  },
  "udec-petri-granulos-secos": {
    title: "Gránulos Secos 100% Origen Vegetal (Placa Petri)",
    caption:
      "Estado seco de polisacáridos vegetales antes de su activación instantánea con agua.",
    badge: "Antes · Seco",
    category: "laboratorio",
    order: 21,
  },
  "udec-petri-hidrogel-hidratado": {
    title: "Hidrogel Vegetal Activado hasta 300× (Placa Petri)",
    caption:
      "Matriz tridimensional hidratada que almacena agua disponible sin disolverse ni dejar microplásticos.",
    badge: "Después · Gel",
    category: "laboratorio",
    order: 22,
  },
  "udec-vaso-hidrogel-300x": {
    title: "Matriz Superabsorbente Expandida en Laboratorio",
    caption:
      "Prueba de capacidad de absorción y retención en vaso precipitado con agua limpia.",
    badge: "Gel 300×",
    category: "laboratorio",
    order: 23,
  },
  "diagrama-rizosfera-beneficios": {
    title: "Diagrama Agronómico: Reserva Hídrica y Movilidad Iónica",
    caption:
      "Esquema oficial de acción en la rizosfera: escudo natural, reserva de humedad y movilidad de nutrientes (N, P, K, Ca, Mg).",
    badge: "Diagrama Oficial",
    category: "marketing",
    order: 8,
  },
  "ppt-agronomica-hydraterra": {
    title: "PPT Agronómica Oficial HydraTerra® (22 Láminas)",
    caption:
      "Presentación técnica completa con mecanismo de acción, beneficios por cultivo, dosis y anexo de 5 ensayos científicos.",
    badge: "PDF · 22 Láminas",
    category: "documentos",
    order: 9,
  },
  "informe-tecnico-hydraterra-udec": {
    title: "Informe Técnico Científico HydraTerra® & BioShield",
    caption:
      "Dossier técnico de 9 páginas con fundamento molecular de reticulación dual y certificación independiente UDT–Universidad de Concepción.",
    badge: "Informe UDT-UdeC",
    category: "documentos",
    order: 10,
  },
  "informe-validacion-forestal-cmpc": {
    title: "Informe de Validación Forestal Mecanizada (CMPC)",
    caption:
      "Evaluación en 7,8 ha de Pino radiata en suelo Trumao: cero obstrucciones operacionales y >98% sobrevivencia.",
    badge: "Informe CMPC",
    category: "documentos",
    order: 11,
  },
  "one-page-hydraterra-2026": {
    title: "One-Pager Ejecutivo HydraTerra® (2026)",
    caption:
      "Resumen comercial y técnico de una página con composición, formas de aplicación y resultados respaldados.",
    badge: "One-Pager PDF",
    category: "marketing",
    order: 12,
  },
  "guia-que-es-y-como-se-usa": {
    title: "Guía Práctica: Qué es HydraTerra®, Aplicación y Carrier",
    caption:
      "Documento de uso en agricultura, casa y jardín, prehidratación al 0,5–1%, fertirriego y potencial como carrier de insumos.",
    badge: "Guía PDF",
    category: "documentos",
    order: 13,
  },
  "flyer-comercial-hydraterra": {
    title: "Flyer Comercial Oficial HydraTerra®",
    caption:
      "Volante comercial optimizado para descarga rápida y distribución en puntos de venta.",
    badge: "Flyer PDF",
    category: "marketing",
    order: 35,
  },
  "presentacion-hydraterra-agronomia": {
    hiddenFromGallery: true, // Incluida completa dentro de ppt-agronomica-hydraterra
  },
  "presentacion-hydraterra-anexo-ensayos": {
    hiddenFromGallery: true, // Incluida completa dentro de ppt-agronomica-hydraterra
  },
  "empaque-hydraterra-2kg": {
    hiddenFromGallery: true, // Manteniendo foco comercial oficial en formato 250 g
  },
  "empaque-bioshield-2kg": {
    hiddenFromGallery: true, // Manteniendo foco comercial oficial en formato 250 g
  },
  "reel-para-que-sirve": {
    title: "¿Para qué sirve HydraTerra®? — Reel Oficial",
    caption:
      "Video real de campaña mostrando cómo HydraTerra® 250 g ayuda a distanciar la frecuencia de riego en plantas de interior y hogar.",
    badge: "Reel Oficial · 14 s",
    category: "videos",
    featured: true,
    bentoSpan: "tall",
    order: 1,
  },
  "reel-laboratorio-completo": {
    title: "En el Laboratorio: Pesaje, Síntesis y Gel 300×",
    caption:
      "Cápsula real grabada en nuestro laboratorio en Concepción: pesaje analítico, homogeneización de biopolímeros y resultado final del hidrogel hidratado.",
    badge: "Laboratorio Real · 15 s",
    category: "videos",
    colorGrade: true,
    featured: true,
    bentoSpan: "tall",
    order: 2,
  },
  "lab-sintesis-agitacion": {
    title: "Síntesis y Agitación de Biopolímero",
    caption:
      "Proceso real de homogeneización mecánica durante la formulación de nuestras redes vegetales superabsorbentes.",
    badge: "Video I+D · 9 s",
    category: "videos",
    colorGrade: true,
    order: 18,
  },
  "lab-pesaje-balanza": {
    title: "Control Gravimétrico en Balanza Analítica",
    caption:
      "Dosificación precisa de polisacáridos vegetales en balanza analítica para ensayos de absorción controlada.",
    badge: "Video I+D · 14 s",
    category: "videos",
    colorGrade: true,
    order: 19,
  },
  "lab-gel-hidratado": {
    title: "Hidrogel HydraTerra® Expandido en Laboratorio",
    caption:
      "Vaso precipitado con cristales de hidrogel vegetal completamente hidratados, reteniendo agua útil sin polímeros petroquímicos.",
    badge: "Video Gel 300× · 5 s",
    category: "videos",
    colorGrade: true,
    order: 20,
  },

  // === FOTOGRAFÍA REAL DE LABORATORIO & PLÁNTULAS ===
  "manos-frutilla-gel": {
    title: "Plántula de Frutilla con Reserva Hídrica Activa",
    caption:
      "Fotografía real de sustrato enriquecido con partículas hidratadas de HydraTerra® protegiendo el pan de raíces en floración.",
    badge: "Fotografía Real",
    category: "modo-de-uso",
    featured: true,
    bentoSpan: "wide",
    order: 3,
  },
  "lab-cientifico-perfil": {
    title: "Dr. Bruno Urbano Cantillana — I+D en Concepción",
    caption:
      "Dr. Bruno Urbano Cantillana, Fundador y Director Científico de Andes GreenTech, en laboratorio de química de biopolímeros (Solicitud PCT/CL2023/050098).",
    badge: "Dr. Bruno Urbano",
    category: "laboratorio",
    featured: true,
    bentoSpan: "wide",
    order: 4,
  },
  "lab-comparativa-seco-vs-gel": {
    title: "Antes y Después: Gránulo Seco vs. Hidrogel 300×",
    caption:
      "Comparación directa en mesón de laboratorio entre el granulado seco vegetal (derecha) y su expansión real en gel hidratado (izquierda).",
    badge: "Evidencia 300×",
    category: "laboratorio",
    featured: true,
    bentoSpan: "wide",
    order: 5,
  },
  "lab-hidratacion-petri": {
    title: "Activación Instantánea con Agua",
    caption:
      "Prueba real en placa Petri: al entrar en contacto con el agua, las partículas vegetales la absorben y forman una matriz de reserva hídrica.",
    badge: "Prueba de Absorción",
    category: "laboratorio",
    featured: true,
    order: 6,
  },
  "lab-investigacion-meson": {
    title: "Dr. Bruno Urbano Cantillana — Caracterización Fisicoquímica",
    caption:
      "Evaluación continua de pH (5,79, ligeramente ácido), conductividad eléctrica, desintegración en compostaje (ISO 20200) y fitotoxicidad en plantas (OECD 208) liderada por el Dr. Bruno Urbano Cantillana.",
    badge: "Dr. Bruno Urbano · I+D",
    category: "laboratorio",
    order: 11,
  },
  "lab-agitador-sintesis": {
    title: "Escalamiento de Formulación en Laboratorio",
    caption:
      "Equipo científico operando agitador de alto torque para validar viscosidad y estabilidad del hidrogel.",
    badge: "Equipo I+D",
    category: "laboratorio",
    order: 12,
  },
  "lab-cientifico-retrato": {
    title: "Dr. Bruno Urbano Cantillana — Fundador Andes GreenTech",
    caption:
      "Dr. Bruno Urbano Cantillana (Facultad de Ciencias Químicas UdeC): ciencia aplicada desde Concepción al servicio de la agricultura, los viveros y las industrias sostenibles.",
    badge: "Dr. Bruno Urbano",
    category: "laboratorio",
    order: 16,
  },
  "lab-cientifico-sonrisa": {
    hiddenFromGallery: true, // Variante de respaldo para /nosotros
  },
  "manos-plantula-vivero": {
    title: "Establecimiento de Plantines de Vivero",
    caption:
      "Protección radicular desde la etapa de vivero y trasplante para reducir estrés hídrico y mortalidad.",
    badge: "Viveros & Trasplante",
    category: "modo-de-uso",
    order: 13,
  },

  // === FOTOGRAFÍA REAL MODO DE USO & LIFESTYLE ===
  "uso-doypack-250g-jardin": {
    title: "HydraTerra® 250 g en Jardín Real",
    caption:
      "Presentación única Doypack Kraft de 250 g con ventana de control: práctico, biodegradable y listo para tus macetas y jardín.",
    badge: "Formato 250 g",
    category: "modo-de-uso",
    featured: true,
    bentoSpan: "wide",
    order: 7,
  },
  "uso-cuchara-espolvoreo": {
    title: "Paso a Paso: Espolvoreo Directo en Sustrato",
    caption:
      "Aplicación directa con cucharadita de té sobre sustrato de macetero (dosis referencial: 5 g/L de sustrato).",
    badge: "Modo de Uso · Paso 2",
    category: "modo-de-uso",
    featured: true,
    order: 8,
  },
  "uso-cenital-macetas": {
    title: "Cuidado de Plantas de Hogar y Terraza",
    caption:
      "Aplicación práctica en macetas de terracota y jardineras para mantener humedad disponible por más días.",
    badge: "Casa & Jardín",
    category: "modo-de-uso",
    order: 9,
  },
  "uso-dosis-cucharadita": {
    title: "Dosificación Simple con Cucharadita",
    caption:
      "Solo una cucharadita de té (2–5 g) basta para crear una reserva hídrica eficiente alrededor de las raíces.",
    badge: "Modo de Uso · Paso 1",
    category: "modo-de-uso",
    order: 14,
  },
  "uso-mezcla-sustrato": {
    title: "Incorporación Homogénea en Zona Radicular",
    caption:
      "Mezclar levemente con el sustrato asegura que el hidrogel quede en contacto directo con las raíces.",
    badge: "Modo de Uso · Paso 3",
    category: "modo-de-uso",
    order: 15,
  },
  "uso-granulos-sustrato": {
    title: "Textura Natural de los Gránulos Vegetales",
    caption:
      "Partículas 100% de origen vegetal, libres de acrilatos sintéticos y completamente integrables al suelo.",
    badge: "Detalle Macro",
    category: "modo-de-uso",
    order: 17,
  },
  "uso-maceta-terracota": {
    title: "Aplicación en Macetas Establecidas",
    caption:
      "También se puede incorporar suavemente en macetas ya plantadas removiendo la capa superficial y regando al finalizar.",
    badge: "Casa & Jardín",
    category: "modo-de-uso",
    order: 21,
  },
  "uso-lifestyle-follaje": {
    title: "Plantas Sanas con Menos Frecuencia de Riego",
    caption:
      "Más tranquilidad para tus plantas de interior y balcón incluso en días calurosos o fines de semana fuera de casa.",
    badge: "Lifestyle Hogar",
    category: "modo-de-uso",
    order: 22,
  },

  // === EMPAQUES, ETIQUETAS Y MARKETING OFICIAL ===
  "empaque-mockup-saco-hydraterra": {
    title: "Nuevo Diseño de Empaque & Línea Gráfica HydraTerra®",
    caption:
      "Identidad visual oficial de empaque superabsorbente vegetal: 100% biodegradable, retiene hasta 300× su peso en agua y hecho en Chile.",
    badge: "Empaque Oficial",
    category: "empaques",
    featured: true,
    order: 10,
  },
  "etiqueta-hydraterra": {
    title: "Etiqueta Reglamentaria HydraTerra® (Anverso y Reverso)",
    caption:
      "Incluye arte frontal oficial y tabla reglamentaria completa (Secciones B.1 a B.5) con dosis, prehidratación al 1% y almacenamiento.",
    badge: "Etiqueta PDF · 2 págs",
    category: "empaques",
    order: 23,
  },
  "saco-etiqueta": {
    title: "Etiqueta Línea Agrícola & Normativa Metales Pesados",
    caption:
      "Diseño frontal agrícola apto riego tecnificado / fertirriego y tabla certificada de límites de metales pesados (Res. SAC 551/2005).",
    badge: "Normativa SAC · 2 págs",
    category: "empaques",
    order: 24,
  },
  "marketing-para-que-sirve": {
    title: "¿Para qué sirve HydraTerra®? — Gráfica Oficial",
    caption:
      "Pieza visual de campaña explicando cómo distanciar riegos y proteger las plantas cuando estás fuera de casa.",
    badge: "Campaña Social",
    category: "marketing",
    order: 25,
  },
  "stopper-hydraterra": {
    title: "Stopper / Afiche Comercial para Puntos de Venta",
    caption:
      "Material POP oficial en verde bosque para exhibición en viveros, garden centers y tiendas distribuidoras.",
    badge: "Material POP · PDF",
    category: "marketing",
    order: 26,
  },
  "one-pager-hydraterra-afiche": {
    title: "One-Pager Técnico-Comercial HydraTerra®",
    caption:
      "Resumen ejecutivo de una página con composición vegetal, 4 pasos de acción, formas de aplicación y métricas de ensayos.",
    badge: "One-Pager · PDF",
    category: "marketing",
    order: 27,
  },
  "campana-salva-tus-plantas-monstera": {
    title: "Gráfica de Campaña: Salva tus Plantas",
    caption:
      "Arte vertical oficial de campaña digital para redes sociales con aplicación directa en maceta de Monstera.",
    badge: "Arte Campaña 9:16",
    category: "marketing",
    order: 28,
  },
  "ficha-tecnica-hydraterra": {
    title: "Ficha Técnica Oficial HydraTerra® 250 g (v2.0)",
    caption:
      "Documento técnico completo con composición 99,2% polisacáridos vegetales, propiedades fisicoquímicas y tabla de dosificación.",
    badge: "Ficha Técnica · 4 págs",
    category: "empaques",
    order: 29,
  },
  "ficha-tecnica-bioshield": {
    title: "Ficha Técnica Oficial HydraTerra® BioShield",
    caption:
      "Especificaciones técnicas del modulador de estrés hídrico y salino de larga persistencia (~70 días) apto para fertirriego.",
    badge: "BioShield · 4 págs",
    category: "empaques",
    order: 30,
  },
  // Elementos gráficos auxiliares (ocultos de la galería principal pero disponibles en manifest)
  "logo-hydraterra-azul": { hiddenFromGallery: true },
  "campana-texto-retiene": { hiddenFromGallery: true },
  "campana-salva-tus-plantas-celeste": { hiddenFromGallery: true },
};

/**
 * Piezas curadas adicionales ya existentes en `public/` (infografías limpias y videos oficiales)
 * para unificar absolutamente todo el ecosistema visual en la Super Galería.
 */
const EXTRA_CURATED_ITEMS = [
  {
    id: "video-promo-vertical-oficial",
    type: "video",
    category: "videos",
    src: "/videos/hydraterra-promo-vertical.mp4",
    poster: "/images/25d/promo-poster.png",
    thumb: "/images/25d/promo-poster.png",
    width: 1080,
    height: 1920,
    duration: 42,
    hasAudio: true,
    orientation: "portrait",
    title: "Cápsula Explicativa Oficial HydraTerra® (42 s)",
    caption:
      "Video animado oficial explicando el ciclo subterráneo 300×, composición 100% vegetal y 4 pasos de aplicación.",
    badge: "Video Oficial · 42 s",
    order: 31,
  },
  {
    id: "video-demostracion-10s",
    type: "video",
    category: "videos",
    src: "/videos/video_hydraterra_explicación_10segundos.mp4",
    poster: "/media/thumbs/manos-frutilla-gel.webp",
    thumb: "/media/thumbs/manos-frutilla-gel.webp",
    width: 1280,
    height: 720,
    duration: 10,
    hasAudio: false,
    orientation: "landscape",
    title: "Demostración Rápida de Retención Hídrica",
    caption:
      "Cápsula horizontal de 10 segundos mostrando la retención de humedad inteligente en la zona radicular.",
    badge: "Demo 16:9 · 10 s",
    order: 32,
  },
  {
    id: "packshot-bioshield-oficial",
    type: "photo",
    category: "empaques",
    src: "/images/pack-bioshield-4kg.jpg",
    thumb: "/images/pack-bioshield-4kg.jpg",
    width: 1200,
    height: 1500,
    orientation: "portrait",
    title: "HydraTerra® BioShield — Línea Profesional",
    caption:
      "Modulador vegetal del estrés hídrico y salino con complejos polifenólicos, persistencia de hasta 70 días y apto fertirriego.",
    badge: "Producto BioShield",
    order: 33,
  },
  {
    id: "infografia-como-aplicar",
    type: "photo",
    category: "marketing",
    src: "/images/infografias/Infografía HydraTerra®_ Como Aplicar.png",
    thumb: "/images/infografias/Infografía HydraTerra®_ Como Aplicar.png",
    width: 900,
    height: 1400,
    orientation: "portrait",
    title: "Infografía: ¿Cómo aplicar HydraTerra® en 4 pasos?",
    caption:
      "Guía visual rápida: prepara el suelo, aplica el producto, riega para activar y disfruta resultados.",
    badge: "Infografía",
    order: 34,
  },
  {
    id: "infografia-beneficios",
    type: "photo",
    category: "marketing",
    src: "/images/infografias/Infografía HydraTerra®_ beneficios.png",
    thumb: "/images/infografias/Infografía HydraTerra®_ beneficios.png",
    width: 900,
    height: 1400,
    orientation: "portrait",
    title: "Infografía: Beneficios Clave de HydraTerra®",
    caption:
      "Resumen visual de eficiencia hídrica, origen vegetal y protección frente a golpes de calor.",
    badge: "Infografía",
    order: 35,
  },
  {
    id: "infografia-como-funciona",
    type: "photo",
    category: "marketing",
    src: "/images/infografias/Infografía HydraTerra®_ Como funciona.png",
    thumb: "/images/infografias/Infografía HydraTerra®_ Como funciona.png",
    width: 900,
    height: 1400,
    orientation: "portrait",
    title: "Infografía: ¿Cómo funciona el hidrogel vegetal?",
    caption:
      "Esquema ilustrado de captura, retención en gel y liberación gradual hacia las raíces.",
    badge: "Infografía",
    order: 36,
  },
];

function prettifyId(id) {
  return id
    .replace(/[-_]+/g, " ")
    .replace(/\b\w/g, (c) => c.toUpperCase());
}

/**
 * Lista maestra de medios para la Super Galería.
 * Incluye automáticamente cualquier nuevo archivo que se procese con `npm run media:build`.
 */
export const VISUAL_GALLERY_ITEMS = [
  ...generatedManifest.items
    .map((item) => {
      const meta = EDITORIAL_METADATA[item.id] || {};
      if (meta.hiddenFromGallery) return null;
      return {
        ...item,
        title: meta.title || prettifyId(item.id),
        caption:
          meta.caption ||
          "Material visual oficial de Andes GreenTech e HydraTerra®.",
        badge:
          meta.badge ||
          (item.type === "video"
            ? `Video · ${Math.round(item.duration || 0)} s`
            : item.type === "pdf"
              ? "Documento PDF"
              : "Fotografía Real"),
        category: meta.category || (item.type === "video" ? "videos" : item.category),
        colorGrade: Boolean(meta.colorGrade),
        featured: Boolean(meta.featured),
        bentoSpan: meta.bentoSpan || "normal",
        order: meta.order ?? 99,
      };
    })
    .filter(Boolean),
  ...EXTRA_CURATED_ITEMS,
].sort((a, b) => (a.order ?? 99) - (b.order ?? 99));

export const FEATURED_GALLERY_PREVIEW = VISUAL_GALLERY_ITEMS.filter(
  (i) => i.featured
).slice(0, 8);

/**
 * Slides reales para el Hero Carrusel Cinematográfico del Home `/`
 */
export const HOME_HERO_SLIDES = [
  {
    id: "slide-biotech",
    type: "video",
    src: "/videos/hero-video.mp4",
    poster: "/media/photos/lab-cientifico-perfil.webp",
    eyebrow: "Andes GreenTech · Concepción, Chile",
    headline: "Soluciones biodegradables de alto desempeño",
    highlight: "para múltiples industrias.",
    description:
      "Biopolímeros 100% vegetales con solicitud PCT que capturan, retienen y gestionan agua en entornos agrícolas, forestales e industriales.",
    primaryCta: { label: "Conoce HydraTerra®", href: "/hydraterra" },
    secondaryCta: {
      label: "Solicitar consultoría",
      href: "/contacto?interes=Consultoría+Técnica",
    },
  },
  {
    id: "slide-hydraterra-raiz",
    type: "image",
    src: "/media/photos/manos-frutilla-gel.webp",
    alt: "Manos sosteniendo plántula de frutilla con partículas de hidrogel vegetal HydraTerra",
    eyebrow: "HydraTerra® 250 g · Retención hasta 300×",
    headline: "Una reserva inteligente de agua",
    highlight: "directo en cada raíz.",
    description:
      "Absorbe hasta 300 veces su peso en agua, reduce la frecuencia de riego y se biodegrada integrando 66,4% de materia orgánica al suelo.",
    primaryCta: { label: "Explorar HydraTerra®", href: "/hydraterra" },
    secondaryCta: { label: "Ver galería visual", href: "/galeria" },
  },
  {
    id: "slide-hogar-macetas",
    type: "image",
    src: "/media/photos/uso-doypack-250g-jardin.webp",
    alt: "Envase real HydraTerra 250 g Doypack Kraft en jardín natural",
    eyebrow: "Hogar, Jardín y Viveros",
    headline: "Tus plantas protegidas frente",
    highlight: "al calor y estrés hídrico.",
    description:
      "Fácil de aplicar en macetas, jardineras y almácigos. Libre de acrilatos y microplásticos, clasificado como no peligroso (DS 57/2019).",
    primaryCta: { label: "Ver cómo se aplica", href: "/hydraterra#usos-y-dosis" },
    secondaryCta: { label: "Ver fotos y videos", href: "/galeria" },
  },
  {
    id: "slide-ciencia-lab",
    type: "image",
    src: "/media/photos/lab-comparativa-seco-vs-gel.webp",
    alt: "Comparativa real en laboratorio entre gránulos secos de HydraTerra y gel hidratado 300x",
    eyebrow: "Solicitud PCT/CL2023/050098",
    headline: "Ciencia verificada en laboratorio",
    highlight: "y escalada al campo.",
    description:
      "Desde HydraTerra® 250 g hasta HydraTerra® BioShield para fertirriego y estrés salino: resultados medibles bajo norma ISO 20200 y OECD 208.",
    primaryCta: { label: "Ver ciencia y fichas", href: "/hydraterra#documentacion" },
    secondaryCta: { label: "Servicios I+D B2B", href: "/servicios" },
  },
];

/**
 * Video Documental Oficial Premio Avonni — Dr. Bruno Urbano Cantillana (2m 05s, 720p HD)
 */
export const AVONNI_DOCUMENTARY_VIDEO = {
  id: "video-avonni-bruno-urbano",
  eyebrow: "Premio Avonni · Spin-off Universidad de Concepción",
  title: "De la ciencia al mercado: la historia de Andes GreenTech e HydraTerra®",
  subtitle:
    "El Dr. Bruno Urbano Cantillana explica cómo nació el superabsorbente 100% vegetal en 2021, el impulso de la normativa europea 2028 y nuestra llegada real a CMPC, viveros y hogar.",
  src: "/media/videos/video-avonni-bruno-urbano.mp4",
  poster: "/media/thumbs/video-avonni-bruno-urbano-poster.webp",
  width: 1280,
  height: 720,
  durationLabel: "2 min 05 s · HD",
  speaker: "Dr. Bruno Urbano Cantillana",
  speakerRole: "Fundador de Andes GreenTech · Facultad de Ciencias Químicas UdeC",
  highlights: [
    {
      label: "Origen I+D · 2021",
      text: "Proyecto Fondef IDeA en la UdeC para formular un superabsorbente 100% natural y biodegradable.",
    },
    {
      label: "Regulación UE (desde 2028)",
      text: "El Reglamento UE 2023/2055 sobre microplásticos fija plazos de transición agrícolas desde 2028 que alcanzan a muchos retenedores sintéticos no biodegradables.",
    },
    {
      label: "3 Canales Activos",
      text: "Primeras ventas activas en Forestal (CMPC), Viveros comerciales (incl. Talca) y Casa & Jardín.",
    },
    {
      label: "Duración por formulación",
      text: "En el documental se cita una liberación de ~20 días en ensayo; en Ficha Técnica v2.0, HydraTerra® rinde hasta ~30 días entre riegos y BioShield hasta ~70 días en sustrato.",
    },
  ],
};

/**
 * Video Corporativo Oficial 16:9 (EtMday — 3m55s optimizado a 720p web)
 */
export const CORPORATE_ETM_VIDEO = {
  id: "video-corporativo-etm",
  title: "Andes GreenTech & HydraTerra® - Historia, Ciencia y Resultados",
  subtitle:
    "Conoce cómo transformamos biopolímeros 100% vegetales en un seguro hídrico real para la agricultura, los viveros y el hogar.",
  src: "/media/videos/video-corporativo-etm.mp4",
  poster: "/media/thumbs/video-corporativo-etm-poster.webp",
  width: 1280,
  height: 720,
  durationLabel: "3 min 55 s",
};

/**
 * Playlist oficial de Reels 9:16 para la sección "HydraTerra® en Acción"
 */
export const REELS_PLAYLIST = [
  {
    id: "reel-para-que-sirve",
    tag: "Campaña Real · 14 s",
    title: "¿Para qué sirve HydraTerra®?",
    subtitle: "Aplicación real en plantas de hogar y macetas",
    src: "/media/videos/reel-para-que-sirve.mp4",
    poster: "/media/thumbs/reel-para-que-sirve-poster.webp",
    width: 720,
    height: 1280,
    hasAudio: true,
    colorGrade: false,
    highlights: [
      "Formato real Doypack Kraft 250 g en acción",
      "Ayuda a distanciar la frecuencia de riego",
      "Ideal cuando estás fuera de casa el fin de semana",
    ],
  },
  {
    id: "reel-laboratorio-completo",
    tag: "Detrás de Cámara I+D · 15 s",
    title: "Así nace el hidrogel en laboratorio",
    subtitle: "Pesaje analítico, síntesis y expansión 300×",
    src: "/media/videos/reel-laboratorio-completo.mp4",
    poster: "/media/thumbs/reel-laboratorio-completo-poster.webp",
    width: 720,
    height: 1280,
    hasAudio: false,
    colorGrade: true,
    highlights: [
      "Control gravimétrico de polisacáridos vegetales",
      "Homogeneización mecánica en laboratorio en Concepción",
      "Formación real del reservorio en gel biodegradable",
    ],
  },
  {
    id: "video-ensayo-bolsa-vivero",
    tag: "Registro de Vivero · 7 s",
    title: "Dosificación directa en bolsa de vivero",
    subtitle: "Gránulos de HydraTerra® listos sobre sustrato",
    src: "/media/videos/video-ensayo-bolsa-vivero.mp4",
    poster: "/media/thumbs/video-ensayo-bolsa-vivero-poster.webp",
    width: 720,
    height: 960,
    hasAudio: false,
    colorGrade: false,
    highlights: [
      "Incorporación rápida directo en bolsa o macetero",
      "Distribución uniforme junto a la zona de raíces",
      "Activación inmediata con el primer riego",
    ],
  },
];
