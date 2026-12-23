#!/usr/bin/env node
/**
 * Andes GreenTech & HydraTerra — Incremental Automated Visual Content Pipeline
 *
 * Scans `visual-content-inbox/` (raw photos .RAF/.JPG/.JPEG/.PNG, videos .MP4/.MOV/.LRF,
 * and PDFs), generates web-optimized assets in `public/media/`, and merges them
 * incrementally with existing assets in `src/data/generatedMediaManifest.json`
 * so older batches removed from `visual-content-inbox/` remain available on the site.
 *
 * Usage:
 *   npm run media:build
 *   npm run media:build -- --force   (re-encode even if outputs exist)
 */

import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import sharp from "sharp";

const ROOT = process.cwd();
const INBOX_DIR = path.join(ROOT, "visual-content-inbox");
const OUT_ROOT = path.join(ROOT, "public", "media");
const OUT_PHOTOS = path.join(OUT_ROOT, "photos");
const OUT_THUMBS = path.join(OUT_ROOT, "thumbs");
const OUT_VIDEOS = path.join(OUT_ROOT, "videos");
const OUT_DOCS = path.join(OUT_ROOT, "docs");
const OUT_DOC_PREVIEWS = path.join(OUT_ROOT, "doc-previews");
const MANIFEST_PATH = path.join(ROOT, "src", "data", "generatedMediaManifest.json");

const FORCE = process.argv.includes("--force");

const FFMPEG_CANDIDATES = [
  path.join(
    ROOT,
    "video-studio",
    "node_modules",
    "@remotion",
    "compositor-win32-x64-msvc",
    "ffmpeg.exe"
  ),
  "ffmpeg",
];

const FFPROBE_CANDIDATES = [
  path.join(
    ROOT,
    "video-studio",
    "node_modules",
    "@remotion",
    "compositor-win32-x64-msvc",
    "ffprobe.exe"
  ),
  "ffprobe",
];

function findImageioFfmpeg() {
  try {
    const out = execFileSync(
      "python",
      ["-c", "import imageio_ffmpeg; print(imageio_ffmpeg.get_ffmpeg_exe())"],
      { encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] }
    ).trim();
    if (out && fs.existsSync(out)) return out;
  } catch {
    // ignore if python / imageio_ffmpeg is not installed
  }
  return null;
}

function findBinary(candidates, fallbackResolver) {
  for (const c of candidates) {
    if (c.includes(path.sep)) {
      if (fs.existsSync(c)) return c;
    } else {
      if (fallbackResolver) {
        const resolved = fallbackResolver();
        if (resolved) return resolved;
      }
      return c;
    }
  }
  return candidates[candidates.length - 1];
}

const FFMPEG = findBinary(FFMPEG_CANDIDATES, findImageioFfmpeg);
const FFPROBE = findBinary(FFPROBE_CANDIDATES);

for (const dir of [
  OUT_ROOT,
  OUT_PHOTOS,
  OUT_THUMBS,
  OUT_VIDEOS,
  OUT_DOCS,
  OUT_DOC_PREVIEWS,
]) {
  fs.mkdirSync(dir, { recursive: true });
}

function slugify(str) {
  return str
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function walkFiles(dir) {
  if (!fs.existsSync(dir)) return [];
  const results = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...walkFiles(full));
    } else {
      results.push(full);
    }
  }
  return results;
}

/**
 * Curated per-file skips:
 * - Burst duplicates from Fujifilm shoot (keeping the sharpest representative frame per scene)
 * - Exact cross-folder duplicates
 * - AI-watermarked ("Dola AI") or garbled-AI-text mockups & standalone QR PNGs
 */
const SKIP_BASENAMES = new Set([
  // Earlier batch skips
  "DSCF3298.RAF",
  "DSCF5256.RAF",
  "DSCF5257.RAF",
  "DSCF5238.RAF",
  "DSCF3231.RAF",
  "DSCF3324.RAF",
  "Poppins-Regular.ttf",

  // AI watermarked / garbled text drafts & raw QR utilities
  "Caja 24 Unidades.PNG",
  "Envase Doypack.PNG",
  "Envases Multiples Hydraterra.png",
  "DIY Hydraterra 4.png",
  "QR Carpeta Tecnica Hydraterra.png",
  "QR Contacto.png",
  "QR instagram.png",
  "QR web Andes Greentech.png",

  // Duplicate files inside Fotos Ensayos / Fotos
  "Ensayo Albahaca.jpg", // Exact byte duplicate of Ensayo Albahaca dia 21.jpg
  "Riego Albahaca al 50_.jpg", // Same scene as Ensayo Albahaca 50 riego.jpg
  "MasterPlant 1.jpeg", // Alternate angle of MasterPlant.jpeg
  "Germinación.png", // Germinación 2.png is cleaner and labeled
  "Raiz Haba 0,25_ 3.jpeg", // Keeping Control vs Dosis 3 pair
  "WhatsApp Image 2026-10-15 at 12.56.52 (1).jpeg", // Duplicate of Hydraterra junto a un Pino forestal.jpeg
  "WhatsApp Image 2026-10-15 at 12.56.54 (2).jpeg", // Duplicate of Hydraterra junto a un Pino forestal.jpeg

  // Burst duplicates in Fotos Udec (keeping best frame per setup + already-processed RAFs)
  "DSCF5157.jpg",
  "DSCF5158.jpg",
  "DSCF5160.jpg",
  "DSCF5162.jpg",
  "DSCF5164.jpg",
  "DSCF5166.jpg", // Already in manifest as manos-frutilla-gel
  "DSCF5168.jpg",
  "DSCF5169.jpg",
  "DSCF5171.jpg",
  "DSCF5174.jpg",
  "DSCF5176.jpg",
  "DSCF5177.jpg",
  "DSCF5179.jpg",
  "DSCF5180.jpg",
  "DSCF5181.jpg",
  "DSCF5183.jpg",
  "DSCF5187.jpg",
  "DSCF5191.jpg",
  "DSCF5199.jpg",
  "DSCF5202.jpg",
  "DSCF5203.jpg", // Already in manifest as lab-agitador-sintesis
  "DSCF5205.jpg",
  "DSCF5208.jpg",
  "DSCF5213.jpg",
  "DSCF5217.jpg",
  "DSCF5219.jpg", // Already in manifest as lab-investigacion-meson
  "DSCF5221.jpg",
  "DSCF5222.jpg", // Already in manifest as lab-cientifico-perfil
  "DSCF5223.jpg",
  "DSCF5227.jpg",
  "DSCF5229.jpg",
  "DSCF5233.jpg", // Already in manifest as lab-comparativa-seco-vs-gel
  "DSCF5236.jpg", // Already in manifest as lab-hidratacion-petri
  "DSCF5238.jpg",
  "DSCF5239.jpg",
  "DSCF5241.jpg",
  "DSCF5258.jpg", // Already in manifest as lab-cientifico-retrato
  "DSCF5259.jpg", // Already in manifest as lab-cientifico-sonrisa
  "DSCF5260.jpg",
  "DSCF5262.jpg",
]);

const SKIP_RELATIVE_SUBSTRINGS = [
  "SOBRE IMPRESIONES VIDEO CAMPAÑA\\06\\",
  "SOBRE IMPRESIONES VIDEO CAMPAÑA/06/",
  "Fotos Ensayos\\DSCF",
  "Fotos Ensayos/DSCF",
  "Fotos\\DSCF5242.jpg",
  "Fotos/DSCF5242.jpg",
  "Fotos Ensayos\\Plantador Forest.jpg",
  "Fotos Ensayos/Plantador Forest.jpg",
  "Fotos Ensayos\\Apresentacion Uso Gel CMPC.pdf",
  "Fotos Ensayos/Apresentacion Uso Gel CMPC.pdf",
  "Ficha Tecnica Hydraterra.pdf", // Already in public/docs/Ficha-Tecnica-HydraTerra.pdf
];

// Art-direction & semantic slug overrides by basename
const IMAGE_OVERRIDES = {
  // Batch 1
  "DSCF5258.jpg": { slug: "lab-cientifico-retrato", cropTopFraction: 0.18 },
  "DSCF5259.RAF": { slug: "lab-cientifico-sonrisa", cropTopFraction: 0.18 },
  "DSCF5222.jpg": { slug: "lab-cientifico-perfil" },
  "DSCF5236.jpg": { slug: "lab-hidratacion-petri" },
  "DSCF5165.RAF": { slug: "manos-plantula-vivero" },
  "DSCF5166.RAF": { slug: "manos-frutilla-gel" },
  "DSCF5203.RAF": { slug: "lab-agitador-sintesis" },
  "DSCF5219.RAF": { slug: "lab-investigacion-meson" },
  "DSCF5233.RAF": { slug: "lab-comparativa-seco-vs-gel" },
  "DSCF3229.RAF": { slug: "uso-cuchara-espolvoreo" },
  "DSCF3233.RAF": { slug: "uso-dosis-cucharadita" },
  "DSCF3239.RAF": { slug: "uso-granulos-sustrato" },
  "DSCF3245.RAF": { slug: "uso-mezcla-sustrato" },
  "DSCF3271.RAF": { slug: "uso-cenital-macetas" },
  "DSCF3283.RAF": { slug: "uso-maceta-terracota" },
  "DSCF3300.RAF": { slug: "uso-lifestyle-follaje" },
  "DSCF3322.RAF": { slug: "uso-doypack-250g-jardin" },
  "MOCKUP SACO HYDRATERRA.png": { slug: "empaque-mockup-saco-hydraterra" },
  "¿Para qué sirve_.png": { slug: "marketing-para-que-sirve" },
  "HT_PNG_SF_02.png": { slug: "logo-hydraterra-azul" },
  "cierre_02.1.png": { slug: "campana-salva-tus-plantas-monstera" },
  "cierre_01.png": { slug: "campana-salva-tus-plantas-celeste" },
  "Recurso 64.png": { slug: "campana-texto-retiene" },

  // Batch 2 — New Official 2 kg Packaging
  "Envase Hydraterra 2 Kg.png": {
    slug: "empaque-hydraterra-2kg",
    category: "empaques",
  },
  "Envase Bioshield.png": {
    slug: "empaque-bioshield-2kg",
    category: "empaques",
  },

  // Batch 2 — Agronomic Trials (Albahaca, Tomate, Habas, Hidrosiembra)
  "Con y Sin Hydraterra.jpeg": {
    slug: "ensayo-albahaca-con-vs-sin",
    category: "ensayos",
  },
  "Albahaca punto marchitez dia 21.jpg": {
    slug: "ensayo-albahaca-marchitez-dia-21",
    category: "ensayos",
  },
  "Ensayo Albahaca 2 dia 9.jpg": {
    slug: "ensayo-albahaca-persistencia-macetas",
    category: "ensayos",
  },
  "Ensayo Albahaca 50 riego.jpg": {
    slug: "ensayo-albahaca-50-menos-riego",
    category: "ensayos",
  },
  "Ensayo Albahaca dia 21.jpg": {
    slug: "ensayo-albahaca-seguimiento-27-dias",
    category: "ensayos",
  },
  "Con y Sin Ensayo Hidrosiembra.jpeg": {
    slug: "ensayo-hidrosiembra-con-vs-sin",
    category: "ensayos",
  },
  "Bandejas de tomate.png": {
    slug: "ensayo-bandejas-tomate-almacigo",
    category: "ensayos",
  },
  "Tomate Tamaño.png": {
    slug: "ensayo-raiz-tomate-longitud",
    category: "ensayos",
  },
  "Foto dia 28 Habas.jpg": {
    slug: "ensayo-habas-dia-28",
    category: "ensayos",
  },
  "Raiz Haba Control.jpeg": {
    slug: "ensayo-raiz-haba-control",
    category: "ensayos",
  },
  "Raiz Habas Dosis 3.jpeg": {
    slug: "ensayo-raiz-haba-hydraterra",
    category: "ensayos",
  },
  "Germinación 2.png": {
    slug: "ensayo-germinacion-fitotoxicidad",
    category: "ensayos",
  },
  "MasterPlant.jpeg": {
    slug: "ensayo-vivero-masterplant",
    category: "ensayos",
  },

  // Batch 2 — Forestry CMPC, Fruit Plantation & Commercial Greenhouse
  "Plantador Forest.jpg": {
    slug: "campo-plantador-mecanizado-forestal",
    category: "campo-forestal",
  },
  "Hydraterra junto a un Pino forestal.jpeg": {
    slug: "campo-hydraterra-pino-radiata",
    category: "campo-forestal",
  },
  "Aplicación en plantación.jpeg": {
    slug: "campo-aplicacion-hoyo-plantacion",
    category: "modo-de-uso",
  },
  "WhatsApp Image 2026-10-15 at 12.56.51.jpeg": {
    slug: "campo-operador-forestal-cmpc",
    category: "campo-forestal",
  },
  "WhatsApp Image 2026-10-15 at 12.56.52.jpeg": {
    slug: "campo-cabezal-plantador-trumao",
    category: "campo-forestal",
  },
  "WhatsApp Image 2026-10-15 at 12.56.54.jpeg": {
    slug: "vivero-invernadero-bandejas-industrial",
    category: "campo-forestal",
  },
  "WhatsApp Image 2026-10-15 at 12.56.54 (1).jpeg": {
    slug: "vivero-riego-tecnificado-plantines",
    category: "campo-forestal",
  },
  "WhatsApp Image 2026-10-15 at 12.56.54 (3).jpeg": {
    slug: "vivero-plantines-forestales-bandeja",
    category: "campo-forestal",
  },

  // Batch 2 — Curated New UdeC Laboratory & Seedling High-Res Shots
  "DSCF5170.jpg": {
    slug: "udec-manos-frutilla-flor-horizontal",
    category: "modo-de-uso",
  },
  "DSCF5185.jpg": {
    slug: "udec-manos-plantin-cepellon",
    category: "modo-de-uso",
  },
  "DSCF5189.jpg": {
    slug: "udec-cepellon-cenital-sustrato",
    category: "modo-de-uso",
  },
  "DSCF5197.jpg": {
    slug: "udec-balanza-analitica-polimero",
    category: "laboratorio",
  },
  "DSCF5201.jpg": {
    slug: "udec-investigadora-pesaje-analitico",
    category: "laboratorio",
  },
  "DSCF5206.jpg": {
    slug: "udec-cientifico-formulacion-reactor",
    category: "laboratorio",
  },
  "DSCF5210.jpg": {
    slug: "udec-incorporacion-biopolimero-vaso",
    category: "laboratorio",
  },
  "DSCF5214.jpg": {
    slug: "udec-control-viscosidad-agitador",
    category: "laboratorio",
  },
  "DSCF5225.jpg": {
    slug: "udec-vaso-hidrogel-300x",
    category: "laboratorio",
  },
  "DSCF5231.jpg": {
    slug: "udec-petri-granulos-secos",
    category: "laboratorio",
  },
  "DSCF5242.jpg": {
    slug: "udec-petri-hidrogel-hidratado",
    category: "laboratorio",
  },
  "DSCF5243.jpg": {
    slug: "udec-macro-matriz-hidratada",
    category: "laboratorio",
  },
  "DSCF5248.jpg": {
    slug: "udec-emulsion-prehidratada",
    category: "laboratorio",
  },
  "DSCF5261.jpg": {
    slug: "udec-retrato-laboratorio-horizontal",
    category: "laboratorio",
    cropTopFraction: 0.16,
  },
};

const VIDEO_OVERRIDES = {
  "HYDRATERRA PARA QUE SIRVE.mov": {
    slug: "reel-para-que-sirve",
    keepAudio: true,
    vf: "scale=720:-2",
    posterTime: "1.2",
  },
  "DJI_20260806161146_0069_D.LRF": {
    slug: "lab-pesaje-balanza",
    keepAudio: false,
    ss: "0.5",
    to: "14.0",
    vf: "scale=720:-2",
    posterTime: "2.0",
  },
  "DJI_20260806161423_0073_D.MP4": {
    slug: "lab-sintesis-agitacion",
    keepAudio: false,
    ss: "0.4",
    to: "9.2",
    vf: "scale=720:-2",
    fps: "30",
    posterTime: "2.5",
  },
  "DJI_20260806161927_0081_D.MP4": {
    slug: "lab-gel-hidratado",
    keepAudio: false,
    ss: "0.2",
    to: "5.4",
    vf: "scale=720:-2",
    fps: "30",
    posterTime: "1.5",
  },
  // Batch 2 Videos
  "AGT EtM.mp4": {
    slug: "video-corporativo-etm",
    category: "videos",
    keepAudio: true,
    vf: "scale=1280:-2",
    crf: "26",
    posterTime: "60.0",
  },
  "IMG_8673.MOV": {
    slug: "video-ensayo-bolsa-vivero",
    category: "videos",
    keepAudio: false,
    vf: "scale=720:-2",
    posterTime: "2.0",
  },
  // Batch 3 — Premio Avonni Official Documentary Video (Dr. Bruno Urbano Cantillana)
  "Video Avonni_Bruno Urbano V4.mp4": {
    slug: "video-avonni-bruno-urbano",
    category: "videos",
    keepAudio: true,
    vf: "scale=1280:-2",
    crf: "25",
    posterTime: "34.2",
  },
};

const PDF_OVERRIDES = {
  "PPT Agronomica.pdf": {
    slug: "ppt-agronomica-hydraterra",
    category: "documentos",
  },
  "Presentación Hydraterra Agronomía.pdf": {
    slug: "presentacion-hydraterra-agronomia",
    category: "documentos",
  },
  "Presentación Hydraterra Anexo ensayos.pdf": {
    slug: "presentacion-hydraterra-anexo-ensayos",
    category: "documentos",
  },
  "One Page Hydraterra.pdf": {
    slug: "one-page-hydraterra-2026",
    category: "marketing",
  },
  "Informe Tecnico HydraTerra.pdf": {
    slug: "informe-tecnico-hydraterra-udec",
    category: "documentos",
  },
  "Informe Hidrogel  CMPC.pdf": {
    slug: "informe-validacion-forestal-cmpc",
    category: "documentos",
  },
  "Hydraterra que es y como se usa.pdf": {
    slug: "guia-que-es-y-como-se-usa",
    category: "documentos",
  },
  "Flyer hydraterra .pdf": {
    slug: "flyer-comercial-hydraterra",
    category: "marketing",
  },
};

function inferCategory(relPath) {
  const upper = relPath.toUpperCase();
  if (upper.includes("ENSAYO")) return "ensayos";
  if (upper.includes("LABORATORIO") || upper.includes("UDEC") || upper.includes("DJI_"))
    return "laboratorio";
  if (upper.includes("MODO DE USO")) return "modo-de-uso";
  if (
    upper.includes("ETIQUETA") ||
    upper.includes("MOCKUP") ||
    upper.includes("SACO") ||
    upper.includes("ENVASE")
  )
    return "empaques";
  if (
    upper.includes("STOPPER") ||
    upper.includes("AFICHE") ||
    upper.includes("FLYER") ||
    upper.includes("ONE PAGE") ||
    upper.includes("SOBRE IMPRESIONES")
  )
    return "marketing";
  if (upper.includes("VIDEO") || upper.endsWith(".MP4") || upper.endsWith(".MOV"))
    return "videos";
  return "campo-forestal";
}

function extractRafJpeg(rafPath) {
  const buf = fs.readFileSync(rafPath);
  const magic = buf.subarray(0, 8).toString("ascii");
  if (magic !== "FUJIFILM") {
    throw new Error(`Not a valid Fujifilm RAF file: ${rafPath}`);
  }
  const jpgOffset = buf.readUInt32BE(84);
  const jpgLength = buf.readUInt32BE(88);
  return buf.subarray(jpgOffset, jpgOffset + jpgLength);
}

async function processImageFile(filePath, relPath) {
  const base = path.basename(filePath);
  const ext = path.extname(filePath).toLowerCase();
  const override = IMAGE_OVERRIDES[base] || {};
  const slug = override.slug || slugify(path.parse(base).name);
  const category = override.category || inferCategory(relPath);

  const outFull = path.join(OUT_PHOTOS, `${slug}.webp`);
  const outThumb = path.join(OUT_THUMBS, `${slug}.webp`);

  const needsBuild = FORCE || !fs.existsSync(outFull) || !fs.existsSync(outThumb);

  const input = ext === ".raf" ? extractRafJpeg(filePath) : filePath;

  if (needsBuild) {
    let pipeline = sharp(input).rotate();
    const meta = await pipeline.metadata();

    const swapped = meta.orientation && meta.orientation >= 5 && meta.orientation <= 8;
    const effW = swapped ? meta.height : meta.width;
    const effH = swapped ? meta.width : meta.height;

    if (override.cropTopFraction && effW && effH) {
      const top = Math.round(effH * override.cropTopFraction);
      const height = effH - top;
      const rotatedBuf = await sharp(input).rotate().toBuffer();
      pipeline = sharp(rotatedBuf).extract({ left: 0, top, width: effW, height });
    }

    await pipeline
      .clone()
      .resize({ width: 1920, height: 1920, fit: "inside", withoutEnlargement: true })
      .webp({ quality: 82, effort: 4 })
      .toFile(outFull);

    await pipeline
      .clone()
      .resize({ width: 640, height: 640, fit: "inside", withoutEnlargement: true })
      .webp({ quality: 76, effort: 4 })
      .toFile(outThumb);
  }

  const outMeta = await sharp(outFull).metadata();
  const stat = fs.statSync(outFull);

  return {
    id: slug,
    type: "photo",
    category,
    src: `/media/photos/${slug}.webp`,
    thumb: `/media/thumbs/${slug}.webp`,
    width: outMeta.width || 1200,
    height: outMeta.height || 800,
    orientation:
      (outMeta.height || 800) > (outMeta.width || 1200)
        ? "portrait"
        : (outMeta.width || 1200) === (outMeta.height || 800)
          ? "square"
          : "landscape",
    sizeKB: Math.round(stat.size / 1024),
    sourceFile: relPath.replace(/\\/g, "/"),
  };
}

function probeVideo(videoPath) {
  try {
    const raw = execFileSync(
      FFPROBE,
      [
        "-v",
        "error",
        "-select_streams",
        "v:0",
        "-show_entries",
        "stream=width,height:format=duration",
        "-of",
        "json",
        videoPath,
      ],
      { encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] }
    );
    const parsed = JSON.parse(raw);
    const stream = parsed.streams?.[0] || {};
    const duration = Number(parsed.format?.duration || 0);
    return {
      width: Number(stream.width || 1280),
      height: Number(stream.height || 720),
      duration: Math.round(duration * 10) / 10,
    };
  } catch {
    try {
      // Fallback: parse `ffmpeg -i` stderr when ffprobe is unavailable
      let stderr = "";
      try {
        execFileSync(FFMPEG, ["-i", videoPath], { encoding: "utf8", stdio: ["ignore", "pipe", "pipe"] });
      } catch (err) {
        stderr = String(err.stderr || "");
      }
      const dimMatch = stderr.match(/Video:.*?(\d{3,4})x(\d{3,4})/);
      const durMatch = stderr.match(/Duration:\s*(\d+):(\d+):(\d+(?:\.\d+)?)/);
      const width = dimMatch ? Number(dimMatch[1]) : 1280;
      const height = dimMatch ? Number(dimMatch[2]) : 720;
      const duration = durMatch
        ? Math.round((Number(durMatch[1]) * 3600 + Number(durMatch[2]) * 60 + Number(durMatch[3])) * 10) / 10
        : 10;
      return { width, height, duration };
    } catch {
      return { width: 1280, height: 720, duration: 10 };
    }
  }
}

async function processVideoFile(filePath, relPath) {
  const base = path.basename(filePath);
  const override = VIDEO_OVERRIDES[base] || {};
  const slug = override.slug || slugify(path.parse(base).name);
  const category = override.category || inferCategory(relPath);

  const outMp4 = path.join(OUT_VIDEOS, `${slug}.mp4`);
  const outPosterTmp = path.join(OUT_VIDEOS, `${slug}_poster_tmp.jpg`);
  const outPoster = path.join(OUT_THUMBS, `${slug}-poster.webp`);

  const needsBuild = FORCE || !fs.existsSync(outMp4) || !fs.existsSync(outPoster);

  if (needsBuild) {
    const args = ["-y", "-v", "error"];
    if (override.ss) args.push("-ss", override.ss);
    args.push("-i", filePath);
    if (override.to) args.push("-to", override.to);

    args.push(
      "-vf",
      override.vf || "scale=720:-2",
      ...(override.fps ? ["-r", override.fps] : []),
      "-c:v",
      "libx264",
      "-preset",
      "fast",
      "-crf",
      override.crf || "24",
      "-pix_fmt",
      "yuv420p",
      "-movflags",
      "+faststart"
    );

    if (override.keepAudio === false) {
      args.push("-an");
    } else {
      args.push("-c:a", "aac", "-b:a", "128k");
    }

    args.push(outMp4);
    console.log(`  [video] encoding ${slug}.mp4 ...`);
    execFileSync(FFMPEG, args, { stdio: "inherit" });

    execFileSync(
      FFMPEG,
      [
        "-y",
        "-v",
        "error",
        "-ss",
        override.posterTime || "1.0",
        "-i",
        outMp4,
        "-frames:v",
        "1",
        outPosterTmp,
      ],
      { stdio: "inherit" }
    );

    await sharp(outPosterTmp).webp({ quality: 80 }).toFile(outPoster);
    fs.rmSync(outPosterTmp, { force: true });
  }

  const info = probeVideo(outMp4);
  const stat = fs.statSync(outMp4);

  return {
    id: slug,
    type: "video",
    category,
    src: `/media/videos/${slug}.mp4`,
    poster: `/media/thumbs/${slug}-poster.webp`,
    thumb: `/media/thumbs/${slug}-poster.webp`,
    width: info.width,
    height: info.height,
    duration: info.duration,
    hasAudio: override.keepAudio !== false,
    orientation: info.height > info.width ? "portrait" : "landscape",
    sizeKB: Math.round(stat.size / 1024),
    sourceFile: relPath.replace(/\\/g, "/"),
  };
}

function naturalSortPages(files) {
  return files.sort((a, b) => {
    const na = Number(a.match(/-p(\d+)\./)?.[1] || 0);
    const nb = Number(b.match(/-p(\d+)\./)?.[1] || 0);
    return na - nb;
  });
}

/**
 * Render PDF pages via Windows WinRT Windows.Data.Pdf into WebP previews
 * and create lightweight web PDFs when source PDFs exceed 5 MB.
 */
async function processPdfList(pdfEntries) {
  if (!pdfEntries.length) return [];

  const tmpPngDir = path.join(OUT_ROOT, "_tmp_pdf_pngs");
  fs.mkdirSync(tmpPngDir, { recursive: true });

  const toRender = pdfEntries.filter((entry) => {
    const p1 = path.join(OUT_DOC_PREVIEWS, `${entry.slug}-p1.webp`);
    return FORCE || !fs.existsSync(p1);
  });

  if (toRender.length > 0) {
    const psList = toRender
      .map((e) => `@{ path="${e.absPath.replace(/"/g, '""')}"; slug="${e.slug}" }`)
      .join(",\n  ");

    const psScript = `
Add-Type -AssemblyName System.Runtime.WindowsRuntime
$null = [Windows.Storage.StorageFile, Windows.Storage, ContentType=WindowsRuntime]
$null = [Windows.Data.Pdf.PdfDocument, Windows.Data.Pdf, ContentType=WindowsRuntime]
$null = [Windows.Storage.Streams.InMemoryRandomAccessStream, Windows.Storage.Streams, ContentType=WindowsRuntime]

$asTaskGeneric = ([System.WindowsRuntimeSystemExtensions].GetMethods() | Where-Object { $_.Name -eq 'AsTask' -and $_.GetParameters().Count -eq 1 -and $_.GetParameters()[0].ParameterType.Name -eq 'IAsyncOperation\`1' })[0]
function Await($WinRtTask, $ResultType) {
  $asTask = $asTaskGeneric.MakeGenericMethod($ResultType)
  $netTask = $asTask.Invoke($null, @($WinRtTask))
  $netTask.Wait(-1) | Out-Null
  $netTask.Result
}
$asTaskAction = ([System.WindowsRuntimeSystemExtensions].GetMethods() | Where-Object { $_.Name -eq 'AsTask' -and $_.GetParameters().Count -eq 1 -and $_.GetParameters()[0].ParameterType.Name -eq 'IAsyncAction' })[0]
function AwaitAction($WinRtAction) {
  $netTask = $asTaskAction.Invoke($null, @($WinRtAction))
  $netTask.Wait(-1) | Out-Null
}

$outDir = "${tmpPngDir.replace(/"/g, '""')}"
$outFolder = Await ([Windows.Storage.StorageFolder]::GetFolderFromPathAsync($outDir)) ([Windows.Storage.StorageFolder])

$items = @(
  ${psList}
)

foreach ($item in $items) {
  $sf = Await ([Windows.Storage.StorageFile]::GetFileFromPathAsync($item.path)) ([Windows.Storage.StorageFile])
  $doc = Await ([Windows.Data.Pdf.PdfDocument]::LoadFromFileAsync($sf)) ([Windows.Data.Pdf.PdfDocument])
  Write-Output "$($item.slug)|$($doc.PageCount)"
  for ($i = 0; $i -lt $doc.PageCount; $i++) {
    $page = $doc.GetPage($i)
    $fname = "$($item.slug)-p$($i+1).png"
    $outFile = Await ($outFolder.CreateFileAsync($fname, [Windows.Storage.CreationCollisionOption]::ReplaceExisting)) ([Windows.Storage.StorageFile])
    $stream = Await ($outFile.OpenAsync([Windows.Storage.FileAccessMode]::ReadWrite)) ([Windows.Storage.Streams.IRandomAccessStream])
    $opts = New-Object Windows.Data.Pdf.PdfPageRenderOptions
    $opts.DestinationWidth = 1400
    AwaitAction ($page.RenderToStreamAsync($stream, $opts))
    $stream.Dispose()
    $page.Dispose()
  }
}
`;
    console.log(`  [pdf] rendering ${toRender.length} PDFs to crisp previews ...`);
    execFileSync("powershell", ["-NoProfile", "-Command", psScript], { stdio: "inherit" });
  }

  const results = [];

  for (const entry of pdfEntries) {
    const pngPages = naturalSortPages(
      fs
        .readdirSync(tmpPngDir)
        .filter((f) => f.startsWith(`${entry.slug}-p`) && f.endsWith(".png"))
    );

    for (const pngFile of pngPages) {
      const pageBase = path.parse(pngFile).name;
      const srcPng = path.join(tmpPngDir, pngFile);
      const outWebp = path.join(OUT_DOC_PREVIEWS, `${pageBase}.webp`);
      const outThumb = path.join(OUT_THUMBS, `${pageBase}.webp`);

      await sharp(srcPng)
        .resize({ width: 1400, withoutEnlargement: true })
        .webp({ quality: 84, effort: 4 })
        .toFile(outWebp);

      await sharp(srcPng)
        .resize({ width: 640, withoutEnlargement: true })
        .webp({ quality: 78, effort: 4 })
        .toFile(outThumb);
    }

    let downloadUrl = entry.existingPublicUrl || null;
    if (!downloadUrl) {
      const destPdf = path.join(OUT_DOCS, `${entry.slug}.pdf`);
      const srcSizeMB = fs.statSync(entry.absPath).size / (1024 * 1024);

      if (FORCE || !fs.existsSync(destPdf)) {
        if (srcSizeMB <= 5) {
          fs.copyFileSync(entry.absPath, destPdf);
        } else {
          const webpPages = naturalSortPages(
            fs
              .readdirSync(OUT_DOC_PREVIEWS)
              .filter((f) => f.startsWith(`${entry.slug}-p`) && f.endsWith(".webp"))
          ).map((f) => path.join(OUT_DOC_PREVIEWS, f));

          if (webpPages.length > 0) {
            const pyCode = `
import sys
from PIL import Image
imgs = [Image.open(p).convert("RGB") for p in sys.argv[2:]]
imgs[0].save(sys.argv[1], "PDF", resolution=150.0, quality=82, save_all=True, append_images=imgs[1:])
`;
            execFileSync("python", ["-c", pyCode, destPdf, ...webpPages], { stdio: "inherit" });
          }
        }
      }
      downloadUrl = `/media/docs/${entry.slug}.pdf`;
    }

    const webpPages = naturalSortPages(
      fs
        .readdirSync(OUT_DOC_PREVIEWS)
        .filter((f) => f.startsWith(`${entry.slug}-p`) && f.endsWith(".webp"))
    );

    if (webpPages.length > 0) {
      const firstPath = path.join(OUT_DOC_PREVIEWS, webpPages[0]);
      const meta = await sharp(firstPath).metadata();
      results.push({
        id: entry.slug,
        type: "pdf",
        category: entry.category,
        src: `/media/doc-previews/${webpPages[0]}`,
        thumb: `/media/thumbs/${path.parse(webpPages[0]).name}.webp`,
        pages: webpPages.map((f) => `/media/doc-previews/${f}`),
        downloadUrl,
        width: meta.width || 1000,
        height: meta.height || 1400,
        orientation: (meta.height || 1400) > (meta.width || 1000) ? "portrait" : "landscape",
        sizeKB: Math.round(
          fs.statSync(
            downloadUrl.startsWith("/media/")
              ? path.join(ROOT, "public", downloadUrl)
              : entry.absPath
          ).size / 1024
        ),
        sourceFile: entry.relPath.replace(/\\/g, "/"),
      });
    }
  }

  fs.rmSync(tmpPngDir, { recursive: true, force: true });
  return results;
}

/**
 * Extract clean rhizosphere diagram crop from PPT Agronomica Slide 4 if present.
 */
async function extractSlide4Diagram() {
  const slide4Path = path.join(OUT_DOC_PREVIEWS, "ppt-agronomica-hydraterra-p4.webp");
  if (!fs.existsSync(slide4Path)) return null;

  const outFull = path.join(OUT_PHOTOS, "diagrama-rizosfera-beneficios.webp");
  const outThumb = path.join(OUT_THUMBS, "diagrama-rizosfera-beneficios.webp");

  if (FORCE || !fs.existsSync(outFull)) {
    const meta = await sharp(slide4Path).metadata();
    const w = meta.width || 1400;
    const h = meta.height || 788;
    // Slide 4 diagram occupies x: 54.4%..96.1%, y: 18.0%..67.0%
    const left = Math.round(w * 0.544);
    const top = Math.round(h * 0.18);
    const width = Math.round(w * 0.417);
    const height = Math.round(h * 0.49);

    await sharp(slide4Path)
      .extract({ left, top, width, height })
      .webp({ quality: 88 })
      .toFile(outFull);

    await sharp(outFull)
      .resize({ width: 640, fit: "inside", withoutEnlargement: true })
      .webp({ quality: 80 })
      .toFile(outThumb);
  }

  const outMeta = await sharp(outFull).metadata();
  const stat = fs.statSync(outFull);
  return {
    id: "diagrama-rizosfera-beneficios",
    type: "photo",
    category: "marketing",
    src: "/media/photos/diagrama-rizosfera-beneficios.webp",
    thumb: "/media/thumbs/diagrama-rizosfera-beneficios.webp",
    width: outMeta.width || 584,
    height: outMeta.height || 386,
    orientation: "landscape",
    sizeKB: Math.round(stat.size / 1024),
    sourceFile: "0.- Mkting Hydraterra/PPT Agronomica.pdf#slide4",
  };
}

/**
 * Extract curated subtitle-free HD stills and short B-roll clips from the Avonni documentary video.
 */
async function extractAvonniDerivedAssets(avonniPath) {
  if (!avonniPath || !fs.existsSync(avonniPath)) return [];
  const results = [];

  const STILLS = [
    {
      slug: "avonni-bruno-urbano-lab",
      ss: "34.2",
      vf: "crop=1600:900:160:0",
      category: "laboratorio",
    },
    {
      slug: "avonni-equipo-udec",
      ss: "42.0",
      vf: "crop=1600:900:160:0",
      category: "laboratorio",
    },
    {
      slug: "avonni-granulos-manos",
      ss: "38.0",
      vf: "crop=1600:900:160:0",
      category: "modo-de-uso",
    },
    {
      slug: "avonni-gel-hidratado-macro",
      ss: "92.0",
      vf: "crop=1600:900:160:0",
      category: "laboratorio",
    },
    {
      slug: "avonni-oktoberinvestfest-2026",
      ss: "98.2",
      vf: "crop=1920:880:0:0",
      category: "marketing",
    },
    {
      slug: "avonni-maquinaria-cmpc",
      ss: "106.5",
      vf: "crop=1600:900:160:0",
      category: "campo-forestal",
    },
    {
      slug: "avonni-vivero-comercial",
      ss: "110.5",
      vf: "crop=1600:900:160:0",
      category: "campo-forestal",
    },
  ];

  for (const st of STILLS) {
    const outFull = path.join(OUT_PHOTOS, `${st.slug}.webp`);
    const outThumb = path.join(OUT_THUMBS, `${st.slug}.webp`);
    const tmpJpg = path.join(OUT_PHOTOS, `${st.slug}_tmp.jpg`);

    if (FORCE || !fs.existsSync(outFull) || !fs.existsSync(outThumb)) {
      console.log(`  [avonni-still] extracting ${st.slug}.webp ...`);
      execFileSync(
        FFMPEG,
        [
          "-y",
          "-v",
          "error",
          "-ss",
          st.ss,
          "-i",
          avonniPath,
          "-vf",
          st.vf,
          "-frames:v",
          "1",
          "-q:v",
          "2",
          tmpJpg,
        ],
        { stdio: "inherit" }
      );

      await sharp(tmpJpg)
        .resize({ width: 1600, withoutEnlargement: true })
        .webp({ quality: 84, effort: 4 })
        .toFile(outFull);

      await sharp(tmpJpg)
        .resize({ width: 640, withoutEnlargement: true })
        .webp({ quality: 78, effort: 4 })
        .toFile(outThumb);

      fs.rmSync(tmpJpg, { force: true });
    }

    const meta = await sharp(outFull).metadata();
    const stat = fs.statSync(outFull);
    results.push({
      id: st.slug,
      type: "photo",
      category: st.category,
      src: `/media/photos/${st.slug}.webp`,
      thumb: `/media/thumbs/${st.slug}.webp`,
      width: meta.width || 1600,
      height: meta.height || 900,
      orientation: "landscape",
      sizeKB: Math.round(stat.size / 1024),
      sourceFile: `Video Avonni_Bruno Urbano V4.mp4@${st.ss}s`,
    });
  }

  const CLIPS = [
    {
      slug: "clip-avonni-hidrogel-macro",
      ss: "88.5",
      duration: "7.0",
      vf: "crop=1600:900:160:0,scale=960:-2",
      posterTime: "3.5",
      category: "videos",
    },
    {
      slug: "clip-avonni-campo-cmpc",
      ss: "104.5",
      duration: "9.5",
      vf: "crop=1600:900:160:0,scale=960:-2",
      posterTime: "2.0",
      category: "videos",
    },
  ];

  for (const clip of CLIPS) {
    const outMp4 = path.join(OUT_VIDEOS, `${clip.slug}.mp4`);
    const outPosterTmp = path.join(OUT_VIDEOS, `${clip.slug}_poster_tmp.jpg`);
    const outPoster = path.join(OUT_THUMBS, `${clip.slug}-poster.webp`);

    if (FORCE || !fs.existsSync(outMp4) || !fs.existsSync(outPoster)) {
      console.log(`  [avonni-clip] encoding ${clip.slug}.mp4 ...`);
      execFileSync(
        FFMPEG,
        [
          "-y",
          "-v",
          "error",
          "-ss",
          clip.ss,
          "-i",
          avonniPath,
          "-t",
          clip.duration,
          "-vf",
          clip.vf,
          "-c:v",
          "libx264",
          "-preset",
          "fast",
          "-crf",
          "25",
          "-pix_fmt",
          "yuv420p",
          "-movflags",
          "+faststart",
          "-an",
          outMp4,
        ],
        { stdio: "inherit" }
      );

      execFileSync(
        FFMPEG,
        [
          "-y",
          "-v",
          "error",
          "-ss",
          clip.posterTime,
          "-i",
          outMp4,
          "-frames:v",
          "1",
          outPosterTmp,
        ],
        { stdio: "inherit" }
      );

      await sharp(outPosterTmp).webp({ quality: 80 }).toFile(outPoster);
      fs.rmSync(outPosterTmp, { force: true });
    }

    const info = probeVideo(outMp4);
    const stat = fs.statSync(outMp4);
    results.push({
      id: clip.slug,
      type: "video",
      category: clip.category,
      src: `/media/videos/${clip.slug}.mp4`,
      poster: `/media/thumbs/${clip.slug}-poster.webp`,
      thumb: `/media/thumbs/${clip.slug}-poster.webp`,
      width: info.width,
      height: info.height,
      duration: info.duration,
      hasAudio: false,
      orientation: "landscape",
      sizeKB: Math.round(stat.size / 1024),
      sourceFile: `Video Avonni_Bruno Urbano V4.mp4@${clip.ss}s`,
    });
  }

  return results;
}

function loadExistingManifestItems() {
  if (!fs.existsSync(MANIFEST_PATH)) return [];
  try {
    const raw = JSON.parse(fs.readFileSync(MANIFEST_PATH, "utf8"));
    const existing = Array.isArray(raw.items) ? raw.items : [];
    return existing.filter((item) => {
      if (!item?.src) return false;
      const diskPath = path.join(ROOT, "public", item.src);
      return fs.existsSync(diskPath);
    });
  } catch {
    return [];
  }
}

async function main() {
  console.log("=== Andes GreenTech Incremental Visual Content Pipeline ===");
  if (!fs.existsSync(INBOX_DIR)) {
    console.error(`Inbox directory not found: ${INBOX_DIR}`);
    process.exit(1);
  }

  const previousItems = loadExistingManifestItems();
  console.log(`Loaded ${previousItems.length} existing optimized items from manifest.`);

  const allFiles = walkFiles(INBOX_DIR);
  console.log(`Found ${allFiles.length} raw files in visual-content-inbox/`);

  const newItems = [];
  const pdfQueue = [];

  for (const absPath of allFiles) {
    const relPath = path.relative(INBOX_DIR, absPath);
    const base = path.basename(absPath);
    const ext = path.extname(absPath).toLowerCase();

    if (SKIP_BASENAMES.has(base)) continue;
    if (SKIP_RELATIVE_SUBSTRINGS.some((s) => relPath.includes(s))) continue;

    if ([".raf", ".jpg", ".jpeg", ".png", ".webp"].includes(ext)) {
      console.log(`  [image] ${relPath}`);
      newItems.push(await processImageFile(absPath, relPath));
    } else if ([".mp4", ".mov", ".lrf", ".webm"].includes(ext)) {
      console.log(`  [video] ${relPath}`);
      newItems.push(await processVideoFile(absPath, relPath));
    } else if (ext === ".pdf") {
      const pdfOverride = PDF_OVERRIDES[base] || {};
      const slug = pdfOverride.slug || slugify(path.parse(base).name);
      pdfQueue.push({
        absPath,
        relPath,
        slug,
        category: pdfOverride.category || inferCategory(relPath),
      });
    }
  }

  const existingPublicDocs = [
    {
      absPath: path.join(ROOT, "public", "images", "HYDRATERRA-AFICHE.pdf"),
      relPath: "public/images/HYDRATERRA-AFICHE.pdf",
      slug: "one-pager-hydraterra-afiche",
      category: "marketing",
      existingPublicUrl: "/images/HYDRATERRA-AFICHE.pdf",
    },
    {
      absPath: path.join(ROOT, "public", "docs", "Ficha-Tecnica-HydraTerra.pdf"),
      relPath: "public/docs/Ficha-Tecnica-HydraTerra.pdf",
      slug: "ficha-tecnica-hydraterra",
      category: "documentos",
      existingPublicUrl: "/docs/Ficha-Tecnica-HydraTerra.pdf",
    },
    {
      absPath: path.join(ROOT, "public", "docs", "Ficha-Tecnica-BioShield.pdf"),
      relPath: "public/docs/Ficha-Tecnica-BioShield.pdf",
      slug: "ficha-tecnica-bioshield",
      category: "documentos",
      existingPublicUrl: "/docs/Ficha-Tecnica-BioShield.pdf",
    },
  ].filter((d) => fs.existsSync(d.absPath));

  const pdfItems = await processPdfList([...pdfQueue, ...existingPublicDocs]);
  newItems.push(...pdfItems);

  const slide4Diag = await extractSlide4Diagram();
  if (slide4Diag) newItems.push(slide4Diag);

  const avonniPath = path.join(INBOX_DIR, "Video Avonni_Bruno Urbano V4.mp4");
  if (fs.existsSync(avonniPath)) {
    const derivedAvonni = await extractAvonniDerivedAssets(avonniPath);
    newItems.push(...derivedAvonni);
  }

  // Merge: keep previous items FIRST (or update in-place if same ID), then append brand-new items
  const newById = new Map(newItems.map((i) => [i.id, i]));
  const merged = [];
  const seen = new Set();

  for (const prev of previousItems) {
    if (newById.has(prev.id)) {
      merged.push(newById.get(prev.id));
    } else {
      merged.push(prev);
    }
    seen.add(prev.id);
  }

  for (const item of newItems) {
    if (!seen.has(item.id)) {
      merged.push(item);
      seen.add(item.id);
    }
  }

  const manifest = {
    generatedAt: new Date().toISOString(),
    totalItems: merged.length,
    items: merged,
  };

  fs.writeFileSync(MANIFEST_PATH, JSON.stringify(manifest, null, 2), "utf8");
  const totalKB = merged.reduce((acc, i) => acc + (i.sizeKB || 0), 0);
  console.log(
    `\nDone! Manifest now holds ${merged.length} optimized web assets (${(totalKB / 1024).toFixed(2)} MB total) -> ${path.relative(ROOT, MANIFEST_PATH)}`
  );
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
