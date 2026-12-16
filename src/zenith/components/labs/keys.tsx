"use client";

import { useEffect, useRef, useState, type FocusEvent, type KeyboardEvent, type RefObject } from "react";
import { useTl } from "@/zenith/components/controls";
import * as D from "@/zenith/lib/sim/draw";

/**
 * A keyboard of its own for a lab whose canvas is a board of discrete things
 * (data points, handles of a line). The shared canvas steers a free virtual
 * pointer in 16-unit steps, which suits dragging but not "the square to the
 * right". A lab that wants a cursor instead wraps its SimCanvas in a <div>
 * carrying the props returned here: keys pressed on the canvas are offered to
 * the lab first, and only those it does not take reach the virtual pointer.
 *
 * The description a screen reader hears is replaced as well, since the shared
 * one ends with the instructions for the virtual pointer.
 */

/** With the canvas turned by 90° (enlarged view, phone upright) the arrows keep meaning directions on the screen. */
const TURNED: Record<string, string> = {
  arrowup: "arrowleft",
  arrowdown: "arrowright",
  arrowleft: "arrowdown",
  arrowright: "arrowup",
};

function turned(canvas: HTMLCanvasElement): boolean {
  const tf = getComputedStyle(canvas).transform;
  const m = tf && tf !== "none" ? tf.match(/matrix\(([^)]+)\)/) : null;
  if (!m) return false;
  const [a, b] = m[1].split(",").map(Number);
  return Math.abs(b) > Math.abs(a);
}

export interface CanvasKeys {
  /** True while the canvas holds the keyboard focus (not after a mouse click or a tap): draw the cursor then. */
  focused: boolean;
  /** Props for the <div> that wraps the SimCanvas. */
  wrap: {
    ref: RefObject<HTMLDivElement | null>;
    onKeyDownCapture: (ev: KeyboardEvent<HTMLDivElement>) => void;
    onFocus: (ev: FocusEvent<HTMLDivElement>) => void;
    onBlur: (ev: FocusEvent<HTMLDivElement>) => void;
  };
}

/**
 * `scene` says what the canvas shows and `howTo` which keys do what (both in
 * English; they are translated here). `onKey` gets the key in lower case
 * ("arrowleft", " ", "enter", "s") and returns true if it used it.
 */
export function useCanvasKeys(scene: string, howTo: string, onKey: (key: string, shift: boolean) => boolean): CanvasKeys {
  const tl = useTl();
  const ref = useRef<HTMLDivElement>(null);
  const [focused, setFocused] = useState(false);
  const description = `${tl(scene)}. ${tl(howTo)}.`;
  useEffect(() => {
    // after every render: the canvas component writes its own description whenever the language changes
    const canvas = ref.current?.querySelector("canvas");
    if (canvas && canvas.getAttribute("aria-label") !== description) canvas.setAttribute("aria-label", description);
  });
  return {
    focused,
    wrap: {
      ref,
      onKeyDownCapture: (ev) => {
        if (!(ev.target instanceof HTMLCanvasElement) || ev.ctrlKey || ev.metaKey || ev.altKey) return;
        let key = ev.key.toLowerCase();
        if (TURNED[key] && turned(ev.target)) key = TURNED[key];
        if (!onKey(key, ev.shiftKey)) return;
        // taken: neither the page (scrolling) nor the canvas's virtual pointer gets it
        ev.preventDefault();
        ev.stopPropagation();
        setFocused(true);
      },
      onFocus: (ev) => {
        if (ev.target instanceof HTMLCanvasElement) setFocused(ev.target.matches(":focus-visible"));
      },
      onBlur: (ev) => {
        if (ev.target instanceof HTMLCanvasElement) setFocused(false);
      },
    },
  };
}

/**
 * The focus ring of a canvas cursor: a light frame with a dark edge, so that
 * it stands out on any fill, and never thinner than about 2.5 CSS px however
 * far the canvas is scaled down. `scale` is SimView.scale.
 */
export function focusFrame(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, scale: number, radius = 6) {
  const lw = Math.max(3, 2.5 / Math.max(0.05, scale));
  ctx.save();
  ctx.lineJoin = "round";
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, radius);
  ctx.strokeStyle = "#05080d";
  ctx.lineWidth = lw * 2;
  ctx.stroke();
  ctx.strokeStyle = "#ffffff";
  ctx.lineWidth = lw;
  ctx.stroke();
  ctx.restore();
}

/** The same ring around a round target. */
export function focusRing(ctx: CanvasRenderingContext2D, x: number, y: number, r: number, scale: number) {
  // in the phone layout (see draw.ts) the ring stays round and its line is measured in screen pixels
  const lw = D.narrow() ? 3 : Math.max(3, 2.5 / Math.max(0.05, scale));
  D.upright(ctx, x, y, () => {
    ctx.beginPath();
    ctx.arc(0, 0, r, 0, Math.PI * 2);
    ctx.strokeStyle = "#05080d";
    ctx.lineWidth = lw * 2;
    ctx.stroke();
    ctx.strokeStyle = "#ffffff";
    ctx.lineWidth = lw;
    ctx.stroke();
  });
}
