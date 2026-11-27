export const PX_PER_MM = 4;

export function pxToMm(px: number): number {
  return Math.round((px / PX_PER_MM) * 10) / 10;
}

function pad(px: number): string {
  const safe = Number.isFinite(px) ? Math.max(0, px) : 0;
  const [int = "0", frac = "0"] = pxToMm(safe).toFixed(1).split(".");
  return `${int.padStart(3, "0")}.${frac}`;
}

export function formatCoord(xPx: number, yPx: number): string {
  return `X ${pad(xPx)}  Y ${pad(yPx)} mm`;
}
