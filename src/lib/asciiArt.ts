const RAMP = " .:-=+*#%@";

// Rough bust/silhouette placeholder to occupy the pfp slot until a real
// photo is run through scripts/image-to-ascii.mjs.
export function generatePortraitPlaceholder(cols = 60, rows = 30): string {
  const lines: string[] = [];
  const aspect = 2.05;

  for (let row = 0; row < rows; row++) {
    let line = "";
    const y = (row / (rows - 1)) * 2 - 1;
    for (let col = 0; col < cols; col++) {
      const x = ((col / (cols - 1)) * 2 - 1) * aspect;

      // head: circle in upper-middle; shoulders: wide ellipse at the bottom
      const headDist = Math.sqrt(x * x + (y + 0.35) * (y + 0.35) * 2.6);
      const shoulderY = Math.max(0, y - 0.15);
      const shoulderDist = Math.sqrt((x * x) / 3.2 + shoulderY * shoulderY * 6);

      const inHead = headDist < 0.62;
      const inShoulders = y > 0.05 && shoulderDist < 0.9;

      let value = 0;
      if (inHead || inShoulders) {
        const edge = inHead ? 0.62 - headDist : 0.9 - shoulderDist;
        value = Math.min(1, edge * 3.2);
      }

      const idx = Math.round(value * (RAMP.length - 1));
      line += RAMP[idx];
    }
    lines.push(line.replace(/\s+$/, ""));
  }
  return lines.join("\n");
}
