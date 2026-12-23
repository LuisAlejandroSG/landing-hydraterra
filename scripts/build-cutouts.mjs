import fs from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const RAW_DIR =
  process.env.CUTOUTS_RAW_DIR ||
  "C:/Users/Alumno/.gemini/antigravity-cli/brain/09b95a84-98df-4137-92d7-4405a0828224";
const OUT_DIR = path.resolve("public/media/cutouts");

/**
 * Remove chroma-magenta (#FF00FF) background via border-connected flood fill + magenta spill suppression.
 */
function removeMagentaChroma(data, width, height) {
  const total = width * height;
  const bgMask = new Uint8Array(total);
  const queue = new Int32Array(total);
  let head = 0;
  let tail = 0;

  const isMagentaBg = (idx) => {
    const o = idx * 4;
    const r = data[o];
    const g = data[o + 1];
    const b = data[o + 2];
    // High red & blue, low green
    return r > 155 && b > 155 && g < 135 && r + b - 2 * g > 140;
  };

  // Pure chroma-magenta (#FF00FF) never occurs in natural skin/clothing/kraft paper,
  // so mark all magenta pixels globally (including enclosed holes between arms/product).
  for (let idx = 0; idx < total; idx++) {
    if (isMagentaBg(idx)) {
      bgMask[idx] = 1;
    }
  }

  // Apply transparency and suppress magenta fringe on 2px boundary
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const idx = y * width + x;
      const o = idx * 4;
      if (bgMask[idx] === 1) {
        data[o + 3] = 0;
        continue;
      }

      // Check 2px neighborhood for background proximity
      let nearBg = 0;
      for (let dy = -2; dy <= 2; dy++) {
        const ny = y + dy;
        if (ny < 0 || ny >= height) continue;
        for (let dx = -2; dx <= 2; dx++) {
          const nx = x + dx;
          if (nx < 0 || nx >= width) continue;
          if (bgMask[ny * width + nx] === 1) nearBg++;
        }
      }

      if (nearBg > 0) {
        const r = data[o];
        const g = data[o + 1];
        const b = data[o + 2];
        const magentaExcess = Math.max(0, Math.min(r, b) - g);
        if (magentaExcess > 18) {
          // Despill magenta fringe toward neutral luminance
          const clampVal = Math.min(255, g + 16);
          data[o] = Math.min(r, clampVal + 12);
          data[o + 2] = Math.min(b, clampVal + 12);
          const alphaFactor = Math.max(0, 1 - magentaExcess / 160);
          data[o + 3] = Math.round(255 * alphaFactor);
        }
      }
    }
  }
}

/**
 * Remove studio white (#FFFFFF) background via border-connected BFS flood fill + soft edge anti-aliasing.
 * Preserves any interior white regions (labels, highlights) not connected to the outer background.
 */
function removeWhiteFloodFill(data, width, height, { topOnly = false } = {}) {
  const total = width * height;
  const bgMask = new Uint8Array(total);
  const queue = new Int32Array(total);
  let head = 0;
  let tail = 0;

  const isWhiteBg = (idx) => {
    const o = idx * 4;
    const r = data[o];
    const g = data[o + 1];
    const b = data[o + 2];
    const maxC = Math.max(r, g, b);
    const minC = Math.min(r, g, b);
    const lum = (r + g + b) / 3;
    // Allow studio white and very faint neutral floor shadow (>226 neutral)
    return lum > 228 && maxC - minC < 24;
  };

  const pushIfBg = (x, y) => {
    const idx = y * width + x;
    if (bgMask[idx] === 0 && isWhiteBg(idx)) {
      bgMask[idx] = 1;
      queue[tail++] = idx;
    }
  };

  for (let x = 0; x < width; x++) {
    pushIfBg(x, 0);
    if (!topOnly) pushIfBg(x, height - 1);
  }
  const maxSeedY = topOnly ? Math.floor(height * 0.65) : height;
  for (let y = 0; y < maxSeedY; y++) {
    pushIfBg(0, y);
    pushIfBg(width - 1, y);
  }

  while (head < tail) {
    const idx = queue[head++];
    const x = idx % width;
    const y = (idx / width) | 0;
    if (x > 0) pushIfBg(x - 1, y);
    if (x < width - 1) pushIfBg(x + 1, y);
    if (y > 0) pushIfBg(x, y - 1);
    if (y < height - 1) pushIfBg(x, y + 1);
  }

  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const idx = y * width + x;
      const o = idx * 4;
      if (bgMask[idx] === 1) {
        data[o + 3] = 0;
        continue;
      }

      // Soften 1-2px silhouette edge where anti-aliased against white
      let adjBg = 0;
      if (x > 0 && bgMask[idx - 1] === 1) adjBg++;
      if (x < width - 1 && bgMask[idx + 1] === 1) adjBg++;
      if (y > 0 && bgMask[idx - width] === 1) adjBg++;
      if (y < height - 1 && bgMask[idx + width] === 1) adjBg++;

      if (adjBg > 0) {
        const lum = (data[o] + data[o + 1] + data[o + 2]) / 3;
        if (lum > 195) {
          const alpha = Math.max(25, Math.min(240, Math.round(((245 - lum) / 55) * 255)));
          data[o + 3] = alpha;
        }
      }
    }
  }
}

/**
 * Find non-transparent bounding box to trim excess empty space cleanly.
 */
function getAlphaBounds(data, width, height, pad = 6) {
  let minX = width;
  let minY = height;
  let maxX = 0;
  let maxY = 0;
  let found = false;

  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      if (data[(y * width + x) * 4 + 3] > 12) {
        if (x < minX) minX = x;
        if (x > maxX) maxX = x;
        if (y < minY) minY = y;
        if (y > maxY) maxY = y;
        found = true;
      }
    }
  }

  if (!found) return { left: 0, top: 0, width, height };
  const left = Math.max(0, minX - pad);
  const top = Math.max(0, minY - pad);
  const right = Math.min(width - 1, maxX + pad);
  const bottom = Math.min(height - 1, maxY + pad);
  return {
    left,
    top,
    width: right - left + 1,
    height: bottom - top + 1,
  };
}

const JOBS = [
  {
    inFile: "raw_cientifico_1797214914591.jpg",
    outFile: "cutout-cientifico.webp",
    mode: "magenta",
    maxWidth: 760,
    trimBottomPad: 0,
  },
  {
    inFile: "raw_hojas_esquina_1797214925886.jpg",
    outFile: "cutout-hojas-esquina.webp",
    mode: "white",
    maxWidth: 640,
  },
  {
    inFile: "raw_franja_pasto_1797214939794.jpg",
    outFile: "grass-strip.webp",
    mode: "white-top",
    maxWidth: 1440,
    noHorizontalTrim: true,
  },
  {
    inFile: "raw_doypack_kit_1797214925562.jpg",
    outFile: "cutout-doypack-kit.webp",
    mode: "white",
    maxWidth: 760,
  },
  {
    inFile: "raw_bioshield_kit_1797214984169.jpg",
    outFile: "cutout-bioshield-kit.webp",
    mode: "white",
    maxWidth: 820,
  },
  {
    inFile: "raw_pala_sustrato_brote_1797214904260.jpg",
    outFile: "cutout-pala-sustrato-brote.webp",
    mode: "white",
    maxWidth: 740,
  },
  {
    inFile: "raw_planta_maceta_1797215029429.jpg",
    outFile: "cutout-planta-maceta.webp",
    mode: "white",
    maxWidth: 680,
  },
  {
    inFile: "raw_cuchara_granulos_esquina_1797214997145.jpg",
    outFile: "cutout-cuchara-granulos.webp",
    mode: "white",
    maxWidth: 680,
  },
  {
    inFile: "footer_bosque_chile_1797214945914.jpg",
    outFile: "footer-bosque-chile.webp",
    mode: "opaque",
    maxWidth: 1600,
  },
  // Batch 2 — New Nano Banana 3 Cutouts
  {
    inFile: "raw_mujer_doypack_1797263185176.jpg",
    outFile: "cutout-mujer-doypack.webp",
    mode: "magenta",
    maxWidth: 820,
    trimBottomPad: 0,
  },
  {
    inFile: "raw_manos_cepellon_1797263338672.jpg",
    outFile: "cutout-manos-cepellon.webp",
    mode: "white",
    maxWidth: 760,
  },
  {
    inFile: "raw_pino_doypack_1797263189682.jpg",
    outFile: "cutout-pino-doypack.webp",
    mode: "white",
    maxWidth: 780,
  },
  {
    inFile: "raw_albahaca_comparativa_1797263203289.jpg",
    outFile: "cutout-albahaca-comparativa.webp",
    mode: "white",
    maxWidth: 820,
  },
];

async function processJob(job) {
  const inputPath = path.join(RAW_DIR, job.inFile);
  try {
    await fs.access(inputPath);
  } catch {
    console.warn(`[SKIP] Missing raw file: ${inputPath}`);
    return;
  }

  const outPath = path.join(OUT_DIR, job.outFile);

  if (job.mode === "opaque") {
    await sharp(inputPath)
      .resize({ width: job.maxWidth, withoutEnlargement: true })
      .webp({ quality: 80 })
      .toFile(outPath);
    const stat = await fs.stat(outPath);
    console.log(`[OK] ${job.outFile} (${(stat.size / 1024).toFixed(1)} KB)`);
    return;
  }

  const { data, info } = await sharp(inputPath)
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });

  if (job.mode === "magenta") {
    removeMagentaChroma(data, info.width, info.height);
  } else if (job.mode === "white-top") {
    removeWhiteFloodFill(data, info.width, info.height, { topOnly: true });
  } else {
    removeWhiteFloodFill(data, info.width, info.height);
  }

  const bounds = getAlphaBounds(data, info.width, info.height, 4);
  const extractBox = job.noHorizontalTrim
    ? {
        left: 0,
        top: bounds.top,
        width: info.width,
        height: info.height - bounds.top,
      }
    : bounds.height > 0 && job.trimBottomPad === 0
    ? {
        left: bounds.left,
        top: bounds.top,
        width: bounds.width,
        height: Math.min(info.height - bounds.top, bounds.height),
      }
    : bounds;

  await sharp(data, {
    raw: { width: info.width, height: info.height, channels: 4 },
  })
    .extract(extractBox)
    .resize({ width: job.maxWidth, withoutEnlargement: true })
    .webp({ quality: 84, alphaQuality: 90 })
    .toFile(outPath);

  const stat = await fs.stat(outPath);
  console.log(`[OK] ${job.outFile} (${(stat.size / 1024).toFixed(1)} KB)`);
}

async function main() {
  await fs.mkdir(OUT_DIR, { recursive: true });
  for (const job of JOBS) {
    await processJob(job);
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
