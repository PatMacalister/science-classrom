"use client";

import { useState } from "react";
import { Actions, Readout } from "@/sigma/components/controls";
import * as D from "@/sigma/lib/sim/draw";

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

/** The dark background and frame every lab canvas starts with. */
export function backdrop(ctx: CanvasRenderingContext2D, w = 900, h = 440) {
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
  const dy = Math.min(2 * r + 1, (opts.maxH ?? 1e9) / tallest);
  ctx.fillStyle = opts.color ?? D.COL.s1;
  for (const [k, count] of piles) {
    const x = toX(k * step);
    for (let i = 0; i < count; i++) {
      ctx.beginPath();
      ctx.arc(x, baseY - r - i * dy, r, 0, Math.PI * 2);
      ctx.fill();
    }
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
  ctx.stroke();
  D.wire(ctx, [[toX(f.median), y - h / 2], [toX(f.median), y + h / 2]], D.COL.text, 3);
  D.wire(ctx, [[toX(f.whiskerLo), y], [x1, y]], color, 2);
  D.wire(ctx, [[x3, y], [toX(f.whiskerHi), y]], color, 2);
  D.wire(ctx, [[toX(f.whiskerLo), y - h / 4], [toX(f.whiskerLo), y + h / 4]], color, 2);
  D.wire(ctx, [[toX(f.whiskerHi), y - h / 4], [toX(f.whiskerHi), y + h / 4]], color, 2);
  for (const o of f.outliers) D.ring(ctx, toX(o), y, 5, color, 2);
}
