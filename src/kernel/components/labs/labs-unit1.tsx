"use client";

import { useState } from "react";
import SimCanvas from "@/shared/SimCanvas";
import { Actions, Controls, PickSlider, Readout, Readouts, Segmented, Select, Slider, T, useTl } from "@/kernel/components/controls";
import { StepBar, useStepper } from "@/kernel/components/labs/stepper";
import { PROGRAMS, listFor } from "@/kernel/lib/algo/programs";
import { binarySearch, linearSearch, maxBinaryProbes, sortedList } from "@/kernel/lib/algo/search";
import { makeInput, replay, runSort, type InputKind, type SortAlgo } from "@/kernel/lib/algo/sort";
import { fmtInt } from "@/kernel/lib/sim/helpers";
import { tl as ctl } from "@/kernel/lib/labStrings";
import * as D from "@/kernel/lib/sim/draw";

/* =====================================================================
 * Lab 1.1 — Tracing a program by hand. Three short programs in numbered
 * pseudocode; the tracer runs the real algorithm and records the line and
 * every variable after each executed line. The listing and the trace
 * table are ordinary page text; the canvas pictures the state.
 * ===================================================================== */

export function TraceLab() {
  const [progId, setProgId] = useState("gcd");
  const [a, setA] = useState(48);
  const [b, setB] = useState(18);
  const [listNo, setListNo] = useState(3);
  const [listLen, setListLen] = useState(6);
  const tl = useTl();
  const prog = PROGRAMS.find((p) => p.id === progId) ?? PROGRAMS[0];
  const isMax = prog.id === "max";
  const trace = isMax ? prog.run(listNo, listLen) : prog.run(a, b);
  const st = useStepper(trace.length - 1);
  const now = trace[st.step];
  const list = isMax ? listFor(listNo, listLen) : [];
  const done = st.step === st.max;
  const rows = trace.slice(0, st.step + 1);
  const change = (set: (v: number) => void) => (v: number) => {
    set(v);
    st.reset();
  };

  const draw = (ctx: CanvasRenderingContext2D) => {
    ctx.fillStyle = D.COL.space;
    ctx.fillRect(0, 0, 900, 300);
    D.panel(ctx, 10, 10, 880, 280);
    const num = (v: number | string) => (typeof v === "number" ? v : 0);
    if (prog.id === "gcd") {
      const scale = 700 / Math.max(a, b, 1);
      (["a", "b", "r"] as const).forEach((name, i) => {
        const v = now.vars[name];
        const y = 60 + i * 76;
        D.label(ctx, name, 50, y + 20, { size: 18, bold: true, mono: true, color: [D.COL.s1, D.COL.s3, D.COL.amber][i] });
        ctx.fillStyle = D.alpha([D.COL.s1, D.COL.s3, D.COL.amber][i], 0.45);
        if (typeof v === "number") ctx.fillRect(90, y, Math.max(2, v * scale), 40);
        D.label(ctx, String(v), 96 + num(v) * scale + 8, y + 20, { size: 16, bold: true, mono: true, align: "left" });
      });
    } else if (isMax) {
      const w = Math.min(90, 760 / list.length);
      const i = now.vars.i;
      list.forEach((v, k) => {
        const x = 70 + k * w;
        const hgt = 30 + v * 1.7;
        const current = i === k;
        const isBest = now.vars.best === v;
        ctx.fillStyle = isBest ? D.alpha(D.COL.good, 0.6) : D.alpha(D.COL.s1, current ? 0.6 : 0.25);
        ctx.fillRect(x + 6, 240 - hgt, w - 12, hgt);
        D.label(ctx, String(v), x + w / 2, 228 - hgt, { size: 15, bold: true, mono: true });
        D.label(ctx, `L[${k}]`, x + w / 2, 256, { size: 12, color: current ? D.COL.amber : D.COL.muted, mono: true });
        if (current) D.arrow(ctx, x + w / 2, 284, x + w / 2, 268, D.COL.amber, 2, 7);
      });
      D.label(ctx, "green: the best so far", 800, 34, { size: 12, color: D.COL.good, align: "right" });
    } else {
      // a dots laid out in rows of d: a full rectangle means d divides a
      const d = typeof now.vars.d === "number" ? now.vars.d : 1;
      const perRow = Math.max(1, d);
      const rowsN = Math.ceil(a / perRow);
      const cols = Math.min(perRow, a);
      const size = Math.max(3, Math.min(22, 820 / Math.max(rowsN, 1), 230 / cols));
      for (let k = 0; k < a; k++) {
        const col = k % perRow;
        const rowK = Math.floor(k / perRow);
        const leftover = rowK === rowsN - 1 && a % perRow !== 0;
        D.dot(ctx, 40 + rowK * size + size / 2, 40 + col * size + size / 2, Math.max(1.5, size / 2 - 1.5), leftover ? D.COL.amber : D.COL.s1);
      }
      D.label(ctx, "columns of d dots; amber dots are the remainder", 450, 276, { size: 12, color: D.COL.muted, maxW: 840 });
    }
  };

  return (
    <>
      <div className="kn-split">
        <ol className="kn-code" aria-label={tl("Program listing")}>
          {prog.lines.map((line, i) => (
            <li key={i} className={i === now.line ? "current" : undefined} aria-current={i === now.line ? "step" : undefined}>
              <code>{tl(line)}</code>
            </li>
          ))}
        </ol>
        <div className="kn-scroll kn-trace" aria-label={tl("Trace table")}>
          <table>
            <thead>
              <tr>
                <th><T s="line" /></th>
                {prog.vars.map((v) => <th key={v}>{v}</th>)}
              </tr>
            </thead>
            <tbody>
              {rows.slice(-7).map((r, i) => (
                <tr key={rows.length - Math.min(7, rows.length) + i}>
                  <td className="kn-mono">{r.line + 1}</td>
                  {prog.vars.map((v) => <td key={v} className="kn-mono">{String(r.vars[v])}</td>)}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      <SimCanvas
        width={900}
        height={300}
        draw={draw}
        label="A picture of the program's variables at the current step: bars for the two numbers of Euclid's algorithm, the list with the largest value found so far, or dots arranged in columns to test a divisor"
      />
      <Controls>
        <Select label="Program" options={PROGRAMS.map((p) => ({ value: p.id, label: p.name }))} value={progId} onChange={(v) => { setProgId(v); st.reset(); }} />
        {isMax ? (
          <>
            <Slider label="List number" min={1} max={20} step={1} value={listNo} onChange={change(setListNo)} />
            <Slider label="Length of the list" min={4} max={10} step={1} value={listLen} onChange={change(setListLen)} />
          </>
        ) : (
          <>
            <Slider label="Input a" min={2} max={200} step={1} value={a} onChange={change(setA)} />
            {prog.id === "gcd" ? <Slider label="Input b" min={1} max={200} step={1} value={b} onChange={change(setB)} /> : null}
          </>
        )}
        <StepBar s={st} unit="Lines executed" />
      </Controls>
      <Readouts>
        <Readout label="Line now" value={`${now.line + 1}: ${tl(prog.lines[now.line]).trim()}`} />
        <Readout label="Lines executed so far" value={String(st.step + 1)} />
        <Readout label="Lines executed in total" value={String(trace.length)} tone="amber" />
        <Readout
          label="Output"
          value={!done ? "not finished" : prog.id === "prime" ? (now.line === 6 ? "prime" : "not prime") : String(now.vars[prog.result])}
          tone={done ? "good" : undefined}
        />
      </Readouts>
    </>
  );
}

/* =====================================================================
 * Lab 1.2 — Searching a sorted row of cards, one look at a time. Linear
 * search turns the cards over from the left; binary search turns over the
 * middle card of what is left and discards half. Both are the real
 * algorithms, recorded probe by probe.
 * ===================================================================== */

const SEARCH_SIZES = [8, 16, 32, 64, 128];

export function SearchLab() {
  const tl = useTl();
  const [sizeIdx, setSizeIdx] = useState(1);
  const [method, setMethod] = useState<"linear" | "binary">("linear");
  const [pick, setPick] = useState(11);
  const [missing, setMissing] = useState(false);
  const n = SEARCH_SIZES[sizeIdx];
  const cards = sortedList(n, 3);
  const pos = Math.min(pick, n - 1);
  // a missing target: one more than a card whose right neighbour is not that number
  let target = cards[pos];
  if (missing) {
    let k = pos;
    while (k < n - 1 && cards[k + 1] === cards[k] + 1) k++;
    target = cards[k] + 1;
  }
  const run = method === "linear" ? linearSearch(cards, target) : binarySearch(cards, target);
  const st = useStepper(run.probes.length, 0);
  const seen = run.probes.slice(0, st.step);
  const last = seen[seen.length - 1];
  const done = st.step === st.max;
  const range = st.step < run.ranges.length ? run.ranges[st.step] : null;
  const reset = <V,>(set: (v: V) => void) => (v: V) => {
    set(v);
    st.reset();
  };

  const perRow = n <= 16 ? n : n <= 64 ? 16 : 32;
  const cw = Math.min(96, 860 / perRow);
  const ch = n <= 16 ? 96 : n <= 64 ? 62 : 50;
  const rowsN = Math.ceil(n / perRow);
  const top = 54 + Math.max(0, (300 - rowsN * (ch + 14)) / 2);

  const draw = (ctx: CanvasRenderingContext2D) => {
    ctx.fillStyle = D.COL.space;
    ctx.fillRect(0, 0, 900, 440);
    D.panel(ctx, 10, 10, 880, 420);
    D.label(ctx, `${ctl("looking for")} ${target}`, 450, 32, { size: 16, bold: true, color: D.COL.amber });
    cards.forEach((v, i) => {
      const x = 20 + (i % perRow) * cw;
      const y = top + Math.floor(i / perRow) * (ch + 14);
      const looked = seen.includes(i);
      const out = method === "binary" && !done && range !== null && (i < range[0] || i > range[1]) && !looked;
      const fill = i === last ? (v === target ? D.alpha(D.COL.good, 0.5) : D.alpha(D.COL.amber, 0.4)) : looked ? D.COL.cellLit : out ? "#0b0f17" : D.COL.cell;
      D.cell(ctx, x + 2, y, cw - 4, ch, looked ? String(v) : n <= 64 ? "?" : "", {
        fill,
        stroke: i === last ? (v === target ? D.COL.good : D.COL.amber) : out ? "#1a2230" : D.COL.line,
        size: n <= 16 ? 20 : 13,
        bold: looked,
        color: looked ? D.COL.text : D.COL.muted,
      });
      if (n <= 32) D.label(ctx, String(i), x + cw / 2, y + ch + 8, { size: 12, color: D.COL.muted, mono: true });
    });
    const msg = !done
      ? method === "linear"
        ? "linear search: turn the cards over from the left, one by one"
        : "binary search: look at the middle of what is left, then drop the half that cannot hold the target"
      : run.found >= 0
        ? "found"
        : "not in the list";
    D.label(ctx, msg, 450, 410, { size: 13, color: done ? (run.found >= 0 ? D.COL.good : D.COL.bad) : D.COL.muted, maxW: 850 });
  };

  return (
    <>
      <SimCanvas
        width={900}
        height={440}
        draw={draw}
        label="A sorted row of face-down cards; the cards looked at so far are turned over, the card just looked at is highlighted, and for binary search the part of the row already ruled out is dimmed"
      />
      <Controls>
        <Segmented label="Method" options={[{ value: "linear", label: "Linear search" }, { value: "binary", label: "Binary search" }]} value={method} onChange={reset(setMethod)} />
        <PickSlider label="Number of cards n" values={SEARCH_SIZES} index={sizeIdx} onChange={reset(setSizeIdx)} fmt={(v) => `${v}`} />
        <Slider label="Target: the card at position" min={0} max={n - 1} step={1} value={pos} onChange={reset(setPick)} />
        <Segmented label="Target is" options={[{ value: "in", label: "in the list" }, { value: "out", label: "missing" }]} value={missing ? "out" : "in"} onChange={(v) => reset(setMissing)(v === "out")} />
        <StepBar s={st} unit="Cards looked at" />
      </Controls>
      <Readouts>
        <Readout label="Comparisons so far" value={String(st.step)} />
        <Readout label="Comparisons this search needs" value={String(run.probes.length)} tone="amber" />
        <Readout label="Result" value={!done ? "still searching" : run.found >= 0 ? `${tl("found at position")} ${run.found}` : "not in the list"} tone={done ? (run.found >= 0 ? "good" : "warn") : undefined} />
        <Readout label="Worst case, linear search" value={`${n}`} />
        <Readout label="Worst case, binary search" value={`${maxBinaryProbes(n)}`} />
        <Readout label="Worst case for a million cards" value={`${fmtInt(1000000)} · ${maxBinaryProbes(1000000)}`} />
      </Readouts>
    </>
  );
}

/* =====================================================================
 * Lab 1.3 — Five sorting algorithms on the same bars. Each algorithm
 * runs for real and records every comparison, swap and write; the lab
 * replays the record one operation at a time and counts as it goes.
 * ===================================================================== */

const SORT_SIZES = [8, 16, 32];
const ALGOS: Array<{ value: SortAlgo; label: string }> = [
  { value: "bubble", label: "Bubble sort" },
  { value: "insertion", label: "Insertion sort" },
  { value: "selection", label: "Selection sort" },
  { value: "merge", label: "Merge sort" },
  { value: "quick", label: "Quicksort (last element as pivot)" },
];
const INPUTS: Array<{ value: InputKind; label: string }> = [
  { value: "random", label: "Shuffled" },
  { value: "sorted", label: "Already sorted" },
  { value: "reversed", label: "Reversed" },
  { value: "few", label: "Few different values" },
];

export function SortLab() {
  const [algo, setAlgo] = useState<SortAlgo>("insertion");
  const [kind, setKind] = useState<InputKind>("random");
  const [sizeIdx, setSizeIdx] = useState(1);
  const [seed, setSeed] = useState(1);
  const n = SORT_SIZES[sizeIdx];
  const input = makeInput(kind, n, seed);
  const run = runSort(algo, input);
  const st = useStepper(run.ops.length, 2);
  const items = replay(input, run.ops, st.step);
  const op = st.step > 0 ? run.ops[st.step - 1] : null;
  let cmps = 0;
  let moves = 0;
  for (let k = 0; k < st.step; k++) {
    if (run.ops[k].t === "cmp") cmps++;
    else moves++;
  }
  const done = st.step === st.max;
  const reset = <V,>(set: (v: V) => void) => (v: V) => {
    set(v);
    st.reset();
  };
  const maxKey = Math.max(...input);
  /* rank of each item among the items with the same key, to see stability */
  const rankAmongEqual = (id: number) => input.slice(0, id).filter((k) => k === input[id]).length;

  const draw = (ctx: CanvasRenderingContext2D) => {
    ctx.fillStyle = D.COL.space;
    ctx.fillRect(0, 0, 900, 440);
    D.panel(ctx, 10, 10, 880, 420);
    const w = 840 / n;
    items.forEach((it, i) => {
      const hgt = 24 + (it.key / maxKey) * 300;
      const x = 30 + i * w;
      let color = done ? D.COL.good : D.COL.s1;
      if (op && !done) {
        if (op.t === "cmp" && (op.i === i || op.j === i)) color = D.COL.amber;
        if (op.t === "swap" && (op.i === i || op.j === i)) color = D.COL.bad;
        if (op.t === "set" && op.i === i) color = D.COL.violet;
      }
      ctx.fillStyle = D.alpha(color, 0.75);
      ctx.fillRect(x + 2, 380 - hgt, w - 4, hgt);
      if (n <= 16) D.label(ctx, String(it.key), x + w / 2, 368 - hgt, { size: 13, mono: true, bold: true });
      if (kind === "few" && n <= 16) D.label(ctx, "abcdefghijklmnop"[rankAmongEqual(it.id)], x + w / 2, 394, { size: 13, mono: true, color: D.COL.muted });
    });
    const legend: Array<[string, string]> = [[D.COL.amber, "being compared"], [D.COL.bad, "just swapped"], [D.COL.violet, "just written"]];
    legend.forEach(([c, text], i) => {
      ctx.fillStyle = c;
      ctx.fillRect(40 + i * 220, 410, 14, 10);
      D.label(ctx, text, 62 + i * 220, 415, { size: 12, align: "left", color: D.COL.muted });
    });
  };

  return (
    <>
      <SimCanvas
        width={900}
        height={440}
        draw={draw}
        label="The list as bars whose heights are the values; the two bars being compared, swapped or written in the current step are highlighted, and the bars turn green when the list is sorted"
      />
      <Controls>
        <Select label="Algorithm" options={ALGOS} value={algo} onChange={(v) => reset(setAlgo)(v as SortAlgo)} />
        <Select label="Input" options={INPUTS} value={kind} onChange={(v) => reset(setKind)(v as InputKind)} />
        <PickSlider label="Number of items n" values={SORT_SIZES} index={sizeIdx} onChange={reset(setSizeIdx)} fmt={(v) => `${v}`} />
        <Actions actions={[{ label: "New shuffle", onClick: () => reset(setSeed)(seed + 1) }, { label: "Replay shuffle 1", onClick: () => reset(setSeed)(1) }]} />
        <StepBar s={st} unit="Operations done" />
      </Controls>
      <Readouts>
        <Readout label="Comparisons so far" value={`${cmps} / ${run.comparisons}`} />
        <Readout label="Swaps or writes so far" value={`${moves} / ${run.moves}`} />
        <Readout label="n² / 2" value={fmtInt((n * n) / 2)} />
        <Readout label="n · log₂ n" value={fmtInt(n * Math.log2(n))} />
        <Readout label="Equal values kept their order" value={run.stable ? "yes" : "no"} tone={run.stable ? "good" : "warn"} />
        <Readout label="Shuffle number" value={String(seed)} />
      </Readouts>
    </>
  );
}
