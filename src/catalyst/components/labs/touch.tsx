"use client";

import { useRef, useState } from "react";
import { hitRadius, type PointerInfo, type SimView } from "@/shared/SimCanvas";
import { useLang } from "@/catalyst/lib/i18n";

/**
 * Finger-sized hit testing for the labs of this course. A canvas is drawn at
 * a fixed logical size and scaled down on a phone, so a target that is a
 * comfortable 44 px on a desktop can be 16 px under a thumb. These helpers
 * widen the reach to hitRadius() (never under 22 CSS px on screen) and let
 * the nearest target win, so that a wider reach never picks the wrong one.
 */

/** A round target (centre and radius) or a box (centre and half extents). */
export interface HitTarget {
  x: number;
  y: number;
  r?: number;
  hw?: number;
  hh?: number;
}

/**
 * Index of the target the pointer means, or -1. A pointer inside a target
 * always beats one that is merely near another; among near misses the closest
 * edge wins. `minCss` is the on-screen reach in CSS px (see hitRadius).
 */
export function pickTarget(p: PointerInfo, targets: readonly HitTarget[], minCss = 22): number {
  const finger = hitRadius(p, 0, minCss);
  let best = -1;
  let bestScore = Infinity;
  targets.forEach((t, i) => {
    const centre = Math.hypot(p.x - t.x, p.y - t.y);
    let miss: number; // distance outside the target as drawn; 0 inside it
    let size: number; // the target's own radius
    if (t.hw !== undefined) {
      const hh = t.hh ?? t.hw;
      miss = Math.hypot(Math.max(0, Math.abs(p.x - t.x) - t.hw), Math.max(0, Math.abs(p.y - t.y) - hh));
      size = Math.min(t.hw, hh);
    } else {
      size = t.r ?? 0;
      miss = Math.max(0, centre - size);
    }
    if (miss > Math.max(0, finger - size)) return;
    const score = miss + centre * 1e-3;
    if (score < bestScore) {
      bestScore = score;
      best = i;
    }
  });
  return best;
}

/**
 * Whether the targets of a lab are too small for a fingertip right now: a
 * touch screen, the lab not enlarged, and `logicalSize` (the size of one
 * target in canvas units) comes out under `minCss` on screen. Call `watch(view)` from the draw
 * callback; `tight` turns true or false as the canvas is resized or enlarged.
 */
export function useTightTouch(logicalSize: number, minCss = 26): [boolean, (view: SimView) => void] {
  const [tight, setTight] = useState(false);
  const last = useRef(false);
  const coarse = useRef<MediaQueryList | null>(null);
  const watch = (view: SimView) => {
    coarse.current ??= window.matchMedia("(pointer: coarse)");
    const now = !view.expanded && coarse.current.matches && logicalSize * view.scale < minCss;
    if (now !== last.current) {
      last.current = now;
      setTight(now);
    }
  };
  return [tight, watch];
}

/** The note under a canvas whose targets are too small to hit on a phone. */
export function TouchHint({ show, what }: { show: boolean; what?: { en: string; de: string } }) {
  const { lang } = useLang();
  if (!show) return null;
  const text =
    what?.[lang === "de" ? "de" : "en"] ??
    (lang === "de"
      ? "Die Felder sind auf diesem Bildschirm klein. Mit „Vergrößern“ triffst du sie sicher."
      : "The targets are small on this screen. Tap “Enlarge” to hit them reliably.");
  return (
    <p role="note" style={{ margin: "0 0 10px", fontSize: "0.85rem", lineHeight: 1.4, color: "var(--muted)" }}>
      <span aria-hidden="true">☝ </span>
      {text}
    </p>
  );
}
