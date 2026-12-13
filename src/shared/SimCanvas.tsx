"use client";

import { createContext, useContext, useEffect, useRef, useState, type CSSProperties } from "react";
import { installTextBoost } from "./simText";

/**
 * The lab dictionary of the course a canvas sits in (English → the language
 * shown), or null for English. A course's LessonView provides it, so the
 * description a screen reader hears is in the reader's language without each
 * lab having to translate its own label.
 */
export const SimDictionary = createContext<Record<string, string> | null>(null);

export interface PointerInfo {
  /** Logical x (0…width), whatever size or rotation the canvas is shown at. */
  x: number;
  /** Logical y (0…height). */
  y: number;
  /**
   * CSS pixels per logical pixel at the moment of the event: about 0.31 for a
   * 900-wide canvas on a 360 px phone, 1 on a desktop, about 0.75 in the
   * enlarged view on a phone. Divide a finger-sized distance by it to get a
   * hit radius in logical units (see hitRadius). Optional only so that labs
   * can still build PointerInfo objects of their own; SimCanvas always sets it.
   */
  scale?: number;
  /** "mouse" | "touch" | "pen", or "keyboard" for the virtual pointer. */
  pointerType?: string;
}

/** How the canvas is being shown right now; passed to the draw callback. */
export interface SimView {
  /** CSS pixels per logical pixel (see PointerInfo.scale). */
  scale: number;
  /** True while the lab is open in the enlarged (full-screen) view. */
  expanded: boolean;
  /** True while the canvas is drawn turned by 90° (enlarged view, phone held upright). */
  rotated: boolean;
}

/**
 * A hit radius in logical canvas units that is never smaller than `minCss`
 * CSS pixels on screen (default 22 px, i.e. a 44 px finger target). On a
 * desktop the logical radius comes back unchanged; on a phone, where the
 * canvas is scaled down, it grows:
 *
 *   if (Math.hypot(p.x - hx, p.y - hy) < hitRadius(p, 18)) grab();
 */
export function hitRadius(p: PointerInfo, logical: number, minCss = 22): number {
  const s = p.scale && p.scale > 0 ? p.scale : 1;
  return Math.max(logical, minCss / s);
}

interface SimCanvasProps {
  width?: number;
  height?: number;
  /**
   * Called every animation frame with logical (width x height) coordinates.
   * `view` says how large the canvas is on screen and whether it is enlarged.
   */
  draw: (ctx: CanvasRenderingContext2D, dt: number, t: number, view: SimView) => void;
  onPointerDown?: (p: PointerInfo) => void;
  onPointerMove?: (p: PointerInfo) => void;
  onPointerUp?: (p: PointerInfo) => void;
  onClick?: (p: PointerInfo) => void;
  /**
   * What the simulation shows, for assistive technology. Canvas pixels are
   * invisible to a screen reader, so without this the lab is a blank hole in
   * the page. Labs whose state is numeric should also render <Readouts>, which
   * is a live region and announces changes.
   */
  label?: string;
  /**
   * On a phone the canvas is shown scaled down, and the text sizes a lab sets
   * are raised as far as its drawing has room for (see simText.ts). Set this
   * to false for a lab whose text must keep its logical size.
   */
  boostText?: boolean;
}

/* Strings of the enlarged view. The course's lab dictionary (SimDictionary)
   is non-null exactly when the page is shown in German. */
const UI = {
  en: {
    enlarge: "Enlarge",
    enlargeLabel: "Enlarge the lab to fill the screen",
    close: "Close",
    closeLabel: "Close the enlarged view",
    jump: "Controls",
    jumpLabel: "Scroll between the simulation and its controls",
    dialog: "Enlarged lab",
  },
  de: {
    enlarge: "Vergrößern",
    enlargeLabel: "Labor bildschirmfüllend vergrößern",
    close: "Schließen",
    closeLabel: "Vergrößerte Ansicht schließen",
    jump: "Regler",
    jumpLabel: "Zwischen Simulation und Reglern scrollen",
    dialog: "Vergrößertes Labor",
  },
};

/** The element shown full-screen: the whole lab card, so its controls and readouts come along. */
function hostOf(wrap: HTMLElement): HTMLElement {
  return wrap.closest<HTMLElement>(".interactive") ?? wrap.closest<HTMLElement>(".lab-body") ?? wrap.parentElement ?? wrap;
}

/** The 2×2 part of the canvas's CSS transform, or null when it has none. */
function transform2x2(canvas: HTMLCanvasElement): [number, number, number, number] | null {
  const tf = getComputedStyle(canvas).transform;
  const m = tf && tf !== "none" ? tf.match(/matrix\(([^)]+)\)/) : null;
  if (!m) return null;
  const [a, b, c, d] = m[1].split(",").map(Number);
  return [a, b, c, d];
}

/**
 * Logical coordinates of a client point, whatever CSS size and rotation the
 * canvas is shown at. Its own (untransformed) box is offsetWidth ×
 * offsetHeight; the on-screen bounding box is centred on the same point, so
 * the inverse of the transform's 2×2 part maps an offset from the centre back
 * into the canvas.
 */
function clientToLogical(canvas: HTMLCanvasElement, clientX: number, clientY: number, width: number, height: number) {
  const rect = canvas.getBoundingClientRect();
  const w = canvas.offsetWidth || rect.width;
  const h = canvas.offsetHeight || rect.height;
  let dx = clientX - (rect.left + rect.width / 2);
  let dy = clientY - (rect.top + rect.height / 2);
  const m = transform2x2(canvas);
  if (m) {
    const [a, b, c, d] = m;
    const det = a * d - b * c;
    if (det) {
      [dx, dy] = [(d * dx - c * dy) / det, (-b * dx + a * dy) / det];
    }
  }
  return { x: ((dx + w / 2) / w) * width, y: ((dy + h / 2) / h) * height };
}

/**
 * A fixed-logical-size, DPI-aware canvas running a requestAnimationFrame loop.
 * The draw callback is kept in a ref that is refreshed after every render, so
 * closures always see the latest React state without restarting the loop.
 *
 * Interaction is pointer-driven, but every pointer gesture is also reachable
 * from the keyboard: the canvas is focusable, arrow keys steer a virtual
 * pointer (Shift for fine steps), and Enter/Space press and release it. That
 * makes drag-based labs operable without a mouse.
 *
 * Phones: a canvas without pointer handlers lets a vertical swipe scroll the
 * page (touch-action: pan-y from the stylesheet); one with pointer handlers
 * keeps the gesture for the lab (touch-action: none). On narrow or touch
 * screens an "Enlarge" button opens the whole lab card as a full-screen layer;
 * with the phone held upright the canvas is turned by 90° there so that it
 * runs along the long side of the screen. Pointer coordinates are mapped back
 * through that rotation here, so labs always receive logical coordinates.
 * PointerInfo.scale, hitRadius() and the draw callback's `view` tell a lab
 * how large one logical pixel is on screen. Canvas text is drawn larger on a
 * scaled-down canvas where the drawing has room for it (simText.ts).
 */
export default function SimCanvas({
  width = 900,
  height = 420,
  draw,
  onPointerDown,
  onPointerMove,
  onPointerUp,
  onClick,
  label,
  boostText = true,
}: SimCanvasProps) {
  const dict = useContext(SimDictionary);
  const say = (s: string) => dict?.[s] ?? s;
  const ui = dict ? UI.de : UI.en;
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);
  const enlargeRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const handlers = useRef({ draw, onPointerDown, onPointerMove, onPointerUp, onClick });
  const viewRef = useRef<SimView>({ scale: 1, expanded: false, rotated: false });
  const [expanded, setExpanded] = useState(false);
  // a lab that tracks the pointer needs the whole gesture; any other canvas lets the page scroll
  const tracksPointer = !!(onPointerDown || onPointerMove || onPointerUp);

  useEffect(() => {
    handlers.current = { draw, onPointerDown, onPointerMove, onPointerUp, onClick };
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    // keep the on-screen scale and rotation current for the labs and the draw callback
    const measure = () => {
      const w = canvas.offsetWidth;
      const m = transform2x2(canvas);
      viewRef.current = {
        scale: w > 0 ? w / width : 1,
        expanded: viewRef.current.expanded,
        rotated: !!m && Math.abs(m[1]) > Math.abs(m[0]),
      };
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(canvas);
    const text = boostText ? installTextBoost(ctx, () => viewRef.current.scale) : null;

    let running = true;
    let raf = 0;
    let last = performance.now();
    const frame = (now: number) => {
      if (!running) return;
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      text?.begin();
      ctx.clearRect(0, 0, width, height);
      handlers.current.draw(ctx, dt, now / 1000, viewRef.current);
      text?.end();
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);

    const toLogical = (ev: PointerEvent | MouseEvent): PointerInfo => ({
      ...clientToLogical(canvas, ev.clientX, ev.clientY, width, height),
      scale: viewRef.current.scale,
      pointerType: "pointerType" in ev && ev.pointerType ? ev.pointerType : "mouse",
    });
    const down = (ev: PointerEvent) => {
      try {
        canvas.setPointerCapture(ev.pointerId);
      } catch {
        /* synthetic events have no capturable pointer — fine */
      }
      handlers.current.onPointerDown?.(toLogical(ev));
    };
    const move = (ev: PointerEvent) => handlers.current.onPointerMove?.(toLogical(ev));
    const up = (ev: PointerEvent) => handlers.current.onPointerUp?.(toLogical(ev));
    const click = (ev: MouseEvent) => handlers.current.onClick?.(toLogical(ev));
    canvas.addEventListener("pointerdown", down);
    canvas.addEventListener("pointermove", move);
    canvas.addEventListener("pointerup", up);
    canvas.addEventListener("click", click);

    /* ---- keyboard: a virtual pointer, steered from the centre ---- */
    const vp = { x: width / 2, y: height / 2, held: false };
    const at = (): PointerInfo => ({ x: vp.x, y: vp.y, scale: viewRef.current.scale, pointerType: "keyboard" });
    // on a turned canvas the arrows keep meaning directions on the screen
    const TURNED: Record<string, string> = {
      ArrowUp: "ArrowLeft",
      ArrowDown: "ArrowRight",
      ArrowLeft: "ArrowDown",
      ArrowRight: "ArrowUp",
    };
    const key = (ev: KeyboardEvent) => {
      const step = ev.shiftKey ? 2 : 16;
      const k = viewRef.current.rotated ? (TURNED[ev.key] ?? ev.key) : ev.key;
      let moved = false;
      switch (k) {
        case "ArrowLeft":
          vp.x = Math.max(0, vp.x - step);
          moved = true;
          break;
        case "ArrowRight":
          vp.x = Math.min(width, vp.x + step);
          moved = true;
          break;
        case "ArrowUp":
          vp.y = Math.max(0, vp.y - step);
          moved = true;
          break;
        case "ArrowDown":
          vp.y = Math.min(height, vp.y + step);
          moved = true;
          break;
        case "Enter":
        case " ":
          ev.preventDefault();
          if (vp.held) {
            vp.held = false;
            handlers.current.onPointerUp?.(at());
            handlers.current.onClick?.(at());
          } else {
            vp.held = true;
            handlers.current.onPointerDown?.(at());
          }
          return;
        case "Home":
          vp.x = width / 2;
          vp.y = height / 2;
          moved = true;
          break;
        default:
          return;
      }
      if (moved) {
        ev.preventDefault();
        handlers.current.onPointerMove?.(at());
      }
    };
    const blur = () => {
      // never leave a drag stuck open when focus moves away
      if (vp.held) {
        vp.held = false;
        handlers.current.onPointerUp?.(at());
      }
    };
    canvas.addEventListener("keydown", key);
    canvas.addEventListener("blur", blur);

    return () => {
      running = false;
      cancelAnimationFrame(raf);
      ro.disconnect();
      text?.remove();
      canvas.removeEventListener("pointerdown", down);
      canvas.removeEventListener("pointermove", move);
      canvas.removeEventListener("pointerup", up);
      canvas.removeEventListener("click", click);
      canvas.removeEventListener("keydown", key);
      canvas.removeEventListener("blur", blur);
    };
  }, [width, height, boostText]);

  /* ---- the enlarged view: the lab card becomes a full-screen layer ---- */
  useEffect(() => {
    const wrap = wrapRef.current;
    if (!expanded || !wrap) return;
    const host = hostOf(wrap);
    const root = document.documentElement;
    const enlargeButton = enlargeRef.current;
    const pageY = window.scrollY;
    const before = {
      role: host.getAttribute("role"),
      modal: host.getAttribute("aria-modal"),
      label: host.getAttribute("aria-label"),
    };
    host.setAttribute("data-sim-full", "");
    host.setAttribute("role", "dialog");
    host.setAttribute("aria-modal", "true");
    if (before.label === null) {
      host.setAttribute("aria-label", host.querySelector("h2")?.textContent?.trim() || ui.dialog);
    }
    root.setAttribute("data-sim-locked", "");
    host.scrollTop = 0;
    viewRef.current = { ...viewRef.current, expanded: true };
    closeRef.current?.focus({ preventScroll: true });

    const close = () => setExpanded(false);
    const onKey = (ev: KeyboardEvent) => {
      if (ev.key === "Escape") {
        ev.preventDefault();
        close();
      }
    };
    // a modal layer: focus that wanders out of the lab card comes back to the close button
    const onFocusIn = (ev: FocusEvent) => {
      if (ev.target instanceof Node && !host.contains(ev.target)) closeRef.current?.focus({ preventScroll: true });
    };
    // Progressive enhancement: real full screen where the browser offers it for
    // an element (Android). iPhone Safari does not; the fixed layer is enough.
    let inFullscreen = false;
    const onFullscreen = () => {
      if (document.fullscreenElement === host) inFullscreen = true;
      else if (inFullscreen) close();
    };
    document.addEventListener("fullscreenchange", onFullscreen);
    if (window.matchMedia("(pointer: coarse)").matches && typeof host.requestFullscreen === "function" && !document.fullscreenElement) {
      host.requestFullscreen({ navigationUI: "hide" }).catch(() => {
        /* refused (no user activation, iframe, …): the fixed layer stays */
      });
    }
    document.addEventListener("keydown", onKey);
    document.addEventListener("focusin", onFocusIn);

    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("focusin", onFocusIn);
      document.removeEventListener("fullscreenchange", onFullscreen);
      // the page under the layer keeps its place (leaving full screen can move it)
      const restore = () => window.scrollTo({ top: pageY, behavior: "instant" });
      if (document.fullscreenElement === host) {
        document.addEventListener("fullscreenchange", restore, { once: true });
        void document.exitFullscreen().catch(() => {});
      }
      host.removeAttribute("data-sim-full");
      for (const [attr, value] of [
        ["role", before.role],
        ["aria-modal", before.modal],
        ["aria-label", before.label],
      ] as const) {
        if (value === null) host.removeAttribute(attr);
        else host.setAttribute(attr, value);
      }
      if (!document.querySelector("[data-sim-full]")) root.removeAttribute("data-sim-locked");
      viewRef.current = { ...viewRef.current, expanded: false };
      enlargeButton?.focus({ preventScroll: true });
      restore();
      requestAnimationFrame(restore);
      window.setTimeout(restore, 150);
    };
  }, [expanded, ui.dialog]);

  /** Enlarged view: jump between the canvas and the controls under it. */
  const jump = () => {
    const wrap = wrapRef.current;
    if (!wrap) return;
    const host = hostOf(wrap);
    const below = wrap.getBoundingClientRect().bottom - host.getBoundingClientRect().top + host.scrollTop - 60;
    host.scrollTo({ top: host.scrollTop < below - 20 ? below : 0 });
  };

  const canvasStyle: CSSProperties = {
    aspectRatio: `${width} / ${height}`,
    touchAction: tracksPointer ? "none" : undefined,
  };
  const wrapStyle = { "--sim-w": width, "--sim-h": height } as CSSProperties;

  return (
    <div
      ref={wrapRef}
      className="sim-wrap"
      style={wrapStyle}
      data-expanded={expanded ? "" : undefined}
      data-wide={width > height * 1.1 ? "" : undefined}
    >
      <div className="sim-stage">
        <canvas
          ref={canvasRef}
          className="sim-canvas"
          style={canvasStyle}
          tabIndex={0}
          role="application"
          aria-label={`${say(label ?? "Interactive simulation")}. ${say("Arrow keys move the pointer, Enter grabs and releases")}.`}
        />
      </div>
      <div className="sim-bar">
        <button
          ref={enlargeRef}
          type="button"
          className="sim-enlarge"
          onClick={() => setExpanded(true)}
          aria-label={ui.enlargeLabel}
          hidden={expanded}
        >
          <span aria-hidden="true">⤢</span> {ui.enlarge}
        </button>
        {expanded ? (
          <>
            <button type="button" className="sim-jump" onClick={jump} aria-label={ui.jumpLabel}>
              <span aria-hidden="true">⇅</span> <span className="sim-btn-text">{ui.jump}</span>
            </button>
            <button ref={closeRef} type="button" className="sim-close" onClick={() => setExpanded(false)} aria-label={ui.closeLabel}>
              <span aria-hidden="true">✕</span> <span className="sim-btn-text">{ui.close}</span>
            </button>
          </>
        ) : null}
      </div>
    </div>
  );
}
