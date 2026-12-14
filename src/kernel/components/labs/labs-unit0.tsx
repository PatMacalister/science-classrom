"use client";

import { useState } from "react";
import SimCanvas, { type SimView } from "@/shared/SimCanvas";
import { Controls, PickSlider, Readout, Readouts, Segmented, Slider, T, TextField, useTl } from "@/kernel/components/controls";
import { pickTarget } from "@/kernel/components/labs/touch";
import { focusFrame, useCanvasKeys } from "@/kernel/components/labs/keys";
import { StepBar, useStepper } from "@/kernel/components/labs/stepper";
import { addBytes, asSigned, bitsOf, hex, utf8Encode } from "@/kernel/lib/algo/bits";
import { depthOf, huffman, leaves, runLength, type HNode } from "@/kernel/lib/algo/huffman";
import { fmtInt, fmtSig } from "@/kernel/lib/sim/helpers";
import { tl as ctl } from "@/kernel/lib/labStrings";
import * as D from "@/kernel/lib/sim/draw";

/* =====================================================================
 * Lab 0.1 — One byte, four readings. Two bytes A and B whose bits can be
 * toggled, each read as an unsigned number, a two's-complement number, two
 * hex digits and a character, and their sum added column by column with
 * the carries shown.
 * ===================================================================== */

const BIT_X = (i: number) => 150 + i * 62;
const BIT_W = 50;
const ROW_Y = { a: 112, b: 190, sum: 290 };

const BITS_SCENE =
  "Two bytes A and B as rows of eight bits that can be toggled, each read as an unsigned number, a signed number and two hexadecimal digits, and their sum below with the carries above the columns";
const BITS_KEYS = "Arrow keys move the frame from bit to bit and between A and B, Space or Enter flips the framed bit, 0 and 1 set it";

function asChar(v: number): string {
  if (v >= 33 && v <= 126) return String.fromCharCode(v);
  if (v === 32) return "space";
  return v < 32 || v === 127 ? "control code" : "not ASCII";
}

export function BitsLab() {
  const [a, setA] = useState(100);
  const [b, setB] = useState(50);
  const sum = addBytes(a, b);
  // the keyboard cursor: bit 0…7 of A, 8…15 of B, in the order they are drawn
  const [cursor, setCursor] = useState(7);
  const flip = (hit: number) => {
    const mask = 1 << (7 - (hit % 8));
    if (hit < 8) setA(a ^ mask);
    else setB(b ^ mask);
  };
  const keys = useCanvasKeys(BITS_SCENE, BITS_KEYS, (key) => {
    const col = cursor % 8;
    const bit = ((cursor < 8 ? a : b) >> (7 - col)) & 1;
    switch (key) {
      case "arrowleft":
        setCursor(cursor - col + Math.max(0, col - 1));
        return true;
      case "arrowright":
        setCursor(cursor - col + Math.min(7, col + 1));
        return true;
      case "arrowup":
        setCursor(col);
        return true;
      case "arrowdown":
        setCursor(8 + col);
        return true;
      case " ":
      case "enter":
        flip(cursor);
        return true;
      case "0":
      case "1":
        if (bit !== Number(key)) flip(cursor);
        return true;
      default:
        return false;
    }
  });

  const row = (ctx: CanvasRenderingContext2D, name: string, v: number, y: number, color: string) => {
    D.label(ctx, name, 80, y + 25, { size: 15, bold: true, color, maxW: 120 });
    bitsOf(v).forEach((bit, i) => {
      D.cell(ctx, BIT_X(i), y, BIT_W, 50, String(bit), {
        fill: bit ? D.alpha(color, 0.28) : D.COL.cell,
        stroke: bit ? color : D.COL.line,
        size: 24,
        bold: true,
        color: bit ? D.COL.text : D.COL.muted,
      });
    });
    D.label(ctx, `${v}`, 690, y + 25, { size: 18, bold: true, mono: true });
    D.label(ctx, `${asSigned(v)}`.replace("-", "−"), 770, y + 25, { size: 18, bold: true, mono: true });
    D.label(ctx, hex(v), 846, y + 25, { size: 18, bold: true, mono: true, color: D.COL.amber });
  };

  const draw = (ctx: CanvasRenderingContext2D, _dt: number, _t: number, view: SimView) => {
    ctx.fillStyle = D.COL.space;
    ctx.fillRect(0, 0, 900, 440);
    D.panel(ctx, 10, 10, 880, 420);
    D.label(ctx, "place value", 80, 40, { size: 12, color: D.COL.muted, maxW: 120 });
    [128, 64, 32, 16, 8, 4, 2, 1].forEach((pv, i) => D.label(ctx, String(pv), BIT_X(i) + BIT_W / 2, 40, { size: 13, color: D.COL.muted, mono: true }));
    D.label(ctx, "unsigned", 690, 40, { size: 12, color: D.COL.muted, maxW: 76 });
    D.label(ctx, "signed", 770, 40, { size: 12, color: D.COL.muted, maxW: 70 });
    D.label(ctx, "hex", 846, 40, { size: 12, color: D.COL.muted });
    // carries: the carry out of a column is drawn above the column to its left
    D.label(ctx, "carry", 80, 76, { size: 12, color: D.COL.muted, maxW: 120 });
    sum.carries.forEach((c, i) => {
      if (!c) return;
      const x = i === 0 ? BIT_X(0) - 34 : BIT_X(i - 1) + BIT_W / 2;
      D.label(ctx, "1", x, 76, { size: 15, bold: true, mono: true, color: i === 0 ? D.COL.bad : D.COL.amber });
    });
    row(ctx, "A", a, ROW_Y.a, D.COL.s1);
    row(ctx, "B", b, ROW_Y.b, D.COL.s3);
    if (keys.focused) focusFrame(ctx, BIT_X(cursor % 8) - 3, (cursor < 8 ? ROW_Y.a : ROW_Y.b) - 3, BIT_W + 6, 56, view.scale, 7);
    D.label(ctx, "+", 118, ROW_Y.b + 25, { size: 22, bold: true, color: D.COL.muted });
    D.wire(ctx, [[110, 264], [880, 264]], D.COL.line, 2);
    row(ctx, "A + B", sum.sum, ROW_Y.sum, D.COL.accent);
    const note = sum.carryOut
      ? "A carry leaves the byte: as unsigned numbers the true sum does not fit into 8 bits."
      : sum.signedOverflow
        ? "Two numbers of one sign gave a result of the other sign: as signed numbers this sum has overflowed."
        : "The sum fits: both readings of the result are correct.";
    D.wrapText(ctx, note, 150, 378, 700, 20, { size: 14, color: sum.carryOut || sum.signedOverflow ? D.COL.amber : D.COL.good });
  };

  const targets = [...bitsOf(a).map((_, i) => ({ x: BIT_X(i) + BIT_W / 2, y: ROW_Y.a + 25, hw: BIT_W / 2, hh: 25 })), ...bitsOf(b).map((_, i) => ({ x: BIT_X(i) + BIT_W / 2, y: ROW_Y.b + 25, hw: BIT_W / 2, hh: 25 }))];

  return (
    <>
      <div {...keys.wrap}>
        <SimCanvas
          width={900}
          height={440}
          draw={draw}
          label={BITS_SCENE}
          onClick={(p) => {
            const hit = pickTarget(p, targets);
            if (hit < 0) return;
            setCursor(hit);
            flip(hit);
          }}
        />
      </div>
      <Controls>
        <Slider label="Byte A (as unsigned number)" min={0} max={255} step={1} value={a} onChange={setA} />
        <Slider label="Byte B (as unsigned number)" min={0} max={255} step={1} value={b} onChange={setB} />
      </Controls>
      <Readouts>
        <Readout label="A in bits" value={bitsOf(a).join("").replace(/(.{4})/, "$1 ")} />
        <Readout label="B in bits" value={bitsOf(b).join("").replace(/(.{4})/, "$1 ")} />
        <Readout label="A: unsigned, signed, hex" value={`${a} · ${asSigned(a)} · ${hex(a)}`} />
        <Readout label="A as a character" value={asChar(a)} />
        <Readout label="B: unsigned, signed, hex" value={`${b} · ${asSigned(b)} · ${hex(b)}`} />
        <Readout label="Sum in 8 bits: unsigned, signed, hex" value={`${sum.sum} · ${asSigned(sum.sum)} · ${hex(sum.sum)}`} tone="amber" />
        <Readout label="True sum (unsigned reading)" value={String(a + b)} />
        <Readout label="True sum (signed reading)" value={String(asSigned(a) + asSigned(b))} />
        <Readout label="Carry out of the top bit" value={sum.carryOut ? "yes" : "no"} tone={sum.carryOut ? "warn" : "good"} />
        <Readout label="Signed overflow" value={sum.signedOverflow ? "yes" : "no"} tone={sum.signedOverflow ? "warn" : "good"} />
      </Readouts>
    </>
  );
}

/* =====================================================================
 * Lab 0.2 — Text as UTF-8 bytes, and a picture as a grid of pixels. The
 * text side runs a real UTF-8 encoder on whatever is typed. The picture
 * side samples one procedural scene at the chosen resolution and bit
 * depth and reports the size of the raw data.
 * ===================================================================== */

const BYTE_COLORS = [D.COL.s1, D.COL.s5, D.COL.s2, D.COL.s3];
const PX_SIZES = [8, 16, 32, 64];
const PX_DEPTHS = [1, 4, 8, 24];

/** The scene: a sky, a sun and two hills, as red, green and blue from 0 to 1. */
function scene(u: number, v: number): [number, number, number] {
  const sun = Math.hypot(u - 0.72, v - 0.28);
  if (sun < 0.13) return [1, 0.86, 0.35];
  const hill1 = 0.72 + 0.1 * Math.sin(u * 6.2 + 0.6);
  const hill2 = 0.82 + 0.07 * Math.sin(u * 9.5 + 2.4);
  if (v > hill2) return [0.12, 0.42, 0.22];
  if (v > hill1) return [0.2, 0.6, 0.33];
  const glow = Math.max(0, 1 - sun / 0.6);
  return [0.25 + 0.55 * glow * (1 - v), 0.45 + 0.3 * glow, 0.85 - 0.35 * v];
}

/** One pixel reduced to the given bit depth, as an rgb() colour. */
function quantise([r, g, b]: [number, number, number], depth: number): string {
  const q = (x: number, levels: number) => Math.round(Math.round(x * (levels - 1)) * (255 / (levels - 1)));
  if (depth === 24) return `rgb(${q(r, 256)},${q(g, 256)},${q(b, 256)})`;
  if (depth === 8) return `rgb(${q(r, 8)},${q(g, 8)},${q(b, 4)})`;
  const grey = 0.299 * r + 0.587 * g + 0.114 * b;
  const level = depth === 1 ? (grey > 0.5 ? 255 : 0) : q(grey, 16);
  return `rgb(${level},${level},${level})`;
}

function fmtBytes(n: number): string {
  if (n < 1024) return `${fmtInt(n)} B`;
  if (n < 1024 * 1024) return `${fmtSig(n / 1024, 3)} KiB`;
  return `${fmtSig(n / (1024 * 1024), 3)} MiB`;
}

export function TextPixelsLab() {
  const tl = useTl();
  const [mode, setMode] = useState<"text" | "picture">("text");
  const [text, setText] = useState("Grüße €5 😀");
  const [sizeIdx, setSizeIdx] = useState(1);
  const [depthIdx, setDepthIdx] = useState(3);
  const encoded = utf8Encode(text);
  const shown = encoded.slice(0, 12);
  const byteCount = encoded.reduce((s, e) => s + e.bytes.length, 0);
  const side = PX_SIZES[sizeIdx];
  const depth = PX_DEPTHS[depthIdx];
  const rawBytes = Math.ceil((side * side * depth) / 8);

  const draw = (ctx: CanvasRenderingContext2D) => {
    ctx.fillStyle = D.COL.space;
    ctx.fillRect(0, 0, 900, 440);
    D.panel(ctx, 10, 10, 880, 420);
    if (mode === "text") {
      const colW = Math.min(110, 860 / Math.max(1, shown.length));
      D.label(ctx, "character", 26, 52, { size: 12, color: D.COL.muted, align: "left" });
      D.label(ctx, "code point", 26, 122, { size: 12, color: D.COL.muted, align: "left" });
      D.label(ctx, "UTF-8 bytes (hex)", 26, 172, { size: 12, color: D.COL.muted, align: "left" });
      shown.forEach((e, i) => {
        const cx = 20 + colW * (i + 0.5);
        const color = BYTE_COLORS[e.bytes.length - 1];
        D.label(ctx, e.char === " " ? "␣" : e.char, cx, 86, { size: 30, bold: true });
        D.label(ctx, `U+${hex(e.cp, 4)}`, cx, 144, { size: 13, mono: true, color: D.COL.muted, maxW: colW - 6 });
        e.bytes.forEach((byte, k) => {
          D.cell(ctx, cx - Math.min(26, colW / 2 - 4), 190 + k * 40, Math.min(52, colW - 8), 32, hex(byte), { fill: D.alpha(color, 0.22), stroke: color, size: 15, bold: true });
        });
      });
      if (encoded.length > shown.length) D.label(ctx, "only the first 12 characters are drawn", 450, 372, { size: 12, color: D.COL.muted });
      [1, 2, 3, 4].forEach((n, i) => {
        D.cell(ctx, 150 + i * 170, 392, 22, 22, "", { fill: D.alpha(BYTE_COLORS[i], 0.22), stroke: BYTE_COLORS[i] });
        D.label(ctx, n === 1 ? "1 byte" : `${n} ${ctl("bytes")}`, 180 + i * 170, 404, { size: 12, color: D.COL.text, align: "left" });
      });
    } else {
      const cellPx = 380 / side;
      for (let y = 0; y < side; y++) {
        for (let x = 0; x < side; x++) {
          ctx.fillStyle = quantise(scene((x + 0.5) / side, (y + 0.5) / side), depth);
          ctx.fillRect(40 + x * cellPx, 30 + y * cellPx, cellPx + 0.6, cellPx + 0.6);
        }
      }
      ctx.strokeStyle = D.COL.line;
      ctx.lineWidth = 1.5;
      ctx.strokeRect(40, 30, 380, 380);
      D.label(ctx, "pixels", 660, 70, { size: 13, color: D.COL.muted });
      D.label(ctx, `${side} × ${side} = ${fmtInt(side * side)}`, 660, 100, { size: 24, bold: true, mono: true });
      D.label(ctx, "bits per pixel", 660, 160, { size: 13, color: D.COL.muted });
      D.label(ctx, String(depth), 660, 190, { size: 24, bold: true, mono: true, color: D.COL.amber });
      D.label(ctx, "different colours possible", 660, 250, { size: 13, color: D.COL.muted });
      D.label(ctx, fmtInt(2 ** depth), 660, 280, { size: 24, bold: true, mono: true, color: D.COL.amber });
      D.label(ctx, "size of the raw data", 660, 340, { size: 13, color: D.COL.muted });
      D.label(ctx, fmtBytes(rawBytes), 660, 370, { size: 24, bold: true, mono: true, color: D.COL.accent });
    }
  };

  return (
    <>
      <SimCanvas
        width={900}
        height={440}
        draw={draw}
        label="Either the characters of a typed text with their Unicode code points and UTF-8 bytes, or one small scene drawn as a grid of pixels at the chosen resolution and number of bits per pixel"
      />
      <Controls>
        <Segmented label="Show" options={[{ value: "text", label: "Text as bytes" }, { value: "picture", label: "Picture as pixels" }]} value={mode} onChange={setMode} />
        {mode === "text" ? (
          <TextField label="Your text" value={text} onChange={setText} maxLength={40} />
        ) : (
          <>
            <PickSlider label="Pixels per side" values={PX_SIZES} index={sizeIdx} onChange={setSizeIdx} fmt={(v) => `${v}`} />
            <PickSlider label="Bits per pixel" values={PX_DEPTHS} index={depthIdx} onChange={setDepthIdx} fmt={(v) => `${v}`} />
          </>
        )}
      </Controls>
      {mode === "text" ? (
        <Readouts>
          <Readout label="Characters (code points)" value={String(encoded.length)} />
          <Readout label="Bytes in UTF-8" value={String(byteCount)} tone="amber" />
          <Readout label="Bytes at a fixed 4 per character" value={String(encoded.length * 4)} />
          <Readout label="Characters outside ASCII" value={String(encoded.filter((e) => e.cp > 127).length)} />
          <Readout label="All bytes in hex" value={encoded.flatMap((e) => e.bytes.map((x) => hex(x))).join(" ") || "–"} />
        </Readouts>
      ) : (
        <Readouts>
          <Readout label="Pixels" value={fmtInt(side * side)} />
          <Readout label="Bits per pixel" value={String(depth)} />
          <Readout label="Raw size" value={`${fmtInt(rawBytes)} ${tl("bytes")}`} tone="amber" />
          <Readout label="A 1920 × 1080 screen at this depth" value={fmtBytes(Math.ceil((1920 * 1080 * depth) / 8))} />
          <Readout label="A 12-megapixel photo at this depth" value={fmtBytes(Math.ceil((12e6 * depth) / 8))} />
        </Readouts>
      )}
    </>
  );
}

/* =====================================================================
 * Lab 0.3 — Huffman's algorithm, one merge at a time. The forest starts
 * as one leaf per symbol; each step joins the two lightest trees. The
 * finished tree gives every symbol its code, and the message length is
 * compared with a fixed-length code and with Shannon's lower bound.
 * ===================================================================== */

const showSym = (s: string) => (s === " " ? "␣" : s);

export function HuffmanLab() {
  const tl = useTl();
  const [text, setText] = useState("abracadabra");
  const msg = text.length ? text : "a";
  const h = huffman(msg);
  const st = useStepper(h.stages.length - 1);
  const forest = h.stages[st.step];
  const done = st.step === st.max;
  const n = [...msg].length;
  const runs = runLength(msg);
  const newest = forest.reduce((m, t) => Math.max(m, t.sym === undefined ? t.id : -1), -1);

  const draw = (ctx: CanvasRenderingContext2D) => {
    ctx.fillStyle = D.COL.space;
    ctx.fillRect(0, 0, 900, 440);
    D.panel(ctx, 10, 10, 880, 420);
    const totalLeaves = h.freq.length;
    const slot = 860 / totalLeaves;
    const maxDepth = Math.max(1, ...h.stages[h.stages.length - 1].map(depthOf));
    const rowH = Math.min(62, 290 / maxDepth);
    const baseY = 350;
    const r = Math.max(11, Math.min(18, slot * 0.36));
    let x0 = 20;
    /** Draws a tree into the slots starting at `left`; returns the x of its root. */
    const tree = (node: HNode, left: number, code: string): number => {
      const y = baseY - depthOf(node) * rowH;
      if (node.sym !== undefined) {
        const cx = left + slot / 2;
        D.cell(ctx, cx - r, y - r, 2 * r, 2 * r, showSym(node.sym), { fill: D.COL.cellLit, stroke: D.COL.s1, size: 16, bold: true });
        D.label(ctx, String(node.w), cx, y + r + 13, { size: 13, color: D.COL.muted, mono: true });
        if (done) D.label(ctx, code || "0", cx, y + r + 32, { size: 13, color: D.COL.amber, mono: true, bold: true, maxW: slot - 2 });
        return cx;
      }
      const wl = leaves(node.left!) * slot;
      const lx = tree(node.left!, left, code + "0");
      const rx = tree(node.right!, left + wl, code + "1");
      const cx = (lx + rx) / 2;
      const yl = baseY - depthOf(node.left!) * rowH;
      const yr = baseY - depthOf(node.right!) * rowH;
      D.wire(ctx, [[cx, y], [lx, yl - r]], D.COL.muted, 1.5);
      D.wire(ctx, [[cx, y], [rx, yr - r]], D.COL.muted, 1.5);
      if (done && slot > 44) {
        D.label(ctx, "0", (cx + lx) / 2 - 9, (y + yl - r) / 2, { size: 12, color: D.COL.amber, mono: true });
        D.label(ctx, "1", (cx + rx) / 2 + 9, (y + yr - r) / 2, { size: 12, color: D.COL.amber, mono: true });
      }
      const hot = node.id === newest;
      D.dot(ctx, cx, y, r, hot ? D.alpha(D.COL.accent, 0.35) : D.COL.cell);
      D.ring(ctx, cx, y, r, hot ? D.COL.accent : D.COL.line, hot ? 2.5 : 1.5);
      D.label(ctx, String(node.w), cx, y + 1, { size: 13, bold: true, mono: true });
      return cx;
    };
    for (const t of forest) {
      tree(t, x0, "");
      x0 += leaves(t) * slot;
    }
    D.label(ctx, done ? "finished: read each code from the root down, 0 for left and 1 for right" : "each step joins the two lightest trees; the number is how often the symbols below occur", 450, 412, { size: 13, color: D.COL.muted, maxW: 850 });
  };

  return (
    <>
      <SimCanvas
        width={900}
        height={440}
        draw={draw}
        label="The symbols of the message as leaves with their counts, joined step by step into a Huffman tree; the finished tree shows the code of every symbol"
      />
      <Controls>
        <TextField label="Message" value={text} onChange={(v) => { setText(v); st.reset(); }} maxLength={32} />
        <StepBar s={st} unit="Merges done" />
      </Controls>
      <Readouts>
        <Readout label="Characters" value={String(n)} />
        <Readout label="Different symbols" value={String(h.freq.length)} />
        <Readout label="Trees in the forest" value={String(forest.length)} />
        <Readout label="Huffman code" value={`${h.bits} ${tl("bits")}`} tone="good" />
        <Readout label={`${tl("Fixed-length code, bits per symbol:")} ${h.fixedWidth}`} value={`${n * h.fixedWidth} ${tl("bits")}`} />
        <Readout label="8 bits per character" value={`${n * 8} ${tl("bits")}`} />
        <Readout label="Lower bound (entropy)" value={`${h.entropyBits.toFixed(1)} ${tl("bits")}`} tone="amber" />
        <Readout label="Runs for run-length encoding" value={`${runs.length}`} />
      </Readouts>
      <div className="kn-scroll">
        <table>
          <thead>
            <tr><th><T s="Symbol" /></th><th><T s="Count" /></th><th><T s="Code" /></th><th><T s="Bits used" /></th></tr>
          </thead>
          <tbody>
            {h.freq.map(([sym, c]) => (
              <tr key={sym}>
                <td className="kn-mono">{showSym(sym)}</td>
                <td className="kn-mono">{c}</td>
                <td className="kn-mono">{done ? h.codes[sym] : "…"}</td>
                <td className="kn-mono">{done ? c * h.codes[sym].length : "…"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
