/**
 * Canvas drawing primitives for the statistics labs: labels, meters, panels,
 * wrapped text, plots, polygons and the keyboard pointer. Everything works in
 * the SimCanvas logical coordinate space. All text funnels through label() or
 * wrapText(), which translate via the exact-match lab dictionary (see
 * labStrings.ts) — dynamic strings pass through. Labels take an optional
 * `maxW`: German runs longer than English, so a label that would overflow its
 * box is shrunk to fit instead of spilling out of it.
 */

import { tl } from "@/sigma/lib/labStrings";

export const COL = {
  accent: "#f97316",
  amber: "#f6b26b",
  good: "#47c26b",
  bad: "#f26d6d",
  violet: "#c792ea",
  sky: "#4cc9f0",
  muted: "#8fa0b3",
  text: "#dde6f0",
  line: "#33445e",
  /* backgrounds and cell fills */
  space: "#070b14",
  cell: "#101825",
  cellLit: "#1b2638",
  sun: "#ffd166",
  /* series colours that stay apart for colour-blind readers */
  s1: "#4cc9f0",
  s2: "#f6b26b",
  s3: "#c792ea",
  s4: "#f26d6d",
  s5: "#4ade80",
  s6: "#e6ecf3",
};

type Ctx = CanvasRenderingContext2D;

const FONT = (size: number, bold = false, mono = false) =>
  mono ? `${bold ? "bold " : ""}${size}px Consolas, monospace` : `${bold ? "bold " : ""}${size}px 'Segoe UI', sans-serif`;

export function label(
  ctx: Ctx,
  text: string,
  x: number,
  y: number,
  opts: { color?: string; size?: number; bold?: boolean; align?: CanvasTextAlign; mono?: boolean; maxW?: number } = {}
) {
  const s = tl(text);
  let size = opts.size ?? 13;
  ctx.font = FONT(size, opts.bold, opts.mono);
  if (opts.maxW) {
    while (size > 9 && ctx.measureText(s).width > opts.maxW) {
      size -= 0.5;
      ctx.font = FONT(size, opts.bold, opts.mono);
    }
  }
  ctx.fillStyle = opts.color ?? COL.text;
  ctx.textAlign = opts.align ?? "center";
  ctx.textBaseline = "middle";
  ctx.fillText(s, x, y);
}

export function dot(ctx: Ctx, x: number, y: number, r: number, color: string) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
}

export function ring(ctx: Ctx, x: number, y: number, r: number, color: string, width = 1.5) {
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.stroke();
}

export function wire(ctx: Ctx, pts: Array<[number, number]>, color = COL.muted, width = 2) {
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.lineJoin = "round";
  ctx.beginPath();
  pts.forEach(([x, y], i) => (i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y)));
  ctx.stroke();
}

/** Filled polygon, optionally outlined. */
export function poly(ctx: Ctx, pts: Array<[number, number]>, fill: string, stroke?: string, width = 1) {
  if (pts.length < 3) return;
  ctx.fillStyle = fill;
  ctx.beginPath();
  pts.forEach(([x, y], i) => (i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y)));
  ctx.closePath();
  ctx.fill();
  if (stroke) {
    ctx.strokeStyle = stroke;
    ctx.lineWidth = width;
    ctx.stroke();
  }
}

export function arrow(
  ctx: Ctx,
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  color = COL.accent,
  width = 2,
  head = 8
) {
  const ang = Math.atan2(y2 - y1, x2 - x1);
  ctx.strokeStyle = color;
  ctx.fillStyle = color;
  ctx.lineWidth = width;
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(x2, y2);
  ctx.lineTo(x2 - head * Math.cos(ang - 0.45), y2 - head * Math.sin(ang - 0.45));
  ctx.lineTo(x2 - head * Math.cos(ang + 0.45), y2 - head * Math.sin(ang + 0.45));
  ctx.closePath();
  ctx.fill();
}

export function glow(ctx: Ctx, x: number, y: number, r: number, color: string, alpha: number) {
  if (alpha <= 0) return;
  const g = ctx.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, color);
  g.addColorStop(1, "rgba(0,0,0,0)");
  ctx.save();
  ctx.globalAlpha = Math.min(1, alpha);
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

/** Small digital meter box drawn on the canvas. Title and value shrink to fit. */
export function meter(
  ctx: Ctx,
  x: number,
  y: number,
  w: number,
  title: string,
  value: string,
  color = COL.accent
) {
  const h = 46;
  ctx.fillStyle = "#101825";
  ctx.strokeStyle = "#33445e";
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, 6);
  ctx.fill();
  ctx.stroke();
  label(ctx, title, x + w / 2, y + 13, { color: COL.muted, size: 12, maxW: w - 10 });
  label(ctx, value, x + w / 2, y + 31, { color, size: 15, bold: true, mono: true, maxW: w - 10 });
}

/** Flat panel with border — background for sub-diagrams. */
export function panel(ctx: Ctx, x: number, y: number, w: number, h: number, fill = "#0b1119") {
  ctx.fillStyle = fill;
  ctx.strokeStyle = "#243144";
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, 8);
  ctx.fill();
  ctx.stroke();
}

/** Horizontal bar gauge with a label — for progress/amount readouts on canvas. */
export function barGauge(
  ctx: Ctx,
  x: number,
  y: number,
  w: number,
  h: number,
  frac: number,
  color: string,
  text?: string
) {
  ctx.fillStyle = "#101825";
  ctx.strokeStyle = "#33445e";
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, 4);
  ctx.fill();
  ctx.stroke();
  const f = Math.max(0, Math.min(1, frac));
  if (f > 0) {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.roundRect(x + 1.5, y + 1.5, (w - 3) * f, h - 3, 3);
    ctx.fill();
  }
  if (text) label(ctx, text, x + w / 2, y + h / 2 + 1, { size: 12, color: COL.text, bold: true, maxW: w - 6 });
}

/**
 * Text wrapped to `maxW`, translated as a whole first (so the dictionary key
 * is the full sentence), then broken on spaces. Returns the y after the last
 * line, so callers can stack paragraphs.
 */
export function wrapText(
  ctx: Ctx,
  text: string,
  x: number,
  y: number,
  maxW: number,
  lineH: number,
  opts: { color?: string; size?: number; bold?: boolean; align?: CanvasTextAlign } = {}
): number {
  const size = opts.size ?? 13;
  ctx.fillStyle = opts.color ?? COL.text;
  ctx.font = FONT(size, opts.bold);
  ctx.textAlign = opts.align ?? "left";
  ctx.textBaseline = "middle";
  const words = tl(text).split(" ");
  let line = "";
  let yy = y;
  for (const w of words) {
    const probe = line ? `${line} ${w}` : w;
    if (ctx.measureText(probe).width > maxW && line) {
      ctx.fillText(line, x, yy);
      yy += lineH;
      line = w;
    } else {
      line = probe;
    }
  }
  if (line) {
    ctx.fillText(line, x, yy);
    yy += lineH;
  }
  return yy;
}

/**
 * The pointer's position on the canvas — drawn so keyboard users can see the
 * virtual pointer that arrow keys steer (mouse users see it under the cursor).
 */
export function pointer(ctx: Ctx, x: number, y: number, held: boolean) {
  ctx.save();
  ctx.strokeStyle = held ? COL.amber : "rgba(221,230,240,0.55)";
  ctx.lineWidth = held ? 2.5 : 1.5;
  ctx.beginPath();
  ctx.arc(x, y, held ? 9 : 7, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(x - 12, y);
  ctx.lineTo(x - 4, y);
  ctx.moveTo(x + 4, y);
  ctx.lineTo(x + 12, y);
  ctx.moveTo(x, y - 12);
  ctx.lineTo(x, y - 4);
  ctx.moveTo(x, y + 4);
  ctx.lineTo(x, y + 12);
  ctx.stroke();
  ctx.restore();
}

/** Axes for a plot: baseline, left edge, optional captions. */
export function axes(ctx: Ctx, x: number, y: number, w: number, h: number, xCaption?: string, yCaption?: string, yOffset = 40) {
  wire(ctx, [[x, y], [x, y + h], [x + w, y + h]], COL.line, 1.5);
  if (xCaption) label(ctx, xCaption, x + w / 2, y + h + 30, { size: 12, color: COL.muted, maxW: w });
  if (yCaption) {
    ctx.save();
    ctx.translate(x - yOffset, y + h / 2);
    ctx.rotate(-Math.PI / 2);
    label(ctx, yCaption, 0, 0, { size: 12, color: COL.muted, maxW: h });
    ctx.restore();
  }
}

/** A polyline through (x, y) points with an optional soft fill below it. */
export function curve(ctx: Ctx, pts: Array<[number, number]>, color: string, width = 2.5, fillTo?: number) {
  if (pts.length < 2) return;
  if (fillTo !== undefined) {
    ctx.save();
    ctx.globalAlpha = 0.12;
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(pts[0][0], fillTo);
    for (const [px, py] of pts) ctx.lineTo(px, py);
    ctx.lineTo(pts[pts.length - 1][0], fillTo);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }
  wire(ctx, pts, color, width);
}

/**
 * A labelled box: the cell of an array, a memory word, a card. `fill` and
 * `stroke` default to an unlit cell; text shrinks to fit the box.
 */
export function cell(
  ctx: Ctx,
  x: number,
  y: number,
  w: number,
  h: number,
  text: string,
  opts: { fill?: string; stroke?: string; color?: string; size?: number; bold?: boolean; mono?: boolean; width?: number } = {}
) {
  ctx.fillStyle = opts.fill ?? COL.cell;
  ctx.strokeStyle = opts.stroke ?? COL.line;
  ctx.lineWidth = opts.width ?? 1.5;
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, 5);
  ctx.fill();
  ctx.stroke();
  if (text) label(ctx, text, x + w / 2, y + h / 2 + 1, { size: opts.size ?? 14, color: opts.color ?? COL.text, bold: opts.bold, mono: opts.mono ?? true, maxW: w - 6 });
}

/** A colour with an alpha, from a #rrggbb value. */
export function alpha(hexColor: string, a: number): string {
  const v = parseInt(hexColor.slice(1), 16);
  return `rgba(${v >> 16},${(v >> 8) & 255},${v & 255},${a})`;
}

/** Dashed line helper. */
export function dashed(ctx: Ctx, pts: Array<[number, number]>, color: string, width = 1.5, dash: number[] = [5, 5]) {
  ctx.save();
  ctx.setLineDash(dash);
  wire(ctx, pts, color, width);
  ctx.restore();
}
