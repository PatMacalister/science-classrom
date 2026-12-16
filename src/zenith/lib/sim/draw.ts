/**
 * Canvas drawing primitives for the exhibit labs: labels, meters, panels,
 * wrapped text, plots, polygons and the keyboard pointer. Everything works in
 * the SimCanvas logical coordinate space. All text funnels through label() or
 * wrapText(), which translate via the exact-match lab dictionary (see
 * labStrings.ts) — dynamic strings pass through. Labels take an optional
 * `maxW`: German runs longer than English, so a label that would overflow its
 * box is shrunk to fit instead of spilling out of it.
 */

import { tl } from "@/zenith/lib/labStrings";

export const COL = {
  accent: "#7c93ff",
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

/* ---------------------------------------------------------------------
 * The phone layout. On a narrow screen a lab's 900 × 440 drawing is not
 * shown scaled down: LabCanvas (labs/common.tsx) draws it region by region
 * onto a canvas as wide as the screen, each region stretched or squeezed to
 * that width (see Region there). While a region is being drawn, `NV` holds
 * its mapping, and the primitives below keep what must not be distorted at
 * its own size: text is drawn upright at its size in CSS pixels (never under
 * `floor`), wrapped and kept inside the canvas; dots stay round; lines keep
 * one width. On a desktop `NV` is null and every primitive draws exactly as
 * it always did.
 * --------------------------------------------------------------------- */

export interface NarrowView {
  /** Canvas pixels per design pixel, across and down, in the region being drawn. */
  sx: number;
  sy: number;
  /** Size factor for dots, markers and line widths. */
  u: number;
  /** Width of the canvas, and the band of it this region fills (its content, and with its legend). */
  W: number;
  top: number;
  bottom: number;
  panelBottom: number;
  /** Smallest text size, in canvas pixels. */
  floor: number;
  /** Legends of this region are collected here and laid out under it; null: not shown in this region. */
  legends: Array<[string, string]> | null;
}

let NV: NarrowView | null = null;

/** Set by LabCanvas around each region it draws; null on a desktop. */
export function setNarrow(v: NarrowView | null) {
  NV = v;
}

/** The phone layout of the region being drawn, or null on a desktop. */
export function narrow(): NarrowView | null {
  return NV;
}

/** Text keeps this far from the left and right edge of the phone canvas. */
const EDGE = 8;

/** Bitmap pixels per canvas pixel. */
const dprOf = (ctx: Ctx, nv: NarrowView) => ctx.canvas.width / nv.W;

/** Stroke the current path with a line of one width, whatever the region's stretch. */
export function strokeEven(ctx: Ctx) {
  if (!NV) {
    ctx.stroke();
    return;
  }
  const w = ctx.lineWidth;
  ctx.save();
  ctx.scale(1 / NV.sx, 1 / NV.sy);
  ctx.lineWidth = Math.max(1, w * Math.max(0.8, NV.u));
  ctx.stroke();
  ctx.restore();
}

/** Run `fn` with the origin at (x, y) in a space that is not distorted (and scaled by `u` on a phone). */
export function upright(ctx: Ctx, x: number, y: number, fn: () => void) {
  ctx.save();
  ctx.translate(x, y);
  if (NV) ctx.scale(NV.u / NV.sx, NV.u / NV.sy);
  fn();
  ctx.restore();
}

function breakLines(ctx: Ctx, s: string, room: number): string[] {
  const lines: string[] = [];
  let line = "";
  for (const w of s.split(" ")) {
    const probe = line ? `${line} ${w}` : w;
    if (line && ctx.measureText(probe).width > room) {
      lines.push(line);
      line = w;
    } else {
      line = probe;
    }
  }
  if (line) lines.push(line);
  return lines;
}

/** Where a design point lands on the phone canvas, and the lab's own rotation there. */
function place(ctx: Ctx, nv: NarrowView, x: number, y: number) {
  const m = ctx.getTransform();
  const dpr = dprOf(ctx, nv);
  return {
    dpr,
    X: (m.a * x + m.c * y + m.e) / dpr,
    Y: (m.b * x + m.d * y + m.f) / dpr,
    a: m.a / (dpr * nv.sx),
    b: m.b / (dpr * nv.sy),
    c: m.c / (dpr * nv.sx),
    d: m.d / (dpr * nv.sy),
  };
}

interface LabelOpts {
  color?: string;
  size?: number;
  bold?: boolean;
  align?: CanvasTextAlign;
  mono?: boolean;
  maxW?: number;
  /** Phone layout: where further lines go when the text has to wrap (default: around y). */
  grow?: "up" | "down";
  /** A backing in this colour behind the text, for a label that stands on a busy part of a chart. */
  plate?: string;
}

function narrowLabel(ctx: Ctx, nv: NarrowView, s: string, x: number, y: number, opts: LabelOpts) {
  if (!s) return;
  const at = place(ctx, nv, x, y);
  if (at.X < -1 || at.X > nv.W + 1 || at.Y < nv.top - 1 || at.Y > nv.bottom + 1) return;
  const turned = Math.abs(at.b) > Math.abs(at.a);
  const align = opts.align ?? "center";
  const asked = opts.size ?? 13;
  // large display text need not stay as large on a small screen
  let size = Math.max(nv.floor, asked > 16 ? 16 + (asked - 16) * 0.6 : asked);
  const edge = (turned ? nv.bottom - nv.top - 8 : nv.W - 2 * EDGE);
  const room = Math.min(edge, opts.maxW ? opts.maxW * (turned ? nv.sy : nv.sx) : edge);
  ctx.font = FONT(size, opts.bold, opts.mono);
  while (size > nv.floor && ctx.measureText(s).width > room) {
    size = Math.max(nv.floor, size - 0.5);
    ctx.font = FONT(size, opts.bold, opts.mono);
  }
  const lines = ctx.measureText(s).width > room ? breakLines(ctx, s, room) : [s];
  const wide = Math.max(...lines.map((ln) => ctx.measureText(ln).width));
  const lh = size * 1.22;
  let y0 = opts.grow === "down" ? 0 : opts.grow === "up" ? -(lines.length - 1) * lh : (-(lines.length - 1) * lh) / 2;
  // keep the text inside the canvas (across) and inside its region (down)
  let dx = 0;
  const start = align === "center" ? -wide / 2 : align === "right" || align === "end" ? -wide : 0;
  if (!turned) {
    const left = at.X + start;
    if (left < EDGE || wide > nv.W - 2 * EDGE) dx = EDGE - left;
    else if (left + wide > nv.W - EDGE) dx = nv.W - EDGE - left - wide;
    const topY = at.Y + y0 - size / 2;
    const botY = at.Y + y0 + (lines.length - 1) * lh + size / 2;
    if (topY < nv.top + 2) y0 += nv.top + 2 - topY;
    else if (botY > nv.bottom - 2) y0 -= botY - (nv.bottom - 2);
  } else {
    const dir = at.b < 0 ? -1 : 1; // the text runs up (−90°) or down the canvas
    const lo = at.Y + Math.min(dir * start, dir * (start + wide));
    const hi = lo + wide;
    let shift = 0;
    if (lo < nv.top + 3) shift = nv.top + 3 - lo;
    else if (hi > nv.bottom - 3) shift = nv.bottom - 3 - hi;
    dx = shift * dir;
  }
  ctx.save();
  ctx.setTransform(at.dpr * at.a, at.dpr * at.b, at.dpr * at.c, at.dpr * at.d, at.X * at.dpr, at.Y * at.dpr);
  if (opts.plate) {
    ctx.fillStyle = opts.plate;
    ctx.beginPath();
    ctx.roundRect(dx + start - 5, y0 - size / 2 - 3, wide + 10, (lines.length - 1) * lh + size + 6, 5);
    ctx.fill();
  }
  ctx.fillStyle = opts.color ?? COL.text;
  ctx.textAlign = align;
  ctx.textBaseline = "middle";
  lines.forEach((ln, i) => ctx.fillText(ln, dx, y0 + i * lh));
  ctx.restore();
}

export function label(ctx: Ctx, text: string, x: number, y: number, opts: LabelOpts = {}) {
  const s = tl(text);
  if (NV) {
    narrowLabel(ctx, NV, s, x, y, opts);
    return;
  }
  let size = opts.size ?? 13;
  ctx.font = FONT(size, opts.bold, opts.mono);
  if (opts.maxW) {
    while (size > 9 && ctx.measureText(s).width > opts.maxW) {
      size -= 0.5;
      ctx.font = FONT(size, opts.bold, opts.mono);
    }
  }
  if (opts.plate && s) {
    const w = ctx.measureText(s).width;
    const left = (opts.align ?? "center") === "center" ? x - w / 2 : opts.align === "right" || opts.align === "end" ? x - w : x;
    ctx.fillStyle = opts.plate;
    ctx.beginPath();
    ctx.roundRect(left - 5, y - size / 2 - 3, w + 10, size + 6, 5);
    ctx.fill();
  }
  ctx.fillStyle = opts.color ?? COL.text;
  ctx.textAlign = opts.align ?? "center";
  ctx.textBaseline = "middle";
  ctx.fillText(s, x, y);
}

/** Width of a text as label() would draw it, in design units (for placing things beside or around it). */
export function textWidth(ctx: Ctx, text: string, opts: { size?: number; bold?: boolean; mono?: boolean } = {}): number {
  const size = NV ? Math.max(NV.floor, opts.size ?? 13) : (opts.size ?? 13);
  ctx.font = FONT(size, opts.bold, opts.mono);
  const w = ctx.measureText(tl(text)).width;
  return NV ? w / NV.sx : w;
}

export function dot(ctx: Ctx, x: number, y: number, r: number, color: string) {
  ctx.fillStyle = color;
  if (NV) {
    upright(ctx, x, y, () => {
      ctx.beginPath();
      ctx.arc(0, 0, r, 0, Math.PI * 2);
      ctx.fill();
    });
    return;
  }
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
}

export function ring(ctx: Ctx, x: number, y: number, r: number, color: string, width = 1.5) {
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  if (NV) {
    upright(ctx, x, y, () => {
      ctx.beginPath();
      ctx.arc(0, 0, r, 0, Math.PI * 2);
      ctx.stroke();
    });
    return;
  }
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
  strokeEven(ctx);
}

/**
 * Filled polygon, optionally outlined. The labs use it for small markers
 * (the triangle under a mean): on a phone it keeps its shape around its
 * first point instead of being squeezed with the chart.
 */
export function poly(ctx: Ctx, pts: Array<[number, number]>, fill: string, stroke?: string, width = 1) {
  if (pts.length < 3) return;
  if (NV) {
    const [ax, ay] = pts[0];
    const kx = NV.u / NV.sx;
    const ky = NV.u / NV.sy;
    pts = pts.map(([x, y]) => [ax + (x - ax) * kx, ay + (y - ay) * ky]);
  }
  ctx.fillStyle = fill;
  ctx.beginPath();
  pts.forEach(([x, y], i) => (i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y)));
  ctx.closePath();
  ctx.fill();
  if (stroke) {
    ctx.strokeStyle = stroke;
    ctx.lineWidth = width;
    strokeEven(ctx);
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
  const kx = NV ? NV.u / NV.sx : 1;
  const ky = NV ? NV.u / NV.sy : 1;
  const ang = Math.atan2((y2 - y1) / ky, (x2 - x1) / kx);
  ctx.strokeStyle = color;
  ctx.fillStyle = color;
  ctx.lineWidth = width;
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  strokeEven(ctx);
  ctx.beginPath();
  ctx.moveTo(x2, y2);
  ctx.lineTo(x2 - head * kx * Math.cos(ang - 0.45), y2 - head * ky * Math.sin(ang - 0.45));
  ctx.lineTo(x2 - head * kx * Math.cos(ang + 0.45), y2 - head * ky * Math.sin(ang + 0.45));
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
  strokeEven(ctx);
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
  strokeEven(ctx);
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
  strokeEven(ctx);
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
  if (NV) return narrowWrap(ctx, NV, tl(text), x, y, maxW, lineH, opts);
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

/** wrapText() on a phone: the paragraph takes the width the canvas has from its anchor. */
function narrowWrap(
  ctx: Ctx,
  nv: NarrowView,
  s: string,
  x: number,
  y: number,
  maxW: number,
  lineH: number,
  opts: { color?: string; size?: number; bold?: boolean; align?: CanvasTextAlign }
): number {
  const at = place(ctx, nv, x, y);
  if (at.X < -1 || at.X > nv.W + 1 || at.Y < nv.top - 1 || at.Y > nv.bottom + 1) return y;
  const asked = opts.size ?? 13;
  const size = Math.max(nv.floor, asked > 16 ? 16 + (asked - 16) * 0.4 : asked);
  const align = opts.align ?? "left";
  const toEdge = align === "center" ? 2 * Math.min(at.X - EDGE, nv.W - EDGE - at.X) : align === "left" ? nv.W - EDGE - at.X : at.X - EDGE;
  // a column that the squeeze has made narrower than a few words runs on to the edge of the canvas
  const room = Math.max(40, Math.min(toEdge, Math.max(maxW * nv.sx, Math.min(toEdge, 200))));
  ctx.font = FONT(size, opts.bold);
  const lines = breakLines(ctx, s, room);
  const lh = Math.max(lineH * nv.sy * (size / asked), size * 1.25);
  ctx.save();
  ctx.setTransform(at.dpr, 0, 0, at.dpr, at.X * at.dpr, at.Y * at.dpr);
  ctx.fillStyle = opts.color ?? COL.text;
  ctx.textAlign = align;
  ctx.textBaseline = "middle";
  lines.forEach((ln, i) => ctx.fillText(ln, 0, i * lh));
  ctx.restore();
  return y + (lines.length * lh) / nv.sy;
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
  if (xCaption) label(ctx, xCaption, x + w / 2, y + h + (NV ? 30 / Math.min(1, NV.sy) : 30), { size: 12, color: COL.muted, maxW: w, grow: "down" });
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
  strokeEven(ctx);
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

/** A filled disc that is part of the scene's geometry (it scales with the scene, unlike dot()). */
export function disc(ctx: Ctx, x: number, y: number, r: number, fill: string) {
  ctx.fillStyle = fill;
  ctx.beginPath();
  ctx.arc(x, y, Math.max(0, r), 0, Math.PI * 2);
  ctx.fill();
}

/** A circle outline that is part of the scene's geometry. */
export function circle(ctx: Ctx, x: number, y: number, r: number, color: string, width = 1.5, dash?: number[]) {
  ctx.save();
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  if (dash) ctx.setLineDash(dash);
  ctx.beginPath();
  ctx.arc(x, y, Math.max(0, r), 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();
}

/** An ellipse outline (rings of a sphere seen at an angle). */
export function ellipse(ctx: Ctx, x: number, y: number, rx: number, ry: number, color: string, width = 1.5, fill?: string) {
  ctx.save();
  ctx.beginPath();
  ctx.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), 0, 0, Math.PI * 2);
  if (fill) {
    ctx.fillStyle = fill;
    ctx.fill();
  }
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.stroke();
  ctx.restore();
}

/** A filled rectangle with an optional outline. */
export function box(ctx: Ctx, x: number, y: number, w: number, h: number, fill: string, stroke?: string, width = 1.5) {
  ctx.fillStyle = fill;
  ctx.fillRect(x, y, w, h);
  if (stroke) {
    ctx.strokeStyle = stroke;
    ctx.lineWidth = width;
    ctx.strokeRect(x, y, w, h);
  }
}
