# Guía Maestra de Estilo Visual y Producción Audiovisual (Google AI Studio + Google Flow + Remotion)

Esta guía codifica la **identidad comercial exacta** extraída de las piezas oficiales de referencia en `public/images/imagenes_referencias/` para que **todas** las fotografías, clips de video, íconos y composiciones de Remotion mantengan una marca 100% reconocible y coherente.

---

## 1. ADN Visual Oficial de Marca (Extraído de `imagenes_referencias`)

### 1.1. Paleta Cromática Oficial de Campaña
| Elemento | Hex Oficial | Uso Obligatorio |
| :--- | :--- | :--- |
| **Verde Hoja HydraTerra** | `#58A646` | Ondas orgánicas principales, tarjetas redondeadas translúcidas (`rgba(88, 166, 70, 0.90)`), trazos de íconos. |
| **Verde Bosque Profundo** | `#154726` | Ondas secundarias de profundidad en esquinas, cierre corporativo Andes GreenTech. |
| **Azul Agua Osmótica** | `#47A7D3` / `#3FA9D6` | Ondas inferiores de acento, píldora de contacto (`+56 9 7861 0220 · contacto@andesgreentech.cl`) y gotas en íconos. |
| **Azul Institucional Logo** | `#0B4F8A` | Palabra `hydra` e isotipo gota-brote dentro del logo oficial. |
| **Dorado Cosecha / Mostaza** | `#DDA83F` / `#D4A843` | Píldoras de llamado comercial (*"BUSCAMOS DISTRIBUIDORES"*), flechas direccionales limpias (`→`) y acentos cálidos. |
| **Bruma Blanca / Hielo** | `#E8F3F8` / `#FFFFFF` | Píldora del logo superior, círculos de íconos vectoriales, titulares de alto contraste. |

### 1.2. Tipografía y Regla Anti-Emoji Genérico
- **Titulares Display (`¿Qué es hydraterra?`, `¿Cómo se aplica?`, `SI VENDES PLANTAS`)**: Fuente **`After`** (`After-Regular.ttf`, mayúsculas o minúsculas amplias con carácter orgánico y limpio).
- **Cuerpo, Subtítulos y Cifras**: Fuente **`Poppins`** (Regular para lectura limpia + **Bold** en palabras clave como **captura el agua**, **reserva hídrica**, **libera gradualmente**).
- **Cero Emojis del Sistema Operativo (`💧🌱🔥`)**: En lugar de emojis genéricos, toda pieza usa **insignias circulares blancas (`rounded-full bg-white`)** con **íconos vectoriales planos bicolor (`#58A646` + `#47A7D3`)** exactamente como en las piezas de referencia.
- **Firma Superior Obligatoria**: Píldora blanca/celeste (`#E8F3F8`) centrada arriba flanqueada por **hojas botánicas blancas simétricas** conteniendo el logo `hydraterra®`.
- **Marcos Orgánicos**: Ondas curvas suaves (nunca cajas rectangulares rígidas) para separar la fotografía/video del texto.

---

## 2. Etapa 1: Prompts Maestros para Google AI Studio (Imagen 3 / Gemini Image)

> **Regla de Oro**: Todos los *Anchor Frames* generados aquí son **fotografía pura con luz natural cálida chilena (sin texto, sin logos ni gráficas)** para luego animarlos en Google Flow y superponer las ondas, tipografía `After`/`Poppins` y logos nítidos en **Remotion**.

### Frame 1 — Experimento Satisfactorio de Laboratorio (1 g en 300 mL)
```text
Editorial macro studio photography on a bright sunlit wooden workbench, hands pouring 1 teaspoon of fine natural pale-beige plant-based granules into a clear glass beaker filled with 300ml crystal-clear water, granules swelling into translucent glistening amber-tinted hydrogel pearls, soft warm daylight, shallow depth of field, documentary natural aesthetic, crisp optical water refraction, 4k photorealistic, NO text, NO logos, NO labels, NO watermarks.
```

### Frame 2 — Manos Plantando en Casa & Jardín (Estilo `imagenes_referencias`)
```text
Warm natural sunlit lifestyle photography, close-up of gardener's hands gently holding a healthy potted basil plant with abundant white roots and rich dark moist soil, sunlit home patio with soft leafy green bokeh background, authentic Chilean home garden feel, warm golden-hour natural lighting, crisp macro texture of soil and leaves, 4k photorealistic, NO text, NO logos, NO watermarks.
```

### Frame 3 — Corte Subterráneo Macro (Rizosfera Activa 300×)
```text
Photorealistic botanical documentary macro cross-section cutaway of dark fertile agricultural soil behind clean glass, translucent glistening crystal-clear hydrogel pearls clinging directly to abundant white secondary plant roots, vibrant upright green seedling emerging above the soil horizon, natural soft studio daylight, 16:9 composition, NO text, NO logos, NO diagrams, NO watermarks.
```

### Frame 4 — Establecimiento Agrícola / Frutales con BioShield (Valle Chileno)
```text
Cinematic golden-hour agricultural photography in a Chilean central valley orchard, young thriving avocado and fruit trees planted on rich moist dark soil ridges with drip irrigation lines, warm sunlight filtering through green leaves, crisp natural colors, authentic documentary look, 4k photorealistic, NO text, NO logos, NO watermarks.
```

### Frame 5 — Vivero y Punto de Venta (Para Reel Distribuidores)
```text
Bright sunlit modern plant nursery and garden center interior aisle, lush hanging ferns, terracotta pots, thriving green houseplants on clean wooden and metal shelves, warm inviting natural daylight, shallow depth of field, authentic lifestyle photography, 4k photorealistic, NO text, NO logos, NO watermarks.
```

---

## 3. Etapa 1B: Prompts de Cámara para Google Flow (Veo 3.1 · Frames-to-Video)

Sube cada *Anchor Frame* a **Google Flow** usando *Frames-to-Video* con estos movimientos limpios (siempre **sin texto ni logos**):

1. **Clip Laboratorio 300× (`raw-lab-300x.mp4`)**:
   > `Slow-motion macro dolly-in camera movement as natural granules absorb crystal-clear water inside the glass beaker, smoothly expanding into translucent glistening hydrogel pearls with realistic water refraction and gentle light caustics, steady tripod look, natural warm daylight, no text, no graphics.`
2. **Clip Manos y Raíces (`raw-jardin-manos.mp4`)**:
   > `Gentle handheld close-up camera glide as gardener's hands place a lush basil root ball into dark moist potting soil and gently press earth around the roots, soft sunlit patio bokeh, warm organic documentary feel, 60fps smooth motion, no text, no overlays.`
3. **Clip Rizosfera Subterránea (`raw-rizosfera.mp4`)**:
   > `Smooth horizontal macro tracking shot across the underground soil cross-section, subtle shimmering light passing through translucent hydrogel pearls clinging to white root hairs while water droplets infiltrate gently into the dark soil, documentary nature film quality, no text.`
4. **Clip Valle Agrícola (`raw-agro-valle.mp4`)**:
   > `Slow cinematic drone push-in over lush green Chilean fruit orchard rows at golden hour, warm sunlight glistening on moist soil around young tree bases, natural gentle wind in leaves, documentary film color, no text.`

---

## 4. Etapa 2: Edición Final Programática en Remotion (`/video-studio`)

1. Descarga los clips limpios de Google Flow y guárdalos en `video-studio/public/raw-clips/`.
2. Abre el estudio visual interactivo de Remotion:
   ```powershell
   cd video-studio
   npm install
   npm run studio
   ```
3. Composiciones listas para previsualizar y renderizar a **60 FPS** con la estética exacta de `imagenes_referencias`:
   - `HeroMaster16x9` (`1920×1080`, 60 fps): Comercial corporativo/producto para Web y LinkedIn.
   - `ReelHydraTerra9x16` (`1080×1920`, 60 fps): Reel/TikTok Casa & Jardín con ondas `#58A646`/`#47A7D3`, píldora `hydraterra®` con hojas, insignias circulares vectoriales y packshot 250 g.
   - `ReelBioShield9x16` (`1080×1920`, 60 fps): Reel/TikTok Agro, Viveros y Distribuidores con banner dorado `#DDA83F`, tarjeta verde translúcida y packshot `BioShield 4 kg`.
4. Comandos de exportación MP4 60 FPS:
   ```powershell
   npm run render:hero
   npm run render:reel-hydraterra
   npm run render:reel-bioshield
   ```
