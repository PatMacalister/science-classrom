"use client";

import { useState } from "react";
import SimCanvas from "@/shared/SimCanvas";
import { Actions, Controls, PickSlider, Readout, Readouts, Segmented, Select, Slider, T, TextField, useTl } from "@/kernel/components/controls";
import { StepBar, useStepper } from "@/kernel/components/labs/stepper";
import { SAMPLE_KEYS, buildTable, hashOf, type HashFn } from "@/kernel/lib/algo/structures";
import { meanComparisons, type SortAlgo } from "@/kernel/lib/algo/sort";
import { tl as ctl } from "@/kernel/lib/labStrings";
import * as D from "@/kernel/lib/sim/draw";
import * as P from "@/kernel/lib/sim/plot";

/* =====================================================================
 * Lab 3.1 — The same list kept two ways. An array holds its items in
 * neighbouring cells, so inserting means shifting everything behind the
 * gap (and copying everything when the array is full and must double).
 * A linked list only rewires two pointers, but first has to walk there.
 * The second view puts a stack and a queue side by side.
 * ===================================================================== */

interface ListState {
  items: number[];
  cap: number;
  nextValue: number;
  /** What the last operation cost. */
  last: { kind: "insert" | "delete" | "none"; pos: number; shifted: number; copied: number; walked: number };
  totalArray: number;
  totalList: number;
}

const LIST_START: ListState = { items: [12, 7, 31, 5, 18], cap: 8, nextValue: 40, last: { kind: "none", pos: -1, shifted: 0, copied: 0, walked: 0 }, totalArray: 0, totalList: 0 };
const LIST_MAX = 16;

function listInsert(s: ListState, pos: number): ListState {
  if (s.items.length >= LIST_MAX) return s;
  const full = s.items.length === s.cap;
  const copied = full ? s.items.length : 0; // every item moves to the new, larger block
  const shifted = s.items.length - pos;
  const items = [...s.items.slice(0, pos), s.nextValue, ...s.items.slice(pos)];
  return {
    items,
    cap: full ? s.cap * 2 : s.cap,
    nextValue: 10 + ((s.nextValue * 7 + 3) % 89),
    last: { kind: "insert", pos, shifted, copied, walked: pos },
    totalArray: s.totalArray + shifted + copied,
    totalList: s.totalList + pos,
  };
}

function listDelete(s: ListState, pos: number): ListState {
  if (pos >= s.items.length) return s;
  const shifted = s.items.length - pos - 1;
  return {
    ...s,
    items: s.items.filter((_, i) => i !== pos),
    last: { kind: "delete", pos, shifted, copied: 0, walked: pos },
    totalArray: s.totalArray + shifted,
    totalList: s.totalList + pos,
  };
}

interface LineState {
  stack: number[];
  queue: number[];
  next: number;
  popped: number[];
  dequeued: number[];
}
const LINE_START: LineState = { stack: [1, 2, 3], queue: [1, 2, 3], next: 4, popped: [], dequeued: [] };

export function ListsLab() {
  const [mode, setMode] = useState<"lists" | "lines">("lists");
  const [s, setS] = useState(LIST_START);
  const [posRaw, setPos] = useState(2);
  const [ln, setLn] = useState(LINE_START);
  const pos = Math.min(posRaw, s.items.length);

  const draw = (ctx: CanvasRenderingContext2D) => {
    ctx.fillStyle = D.COL.space;
    ctx.fillRect(0, 0, 900, 440);
    if (mode === "lists") {
      D.panel(ctx, 10, 10, 880, 205);
      D.label(ctx, "array: neighbouring cells, found by index", 30, 34, { size: 14, bold: true, align: "left", maxW: 600 });
      const cw = Math.min(100, 840 / s.cap);
      for (let i = 0; i < s.cap; i++) {
        const has = i < s.items.length;
        const moved = s.last.kind === "insert" ? i > s.last.pos && has : s.last.kind === "delete" ? i >= s.last.pos && has : false;
        const fresh = s.last.kind === "insert" && i === s.last.pos;
        D.cell(ctx, 30 + i * cw, 76, cw - 4, 62, has ? String(s.items[i]) : "", {
          fill: fresh ? D.alpha(D.COL.accent, 0.3) : moved ? D.alpha(D.COL.amber, 0.25) : has ? D.COL.cellLit : "#0b0f17",
          stroke: fresh ? D.COL.accent : moved ? D.COL.amber : has ? D.COL.line : "#1a2230",
          size: 18,
          bold: true,
        });
        D.label(ctx, String(i), 30 + i * cw + (cw - 4) / 2, 152, { size: 12, color: D.COL.muted, mono: true });
      }
      D.arrow(ctx, 30 + pos * cw + (pos === s.cap ? -6 : -2), 50, 30 + pos * cw + (pos === s.cap ? -6 : -2), 72, D.COL.accent, 2.5, 8);
      D.label(ctx, `${ctl("capacity")} ${s.cap}, ${ctl("in use")} ${s.items.length}`, 870, 34, { size: 13, color: D.COL.muted, align: "right" });
      D.label(ctx, s.last.copied ? "the array was full: every item was copied into a block twice the size" : s.last.kind === "none" ? "amber cells are the ones an operation had to shift" : "amber: shifted by one cell", 450, 190, { size: 13, color: s.last.copied ? D.COL.bad : D.COL.muted, maxW: 840 });

      D.panel(ctx, 10, 225, 880, 205);
      D.label(ctx, "linked list: each node holds a value and a pointer to the next", 30, 249, { size: 14, bold: true, align: "left", maxW: 840 });
      const n = s.items.length;
      const perRow = 8;
      const nw = 100;
      s.items.forEach((v, i) => {
        const x = 34 + (i % perRow) * nw + 6;
        const y = 280 + Math.floor(i / perRow) * 72;
        const walked = s.last.kind !== "none" && i < s.last.walked;
        const fresh = s.last.kind === "insert" && i === s.last.pos;
        D.cell(ctx, x, y, 52, 46, String(v), { fill: fresh ? D.alpha(D.COL.accent, 0.3) : walked ? D.alpha(D.COL.s1, 0.22) : D.COL.cellLit, stroke: fresh ? D.COL.accent : walked ? D.COL.s1 : D.COL.line, size: 17, bold: true });
        D.cell(ctx, x + 52, y, 20, 46, "", { fill: D.COL.cell, stroke: fresh ? D.COL.accent : walked ? D.COL.s1 : D.COL.line });
        if (i < n - 1) {
          if ((i + 1) % perRow !== 0) D.arrow(ctx, x + 62, y + 23, x + nw - 4, y + 23, walked ? D.COL.s1 : D.COL.muted, 2, 7);
          else D.label(ctx, "↵", x + 84, y + 23, { size: 18, color: D.COL.muted });
        } else D.label(ctx, "∅", x + 84, y + 23, { size: 15, color: D.COL.muted });
      });
      if (!n) D.label(ctx, "empty", 450, 320, { size: 14, color: D.COL.muted });
      D.label(ctx, "blue: nodes walked through to reach the position", 450, 414, { size: 13, color: D.COL.muted, maxW: 840 });
    } else {
      D.panel(ctx, 10, 10, 300, 420);
      D.label(ctx, "stack: last in, first out", 160, 34, { size: 14, bold: true, maxW: 280 });
      ln.stack.forEach((v, i) => {
        const top = i === ln.stack.length - 1;
        D.cell(ctx, 100, 380 - i * 38, 120, 34, String(v), { fill: top ? D.alpha(D.COL.accent, 0.28) : D.COL.cellLit, stroke: top ? D.COL.accent : D.COL.line, size: 16, bold: true });
      });
      if (ln.stack.length) D.label(ctx, "top", 250, 397 - (ln.stack.length - 1) * 38, { size: 13, color: D.COL.accent, align: "left" });
      D.wire(ctx, [[92, 70], [92, 420], [228, 420], [228, 70]], D.COL.line, 2);
      D.panel(ctx, 320, 10, 570, 420);
      D.label(ctx, "queue: first in, first out", 605, 34, { size: 14, bold: true, maxW: 540 });
      ln.queue.forEach((v, i) => {
        const front = i === 0;
        D.cell(ctx, 345 + i * 58, 190, 54, 50, String(v), { fill: front ? D.alpha(D.COL.s1, 0.28) : D.COL.cellLit, stroke: front ? D.COL.s1 : D.COL.line, size: 16, bold: true });
      });
      if (ln.queue.length) {
        D.label(ctx, "front", 372, 262, { size: 13, color: D.COL.s1 });
        D.label(ctx, "back", 372 + (ln.queue.length - 1) * 58, 172, { size: 13, color: D.COL.muted });
      }
      D.label(ctx, `${ctl("taken off the stack:")} ${ln.popped.join(" ") || "–"}`, 605, 340, { size: 14, color: D.COL.accent, mono: true, maxW: 540 });
      D.label(ctx, `${ctl("taken out of the queue:")} ${ln.dequeued.join(" ") || "–"}`, 605, 372, { size: 14, color: D.COL.s1, mono: true, maxW: 540 });
    }
  };

  return (
    <>
      <SimCanvas
        width={900}
        height={440}
        draw={draw}
        label="Either an array and a linked list holding the same items, with the cells shifted and the nodes walked through by the last operation highlighted, or a stack and a queue fed with the same numbers"
      />
      <Controls>
        <Segmented label="Show" options={[{ value: "lists", label: "Array and linked list" }, { value: "lines", label: "Stack and queue" }]} value={mode} onChange={setMode} />
        {mode === "lists" ? (
          <>
            <Slider label="Position" min={0} max={Math.max(1, s.items.length)} step={1} value={pos} onChange={setPos} />
            <Actions
              actions={[
                { label: "Insert here", onClick: () => setS(listInsert(s, pos)), disabled: s.items.length >= LIST_MAX },
                { label: "Delete here", onClick: () => setS(listDelete(s, pos)), disabled: pos >= s.items.length },
                { label: "Append at the end", onClick: () => setS(listInsert(s, s.items.length)), disabled: s.items.length >= LIST_MAX },
                { label: "↺ Reset", onClick: () => setS(LIST_START) },
              ]}
            />
          </>
        ) : (
          <Actions
            actions={[
              { label: "Add the next number to both", onClick: () => setLn({ ...ln, stack: [...ln.stack, ln.next], queue: [...ln.queue, ln.next], next: ln.next + 1 }), disabled: ln.stack.length >= 9 || ln.queue.length >= 9 },
              { label: "Pop from the stack", onClick: () => setLn({ ...ln, stack: ln.stack.slice(0, -1), popped: [...ln.popped, ln.stack[ln.stack.length - 1]] }), disabled: !ln.stack.length },
              { label: "Dequeue from the queue", onClick: () => setLn({ ...ln, queue: ln.queue.slice(1), dequeued: [...ln.dequeued, ln.queue[0]] }), disabled: !ln.queue.length },
              { label: "↺ Reset", onClick: () => setLn(LINE_START) },
            ]}
          />
        )}
      </Controls>
      {mode === "lists" ? (
        <Readouts>
          <Readout label="Items" value={String(s.items.length)} />
          <Readout label="Array: cells shifted by the last operation" value={String(s.last.shifted)} tone="amber" />
          <Readout label="Array: items copied because it was full" value={String(s.last.copied)} tone={s.last.copied ? "warn" : undefined} />
          <Readout label="Linked list: pointers followed" value={String(s.last.walked)} />
          <Readout label="Array: moves in total" value={String(s.totalArray)} />
          <Readout label="Linked list: pointers followed in total" value={String(s.totalList)} />
          <Readout label="Array capacity" value={String(s.cap)} />
        </Readouts>
      ) : (
        <Readouts>
          <Readout label="On the stack" value={ln.stack.join(" ") || "–"} />
          <Readout label="In the queue" value={ln.queue.join(" ") || "–"} />
          <Readout label="Popped, in order" value={ln.popped.join(" ") || "–"} tone="amber" />
          <Readout label="Dequeued, in order" value={ln.dequeued.join(" ") || "–"} tone="amber" />
        </Readouts>
      )}
    </>
  );
}

/* =====================================================================
 * Lab 3.2 — A hash table filling up. Keys are inserted one per step into
 * a table of the chosen size with the chosen hash function; collisions
 * are resolved by chaining or by linear probing. Everything shown is the
 * result of building the table for real from the first k keys.
 * ===================================================================== */

const TABLE_SIZES = [5, 7, 8, 11, 13, 16];
const HASH_FNS: Array<{ value: HashFn; label: string }> = [
  { value: "length", label: "Length of the key (poor)" },
  { value: "sum", label: "Sum of the character codes" },
  { value: "poly", label: "Polynomial: h × 31 + code" },
];

export function HashLab() {
  const [sizeIdx, setSizeIdx] = useState(1);
  const [fn, setFn] = useState<HashFn>("sum");
  const [probing, setProbing] = useState(false);
  const [own, setOwn] = useState("");
  const m = TABLE_SIZES[sizeIdx];
  const allKeys = [...SAMPLE_KEYS.slice(0, 12), ...(own.trim() ? [own.trim().toLowerCase()] : [])];
  const st = useStepper(allKeys.length, 0);
  const keys = allKeys.slice(0, st.step);
  const table = buildTable(keys, m, fn, probing);
  const last = table.log[table.log.length - 1];
  const reset = <V,>(set: (v: V) => void) => (v: V) => {
    set(v);
    st.reset();
  };
  const upcoming = allKeys[st.step];

  const draw = (ctx: CanvasRenderingContext2D) => {
    ctx.fillStyle = D.COL.space;
    ctx.fillRect(0, 0, 900, 440);
    D.panel(ctx, 10, 10, 560, 420);
    const rh = Math.min(48, 396 / m);
    for (let i = 0; i < m; i++) {
      const y = 22 + i * rh;
      const isHome = last && i === last.home;
      const isSlot = last && i === last.slot;
      D.cell(ctx, 24, y + 2, 44, rh - 4, String(i), { fill: isHome ? D.alpha(D.COL.amber, 0.25) : D.COL.cell, stroke: isHome ? D.COL.amber : D.COL.line, size: 14, color: D.COL.muted });
      const chain = table.buckets[i];
      if (!chain.length) D.cell(ctx, 76, y + 2, 92, rh - 4, "", { fill: "#0b0f17", stroke: "#1a2230" });
      chain.forEach((key, k) => {
        const x = 76 + k * 98;
        if (x > 470) return;
        const fresh = last && key === last.key && isSlot;
        D.cell(ctx, x, y + 2, 92, rh - 4, key, { fill: fresh ? D.alpha(D.COL.accent, 0.28) : D.COL.cellLit, stroke: fresh ? D.COL.accent : D.COL.line, size: 13, mono: false });
        if (k > 0) D.wire(ctx, [[x - 6, y + rh / 2], [x, y + rh / 2]], D.COL.muted, 2);
      });
    }
    D.panel(ctx, 580, 10, 310, 420);
    if (last) {
      const h = hashOf(last.key, fn);
      D.label(ctx, "last key inserted", 735, 40, { size: 13, color: D.COL.muted });
      D.label(ctx, last.key, 735, 70, { size: 22, bold: true, color: D.COL.accent, maxW: 280 });
      D.label(ctx, `hash = ${h}`, 735, 120, { size: 16, mono: true, maxW: 280 });
      D.label(ctx, `${h} mod ${m} = ${last.home}`, 735, 150, { size: 16, mono: true, color: D.COL.amber, maxW: 280 });
      D.wrapText(ctx, last.slot < 0 ? "The table is full: this key could not be stored." : last.collided ? (probing ? "Its slot was taken, so it moved on to the next free slot." : "Its slot was taken, so it joined the chain there.") : "Its slot was free.", 600, 200, 270, 20, { size: 14, color: last.slot < 0 ? D.COL.bad : last.collided ? D.COL.amber : D.COL.good });
      D.label(ctx, `${ctl("entries examined:")} ${last.probes}`, 735, 290, { size: 15, mono: true, maxW: 280 });
    } else D.wrapText(ctx, "The table is empty. Step to insert the first key.", 600, 60, 270, 20, { size: 14, color: D.COL.muted });
    if (upcoming) D.label(ctx, `${ctl("next key:")} ${upcoming}`, 735, 400, { size: 14, color: D.COL.muted, maxW: 280 });
  };

  return (
    <>
      <SimCanvas
        width={900}
        height={440}
        draw={draw}
        label="A hash table drawn as numbered slots with the keys stored in each; the home slot of the last key and the place it ended up are highlighted, next to the calculation of its hash value"
      />
      <Controls>
        <PickSlider label="Table size m" values={TABLE_SIZES} index={sizeIdx} onChange={reset(setSizeIdx)} fmt={(v) => `${v}`} />
        <Select label="Hash function" options={HASH_FNS} value={fn} onChange={(v) => reset(setFn)(v as HashFn)} />
        <Segmented label="On a collision" options={[{ value: "chain", label: "Chaining" }, { value: "probe", label: "Linear probing" }]} value={probing ? "probe" : "chain"} onChange={(v) => reset(setProbing)(v === "probe")} />
        <TextField label="One more key of your own" value={own} onChange={reset(setOwn)} maxLength={10} />
        <StepBar s={st} unit="Keys inserted" />
      </Controls>
      <Readouts>
        <Readout label="Keys stored" value={`${table.stored} / ${keys.length}`} tone={table.stored < keys.length ? "warn" : undefined} />
        <Readout label="Load factor (keys ÷ slots)" value={(table.stored / m).toFixed(2)} tone="amber" />
        <Readout label="Collisions" value={String(table.collisions)} tone={table.collisions ? "warn" : "good"} />
        <Readout label={probing ? "Longest run of full slots" : "Longest chain"} value={String(table.longest)} />
        <Readout label="Entries examined per lookup, on average" value={table.stored ? table.meanProbes.toFixed(2) : "–"} />
        <Readout label="Same lookup in an unsorted list" value={table.stored ? ((table.stored + 1) / 2).toFixed(2) : "–"} />
      </Readouts>
    </>
  );
}

/* =====================================================================
 * Lab 3.3 — The tally for the card-sort race. The reader types in the
 * comparisons (or seconds) counted by hand for 8, 16 and 32 cards with
 * three methods; the chart sets them against the mean of 200 shuffled
 * runs of the course's own implementations.
 * ===================================================================== */

const RACE_METHODS: Array<{ algo: SortAlgo; name: string; color: string }> = [
  { algo: "insertion", name: "Insertion sort", color: D.COL.s1 },
  { algo: "selection", name: "Selection sort", color: D.COL.s2 },
  { algo: "merge", name: "Merge sort", color: D.COL.s3 },
];
const RACE_NS = [8, 16, 32];

let raceCache: number[][] | null = null;
function racePredictions(): number[][] {
  raceCache ??= RACE_METHODS.map((mth) => RACE_NS.map((n) => meanComparisons(mth.algo, n, 200)));
  return raceCache;
}

export function CardRaceLab() {
  const [what, setWhat] = useState<"cmp" | "sec">("cmp");
  const [cells, setCells] = useState<Record<string, string>>({});
  const tl = useTl();
  const pred = racePredictions();
  const val = (mi: number, ni: number) => {
    const v = Number((cells[`${what}:${mi}:${ni}`] ?? "").replace(",", "."));
    return isFinite(v) && v > 0 ? v : 0;
  };
  const top = Math.max(what === "cmp" ? 520 : 10, ...RACE_METHODS.flatMap((_, mi) => RACE_NS.map((_n, ni) => val(mi, ni)))) * 1.08;
  const frame: P.Frame = { x: 90, y: 50, w: 520, h: 310, x0: 4, x1: 36, y0: 0, y1: top };

  const draw = (ctx: CanvasRenderingContext2D) => {
    ctx.fillStyle = D.COL.space;
    ctx.fillRect(0, 0, 900, 440);
    D.panel(ctx, 10, 10, 880, 420);
    const ticks = [0, 0.25, 0.5, 0.75, 1].map((f) => Math.round((top / 1.08) * f));
    P.axes(ctx, frame, { xTicks: RACE_NS, yTicks: ticks, fmtY: (v) => String(v), xLabel: "number of cards", title: what === "cmp" ? "comparisons: your counts (dots) and the expected mean (lines)" : "seconds: your times" });
    RACE_METHODS.forEach((mth, mi) => {
      if (what === "cmp") P.line(ctx, frame, RACE_NS.map((n, ni) => [n, pred[mi][ni]]), mth.color, 2, [6, 4]);
      const mine = RACE_NS.map((n, ni): [number, number] => [n, val(mi, ni)]).filter((p) => p[1] > 0);
      if (mine.length > 1) P.line(ctx, frame, mine, mth.color, 2.5);
      mine.forEach(([x, y]) => P.mark(ctx, frame, x, y, mth.color, 6));
      D.wire(ctx, [[650, 90 + mi * 70], [676, 90 + mi * 70]], mth.color, 3.5);
      D.label(ctx, mth.name, 686, 90 + mi * 70, { size: 14, align: "left", maxW: 190 });
      if (what === "cmp") D.label(ctx, `${ctl("expected:")} ${pred[mi].map((v) => v.toFixed(0)).join(" · ")}`, 686, 112 + mi * 70, { size: 12, align: "left", color: D.COL.muted, mono: true, maxW: 195 });
    });
    D.label(ctx, what === "cmp" ? "dashed: mean of 200 shuffled decks" : "", 760, 320, { size: 12, color: D.COL.muted, maxW: 240 });
  };

  const ratio = (mi: number) => (val(mi, 1) > 0 && val(mi, 2) > 0 ? `× ${(val(mi, 2) / val(mi, 1)).toFixed(2)}` : "–");
  return (
    <>
      <Controls>
        <Segmented label="Tally" options={[{ value: "cmp", label: "Comparisons" }, { value: "sec", label: "Seconds" }]} value={what} onChange={setWhat} />
      </Controls>
      <div className="kn-scroll">
        <table className="kn-tally">
          <thead>
            <tr>
              <th><T s="Method" /></th>
              {RACE_NS.map((n) => <th key={n}>{n} <T s="cards" /></th>)}
            </tr>
          </thead>
          <tbody>
            {RACE_METHODS.map((mth, mi) => (
              <tr key={mth.algo}>
                <td>{tl(mth.name)}</td>
                {RACE_NS.map((n, ni) => (
                  <td key={n}>
                    <input
                      type="text"
                      inputMode="decimal"
                      className="kn-field mono"
                      aria-label={`${tl(mth.name)}, ${n} ${tl("cards")}`}
                      value={cells[`${what}:${mi}:${ni}`] ?? ""}
                      onChange={(e) => setCells({ ...cells, [`${what}:${mi}:${ni}`]: e.target.value.replace(/[^0-9.,]/g, "").slice(0, 6) })}
                    />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <SimCanvas
        width={900}
        height={440}
        draw={draw}
        label="A chart of the comparisons or seconds you entered for 8, 16 and 32 cards with insertion sort, selection sort and merge sort, with the expected mean number of comparisons as dashed lines"
      />
      <Readouts>
        {RACE_METHODS.map((mth, mi) => (
          <Readout key={mth.algo} label={`${tl(mth.name)}: 16 → 32 ${tl("cards")}`} value={ratio(mi)} tone="amber" />
        ))}
        {what === "cmp"
          ? RACE_METHODS.map((mth, mi) => (
              <Readout key={mth.algo + "p"} label={`${tl(mth.name)}: ${tl("expected growth")}`} value={`× ${(pred[mi][2] / pred[mi][1]).toFixed(2)}`} />
            ))
          : null}
      </Readouts>
    </>
  );
}
