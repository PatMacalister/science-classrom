"use client";

import { useEffect, useRef, useState, useSyncExternalStore, type PointerEvent as ReactPointerEvent } from "react";
import SimCanvas, { type PointerInfo, type SimView } from "@/shared/SimCanvas";
import { Actions, Readout } from "@/zenith/components/controls";
import { tl } from "@/zenith/lib/labStrings";
import * as D from "@/zenith/lib/sim/draw";

/**
 * The seed of a lab with random content (a field of galaxies, the tracks in
 * a chamber, an unknown spectrum). Every random draw of this course comes
 * from a seeded generator, so a scene has a number and can be shown again
 * exactly. "New" moves on to the next number, and the number is shown.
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

/** "New scene" and "First scene again". */
export function SeedBar({ s, label = "New scene" }: { s: Seed; label?: string }) {
  return (
    <Actions
      label="Random scene"
      actions={[
        { label, onClick: s.next },
        { label: "First scene again", onClick: s.first, disabled: s.seed === s.home },
      ]}
    />
  );
}

/** The readout tile that shows which scene is on screen. */
export function SeedReadout({ s }: { s: Seed }) {
  return <Readout label="Scene no." value={String(s.seed - s.home + 1)} />;
}

/* ---------------------------------------------------------------------
 * LabCanvas: the canvas of a Zenith lab.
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

/** The usual layout of a lab in this course: two panels side by side, stacked on a phone with circles kept round. */
export const HALVES: Region[] = [
  { x: 0, y: 0, w: 450, h: 440, square: true },
  { x: 450, y: 0, w: 450, h: 440, square: true },
];
/** One scene over the whole width, kept in proportion (for wide strips, with `x`/`w` of their own). */
export const WHOLE: Region[] = [{ x: 0, y: 0, w: 900, h: 440 }];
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

/**
 * Dragging in a lab. The shared canvas keeps a whole touch gesture for itself
 * as soon as it is given pointer handlers, and a page with a tall canvas can
 * then no longer be scrolled with a thumb. So the labs of this course never
 * hand pointer handlers to the canvas. LabCanvas listens on a wrapper
 * instead: `grab` is asked whether a press landed on something that can be
 * dragged, and only then is the touch taken away from the page. Everywhere
 * else a vertical swipe scrolls as usual. With `free`, a press anywhere
 * starts a drag but the touch is never taken: the page still scrolls up and
 * down, and the lab gets the sideways part of the gesture.
 * Every drag has a slider or key twin in the lab's controls.
 */
export interface Drag {
  grab: (p: PointerInfo) => boolean;
  move: (p: PointerInfo) => void;
  end?: () => void;
  free?: boolean;
}

/** Logical coordinates of a client point on a canvas shown at any CSS size or rotation (see the shared canvas). */
function clientToLogical(canvas: HTMLCanvasElement, clientX: number, clientY: number, width: number, height: number) {
  const rect = canvas.getBoundingClientRect();
  const w = canvas.offsetWidth || rect.width;
  const h = canvas.offsetHeight || rect.height;
  let dx = clientX - (rect.left + rect.width / 2);
  let dy = clientY - (rect.top + rect.height / 2);
  const tf = getComputedStyle(canvas).transform;
  const m = tf && tf !== "none" ? tf.match(/matrix\(([^)]+)\)/) : null;
  if (m) {
    const [a, b, c, d] = m[1].split(",").map(Number);
    const det = a * d - b * c;
    if (det) [dx, dy] = [(d * dx - c * dy) / det, (-b * dx + a * dy) / det];
  }
  return { x: ((dx + w / 2) / w) * width, y: ((dy + h / 2) / h) * height, scale: w / width };
}

interface LabCanvasProps {
  draw: (ctx: CanvasRenderingContext2D, dt: number, t: number, view: SimView) => void;
  /** The phone layout: which parts of the design are stacked (default: the two halves, each kept in proportion). */
  regions?: Region[];
  drag?: Drag;
  label?: string;
}

export function LabCanvas({ draw, regions = HALVES, drag, label }: LabCanvasProps) {
  const vw = useSyncExternalStore(onResize, viewportWidth, noViewport);
  const [legendH, setLegendH] = useState(0);
  const held = useRef(-1);
  const wrap = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);
  const phone = !(vw === 0 || vw > PHONE_MAX);
  const W = phone ? Math.max(300, vw) : 900;
  const { list, height } = phone ? bands(regions, W, legendH) : { list: [] as Band[], height: 440 };

  // a touch that has grabbed a handle must not scroll the page; any other touch may
  useEffect(() => {
    const el = wrap.current;
    if (!el) return;
    const onTouch = (ev: TouchEvent) => {
      if (dragging.current && ev.cancelable) ev.preventDefault();
    };
    el.addEventListener("touchstart", onTouch, { passive: false });
    el.addEventListener("touchmove", onTouch, { passive: false });
    return () => {
      el.removeEventListener("touchstart", onTouch);
      el.removeEventListener("touchmove", onTouch);
    };
  }, []);

  const narrowDraw = (ctx: CanvasRenderingContext2D, dt: number, t: number, view: SimView) => {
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

  /** A point of the phone canvas in design coordinates, through the band it lies in (or the one a drag began in). */
  const toDesign = (p: PointerInfo, how: "down" | "move"): PointerInfo => {
    if (!phone) return p;
    let i = how === "down" ? -1 : held.current;
    if (i < 0 || i >= list.length) {
      i = list.findIndex((b) => p.y < b.top + b.h + (b.legend ? legendH : 0));
      if (i < 0) i = list.length - 1;
    }
    if (how === "down") held.current = i;
    const b = list[i];
    return { ...p, x: (p.x - b.ox) / b.sx, y: (p.y - b.oy) / b.sy, scale: (p.scale ?? 1) * Math.min(b.sx, b.sy) };
  };

  const pointOf = (ev: ReactPointerEvent<HTMLDivElement>, how: "down" | "move"): PointerInfo | null => {
    const canvas = wrap.current?.querySelector("canvas");
    if (!canvas) return null;
    const at = clientToLogical(canvas, ev.clientX, ev.clientY, W, height);
    return toDesign({ ...at, pointerType: ev.pointerType }, how);
  };
  const release = () => {
    if (!dragging.current && held.current < 0) return;
    dragging.current = false;
    held.current = -1;
    drag?.end?.();
  };

  return (
    <div
      ref={wrap}
      onPointerDown={
        drag
          ? (ev) => {
              if (!(ev.target instanceof HTMLCanvasElement)) return;
              const p = pointOf(ev, "down");
              if (!p || !drag.grab(p)) {
                held.current = -1;
                return;
              }
              // a free drag leaves the touch to the page: up and down still scrolls
              dragging.current = !drag.free;
              if (held.current < 0) held.current = 0;
              try {
                ev.target.setPointerCapture(ev.pointerId);
              } catch {
                /* a synthetic event has no pointer to capture */
              }
            }
          : undefined
      }
      onPointerMove={
        drag
          ? (ev) => {
              if (held.current < 0) return;
              const p = pointOf(ev, "move");
              if (p) drag.move(p);
            }
          : undefined
      }
      onPointerUp={drag ? release : undefined}
      onPointerCancel={drag ? release : undefined}
    >
      <SimCanvas width={W} height={height} draw={phone ? narrowDraw : draw} label={label} />
    </div>
  );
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
 * A clock for labs that run: while `running`, the returned time advances by
 * `rate` units per second (twenty steps a second, so the readouts in the page
 * keep up with the canvas). It stops at `max`, or starts again from 0 with
 * `loop`. The time is ordinary state: a slider can set it as well.
 */
export function useClock(running: boolean, rate: number, max: number, loop = false, start = 0): [number, (v: number) => void] {
  const [t, setT] = useState(start);
  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => {
      setT((v) => {
        const n = v + rate * 0.05;
        if (n >= max) return loop ? n - max : max;
        return n;
      });
    }, 50);
    return () => window.clearInterval(id);
  }, [running, rate, max, loop]);
  return [t, setT];
}

/** A caption at the top of one of the two panels. */
export function panelTitle(ctx: CanvasRenderingContext2D, text: string, right = false) {
  D.label(ctx, text, right ? 675 : 225, 34, { size: 13, color: D.COL.muted, maxW: 400 });
}

/** The thin line between the two panels on a desktop (on a phone they are separate bands). */
export function divider(ctx: CanvasRenderingContext2D) {
  if (D.narrow()) return;
  D.wire(ctx, [[450, 24], [450, 416]], D.COL.line, 1);
}
