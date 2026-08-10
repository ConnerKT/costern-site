// Converts an image into an ASCII-art text block for the hero pfp slot.
// Tuned for manga/line-art style images (halftone screentone shading +
// crisp black linework) rather than photographs — a plain blur+luminance
// pass turns halftone dot patterns into mush and loses the linework
// entirely. Instead:
//
//   1. median-filter descreen: kills the halftone dot pattern while
//      preserving line-art edges (median filters reject small dot-noise
//      as outliers without smearing real edges the way gaussian blur does).
//   2. a contrast curve pulls a bold silhouette out of the descreened image.
//
// Resolution matters a lot here — too few rows and the face collapses into
// an unrecognizable blob. Default is 140 cols (~77 rows after aspect
// correction), which is enough to keep eyes/nose/jaw legible.
//
// If the source image has distracting background elements (other figures,
// halftone clouds) that compete with the actual subject, crop them out
// first with --crop=left,top,width,height.
//
// Usage:
//   node scripts/image-to-ascii.mjs <image-path> [cols] [--crop=l,t,w,h]
//
// Writes the result to src/data/pfp-ascii.txt, which Hero.tsx imports directly.

import sharp from "sharp";
import { writeFile } from "node:fs/promises";
import path from "node:path";

const RAMP = " .:-=+*#%@";
const ASPECT = 2.05; // monospace chars are taller than wide, so compensate rows

async function main() {
  const args = process.argv.slice(2);
  const inputPath = args[0];
  const cropArg = args.find((a) => a.startsWith("--crop="));
  const colsArg = args.find((a) => !a.startsWith("--") && a !== inputPath);

  if (!inputPath) {
    console.error(
      "Usage: node scripts/image-to-ascii.mjs <image-path> [cols] [--crop=left,top,width,height]"
    );
    process.exit(1);
  }

  const cols = colsArg ? parseInt(colsArg, 10) : 140;
  const crop = cropArg
    ? (() => {
        const [left, top, width, height] = cropArg.replace("--crop=", "").split(",").map(Number);
        return { left, top, width, height };
      })()
    : null;

  const meta = await sharp(inputPath).metadata();
  const imgAspect = crop
    ? crop.width / crop.height
    : meta.width && meta.height
      ? meta.width / meta.height
      : 4 / 3;
  const rows = Math.round(cols / ASPECT / imgAspect);

  let pipeline = sharp(inputPath);
  if (crop) pipeline = pipeline.extract(crop);

  const buf = await pipeline
    .median(5) // descreen — smooths the halftone dot pattern without erasing linework
    .resize(cols, rows, { fit: "fill" })
    .grayscale()
    .normalize()
    .linear(1.6, -70) // contrast curve to pull the silhouette out of the descreened shading
    .raw()
    .toBuffer();

  const lines = [];
  for (let y = 0; y < rows; y++) {
    let line = "";
    for (let x = 0; x < cols; x++) {
      const i = y * cols + x;
      const density = 1 - buf[i] / 255;
      const idx = Math.round(Math.min(1, Math.max(0, density)) * (RAMP.length - 1));
      line += RAMP[idx];
    }
    lines.push(line.replace(/\s+$/, ""));
  }

  const out = lines.join("\n");
  const outPath = path.join(process.cwd(), "src/data/pfp-ascii.txt");
  await writeFile(outPath, out, "utf-8");
  console.log(`wrote ${cols}x${rows} ascii art to ${outPath}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
