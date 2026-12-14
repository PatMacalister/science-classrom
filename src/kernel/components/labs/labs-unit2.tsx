"use client";

import { useState } from "react";
import SimCanvas from "@/shared/SimCanvas";
import { CodeField, Controls, PickSlider, Readout, Readouts, Segmented, Select, Slider, T, TextField, useTl } from "@/kernel/components/controls";
import { StepBar, useStepper } from "@/kernel/components/labs/stepper";
import { MEM_SIZE, SAMPLE_PROGRAMS, assemble, cyclesToHalt, decode, parseInputs, runFor } from "@/kernel/lib/algo/machine";
import { fibCalls, fibMemoCalls, stackAfter, traceCalls, type RecFn } from "@/kernel/lib/algo/recursion";
import { linearSearch, binarySearch, sortedList } from "@/kernel/lib/algo/search";
import { meanComparisons, type SortAlgo } from "@/kernel/lib/algo/sort";
import { fmtDuration, fmtInt, fmtSci } from "@/kernel/lib/sim/helpers";
import { tl as ctl } from "@/kernel/lib/labStrings";
import * as D from "@/kernel/lib/sim/draw";
import * as P from "@/kernel/lib/sim/plot";

/* =====================================================================
 * Lab 2.1 — The tiny machine. The program text is assembled into numbers
 * in the same 32 memory cells that hold its data; every step is one
 * fetch–decode–execute cycle of the real interpreter in lib/algo/machine.
 * The display is the machine after `step` cycles from a fresh start.
 * ===================================================================== */

const CYCLE_LIMIT = 3000;

function MachineBench({ start }: { start: keyof typeof SAMPLE_PROGRAMS }) {
  const [source, setSource] = useState(SAMPLE_PROGRAMS[start].source);
  const [inputText, setInputText] = useState(SAMPLE_PROGRAMS[start].inputs);
  const [sample, setSample] = useState<string>(start);
  const tl = useTl();
  const asm = assemble(source);
  const inputs = parseInputs(inputText);
  const runnable = asm.errors.length === 0 && asm.used > 0;
  const total = runnable ? cyclesToHalt(asm.mem, inputs, CYCLE_LIMIT) : 0;
  const st = useStepper(total, 1);
  const m = runFor(asm.mem, inputs, st.step);
  const last = decode(m.ir);
  const labelAt = (addr: number) => Object.keys(asm.labels).find((k) => asm.labels[k] === addr);

  const draw = (ctx: CanvasRenderingContext2D) => {
    ctx.fillStyle = D.COL.space;
    ctx.fillRect(0, 0, 900, 440);
    D.panel(ctx, 10, 10, 250, 420);
    D.label(ctx, "processor", 135, 32, { size: 13, color: D.COL.muted, bold: true });
    D.meter(ctx, 30, 50, 210, "program counter", String(m.pc), D.COL.accent);
    D.meter(ctx, 30, 106, 210, "accumulator", String(m.acc).replace("-", "−"), D.COL.s1);
    D.meter(ctx, 30, 162, 210, "instruction register", m.cycles === 0 ? "–" : `${m.ir} = ${last.op}${last.op === "HALT" || last.op === "IN" || last.op === "OUT" || last.op === "???" ? "" : " " + last.addr}`, D.COL.amber);
    D.label(ctx, "input", 135, 240, { size: 12, color: D.COL.muted });
    const inShown = inputs.slice(0, 6);
    inShown.forEach((v, i) => D.cell(ctx, 30 + i * 35, 252, 32, 30, String(v), { size: 13, fill: i < m.inPos ? "#0b0f17" : D.COL.cellLit, color: i < m.inPos ? D.COL.muted : D.COL.text }));
    if (!inShown.length) D.label(ctx, "none", 135, 267, { size: 13, color: D.COL.muted });
    D.label(ctx, "output", 135, 318, { size: 12, color: D.COL.muted });
    const outShown = m.out.slice(-6);
    outShown.forEach((v, i) => D.cell(ctx, 30 + i * 35, 330, 32, 30, String(v), { size: 13, fill: D.alpha(D.COL.good, 0.2), stroke: D.COL.good }));
    if (!outShown.length) D.label(ctx, "nothing yet", 135, 345, { size: 13, color: D.COL.muted });
    D.label(ctx, m.fault ? "stopped with a fault" : m.halted ? "halted" : runnable ? (m.cycles > 0 ? "running" : "ready") : "no program", 135, 400, { size: 14, bold: true, color: m.fault ? D.COL.bad : m.halted ? D.COL.good : D.COL.muted, maxW: 220 });

    D.panel(ctx, 270, 10, 620, 420);
    D.label(ctx, "memory: 32 cells, addresses 0 to 31", 580, 32, { size: 13, color: D.COL.muted, bold: true, maxW: 580 });
    for (let addr = 0; addr < MEM_SIZE; addr++) {
      const x = 284 + (addr % 8) * 75;
      const y = 50 + Math.floor(addr / 8) * 93;
      const isPc = addr === m.pc && !m.halted;
      const stroke = isPc ? D.COL.accent : addr === m.wrote ? D.COL.amber : addr === m.read ? D.COL.s1 : D.COL.line;
      D.cell(ctx, x, y, 70, 84, "", { fill: isPc ? D.alpha(D.COL.accent, 0.16) : addr === m.wrote ? D.alpha(D.COL.amber, 0.16) : addr === m.read ? D.alpha(D.COL.s1, 0.14) : D.COL.cell, stroke, width: isPc || addr === m.wrote || addr === m.read ? 2.5 : 1.2 });
      D.label(ctx, String(addr), x + 9, y + 13, { size: 12, color: D.COL.muted, mono: true, align: "left" });
      const name = labelAt(addr);
      if (name) D.label(ctx, name, x + 64, y + 13, { size: 12, color: D.COL.violet, mono: true, align: "right", maxW: 40 });
      D.label(ctx, String(m.mem[addr]).replace("-", "−"), x + 35, y + 42, { size: 17, bold: true, mono: true, color: addr < asm.used ? D.COL.text : D.COL.muted, maxW: 64 });
      if (addr < asm.used && asm.lineOf[addr]) {
        const dec = decode(asm.mem[addr]);
        const isData = /\bDAT\b/i.test(source.split("\n")[asm.lineOf[addr] - 1] ?? "");
        D.label(ctx, isData ? "data" : dec.op === "HALT" || dec.op === "IN" || dec.op === "OUT" ? dec.op : `${dec.op} ${dec.addr}`, x + 35, y + 68, { size: 12, color: isData ? D.COL.muted : D.COL.amber, mono: true, maxW: 64 });
      }
    }
  };

  const status = !runnable
    ? asm.used === 0 ? "write a program first" : "the program has errors"
    : m.fault
      ? m.fault
      : m.halted
        ? "halted"
        : total >= CYCLE_LIMIT && st.step >= total
          ? "still running after 3,000 cycles: an endless loop?"
          : "running";

  return (
    <>
      <Controls>
        <Select
          label="Load a program"
          options={[
            { value: "countdown", label: "Countdown" },
            { value: "multiply", label: "Multiply by repeated addition" },
            { value: "larger", label: "The larger of two numbers" },
            { value: "empty", label: "Empty editor" },
          ]}
          value={sample}
          onChange={(v) => {
            setSample(v);
            setSource(SAMPLE_PROGRAMS[v].source);
            setInputText(SAMPLE_PROGRAMS[v].inputs);
            st.reset();
          }}
        />
      </Controls>
      <CodeField label="Program (one instruction per line; label: before an instruction; ; starts a comment)" value={source} onChange={(v) => { setSource(v); st.reset(); }} rows={10} />
      {asm.errors.length ? (
        <ul className="kn-errors" role="alert">
          {asm.errors.map((e, i) => (
            <li key={i}>
              <T s="line" /> {e.line}: {tl(e.msg)} {e.detail}
            </li>
          ))}
        </ul>
      ) : null}
      <SimCanvas
        width={900}
        height={440}
        draw={draw}
        label="The tiny machine: on the left the program counter, the accumulator, the instruction register, the input values and the output; on the right the 32 memory cells with their contents, the cell the program counter points at highlighted"
      />
      <Controls>
        <TextField label="Input values (separated by spaces)" value={inputText} onChange={(v) => { setInputText(v); st.reset(); }} maxLength={40} mono />
        <StepBar s={st} unit="Cycles done" />
      </Controls>
      <Readouts>
        <Readout label="Status" value={status} tone={m.fault || !runnable ? "warn" : m.halted ? "good" : undefined} />
        <Readout label="Cycles done" value={String(m.cycles)} />
        <Readout label="Program counter" value={String(m.pc)} />
        <Readout label="Accumulator" value={String(m.acc)} />
        <Readout label="Last instruction" value={m.cycles === 0 ? "–" : `${last.op}${["HALT", "IN", "OUT", "???"].includes(last.op) ? "" : " " + last.addr}`} tone="amber" />
        <Readout label="Output" value={m.out.length ? m.out.join(" ") : "–"} tone="good" />
        <Readout label="Cells used by the program" value={`${asm.used} / ${MEM_SIZE}`} />
      </Readouts>
      <details className="kn-details">
        <summary><T s="The ten instructions" /></summary>
        <div className="kn-scroll">
          <table>
            <thead>
              <tr><th><T s="Code" /></th><th><T s="Instruction" /></th><th><T s="What it does" /></th></tr>
            </thead>
            <tbody>
              {INSTRUCTION_HELP.map(([code, ins, what]) => (
                <tr key={ins}><td className="kn-mono">{code}</td><td className="kn-mono">{ins}</td><td><T s={what} /></td></tr>
              ))}
            </tbody>
          </table>
        </div>
      </details>
    </>
  );
}

const INSTRUCTION_HELP: Array<[string, string, string]> = [
  ["1xx", "LOAD a", "copy memory cell a into the accumulator"],
  ["2xx", "STORE a", "copy the accumulator into memory cell a"],
  ["3xx", "ADD a", "add memory cell a to the accumulator"],
  ["4xx", "SUB a", "subtract memory cell a from the accumulator"],
  ["5xx", "JUMP a", "continue with the instruction in cell a"],
  ["6xx", "JZ a", "jump to a if the accumulator is zero"],
  ["7xx", "JNEG a", "jump to a if the accumulator is negative"],
  ["800", "IN", "read the next input value into the accumulator"],
  ["900", "OUT", "write the accumulator to the output"],
  ["000", "HALT", "stop"],
  ["–", "DAT n", "not an instruction: reserve a cell holding the number n"],
];

export function MachineLab() {
  return <MachineBench start="countdown" />;
}

/** The same bench with an empty editor, for the capstone. */
export function MachineProjectLab() {
  return <MachineBench start="empty" />;
}

/* =====================================================================
 * Lab 2.2 — The call stack of two recursive functions. The functions
 * really run; every call and every return is recorded, and the display
 * replays the record: frames pushed and popped on the left, the tree of
 * calls made so far on the right.
 * ===================================================================== */

export function StackLab() {
  const [fn, setFn] = useState<RecFn>("fact");
  const [n, setN] = useState(4);
  const [big, setBig] = useState(20);
  const tl = useTl();
  const arg = fn === "fib" ? Math.min(n, 7) : n;
  const events = traceCalls(fn, arg);
  // the lab opens, and resets, with the first call already made, so the stack is never blank
  const st = useStepper(events.length, 1, 1);
  const view = stackAfter(events, st.step);
  const name = fn === "fact" ? "fact" : "fib";
  const done = st.step === st.max;
  const finalValue = events[events.length - 1].value ?? 0;
  const reset = <V,>(set: (v: V) => void) => (v: V) => {
    set(v);
    st.reset();
  };

  const draw = (ctx: CanvasRenderingContext2D) => {
    ctx.fillStyle = D.COL.space;
    ctx.fillRect(0, 0, 900, 440);
    D.panel(ctx, 10, 10, 260, 420);
    D.label(ctx, "call stack (newest frame on top)", 140, 32, { size: 13, color: D.COL.muted, bold: true, maxW: 240 });
    const fh = Math.min(42, 340 / Math.max(arg, 1));
    view.frames.forEach((f, i) => {
      const y = 410 - (i + 1) * fh;
      const top = i === view.frames.length - 1;
      D.cell(ctx, 30, y + 2, 220, fh - 4, `${name}(${f.arg})`, { fill: top ? D.alpha(D.COL.accent, 0.25) : D.COL.cellLit, stroke: top ? D.COL.accent : D.COL.line, size: 15, bold: top });
    });
    if (!view.frames.length) D.label(ctx, done ? "empty again" : "empty", 140, 390, { size: 13, color: D.COL.muted });

    D.panel(ctx, 280, 10, 610, 420);
    D.label(ctx, "calls made so far", 585, 32, { size: 13, color: D.COL.muted, bold: true });
    // lay the whole call tree out once: leaves get consecutive columns
    const kids = new Map<number, number[]>();
    const parentOf = new Map<number, number>();
    const open: number[] = [];
    const argOf = new Map<number, number>();
    const depthOf = new Map<number, number>();
    const valueOf = new Map<number, number>();
    const seenAt = new Map<number, number>();
    const doneAt = new Map<number, number>();
    events.forEach((e, k) => {
      if (e.t === "call") {
        argOf.set(e.id, e.arg);
        depthOf.set(e.id, e.depth);
        seenAt.set(e.id, k);
        if (open.length) {
          parentOf.set(e.id, open[open.length - 1]);
          kids.set(open[open.length - 1], [...(kids.get(open[open.length - 1]) ?? []), e.id]);
        }
        open.push(e.id);
      } else {
        valueOf.set(e.id, e.value ?? 0);
        doneAt.set(e.id, k);
        open.pop();
      }
    });
    const xOf = new Map<number, number>();
    let leaf = 0;
    const place = (id: number): number => {
      const ks = kids.get(id) ?? [];
      const x = ks.length ? ks.map(place).reduce((s, v) => s + v, 0) / ks.length : leaf++;
      xOf.set(id, x);
      return x;
    };
    place(0);
    const leavesN = Math.max(1, leaf);
    const maxDepth = Math.max(...depthOf.values());
    const sx = (id: number) => (fn === "fact" ? 585 : 300 + ((xOf.get(id) ?? 0) + 0.5) * (570 / leavesN));
    const sy = (id: number) => 64 + (depthOf.get(id) ?? 0) * Math.min(54, 330 / Math.max(1, maxDepth));
    const r = fn === "fact" ? 16 : Math.max(10, Math.min(15, 240 / leavesN));
    const active = new Set(view.frames.map((f) => f.id));
    for (const [id, at] of seenAt) {
      if (at >= st.step) continue;
      const parent = parentOf.get(id);
      if (parent !== undefined) D.wire(ctx, [[sx(parent), sy(parent) + r], [sx(id), sy(id) - r]], D.COL.line, 1.5);
    }
    for (const [id, at] of seenAt) {
      if (at >= st.step) continue;
      const finished = (doneAt.get(id) ?? Infinity) < st.step;
      const color = active.has(id) ? D.COL.accent : finished ? D.COL.good : D.COL.line;
      D.dot(ctx, sx(id), sy(id), r, active.has(id) ? D.alpha(D.COL.accent, 0.3) : D.COL.cell);
      D.ring(ctx, sx(id), sy(id), r, color, active.has(id) ? 2.5 : 1.5);
      D.label(ctx, String(argOf.get(id)), sx(id), sy(id) + 1, { size: 12, bold: true, mono: true });
      if (finished && fn === "fact") D.label(ctx, `→ ${valueOf.get(id)}`, sx(id) + 28, sy(id), { size: 13, color: D.COL.good, mono: true, align: "left" });
    }
    if (st.step === 0) {
      D.label(ctx, "Nothing has been called yet.", 585, 200, { size: 20, bold: true, color: D.COL.muted, maxW: 560 });
      D.label(ctx, `${ctl("Step ▶")}  →  ${name}(${arg})`, 585, 240, { size: 22, bold: true, mono: true, color: D.COL.accent, maxW: 560 });
    }
    if (view.returned) D.label(ctx, `${name}(${view.returned.arg}) ${ctl("returned")} ${view.returned.value}`, 585, 412, { size: 14, color: D.COL.good, bold: true, maxW: 580 });
  };

  const naive = fibCalls(big);
  return (
    <>
      <SimCanvas
        width={900}
        height={440}
        draw={draw}
        label="On the left the call stack with one frame per unfinished call; on the right the tree of all calls made so far, the calls still on the stack highlighted and the finished ones marked"
      />
      <Controls>
        <Segmented label="Function" options={[{ value: "fact", label: "Factorial" }, { value: "fib", label: "Fibonacci" }]} value={fn} onChange={reset(setFn)} />
        <Slider label="Argument n" min={1} max={fn === "fib" ? 7 : 8} step={1} value={arg} onChange={reset(setN)} />
        <StepBar s={st} unit="Calls and returns" />
        <Slider label="Call counter: Fibonacci of" min={1} max={27} step={1} value={big} onChange={setBig} />
      </Controls>
      <Readouts>
        <Readout label="Calls so far" value={`${view.calls} / ${events.length / 2}`} />
        <Readout label="Frames on the stack now" value={String(view.frames.length)} />
        <Readout label="Deepest the stack gets" value={String(stackAfter(events, events.length).maxDepth)} tone="amber" />
        <Readout label="Result" value={done ? fmtInt(finalValue) : "not finished"} tone={done ? "good" : undefined} />
        <Readout label={`${tl("Plain recursion: calls for fib of")} ${big}`} value={fmtInt(naive)} tone="warn" />
        <Readout label={`${tl("With results remembered: calls for fib of")} ${big}`} value={fmtInt(fibMemoCalls(big))} tone="good" />
      </Readouts>
    </>
  );
}

/* =====================================================================
 * Lab 2.3 — Growth rates, measured. The step counts come from running
 * this course's own searching and sorting code on inputs of size n; the
 * time table below then extrapolates the pure growth laws to sizes far
 * beyond what could be measured here.
 * ===================================================================== */

const BO_NS = [2, 4, 8, 16, 32, 64, 128, 256, 512, 1024];
const BO_BIG = [10, 100, 1000, 1e6, 1e9];

interface Series {
  name: string;
  color: string;
  pts: Array<[number, number]>;
}

let measuredCache: Series[] | null = null;

/** Step counts of the real implementations for n = 2 … 1024. Computed once. */
function measured(): Series[] {
  if (measuredCache) return measuredCache;
  const sortSeries = (algo: SortAlgo) => BO_NS.map((n): [number, number] => [n, Math.max(1, meanComparisons(algo, n, n <= 64 ? 20 : 3))]);
  const lin: Array<[number, number]> = [];
  const bin: Array<[number, number]> = [];
  for (const n of BO_NS) {
    const a = sortedList(n, 1);
    let worstL = 0;
    let worstB = 0;
    for (const t of a) {
      worstL = Math.max(worstL, linearSearch(a, t).probes.length);
      worstB = Math.max(worstB, binarySearch(a, t).probes.length);
    }
    lin.push([n, worstL]);
    bin.push([n, worstB]);
  }
  const fib: Array<[number, number]> = [];
  for (let n = 2; n <= 24; n += 2) fib.push([n, fibCalls(n)]);
  measuredCache = [
    { name: "binary search, worst case", color: D.COL.s5, pts: bin },
    { name: "linear search, worst case", color: D.COL.s1, pts: lin },
    { name: "merge sort", color: D.COL.s3, pts: sortSeries("merge") },
    { name: "bubble sort", color: D.COL.s2, pts: sortSeries("bubble") },
    { name: "naive Fibonacci (calls)", color: D.COL.s4, pts: fib },
  ];
  return measuredCache;
}

const GROWTH: Array<[string, (n: number) => number]> = [
  ["log₂ n", (n) => Math.log2(n)],
  ["n", (n) => n],
  ["n · log₂ n", (n) => n * Math.log2(n)],
  ["n²", (n) => n * n],
  ["2ⁿ", (n) => 2 ** n],
];

export function BigOLab() {
  const [nIdx, setNIdx] = useState(6);
  const [logScale, setLogScale] = useState(true);
  const [bigIdx, setBigIdx] = useState(2);
  const tl = useTl();
  const series = measured();
  const n = BO_NS[nIdx];
  const bigN = BO_BIG[bigIdx];
  const frame: P.Frame = logScale
    ? { x: 80, y: 50, w: 520, h: 320, x0: 2, x1: 1024, y0: 1, y1: 1e6, logX: true, logY: true }
    : { x: 80, y: 50, w: 520, h: 320, x0: 0, x1: 1024, y0: 0, y1: 20000 };
  const dur = (steps: number) => {
    const [num, unit] = fmtDuration(steps * 1e-9);
    return num ? `${tl(num)} ${tl(unit)}` : tl(unit);
  };
  const stepsText = (v: number) => (!isFinite(v) || v >= 1e15 ? (isFinite(v) ? fmtSci(v) : "> 10³⁰⁰") : fmtInt(Math.max(1, v)));

  const draw = (ctx: CanvasRenderingContext2D) => {
    ctx.fillStyle = D.COL.space;
    ctx.fillRect(0, 0, 900, 440);
    D.panel(ctx, 10, 10, 880, 420);
    P.axes(ctx, frame, logScale
      ? { xTicks: [2, 8, 32, 128, 1024], yTicks: [1, 100, 10000, 1e6], fmtY: (v) => (v >= 1e6 ? "10⁶" : v >= 10000 ? "10⁴" : String(v)), xLabel: "input size n", title: "steps counted while running the real code" }
      : { xTicks: [0, 256, 512, 768, 1024], yTicks: [0, 5000, 10000, 15000, 20000], fmtY: (v) => fmtInt(v), xLabel: "input size n", title: "steps counted while running the real code" });
    P.vline(ctx, frame, n, D.COL.muted);
    series.forEach((s, i) => {
      P.line(ctx, frame, s.pts, s.color, 2.5);
      const at = s.pts.find((p) => p[0] === n);
      if (at && at[1] <= frame.y1) P.mark(ctx, frame, at[0], at[1], s.color, 4.5);
      D.wire(ctx, [[626, 80 + i * 64], [648, 80 + i * 64]], s.color, 3.5);
      D.label(ctx, s.name, 656, 80 + i * 64, { size: 13, align: "left", maxW: 200 });
      D.label(ctx, at ? fmtInt(at[1]) : n > 24 && i === 4 ? "off the chart" : "–", 656, 100 + i * 64, { size: 14, align: "left", mono: true, bold: true, color: s.color, maxW: 200 });
    });
  };

  return (
    <>
      <SimCanvas
        width={900}
        height={440}
        draw={draw}
        label="Step counts of binary search, linear search, merge sort, bubble sort and the naive Fibonacci function plotted against the input size, measured by running the code; a marker shows the chosen size"
      />
      <Controls>
        <PickSlider label="Input size n" values={BO_NS} index={nIdx} onChange={setNIdx} fmt={(v) => `${v}`} />
        <Segmented label="Axes" options={[{ value: "log", label: "Logarithmic" }, { value: "lin", label: "Linear" }]} value={logScale ? "log" : "lin"} onChange={(v) => setLogScale(v === "log")} />
        <PickSlider label="Size for the time table" values={BO_BIG} index={bigIdx} onChange={setBigIdx} fmt={(v) => fmtInt(v)} />
      </Controls>
      <Readouts>
        {series.slice(0, 4).map((s) => (
          <Readout key={s.name} label={s.name} value={fmtInt(s.pts[nIdx][1])} />
        ))}
        <Readout label="bubble sort ÷ merge sort" value={`${(series[3].pts[nIdx][1] / series[2].pts[nIdx][1]).toFixed(1)} ×`} tone="amber" />
        <Readout label="naive Fibonacci of 24 (calls)" value={fmtInt(series[4].pts[series[4].pts.length - 1][1])} tone="warn" />
      </Readouts>
      <div className="kn-scroll">
        <table>
          <caption>
            <T s="Time at one nanosecond per step, for n =" /> {tl(fmtInt(bigN))}
          </caption>
          <thead>
            <tr><th><T s="Growth" /></th><th><T s="Steps" /></th><th><T s="Time" /></th></tr>
          </thead>
          <tbody>
            {GROWTH.map(([name, f]) => (
              <tr key={name}>
                <td className="kn-mono">{name}</td>
                <td className="kn-mono">{tl(stepsText(f(bigN)))}</td>
                <td className="kn-mono">{dur(f(bigN))}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
