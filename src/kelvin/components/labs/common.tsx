"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import SimCanvas, { type PointerInfo, type SimView } from "@/shared/SimCanvas";
import { Actions, Readout } from "@/kelvin/components/controls";
import { tl } from "@/kelvin/lib/labStrings";
import * as D from "@/kelvin/lib/sim/draw";

/**
 * The seed of a lab. Every random draw of this course comes from a seeded
 * generator, so a sample has a number and can be drawn again exactly. "New
 * sample" moves on to the next number, and the number is shown.
 */
export interface Seed {
  seed: number;
  next: () => void;
  first: () => void;
  home: number;
}

export function useSeed(home = 1): Seed {
  const [seed, setSeed] = useState(home);
  return { seed, next: () => setSeed((s) => s + 1), first: () => setSeed(home), home };
}

/** "New sample" and "First sample again". */
export function SeedBar({ s, label = "New sample" }: { s: Seed; label?: string }) {
  return (
    <Actions
      label="Random draw"
      actions={[
        { label, onClick: s.next },
        { label: "First sample again", onClick: s.first, disabled: s.seed === s.home },
      ]}
    />
  );
}

/** The readout tile that shows which sample is on screen. */
export function SeedReadout({ s }: { s: Seed }) {
  return <Readout label="Sample no." value={String(s.seed - s.home + 1)} />;
}

/* ---------------------------------------------------------------------
 * LabCanvas: the canvas of a Kelvin lab.
 *
 * Every lab draws into a 900 × 440 design. On a desktop that design is the
 * canvas. On a phone the shared canvas would show it at about 0.4 of its
 * size, with 12 px numbers four CSS pixels high, so there the lab is laid
 * out again instead: the canvas is as wide as the screen and taller, and the
 * design is drawn into it region by region, one under the other. A region is
 * a rectangle of the design (usually one chart) that is stretched or
 * squeezed to the width of the screen; draw.ts and plot.ts keep text, dots
 * and line widths at their own size while it is drawn (see NarrowView
 * there), and legends are laid out in rows under the region that owns them.
 * Pointer positions are mapped back, so a lab only ever sees design
 * coordinates.
 * --------------------------------------------------------------------- */

/** A rectangle of the 900 × 440 design that becomes one full-width band of the phone canvas. */
export interface Region {
  x: number;
  y: number;
  w: number;
  h: number;
  /** Canvas pixels kept free left and right of the rectangle (room for tick numbers and an axis caption). */
  padL?: number;
  padR?: number;
  /** Height on the phone as a multiple of `h` (default 1). */
  sy?: number;
  /** Keep the proportions of the design: squares stay square (overrides `sy`). */
  square?: boolean;
  /** This region shows the lab's legend under it (default: the last region). */
  legend?: boolean;
}

const WHOLE: Region[] = [{ x: 0, y: 0, w: 900, h: 440 }];
/** The phone layout applies up to this viewport width (where the lab card runs to the screen edges). */
const PHONE_MAX = 640;
/** Canvas text is never drawn smaller than this many CSS pixels in the phone layout. */
const TEXT_MIN = 11.5;

const onResize = (cb: () => void) => {
  window.addEventListener("resize", cb);
  return () => window.removeEventListener("resize", cb);
};
const viewportWidth = () => document.documentElement.clientWidth;
const noViewport = () => 0;

interface Band {
  sx: number;
  sy: number;
  ox: number;
  oy: number;
  top: number;
  h: number;
  legend: boolean;
}

function bands(regions: Region[], W: number, legendH: number): { list: Band[]; height: number } {
  const marked = regions.findIndex((r) => r.legend);
  const owner = marked >= 0 ? marked : regions.length - 1;
  let top = 0;
  const list = regions.map((r, i) => {
    const padL = r.padL ?? 0;
    const sx = (W - padL - (r.padR ?? 0)) / r.w;
    const sy = r.square ? sx : (r.sy ?? 1);
    const legend = i === owner;
    const band: Band = { sx, sy, ox: padL - r.x * sx, oy: top - r.y * sy, top, h: Math.round(r.h * sy), legend };
    top += band.h + (legend ? legendH : 0);
    return band;
  });
  return { list, height: Math.max(120, top) };
}

/** The legend of a region in rows; returns the height it takes. */
function legendRows(ctx: CanvasRenderingContext2D, items: Array<[string, string]>, W: number, top: number, size: number): number {
  ctx.save();
  ctx.font = `${size}px 'Segoe UI', sans-serif`;
  ctx.textAlign = "left";
  ctx.textBaseline = "middle";
  const rowH = Math.round(size * 1.7);
  let x = 14;
  let y = top + rowH / 2 + 2;
  for (const [color, text] of items) {
    const s = tl(text);
    const w = 24 + ctx.measureText(s).width;
    if (x > 14 && x + w > W - 10) {
      x = 14;
      y += rowH;
    }
    ctx.strokeStyle = color;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + 18, y);
    ctx.stroke();
    ctx.fillStyle = D.COL.text;
    ctx.fillText(s, x + 24, y);
    x += w + 16;
  }
  ctx.restore();
  return y + rowH / 2 + 8 - top;
}

/* ---------------------------------------------------------------------
 * Touch: who gets a gesture that starts on the canvas.
 *
 * The shared canvas keeps every touch for the lab as soon as a lab listens
 * to the pointer (touch-action: none). In the phone layout the canvas is as
 * wide as the screen and up to 570 px tall, so a learner who swipes to read
 * on would be stuck on it. A Kelvin canvas therefore lets a vertical swipe
 * scroll the page (touch-action: pan-y) and keeps only the gesture that
 * starts on something draggable: the lab's onPointerDown says so by not
 * returning false, and the touch events of that gesture are then cancelled
 * (which needs a listener that is not passive), so the page stays where it
 * is while the finger drags. A mouse is not affected.
 * --------------------------------------------------------------------- */

/** A finger that has moved less than this many CSS pixels between down and up has tapped. */
const TAP_SLOP = 10;

interface Gesture {
  /** The lab took the gesture (it began on a handle or a point). */
  grabbed: boolean;
  /** A finger or a pen: the pointers that scroll the page. */
  touch: boolean;
  x: number;
  y: number;
  /** Farthest distance from the starting point, in CSS pixels. */
  far: number;
  last: PointerInfo;
}

const isTouch = (p: PointerInfo) => p.pointerType === "touch" || p.pointerType === "pen";

interface LabCanvasProps {
  draw: (ctx: CanvasRenderingContext2D, dt: number, t: number, view: SimView) => void;
  /** The phone layout: which parts of the design are stacked (default: the whole design as one band). */
  regions?: Region[];
  /**
   * Return false when the pointer came down on nothing that can be dragged
   * (see hitRadius for a finger-sized target): a touch that starts there
   * scrolls the page. Anything else keeps the gesture for the lab.
   */
  onPointerDown?: (p: PointerInfo) => boolean | void;
  onPointerMove?: (p: PointerInfo) => void;
  onPointerUp?: (p: PointerInfo) => void;
  /** A finger tapped a place where onPointerDown returned false (it came up again without moving). */
  onTap?: (p: PointerInfo) => void;
  label?: string;
}

export function LabCanvas({ draw, regions = WHOLE, onPointerDown, onPointerMove, onPointerUp, onTap, label }: LabCanvasProps) {
  const vw = useSyncExternalStore(onResize, viewportWidth, noViewport);
  const [legendH, setLegendH] = useState(0);
  const held = useRef(-1);
  const tracks = !!(onPointerDown || onPointerMove || onPointerUp);
  const [canvas, setCanvas] = useState<HTMLCanvasElement | null>(null);
  const gesture = useRef<Gesture | null>(null);
  const release = useRef<(() => void) | null>(null);

  useEffect(() => {
    if (!canvas || !tracks) return;
    // the finger is dragging something: the page must not scroll under it
    const keep = (ev: TouchEvent) => {
      if (gesture.current?.grabbed && ev.cancelable) ev.preventDefault();
    };
    // the browser took the gesture after all (it scrolls, or the touch was interrupted): no drag is left open
    const cancel = () => release.current?.();
    canvas.addEventListener("touchstart", keep, { passive: false });
    canvas.addEventListener("touchmove", keep, { passive: false });
    canvas.addEventListener("pointercancel", cancel);
    return () => {
      canvas.removeEventListener("touchstart", keep);
      canvas.removeEventListener("touchmove", keep);
      canvas.removeEventListener("pointercancel", cancel);
    };
  }, [canvas, tracks]);

  /** The canvas element is only reachable through the drawing context; the shared canvas sets touch-action: none on it. */
  const adopt = (ctx: CanvasRenderingContext2D) => {
    if (!tracks) return;
    if (ctx.canvas.style.touchAction !== "pan-y") ctx.canvas.style.touchAction = "pan-y";
    if (ctx.canvas !== canvas) setCanvas(ctx.canvas);
  };

  const phone = vw !== 0 && vw <= PHONE_MAX;
  const W = Math.max(300, vw);
  const { list, height } = bands(phone ? regions : WHOLE, phone ? W : 900, legendH);

  /** A point of the phone canvas in design coordinates, through the band it lies in (or the one a drag began in). */
  const toDesign = (p: PointerInfo, how: "down" | "move" | "up"): PointerInfo => {
    if (!phone) return p;
    let i = how === "down" ? -1 : held.current;
    if (i < 0 || i >= list.length) {
      i = list.findIndex((b) => p.y < b.top + b.h + (b.legend ? legendH : 0));
      if (i < 0) i = list.length - 1;
    }
    if (how === "down") held.current = i;
    if (how === "up") held.current = -1;
    const b = list[i];
    return { ...p, x: (p.x - b.ox) / b.sx, y: (p.y - b.oy) / b.sy, scale: (p.scale ?? 1) * Math.min(b.sx, b.sy) };
  };

  const down = (p: PointerInfo) => {
    const grabbed = onPointerDown?.(toDesign(p, "down")) !== false;
    gesture.current = { grabbed, touch: isTouch(p), x: p.x, y: p.y, far: 0, last: p };
  };
  const move = (p: PointerInfo) => {
    const g = gesture.current;
    if (g) {
      g.far = Math.max(g.far, Math.hypot(p.x - g.x, p.y - g.y) * (p.scale ?? 1));
      g.last = p;
    }
    onPointerMove?.(toDesign(p, "move"));
  };
  const up = (p: PointerInfo) => {
    const g = gesture.current;
    gesture.current = null;
    const q = toDesign(p, "up");
    onPointerUp?.(q);
    if (g && g.touch && !g.grabbed && Math.max(g.far, Math.hypot(p.x - g.x, p.y - g.y) * (p.scale ?? 1)) < TAP_SLOP) onTap?.(q);
  };
  useEffect(() => {
    release.current = () => {
      const g = gesture.current;
      if (!g) return;
      gesture.current = null;
      onPointerUp?.(toDesign(g.last, "up"));
    };
  });
  const pointer = {
    onPointerDown: onPointerDown ? down : undefined,
    onPointerMove: onPointerMove ? move : undefined,
    onPointerUp: onPointerUp ? up : undefined,
  };

  if (!phone) {
    const wideDraw = (ctx: CanvasRenderingContext2D, dt: number, t: number, view: SimView) => {
      adopt(ctx);
      draw(ctx, dt, t, view);
    };
    return <SimCanvas width={900} height={440} draw={wideDraw} {...pointer} label={label} />;
  }

  const narrowDraw = (ctx: CanvasRenderingContext2D, dt: number, t: number, view: SimView) => {
    adopt(ctx);
    const floor = Math.min(14, TEXT_MIN / Math.max(0.5, view.scale));
    let need = 0;
    list.forEach((b, i) => {
      const legends: Array<[string, string]> | null = b.legend ? [] : null;
      const panelBottom = b.top + b.h + (b.legend ? legendH : 0);
      ctx.save();
      ctx.beginPath();
      ctx.rect(0, b.top, W, panelBottom - b.top);
      ctx.clip();
      ctx.translate(b.ox, b.oy);
      ctx.scale(b.sx, b.sy);
      D.setNarrow({ sx: b.sx, sy: b.sy, u: Math.min(1, Math.sqrt(b.sx * b.sy)), W, top: b.top, bottom: b.top + b.h, panelBottom, floor, legends });
      try {
        draw(ctx, i === 0 ? dt : 0, t, { ...view, scale: view.scale * Math.min(b.sx, b.sy) });
      } finally {
        D.setNarrow(null);
        ctx.restore();
      }
      if (legends && legends.length) need = Math.ceil(legendRows(ctx, legends, W, b.top + b.h, Math.max(12, floor)));
    });
    // the canvas grows or shrinks by the rows its legend takes in this language and state
    if (need !== legendH) setLegendH(need);
  };

  return <SimCanvas width={W} height={height} draw={narrowDraw} {...pointer} label={label} />;
}

/** The dark background and frame every lab canvas starts with. */
export function backdrop(ctx: CanvasRenderingContext2D, w = 900, h = 440) {
  const nv = D.narrow();
  if (nv) {
    // phone layout: each band of the canvas is a panel of its own
    const dpr = ctx.canvas.width / nv.W;
    ctx.save();
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.fillStyle = D.COL.space;
    ctx.fillRect(0, nv.top, nv.W, nv.panelBottom - nv.top);
    ctx.fillStyle = "#0b1119";
    ctx.strokeStyle = "#243144";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.roundRect(3, nv.top + 3, nv.W - 6, nv.panelBottom - nv.top - 6, 8);
    ctx.fill();
    ctx.stroke();
    ctx.restore();
    return;
  }
  ctx.fillStyle = D.COL.space;
  ctx.fillRect(0, 0, w, h);
  D.panel(ctx, 10, 10, w - 20, h - 20);
}

/**
 * Values as stacked dots over an axis: equal values (after rounding to
 * `step`) pile up. Returns nothing; `r` is the dot radius, and piles taller
 * than `maxH` are squeezed.
 */
export function dotStack(
  ctx: CanvasRenderingContext2D,
  values: readonly number[],
  toX: (v: number) => number,
  baseY: number,
  opts: { step?: number; r?: number; color?: string; maxH?: number } = {}
) {
  const step = opts.step ?? 1;
  const r = opts.r ?? 4;
  const piles = new Map<number, number>();
  for (const v of values) {
    const k = Math.round(v / step);
    piles.set(k, (piles.get(k) ?? 0) + 1);
  }
  const tallest = Math.max(1, ...piles.values());
  // phone layout: the dots are drawn smaller than the design is tall, and pile up at their own size
  const nv = D.narrow();
  const k = nv ? nv.u / nv.sy : 1;
  const dy = Math.min((2 * r + 1) * k, (opts.maxH ?? 1e9) / tallest);
  const color = opts.color ?? D.COL.s1;
  for (const [pile, count] of piles) {
    const x = toX(pile * step);
    for (let i = 0; i < count; i++) D.dot(ctx, x, baseY - r * k - i * dy, r, color);
  }
}

/** A horizontal box plot: box from q1 to q3, median line, whiskers, outliers as rings. */
export function boxPlot(
  ctx: CanvasRenderingContext2D,
  f: { q1: number; median: number; q3: number; whiskerLo: number; whiskerHi: number; outliers: number[] },
  toX: (v: number) => number,
  y: number,
  h: number,
  color: string
) {
  const x1 = toX(f.q1);
  const x3 = toX(f.q3);
  ctx.fillStyle = D.alpha(color, 0.22);
  ctx.strokeStyle = color;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.rect(x1, y - h / 2, Math.max(1, x3 - x1), h);
  ctx.fill();
  D.strokeEven(ctx);
  D.wire(ctx, [[toX(f.median), y - h / 2], [toX(f.median), y + h / 2]], D.COL.text, 3);
  D.wire(ctx, [[toX(f.whiskerLo), y], [x1, y]], color, 2);
  D.wire(ctx, [[x3, y], [toX(f.whiskerHi), y]], color, 2);
  D.wire(ctx, [[toX(f.whiskerLo), y - h / 4], [toX(f.whiskerLo), y + h / 4]], color, 2);
  D.wire(ctx, [[toX(f.whiskerHi), y - h / 4], [toX(f.whiskerHi), y + h / 4]], color, 2);
  for (const o of f.outliers) D.ring(ctx, toX(o), y, 5, color, 2);
}
