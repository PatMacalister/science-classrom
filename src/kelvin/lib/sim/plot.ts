/**
 * A small plotting layer for the labs: a frame maps data to canvas
 * coordinates (linear or logarithmic), draws its axes with ticks, and clips
 * the curves drawn into it. All text goes through draw.ts, so captions are
 * translated and numbers appear in the reader's notation.
 */

import * as D from "./draw";
import { tl } from "@/kelvin/lib/labStrings";

type Ctx = CanvasRenderingContext2D;

export interface Frame {
  x: number;
  y: number;
  w: number;
  h: number;
  x0: number;
  x1: number;
  y0: number;
  y1: number;
  logX?: boolean;
  logY?: boolean;
}

const unit = (v: number, a: number, b: number, log?: boolean) =>
  log ? (Math.log(Math.max(v, a * 1e-3)) - Math.log(a)) / (Math.log(b) - Math.log(a)) : (v - a) / (b - a);

/** Data x → canvas x. */
export const px = (f: Frame, v: number) => f.x + unit(v, f.x0, f.x1, f.logX) * f.w;
/** Data y → canvas y (up is larger). */
export const py = (f: Frame, v: number) => f.y + f.h - unit(v, f.y0, f.y1, f.logY) * f.h;
/** Canvas x → data x. */
export const ux = (f: Frame, x: number) => {
  const t = (x - f.x) / f.w;
  return f.logX ? Math.exp(Math.log(f.x0) + t * (Math.log(f.x1) - Math.log(f.x0))) : f.x0 + t * (f.x1 - f.x0);
};
/** Canvas y → data y. */
export const uy = (f: Frame, y: number) => {
  const t = (f.y + f.h - y) / f.h;
  return f.logY ? Math.exp(Math.log(f.y0) + t * (Math.log(f.y1) - Math.log(f.y0))) : f.y0 + t * (f.y1 - f.y0);
};

export interface AxesOpts {
  xTicks?: number[];
  yTicks?: number[];
  xLabel?: string;
  yLabel?: string;
  title?: string;
  fmtX?: (v: number) => string;
  fmtY?: (v: number) => string;
  grid?: boolean;
}

/** Axes, tick numbers, optional grid lines, captions and a title above the frame. */
export function axes(ctx: Ctx, f: Frame, o: AxesOpts = {}) {
  const fx = o.fmtX ?? ((v: number) => String(v));
  const fy = o.fmtY ?? ((v: number) => String(v));
  const nv = D.narrow();
  if (nv) {
    narrowAxes(ctx, f, o, nv, fx, fy);
    return;
  }
  // the caption of the value axis stands clear of the widest tick number
  ctx.font = "12px Consolas, monospace";
  let tickW = 0;
  for (const t of o.yTicks ?? []) tickW = Math.max(tickW, ctx.measureText(fy(t)).width);
  for (const t of o.yTicks ?? []) {
    const y = py(f, t);
    if (o.grid !== false) D.wire(ctx, [[f.x, y], [f.x + f.w, y]], "rgba(51,68,94,0.45)", 1);
    D.label(ctx, fy(t), f.x - 7, y, { size: 12, color: D.COL.muted, align: "right", mono: true });
  }
  for (const t of o.xTicks ?? []) {
    const x = px(f, t);
    D.wire(ctx, [[x, f.y + f.h], [x, f.y + f.h + 4]], D.COL.line, 1);
    D.label(ctx, fx(t), x, f.y + f.h + 13, { size: 12, color: D.COL.muted, mono: true });
  }
  D.axes(ctx, f.x, f.y, f.w, f.h, o.xLabel, o.yLabel, Math.max(40, Math.min(f.x - 12, tickW + 24)));
  if (o.title) D.label(ctx, o.title, f.x + f.w / 2, f.y - 13, { size: 13, color: D.COL.text, bold: true, maxW: f.w + 40 });
}

/**
 * The axes in the phone layout (see draw.ts): the frame is squeezed to the
 * screen while the tick numbers keep their size, so numbers that would run
 * into each other are thinned out, and the distances between the axis, its
 * numbers and its caption are kept in screen pixels.
 */
function narrowAxes(ctx: Ctx, f: Frame, o: AxesOpts, nv: D.NarrowView, fx: (v: number) => string, fy: (v: number) => string) {
  const size = Math.max(12, nv.floor);
  // distances below and above the frame, in design units: not squeezed where the region is flattened
  const v = 1 / Math.min(1, nv.sy);
  ctx.font = `${size}px Consolas, monospace`;
  const yTicks = [...(o.yTicks ?? [])].sort((a, b) => py(f, b) - py(f, a));
  let tickW = 0;
  let lastY = Infinity;
  for (const t of yTicks) {
    const y = py(f, t);
    if (o.grid !== false) D.wire(ctx, [[f.x, y], [f.x + f.w, y]], "rgba(51,68,94,0.45)", 1);
    if ((lastY - y) * nv.sy < size + 2) continue;
    lastY = y;
    tickW = Math.max(tickW, ctx.measureText(fy(t)).width);
    D.label(ctx, fy(t), f.x - 6 / nv.sx, y, { size: 12, color: D.COL.muted, align: "right", mono: true });
  }
  // every k-th number along the bottom, with the smallest k at which neighbours keep apart
  const xTicks = o.xTicks ?? [];
  const widths = xTicks.map((t) => ctx.measureText(fx(t)).width);
  let every = 1;
  for (; every < xTicks.length; every++) {
    let fits = true;
    for (let i = every; i < xTicks.length && fits; i += every) {
      fits = Math.abs(px(f, xTicks[i]) - px(f, xTicks[i - every])) * nv.sx >= (widths[i] + widths[i - every]) / 2 + 7;
    }
    if (fits) break;
  }
  xTicks.forEach((t, i) => {
    const x = px(f, t);
    D.wire(ctx, [[x, f.y + f.h], [x, f.y + f.h + 4 * v]], D.COL.line, 1);
    if (i % every === 0) D.label(ctx, fx(t), x, f.y + f.h + 13 * v, { size: 12, color: D.COL.muted, mono: true });
  });
  D.axes(ctx, f.x, f.y, f.w, f.h, o.xLabel, o.yLabel, (tickW + 8 + size * 0.5 + 6) / nv.sx);
  if (o.title) D.label(ctx, o.title, f.x + f.w / 2, f.y - 13 * v, { size: 13, color: D.COL.text, bold: true, maxW: f.w + 40, grow: "up" });
}

/** A data series as a polyline, clipped to the frame. */
export function line(ctx: Ctx, f: Frame, pts: Array<[number, number]>, color: string, width = 2.5, dash?: number[]) {
  if (pts.length < 2) return;
  ctx.save();
  ctx.beginPath();
  ctx.rect(f.x, f.y - 1, f.w + 1, f.h + 2);
  ctx.clip();
  if (dash) ctx.setLineDash(dash);
  D.wire(ctx, pts.map(([a, b]) => [px(f, a), py(f, b)]), color, width);
  ctx.restore();
}

/** A horizontal reference line across the frame, with an optional caption at its right end. */
export function hline(ctx: Ctx, f: Frame, v: number, color: string, text?: string) {
  if (v < Math.min(f.y0, f.y1) || v > Math.max(f.y0, f.y1)) return;
  const y = py(f, v);
  D.dashed(ctx, [[f.x, y], [f.x + f.w, y]], color, 1.2, [5, 4]);
  if (text) D.label(ctx, text, f.x + f.w - 4, y - 9, { size: 12, color, align: "right", maxW: f.w - 10 });
}

/** A vertical reference line. */
export function vline(ctx: Ctx, f: Frame, v: number, color: string, text?: string) {
  if (v < Math.min(f.x0, f.x1) || v > Math.max(f.x0, f.x1)) return;
  const x = px(f, v);
  D.dashed(ctx, [[x, f.y], [x, f.y + f.h]], color, 1.2, [5, 4]);
  if (text) D.label(ctx, text, x + 5, f.y + 9, { size: 12, color, align: "left", maxW: f.w });
}

/** A marker on a series. */
export function mark(ctx: Ctx, f: Frame, x: number, y: number, color: string, r = 5) {
  D.dot(ctx, px(f, x), py(f, y), r, color);
  D.ring(ctx, px(f, x), py(f, y), r + 2.5, "rgba(7,11,20,0.9)", 1.5);
}

/** A legend: coloured strokes with captions, laid out in a row from (x, y). */
export function legend(ctx: Ctx, x: number, y: number, items: Array<[string, string]>, gap = 16) {
  const nv = D.narrow();
  if (nv) {
    // phone layout: LabCanvas lays the entries out in rows under the region that owns the legend
    nv.legends?.push(...items);
    return;
  }
  // room for the larger text a phone draws (see shared/simText), as far as the row has it
  ctx.font = "12px 'Segoe UI', sans-serif";
  const widths = items.map(([, text]) => ctx.measureText(tl(text)).width);
  const total = widths.reduce((a, b) => a + b, 0);
  const room = 880 - x - items.length * 23 - (items.length - 1) * gap;
  const grow = Math.max(1, Math.min(1.45, room / Math.max(1, total)));
  let cx = x;
  for (const [i, [color, text]] of items.entries()) {
    D.wire(ctx, [[cx, y], [cx + 18, y]], color, 3);
    D.label(ctx, text, cx + 23, y, { size: 12, color: D.COL.text, align: "left" });
    cx += 23 + widths[i] * grow + gap;
  }
}

/** Histogram bars: counts[i] belongs to the bin starting at lo + i·width. */
export function bars(ctx: Ctx, f: Frame, counts: ArrayLike<number>, lo: number, width: number, color: string, gap = 1) {
  ctx.save();
  ctx.beginPath();
  ctx.rect(f.x, f.y - 1, f.w + 1, f.h + 2);
  ctx.clip();
  ctx.fillStyle = color;
  const base = py(f, Math.max(0, f.y0));
  for (let i = 0; i < counts.length; i++) {
    if (!counts[i]) continue;
    const xa = px(f, lo + i * width);
    const xb = px(f, lo + (i + 1) * width);
    const top = py(f, counts[i]);
    ctx.fillRect(xa + gap / 2, top, Math.max(1, xb - xa - gap), base - top);
  }
  ctx.restore();
}

/** The area between a curve and the baseline from xa to xb, filled. */
export function fillUnder(ctx: Ctx, f: Frame, fn: (x: number) => number, xa: number, xb: number, color: string, steps = 80) {
  if (xb <= xa) return;
  ctx.save();
  ctx.beginPath();
  ctx.rect(f.x, f.y - 1, f.w + 1, f.h + 2);
  ctx.clip();
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(px(f, xa), py(f, 0));
  for (let i = 0; i <= steps; i++) {
    const x = xa + ((xb - xa) * i) / steps;
    ctx.lineTo(px(f, x), py(f, fn(x)));
  }
  ctx.lineTo(px(f, xb), py(f, 0));
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

/** A function drawn as a curve across the frame. */
export function curveOf(ctx: Ctx, f: Frame, fn: (x: number) => number, color: string, width = 2.5, dash?: number[], steps = 160) {
  const pts: Array<[number, number]> = [];
  for (let i = 0; i <= steps; i++) {
    const x = f.x0 + ((f.x1 - f.x0) * i) / steps;
    pts.push([x, fn(x)]);
  }
  line(ctx, f, pts, color, width, dash);
}
