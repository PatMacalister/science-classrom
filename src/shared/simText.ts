/**
 * Larger canvas text on phones.
 *
 * A lab draws on a logical canvas (typically 900 wide) that a phone shows at
 * about 0.4 of that size, which turns an 11 px label into 4 CSS px. While a
 * canvas is shown scaled down, its texts are therefore drawn larger, towards
 * TEXT_MIN_CSS CSS pixels on screen. How far depends on the drawing: a sparse
 * one has room for text twice as large, a dense one for hardly any, and
 * within one lab the captions may have room where the axis numbers have none.
 *
 * So the canvas watches its own frames. It records where every text, every
 * rectangle and every line is drawn and picks, for every label, the largest
 * boost (from STEPS) at which no text newly
 *   - runs into another text,
 *   - leaves the bitmap,
 *   - crosses the edge of a box (out of the one it sits in, or into another), or
 *   - runs into a line, a curve or a dot,
 * compared with the same frame at the lab's own sizes. A label is a font plus
 * a text without its numbers, so the numbers along an axis stay one size, and
 * so do the lines of a paragraph or the rows of a column. Different labels
 * in one font can end up at different sizes: legible where there is room
 * was preferred over uniform but small. A label gets its
 * boost when it is first seen and can only lose it afterwards (when a later
 * state of the lab turns out more crowded), so text never pulses.
 *
 * Only the drawing changes: a text grows around the point the lab anchored
 * it at, while the context's font, and with it everything a lab measures and
 * lays out, stays as the lab set it. At a scale of ACTIVE_BELOW and above
 * (desktop) every text call is passed straight through, and the other calls
 * are only wrapped during the frames that are being watched.
 */

/** Text is raised towards this size on screen, in CSS pixels. */
const TEXT_MIN_CSS = 8;
/** Texts are only enlarged while one logical pixel is smaller than this many CSS pixels. */
const ACTIVE_BELOW = 0.8;
/** Candidate upper limits for the growth of a text, largest first. */
const STEPS = [2, 1.8, 1.6, 1.45, 1.3, 1.15, 1];
/** Once the first frame is done, every n-th frame is checked. */
const CHECK_EVERY = 10;
const MAX_ITEMS = 600;
const MAX_LINES = 8000;
/** The air a text keeps around it, as a share of its height. */
const AIR = 0.08;

type Box = [number, number, number, number]; // left, top, right, bottom in bitmap pixels

interface TextItem {
  /** Font and text without its numbers; texts with the same label share one boost. */
  label: string;
  /** The box of the text as drawn, and the anchor it grows around. */
  box: Box;
  ax: number;
  ay: number;
  /** The font size the lab asked for, and the one that was drawn. */
  asked: number;
  drawn: number;
  /** The text and roughly where it is: the same text drawn twice (outline and fill) is one. */
  key: string;
}

const SIZE = /(\d+(?:\.\d+)?)px/;
/** What makes sibling texts differ: their numbers, and single letters ("Station A", "Station B"). */
const NUMBER = /[-−+]?\d+(?:[.,]\d+)*/g;
const LETTER = /(^|[\s(])[A-Za-z](?=$|[\s):,.])/g;

function raised(size: number, scale: number, limit: number): number {
  return limit <= 1 ? size : Math.max(size, Math.min(TEXT_MIN_CSS / scale, size * limit));
}

function boxAt(t: TextItem, scale: number, limit: number): Box {
  const k = raised(t.asked, scale, limit) / t.drawn;
  const [l, tp, r, b] = t.box;
  return [t.ax + (l - t.ax) * k, t.ay + (tp - t.ay) * k, t.ax + (r - t.ax) * k, t.ay + (b - t.ay) * k];
}

interface Problem {
  /** The one or two texts involved. */
  who: number[];
  /** How bad it is: a distance past the edge, an area shared, or a number of lines crossed. */
  amount: number;
}

/** What was drawn in one frame. `lines` holds x0, y0, x1, y1 and the number of the path for every segment. */
interface Frame {
  texts: TextItem[];
  rects: Box[];
  lines: number[];
}

function crosses(l: number[], k: number, b: Box): boolean {
  let x0 = l[k];
  let y0 = l[k + 1];
  let x1 = l[k + 2];
  let y1 = l[k + 3];
  if (Math.max(x0, x1) < b[0] || Math.min(x0, x1) > b[2] || Math.max(y0, y1) < b[1] || Math.min(y0, y1) > b[3]) return false;
  // clip the segment to the box's columns, then compare rows
  if (x0 > x1) [x0, y0, x1, y1] = [x1, y1, x0, y0];
  if (x1 - x0 > 1e-6) {
    const m = (y1 - y0) / (x1 - x0);
    if (x0 < b[0]) [x0, y0] = [b[0], y0 + m * (b[0] - x0)];
    if (x1 > b[2]) [x1, y1] = [b[2], y1 + m * (b[2] - x1)];
  }
  return Math.max(y0, y1) >= b[1] && Math.min(y0, y1) <= b[3];
}

/**
 * The problems of a frame's texts for the given boxes, by a key that is the
 * same for the same texts at any size. `near` lists, for every text, the
 * segments that can come into reach at all.
 */
function problems(f: Frame, boxes: Box[], near: number[][], w: number, h: number): Map<string, Problem> {
  const { texts, rects, lines } = f;
  const out = new Map<string, Problem>();
  const n = texts.length;
  // texts keep a little air around them
  const padded = boxes.map((a): Box => {
    const p = Math.max(1, AIR * (a[3] - a[1]));
    return [a[0] - p, a[1] - p, a[2] + p, a[3] + p];
  });
  for (let i = 0; i < n; i++) {
    const a = boxes[i];
    const past = Math.max(-a[0], -a[1], a[2] - w, a[3] - h);
    if (past > 2) out.set(`e${i}`, { who: [i], amount: past });
    // a rectangle whose edge the text crosses: the smaller of the parts inside and outside
    const pa = padded[i];
    const area = (pa[2] - pa[0]) * (pa[3] - pa[1]);
    for (let j = 0; j < rects.length; j++) {
      const q = rects[j];
      const iw = Math.min(pa[2], q[2]) - Math.max(pa[0], q[0]);
      if (iw <= 0) continue;
      const ih = Math.min(pa[3], q[3]) - Math.max(pa[1], q[1]);
      if (ih <= 0) continue;
      const part = Math.min(iw * ih, area - iw * ih);
      if (part > 2) out.set(`b${i}.${j}`, { who: [i], amount: part });
    }
    // the lines, curves and dots it touches, counted by path
    let paths = 0;
    let lastPath = -1;
    for (const k of near[i]) {
      if (lines[k + 4] === lastPath || !crosses(lines, k, pa)) continue;
      lastPath = lines[k + 4];
      paths++;
    }
    if (paths) out.set(`l${i}`, { who: [i], amount: paths });
    for (let j = i + 1; j < n; j++) {
      const pb = padded[j];
      const ow = Math.min(pa[2], pb[2]) - Math.max(pa[0], pb[0]);
      if (ow <= 0) continue;
      const oh = Math.min(pa[3], pb[3]) - Math.max(pa[1], pb[1]);
      if (oh <= 0) continue;
      if (texts[i].key === texts[j].key) continue;
      out.set(`o${i}.${j}`, { who: [i, j], amount: ow * oh });
    }
  }
  return out;
}

/** A problem the lab has at its own sizes may stay, but not get worse. */
function tolerable(key: string, now: number, before: number | undefined): boolean {
  if (before === undefined) return false;
  return key[0] === "l" ? now <= before : now <= before * 1.1 + 4;
}

export interface TextBoost {
  /** Call before a frame is drawn. */
  begin(): void;
  /** Call after a frame is drawn. */
  end(): void;
  /** Gives the context its own methods back. */
  remove(): void;
}

/**
 * Wraps the context's text calls (and, to watch a frame, its rectangle and
 * path calls). `scale` returns the current CSS pixels per logical pixel.
 */
export function installTextBoost(ctx: CanvasRenderingContext2D, scale: () => number): TextBoost {
  const own = ctx as unknown as Record<string, unknown>;
  const native = Object.getPrototypeOf(ctx) as CanvasRenderingContext2D;

  /** The upper limit for the growth of each label, once chosen. */
  const limits = new Map<string, number>();
  /** A text that continues a column (the next line of a paragraph) → the label of the column's first text. */
  const columns = new Map<string, string>();
  let active = false;
  let recording = false;
  let first = true;
  let frameNo = 0;
  let forScale = 0;
  let texts: TextItem[] = [];
  let rects: Box[] = [];
  let lines: number[] = [];
  let path = 0;
  let penX = 0;
  let penY = 0;
  let lastFont = "";
  let lastAlign = "";

  const device = (x0: number, y0: number, x1: number, y1: number): Box => {
    const t = ctx.getTransform();
    const xs = [t.a * x0 + t.c * y0, t.a * x1 + t.c * y0, t.a * x0 + t.c * y1, t.a * x1 + t.c * y1];
    const ys = [t.b * x0 + t.d * y0, t.b * x1 + t.d * y0, t.b * x0 + t.d * y1, t.b * x1 + t.d * y1];
    return [Math.min(...xs) + t.e, Math.min(...ys) + t.f, Math.max(...xs) + t.e, Math.max(...ys) + t.f];
  };

  /** Records a text that is about to be drawn in the context's current font. */
  const note = (str: string, font: string, ownLabel: string, asked: number, drawn: number, x: number, y: number, maxWidth?: number) => {
    if (texts.length >= MAX_ITEMS || ctx.globalAlpha < 0.08 || !str.trim()) return;
    const m = ctx.measureText(str);
    let l = m.actualBoundingBoxLeft;
    let r = m.actualBoundingBoxRight;
    if (maxWidth !== undefined && m.width > maxWidth && m.width > 0) {
      l *= maxWidth / m.width;
      r *= maxWidth / m.width;
    }
    const t = ctx.getTransform();
    const ax = t.a * x + t.c * y + t.e;
    const ay = t.b * x + t.d * y + t.f;
    const pitch = Math.hypot(t.b, t.d) * asked;
    // the next text of a column: same font and alignment, straight below the last one
    const prev = texts[texts.length - 1];
    const align = ctx.textAlign;
    let label = ownLabel;
    if (prev && font === lastFont && align === lastAlign && Math.abs(ax - prev.ax) < 1 && ay > prev.ay + 1 && ay - prev.ay < 2.6 * pitch) {
      label = prev.label;
      columns.set(ownLabel, label);
    } else {
      columns.delete(ownLabel);
    }
    lastFont = font;
    lastAlign = align;
    texts.push({
      label,
      box: device(x - l, y - m.actualBoundingBoxAscent, x + r, y + m.actualBoundingBoxDescent),
      ax,
      ay,
      asked,
      drawn,
      key: `${str}@${Math.round(ax / 6)},${Math.round(ay / 6)}`,
    });
  };

  const text = (stroke: boolean, value: unknown, x: number, y: number, maxWidth?: number) => {
    const draw = stroke ? native.strokeText : native.fillText;
    const go = () => (maxWidth === undefined ? draw.call(ctx, value as string, x, y) : draw.call(ctx, value as string, x, y, maxWidth));
    if (!active) return go();
    const str = String(value);
    const font = ctx.font;
    const m = SIZE.exec(font);
    if (!m) return go();
    const ownLabel = `${font}\n${str.replace(NUMBER, "#").replace(LETTER, "$1#")}`;
    const limit = limits.get(columns.get(ownLabel) ?? ownLabel) ?? 1;
    const asked = Number(m[1]);
    const to = Math.round(raised(asked, forScale, limit) * 100) / 100;
    if (to > asked) ctx.font = font.replace(SIZE, `${to}px`);
    if (recording) note(str, font, ownLabel, asked, Math.max(asked, to), x, y, maxWidth);
    go();
    if (to > asked) ctx.font = font;
  };
  own.fillText = (value: unknown, x: number, y: number, maxWidth?: number) => text(false, value, x, y, maxWidth);
  own.strokeText = (value: unknown, x: number, y: number, maxWidth?: number) => text(true, value, x, y, maxWidth);

  /* ---- watching a frame: rectangles and paths, wrapped only while it is drawn ---- */
  const point = (x: number, y: number): [number, number] => {
    const t = ctx.getTransform();
    return [t.a * x + t.c * y + t.e, t.b * x + t.d * y + t.f];
  };
  const lineTo = (x: number, y: number) => {
    const [px, py] = point(x, y);
    if (lines.length < MAX_LINES * 5) lines.push(penX, penY, px, py, path);
    penX = px;
    penY = py;
  };
  const moveTo = (x: number, y: number) => {
    [penX, penY] = point(x, y);
    path++;
  };
  const noteRect = (x: number, y: number, w: number, h: number) => {
    const b = device(Math.min(x, x + w), Math.min(y, y + h), Math.max(x, x + w), Math.max(y, y + h));
    const bw = b[2] - b[0];
    const bh = b[3] - b[1];
    if (bw * bh > 0.4 * ctx.canvas.width * ctx.canvas.height) return; // a background
    // a box that can hold text; anything smaller (a bar, a swatch, a hairline) counts as lines
    if (bw >= 24 && bh >= 16 && rects.length < MAX_ITEMS) {
      rects.push(b);
      return;
    }
    path++;
    if (lines.length < MAX_LINES * 5) {
      lines.push(b[0], b[1], b[2], b[1], path, b[2], b[1], b[2], b[3], path, b[2], b[3], b[0], b[3], path, b[0], b[3], b[0], b[1], path);
    }
    path++;
  };
  const noteArc = (x: number, y: number, rx: number, ry: number, from: number, to: number) => {
    const whole = Math.abs(to - from) >= Math.PI * 2 - 1e-6;
    const n = Math.max(rx, ry) < 14 ? 6 : 16;
    const a0 = whole ? 0 : from;
    const a1 = whole ? Math.PI * 2 : to;
    for (let i = 0; i <= n; i++) {
      const a = a0 + ((a1 - a0) * i) / n;
      const px = x + rx * Math.cos(a);
      const py = y + ry * Math.sin(a);
      if (i === 0) moveTo(px, py);
      else lineTo(px, py);
    }
  };
  type Fn = (...args: number[]) => void;
  const call = (name: string, args: unknown[]) => (native as unknown as Record<string, (...a: unknown[]) => void>)[name].apply(ctx, args);
  const watchers: Record<string, Fn> = {
    fillRect: noteRect,
    strokeRect: noteRect,
    rect: noteRect,
    roundRect: noteRect,
    beginPath: () => {
      path++;
    },
    moveTo,
    lineTo,
    closePath: () => {
      path++;
    },
    quadraticCurveTo: (_cx, _cy, x, y) => lineTo(x, y),
    bezierCurveTo: (_ax, _ay, _bx, _by, x, y) => lineTo(x, y),
    arcTo: (_x1, _y1, x, y) => lineTo(x, y),
    arc: (x, y, r, from, to) => noteArc(x, y, r, r, from, to),
    ellipse: (x, y, rx, ry, _rot, from, to) => noteArc(x, y, rx, ry, from, to),
  };
  const watch = (on: boolean) => {
    for (const name of Object.keys(watchers)) {
      if (!on) delete own[name];
      else if (typeof (native as unknown as Record<string, unknown>)[name] === "function") {
        own[name] = (...args: unknown[]) => {
          watchers[name](...(args as number[]));
          return call(name, args);
        };
      }
    }
  };

  /**
   * Lowers the limits in `next` until the frame just drawn has no problem
   * that it would not also have at the lab's own sizes.
   */
  const solve = (next: Map<string, number>) => {
    const w = ctx.canvas.width;
    const h = ctx.canvas.height;
    const frame: Frame = { texts, rects, lines };
    // the segments in reach of each text at its smallest or its largest
    const near = texts.map((t) => {
      const a = boxAt(t, forScale, 1);
      const b = boxAt(t, forScale, STEPS[0]);
      const p = AIR * (b[3] - b[1]) + 2;
      const reach: Box = [Math.min(a[0], b[0]) - p, Math.min(a[1], b[1]) - p, Math.max(a[2], b[2]) + p, Math.max(a[3], b[3]) + p];
      const hit: number[] = [];
      for (let k = 0; k < lines.length; k += 5) if (crosses(lines, k, reach)) hit.push(k);
      return hit;
    });
    const at = (lim: (t: TextItem) => number) => problems(frame, texts.map((t) => boxAt(t, forScale, lim(t))), near, w, h);
    const base = at(() => 1);
    const limit = (t: TextItem) => next.get(t.label) ?? 1;
    const growth = (t: TextItem) => raised(t.asked, forScale, limit(t)) / t.asked;
    for (let round = 0; round < 60; round++) {
      const down = new Set<string>();
      for (const [key, { who, amount }] of at(limit)) {
        if (tolerable(key, amount, base.get(key)?.amount)) continue;
        // of two texts that collide, the one that has grown more gives way
        const grown = who.filter((i) => growth(texts[i]) > 1.001);
        if (grown.length === 2 && texts[grown[0]].label !== texts[grown[1]].label) {
          const [a, b] = grown.map((i) => growth(texts[i]));
          if (Math.abs(a - b) > 0.01) grown.splice(a > b ? 1 : 0, 1);
        }
        for (const i of grown) down.add(texts[i].label);
      }
      if (!down.size) break;
      for (const label of down) {
        const now = next.get(label) ?? 1;
        next.set(label, STEPS.find((s) => s < now) ?? 1);
      }
    }
  };

  return {
    begin() {
      const s = scale();
      if (s !== forScale) {
        // shown at another size: start over
        forScale = s;
        active = s > 0 && s < ACTIVE_BELOW;
        first = true;
        frameNo = 0;
        limits.clear();
        columns.clear();
      }
      recording = active && (first || frameNo % CHECK_EVERY === 0);
      frameNo++;
      if (recording) {
        texts = [];
        rects = [];
        lines = [];
        lastFont = "";
        watch(true);
      }
    },
    end() {
      if (!recording) return;
      recording = false;
      first = false;
      watch(false);
      const next = new Map(limits);
      // a label seen for the first time starts at the top
      for (const t of texts) if (!next.has(t.label)) next.set(t.label, STEPS[0]);
      solve(next);
      for (const [label, limit] of next) limits.set(label, limit);
    },
    remove() {
      watch(false);
      delete own.fillText;
      delete own.strokeText;
    },
  };
}
