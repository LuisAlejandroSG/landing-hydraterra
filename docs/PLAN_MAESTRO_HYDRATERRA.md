# Plan Maestro Integral: Ecosistema Web Unificado Andes GreenTech, Conversión Interactiva y Estudio Audiovisual HydraTerra

Este documento establece la hoja de ruta oficial, técnica, científica, visual y audiovisual para unificar y modernizar todo el ecosistema digital de **Andes GreenTech SpA (`andesgreentech.cl`)** y su línea estrella **HydraTerra®** dentro de una sola arquitectura en **Next.js 16.4 App Router**, concentrando los recursos donde generan mayor retorno comercial:
1. **Migración completa de la Nueva Identidad Visual ("Bio-Tech Editorial / Naturaleza Hídrica")** a todas las rutas corporativas (`/`, `/nosotros`, `/servicios`, `/hydraterra`, `/contacto` y `/gracias`), jubilando el sitio estático obsoleto y eliminando definitivamente el `/blog`.
2. **Alineación científica estricta** con las **Fichas Técnicas Oficiales Versión 2.0 (Mayo 2026)** de **HydraTerra® (250 g)** y **HydraTerra® BioShield (4 kg)** bajo **Patente Internacional `PCT/CL2023/050098`**.
3. **Interactividad Web de Alta Credibilidad y Conversión Real**: **Cápsula Visual Interactiva** basada en video/imagen hiperrealista (descartando minijuegos complejos en favor de credibilidad científica inmediata) + **Calculadora Oficial de Dosificación** conectada a cierre comercial por WhatsApp y formulario.
4. **Producción Fuerte de Contenido Visual y Videos Multi-Canal (Web + Redes + Ventas)**: **Google AI Studio + Google Flow (Veo)** para generar material orgánico hiperrealista y **Remotion** aislado en `/video-studio` para la edición final de piezas web, Reels, TikToks, LinkedIn y material de ventas B2B/B2C.

---

## 1. Diagnóstico Forense Dual (Prototipo Next.js + Web Publicada Actual)

### 1.1. Estado del Proyecto Base en Next.js (`landing-hydraterra`)
Construido sobre **Next.js 16.4**, **React 19.3**, **Tailwind CSS v4** (`src/app/globals.css`) y **Framer Motion 14**, aporta la **nueva dirección estética ganadora** y bases sólidas de accesibilidad (`<dialog>` nativo con `@starting-style` en `src/components/Modal.jsx`, validación `:user-invalid` en `src/components/Contact.jsx` y `fetchPriority="high"` en `src/components/Hero.jsx`), pero presenta brechas previas a producción:
1. **Rutas desconectadas del dominio real**: Estaba planteado en `/` como página única, cuando en `andesgreentech.cl` la raíz `/` corresponde al Home Corporativo y `/hydraterra` al producto.
2. **Imagen de envases con textos deformados por IA (`public/images/hydraterra-productos.png`)** y **falsos SVGs con PNGs en Base64 incrustados (`logo_navbar.svg`, `btn_*.svg`)**.
3. **Datos preliminares desactualizados en `src/data/landingData.js`** que diferían de las Fichas Técnicas Oficiales de Mayo 2026.
4. **Botones sin demostración visual real (`HowItWorks.jsx`), sin PDFs conectados (`TechDocs.jsx`) y formulario en `setTimeout` local (`Contact.jsx`)**.

### 1.2. Estado de la Web Publicada Actual (`andesgreentech_landingpage_actual`)
Corresponde al compilado estático de un proyecto antiguo en Astro + Sanity CMS que hoy está en vivo con fallas críticas, pero también con **activos oficiales listos para rescatar**:
- **Problemas a erradicar**:
  1. **Estética obsoleta y desconectada**: Paleta oscura casi negra (`#07152A`) con verde lima neón (`#C8F000`) y tipografía `'Syne'`, lejana a la biotecnología vegetal e hídrica.
  2. **Sección `/blog` abandonada con artículos falsos en vivo**: Publica *"Post Numero 1.1"*, *"Post Numero 2"* y *"Post Numero 3"* indexados en Google. **Decisión oficial: Eliminar `/blog` y `/categoria/*` definitivamente**.
  3. **Bug de JavaScript en el Header**: El script busca `id="header"` inexistente en el HTML, rompiendo el comportamiento del menú sobre el video en todas las páginas.
  4. **Infografías con errores de IA (`hydraterra-pasos-resumen.jpg`)**, **datos `JSON-LD` contradictorios** (Santiago vs. Concepción y `logo.png` roto) y **60.4 MB de peso basura expuesto** (`andes_web.zip` + carpeta duplicada `/lsc/`).
- **Activos Oficiales Rescatados**:
  1. **Fichas Técnicas Oficiales v2.0 (Mayo 2026)**: `Ficha Tecnica Hydraterra.pdf` y `Ficha Tecnica Bioshield.pdf`.
  2. **Backend de Contacto Funcional (`Web3Forms`)**: `access_key` activo (`c1167fba-2a86-49ec-aaf5-26cf4c59dc71`) + datos corporativos verificados (`Colo Colo 222 Of. 205, Concepción, Región del Biobío`, `+56 9 7861 0220`, `contacto@andesgreentech.cl`, `@hydraterracl`, LinkedIn).
  3. **Material Audiovisual y Fotográfico Real**: `hero-video.mp4`, `video_hydraterra_explicación_10segundos.mp4`, `imagen_cientifico.jpg`, `hydraterra-bag.png` y registros reales de terreno (`IMG-20260325-WA*.jpg`).

---

## 2. Fuente de Verdad Científica y Comercial Oficial (Mayo 2026)

Todo texto, calculadora, cápsula interactiva, ficha descargable y guion de video debe regirse **exclusivamente** por los parámetros certificados en las Fichas Técnicas v2.0 de **Andes GreenTech SpA** (**Patente Internacional `PCT/CL2023/050098`**, DS 57/2019 / NCh 2245 No Peligroso):

| Parámetro Oficial | **HydraTerra® (Línea Clásica)** | **HydraTerra® BioShield (Modulador Estrés Abiótico)** |
| :--- | :--- | :--- |
| **Categoría / Función** | Bioestimulante No Microbiano · Retenedor de humedad de origen vegetal | Bioestimulante No Microbiano · Modulador biodegradable de estrés hídrico y salino |
| **Presentación Oficial** | **250 g** (Doypack Kraft con ventana) | **4 kg** (Formato establecimiento agrícola, viveros y forestal) |
| **Composición (% p/p)** | **99,2%** Polisacáridos vegetales (éteres de celulosa) + **0,8%** Ácidos orgánicos naturales (**66,4%** materia orgánica total) | **33,1%** Polisacáridos vegetales + **65,5%** Complejos polifenólicos bioestimulantes + **1,2%** Ácidos orgánicos y polialcoholes (**66,4%** materia orgánica total) |
| **Capacidad de Absorción** | **Hasta 300× p/p** | **Hasta 200× p/p** |
| **Persistencia Funcional Activa** | **Hasta ~30 días** de estabilidad hídrica en rizosfera entre riegos | **Hasta ~70 días** de estabilidad hídrica + modulación salina en rizosfera |
| **Propiedades Físico-Químicas** | `pH 5,79` (neutro) · CE `3,52 mS/cm` · Densidad `311,3 g/L` | `pH 5,79` (neutro) · CE `3,52 mS/cm` · Densidad `311,3 g/L` |
| **Inocuidad y Biodegradación** | **100% biodegradable**, libre de acrilatos/microplásticos/petroquímicos; metales pesados muy por debajo de norma (`Cd <0,1`, `As <0,2`, `Hg <0,5`, `Pb <0,5` mg/kg) | **100% biodegradable**, aporta carbono orgánico y compuestos fenólicos al suelo sin residuos persistentes |
| **Dosis Oficiales de Uso** | Cultivos extensivos: `20–40 kg/ha` · Hortalizas: `0,3–0,5 g/planta` · Frutales: `30–150 g/planta` · Forestal: `1–2 g/planta` · Viveros: `5–10 g/L` · Maceteros: `2–10 g/macetero` · Césped: `30–50 g/m²` | Cultivos extensivos: `5–20 kg/ha` · **Fertirriego / Drench (al 2%)**: `2–10 kg/ha` · Hortalizas: `0,3–0,5 g/planta` · Frutales: `30–150 g/planta` · Forestal: `1–2 g/planta` · Viveros: `5–10 g/L` · Maceteros: `2–10 g/macetero` · Césped: `30–50 g/m²` |
| **Almacenamiento** | Vida útil de **24 meses** en envase original cerrado, fresco y seco (solución pre-hidratada `1 g / 300 mL`: usar antes de 24 h) | Vida útil de **24 meses** en envase original cerrado, fresco y seco |

---

## 3. Sistema de Identidad Visual Unificado y Migración del Ecosistema Web

### 3.1. Traducción de Tokens de Diseño (De Web Obsoleta $\rightarrow$ Bio-Tech Editorial)
Se erradica por completo la estética nocturna/neón (`#07152A` / `#C8F000` / fuente `Syne`) y se implanta un sistema coherente en todo el dominio `andesgreentech.cl`:
- **Paleta Oficial (`src/app/globals.css`)**:
  - **Lienzos Luminosos**: Bruma Hídrica `#E8F3F8` (`--color-hydra-bg`) alternado con Blanco Glaciar `#F3F9FC` y tarjetas translúcidas tipo hidrogel (`bg-white/75 backdrop-blur-md border border-[#8AB8C9]/45 shadow-[0_12px_40px_rgba(21,71,38,0.07)]`).
  - **Bloques de Autoridad Científica**: Verde Bosque Andino `#154726` (`--color-hydra-forest`) y variante `#1e5c33` para secciones de escalabilidad industrial, banners de conversión y pie de página.
  - **Acentos Vivos y Funcionales**: Verde Hoja `#58A646` (`--color-hydra-green`), Azul Osmótico/Andes `#3FA9D6` (`--color-hydra-blue`, hermanado con el isotipo corporativo) y Dorado Cosecha `#D4A843` (`--color-hydra-gold`) para CTAs principales.
  - **Tipografía Local Optimizada (`next/font/local`)**: **`After`** para titulares editoriales, cifras de impacto y encabezados + **`Poppins`** para cuerpo, tablas científicas, navegación y controles interactivos.
- **Lenguaje de Movimiento y Sensaciones (`Framer Motion 14`)**:
  - Curvas orgánicas de asentamiento suave (`ease: [0.16, 1, 0.3, 1]`), revelaciones escalonadas (`0.08s`), contadores progresivos (`CountUp`) en métricas científicas, líneas divisorias finas (`border-[#2C5E4F]/20`), modales nativos `<dialog>` con `@starting-style` y respeto estricto a `prefers-reduced-motion`.
- **Rescate y Limpieza de Activos Gráficos**:
  - Vectorización real en SVG puro de los logotipos de **Andes GreenTech** y **HydraTerra®**, iconografía técnica lineal propia y reconstrucción limpia de los envases oficiales (**HydraTerra 250 g** y **BioShield 4 kg**) sin artefactos de IA.

### 3.2. Arquitectura Multi-Ruta en Next.js 16 App Router (`src/app/`)
Un solo repositorio y despliegue sirve todas las rutas activas de `andesgreentech.cl`:

1. **Shell Global (`Navbar.jsx` + `Footer.jsx`)**:
   - **Navbar Inteligente**: Logo corporativo Andes GreenTech, enlaces a `Inicio` (`/`), `Nosotros` (`/nosotros`), `Servicios` (`/servicios`), enlace destacado a **`HydraTerra`** (`/hydraterra`) y CTA `Contacto` (`/contacto`). Cuando el visitante está en `/hydraterra`, despliega anclas rápidas internas (*¿Cómo funciona? · Calculadora de Dosis · Aplicaciones · Fichas Técnicas*).
   - **Footer Corporativo (`#154726`)**: 4 columnas con identidad Andes GreenTech SpA, navegación principal, accesos directos a `/servicios#consultoria`, `#investigacion`, `#capacitacion`, datos de Concepción (`Colo Colo 222 Of. 205`), teléfono `+56 9 7861 0220`, correo `contacto@andesgreentech.cl` y redes oficiales.
2. **`/` (`src/app/page.js`) — Home Corporativo Andes GreenTech**:
   - Hero con video de fondo (`hero-video.mp4` optimizado / futuro loop de Flow) bajo veladura orgánica luminosa/bosque, titular en fuente `After`, métricas animadas (`300×`, `100% biodegradable`, `Patente PCT`) y doble CTA (`/hydraterra` y `/contacto`).
   - Grilla 3x2 *Qué hacemos* (Diseño de biopolímeros, Gestión hídrica, Ingeniería de formulación, Origen vegetal, Desempeño verificable, Transferencia tecnológica) en tarjetas translúcidas.
   - Bloque vitrina de **HydraTerra® & BioShield** con video demostrativo e invitación directa a `/hydraterra`.
   - Bloque editorial *Investigación & Desarrollo* (`imagen_cientifico.jpg` + sello `PCT/CL2023/050098`).
   - Sección oscura en `#154726` de *Escalabilidad Multi-Industria* (`01 Minería`, `02 Acuicultura`, `03 Procesos Industriales`) + Banner CTA corporativo.
3. **`/nosotros` (`src/app/nosotros/page.js`) — Propósito, Historia y Equipo**:
   - Hero editorial, tarjetas contrastadas de *Misión* y *Visión*, *Línea de Tiempo Interactiva* con barra de progreso hídrica al hacer scroll (Investigación $\rightarrow$ Validaciones $\rightarrow$ Patente PCT $\rightarrow$ Escalamiento), 6 *Valores* y 6 *Áreas de Especialización*.
4. **`/servicios` (`src/app/servicios/page.js`) — Plataforma de Servicios B2B**:
   - Conserva los IDs de ancla existentes (`#biotecnologia`, `#consultoria`, `#investigacion`, `#capacitacion`) para los 4 pilares (Consultoría Científico-Tecnológica, Laboratorio de Ensayos, I+D Aplicada y Capacitación), *Metodología en 4 Etapas* conectadas visualmente y *6 Mercados de Aplicación*, enlazando a `/contacto?interes=...`.
5. **`/hydraterra` (`src/app/hydraterra/page.js`) — Página Estrella del Producto**:
   - Integra toda la experiencia de conversión de HydraTerra: Hero de producto, comparativa clara entre **HydraTerra® (250 g, hasta 300×, ~30 días)** y **HydraTerra® BioShield (4 kg, modulador salino/hídrico, hasta 200×, ~70 días, apto fertirriego)**, **Cápsula Visual Interactiva del Ciclo en Suelo**, **Calculadora Oficial de Dosis**, usos por sector (Casa & Jardín, Viveros, Agricultura, Forestal), tabla físico-química verificada, galería audiovisual real y **descarga + previsualización en `<dialog>`** de los 2 PDFs oficiales de Mayo 2026.
6. **`/contacto` y `/gracias` (`src/app/contacto/page.js`, `src/app/gracias/page.js`)**:
   - Une la accesibilidad avanzada `:user-invalid` de `Contact.jsx` con todos los campos corporativos/agrícolas (Nombre, Email, Teléfono, Empresa/Predio, Selector de Interés pre-llenado por URL y Mensaje), conectado en vivo a **Web3Forms** + botón directo a **WhatsApp Técnico (`+56 9 7861 0220`)** y redirección opcional a `/gracias`.
7. **Eliminación Total de `/blog` y Saneamiento SEO/Archivos**:
   - Se suprimen por completo las páginas `/blog/*` y `/categoria/*` (añadiendo reglas `301` hacia `/` en `netlify.toml` para limpiar el índice de Google sin errores 404).
   - Se eliminan `andes_web.zip` (60.4 MB) y la carpeta duplicada `/lsc/`, y se unifica un único `JSON-LD Organization` verificado con sede en Concepción, Biobío.

---

## 4. Herramientas Interactivas de Alta Credibilidad y Conversión en `/hydraterra`

Siguiendo un criterio estricto de **retorno comercial y credibilidad científica**, se descartan minijuegos complejos que puedan percibirse artificiales y se implementan **2 componentes interactivos ligeros, fotorrealistas y orientados a ventas**:

### 4.1. Cápsula Visual Interactiva del Ciclo en Rizosfera (`HowItWorks.jsx`)
Reemplaza el antiguo botón de texto plano por un demostrador visual alimentado directamente con los clips e imágenes macro hiperrealistas producidos en **Google AI Studio + Flow** (y material real de laboratorio):
1. **Selector Interactivo de las 3 Etapas Reales**: El usuario alterna con un clic fluido entre vistas subterráneas fotorrealistas sincronizadas con sus indicadores técnicos:
   - *Etapa 1 — Captura Hídrica (Hasta 300×)*: Hidratación rápida del gránulo formando un reservorio de gel activo en la zona radicular que evita pérdidas por drenaje rápido.
   - *Etapa 2 — Liberación Gradual (~30 días HydraTerra / ~70 días BioShield)*: Entrega controlada según la demanda hídrica de la raíz (más modulación del estrés salino en BioShield).
   - *Etapa 3 — Biodegradación 100% en Carbono Orgánico*: Reintegración completa al suelo aportando `66,4%` de materia orgánica funcional, cero microplásticos y cero residuos persistentes.
2. **Comparador Deslizable (*Suelo Testigo vs. Suelo con HydraTerra®*)**: Control táctil Antes/Después que permite contrastar visualmente el suelo seco/drenado frente al bulbo radicular húmedo y vigoroso.

### 4.2. Calculadora Oficial de Dosificación y Cierre Comercial (`HydraRoiCalculator.jsx`)
Herramienta de valor directo de negocio basada estrictamente en las tablas oficiales de las Fichas Técnicas v2.0:
- **Modos Rápidos**: *Maceteros (`2–10 g/macetero`)*, *Césped y Áreas Verdes (`30–50 g/m²`)*, *Viveros (`5–10 g/L sustrato`)*, *Hortalizas (`0,3–0,5 g/planta`)*, *Árboles Frutales (`30–150 g/planta`)*, *Forestal (`1–2 g/planta`)*, *Cultivos Extensivos (`20–40 kg/ha` o `5–20 kg/ha` BioShield)* y *Fertirriego / Drench BioShield (`2–10 kg/ha` al 2%)*.
- **Resultado Accionable**: Calcula al instante la cantidad exacta de producto, sugiere el formato comercial correspondiente (**Unidades de HydraTerra® 250 g** o **Envases de HydraTerra® BioShield 4 kg**), muestra la guía rápida de aplicación (directa en hoyo o pre-hidratada `1 g / 300 mL`) y permite **enviar el pedido o consulta técnica con un clic directo a WhatsApp (`+56 9 7861 0220`)** o pre-cargar el formulario de `/contacto`.

---

## 5. Fábrica de Contenido Visual y Videos Multi-Canal (Web + Redes Sociales + Ventas)

Los recursos liberados al descartar el motor de juego se destinan a crear una **biblioteca audiovisual de alto impacto** donde cada pieza sirve simultáneamente para **vestir la web (`/` y `/hydraterra`), atraer tráfico en Instagram (`@hydraterracl`) / TikTok / LinkedIn, correr anuncios pagados y cerrar ventas por WhatsApp**.

### 5.1. Pipeline Híbrido en 2 Etapas: Google AI Studio / Flow (Generación) $\rightarrow$ Remotion (Edición Final)
El proceso separa la filmación visual orgánica de la composición gráfica para garantizar acabado de estudio sin errores tipográficos:

1. **Etapa 1 — Generación de Fotografía y Material Bruto ("Rodaje Virtual")**:
   - **Google AI Studio (Imagen 3 / Gemini Image)**: Creación de *Frames Maestros 4K* y fotografía editorial propia para la web y redes: cortes subterráneos macro de raíces junto a perlas de hidrogel cristalinas, camellones de frutales, bandejas de vivero, plantación forestal, macetas en hogar y escenas en terreno con referencias limpias de los envases oficiales (`250 g` y `4 kg`).
   - **Google Flow (Veo 3.1)**: Animación de los Frames Maestros (*Ingredients / Frames-to-Video*) con movimientos de cámara cinematográficos (*dolly-in* macro hacia la rizosfera, absorción de agua en cámara lenta, paneos agrícolas). **Regla absoluta**: Cero textos, cero logos y cero gráficas dentro de Flow.
2. **Etapa 2 — Sala de Edición Final y Postproducción Programática (`Remotion` en `/video-studio`)**:
   - Proyecto independiente en `/video-studio` (aislado del `package.json` de Next.js 16.4 para mantener limpio el build de Netlify) que recibe los clips de Flow en `/video-studio/public/raw-clips`.
   - Ejecuta el montaje al ritmo de la locución y la música a 60 FPS, corrección de color unificada, superposición vectorial nítida con fuentes `After` y `Poppins` (`Hasta 300× absorción`, `Patente PCT`, `100% Biodegradable`), subtítulos dinámicos (`@remotion/captions`) respetando *Safe Zones* verticales, audio normalizado a `-14 LUFS` y *Packshot* oficial, exportando cada pieza en `16:9` (Web/YouTube/LinkedIn) y `9:16` (Reels/TikToks/WhatsApp).

### 5.2. Pack de Contenido Visual y Piezas Audiovisuales Planificadas
- **Loops Visuales para la Web (`MP4/WebM` ligeros sin audio)**:
  - Loop cinematográfico de Hero Corporativo (`/`) y Hero de Producto (`/hydraterra`).
  - 3 micro-clips subterráneos hiperrealistas para la **Cápsula Visual Interactiva** en `HowItWorks.jsx`.
- **Comercial Hero Master (35s, `16:9` Web/LinkedIn & `9:16` Redes)**:
  - *"La Forma Inteligente de Regar: El Agua que tu Suelo Pierde, HydraTerra la Guarda"* (Problema de drenaje/estrés -> Captura 300× en raíz -> Aplicaciones Hogar, Viveros, Agro y Forestal -> Biodegradación sin microplásticos -> Packshot 250 g & BioShield 4 kg).
- **Pack Inicial de 4 Reels / TikToks / Shorts de Atracción y Venta (`9:16`, 18s–26s a 60 FPS)**:
  1. *Prueba Satisfactoria de Laboratorio 300×*: `1 g` pre-hidratado en `300 mL` de agua limpia convirtiéndose en gel homogéneo con cronómetro nítido en Remotion.
  2. *Educativo / Sin Microplásticos*: Hidrogel sintético derivado del petróleo vs. Éteres de celulosa vegetales HydraTerra® (`99,2%` polisacáridos, `66,4%` carbono orgánico).
  3. *Casa & Jardín (B2C)*: Cómo proteger tus macetas hasta por `~30 días` entre riegos con `2–10 g` por macetero.
  4. *Agro, Viveros & Forestal con BioShield (B2B)*: Reducción de mortalidad en trasplante, modulación salina, aplicación vía drench/fertirriego al `2%` y estabilidad hasta `~70 días`.

---

## 6. Orden Maestro de Ejecución (5 Fases Ágiles)

1. **Fase 1 — Sistema de Diseño Único, Verdad Oficial y Rescate de Activos (Cimientos)**:
   - Configurar tokens globales en `globals.css`, vectorizar en SVG puro los logos de Andes GreenTech e HydraTerra® más iconografía técnica, generar renders/imágenes limpias de **HydraTerra 250 g** y **BioShield 4 kg**, actualizar `landingData.js` con las Fichas v2.0 Mayo 2026, integrar los 2 PDFs oficiales en `public/docs/`, rescatar videos/fotos reales y construir el `Navbar` + `Footer` globales multi-ruta.
2. **Fase 2 — Ruta Estrella `/hydraterra` + Cápsula Interactiva y Calculadora Oficial**:
   - Estructurar `/hydraterra` con ambas formulaciones (`HydraTerra` y `BioShield`), implementar la **Cápsula Visual Interactiva de 3 Etapas + Comparador Antes/Después**, programar la **Calculadora Oficial de Dosificación** conectada a WhatsApp/Contacto e integrar el visor/descarga real de los PDFs en `<dialog>`.
3. **Fase 3 — Migración de toda la Web Corporativa y Salida Temprana a Producción**:
   - Construir `/`, `/nosotros`, `/servicios`, `/contacto` (conectado en vivo a `Web3Forms` + WhatsApp `+56 9 7861 0220`) y `/gracias` con toda la nueva identidad visual y animaciones; configurar redirecciones `301` eliminando `/blog`, limpiar archivos basura (`andes_web.zip`, `/lsc/`) y publicar la nueva `andesgreentech.cl` completa.
4. **Fase 4 — Producción Visual en Google AI Studio + Flow y Estudio Remotion (`/video-studio`)**:
   - Generar las fotografías propias en campo, los clips subterráneos para la Cápsula Visual y las tomas maestras limpias en Google AI Studio + Google Flow, junto con la configuración del entorno aislado `/video-studio` en Remotion.
5. **Fase 5 — Masterización de Campaña Multi-Canal (Web + Redes + Ventas)**:
   - Renderizar en Remotion los loops definitivos de la web, el Comercial Hero 35s y el Pack de 4 Reels/TikToks a 60 FPS, integrándolos en `/`, `/hydraterra` y entregando el paquete listo para redes sociales y gestión comercial.
