export interface SheetRect {
  readonly id: string;
  readonly top: number;
  readonly bottom: number;
}

const DEFAULT_ANCHOR_RATIO = 0.3;

export function pickActiveSheet(
  rects: readonly SheetRect[],
  viewportHeight: number,
  anchorRatio: number = DEFAULT_ANCHOR_RATIO,
): string | null {
  const first = rects[0];
  if (!first) return null;
  const anchor = viewportHeight * anchorRatio;
  const containing = rects.find((r) => r.top <= anchor && anchor < r.bottom);
  if (containing) return containing.id;
  const above = rects.filter((r) => r.top <= anchor);
  const last = above[above.length - 1];
  return last ? last.id : first.id;
}
