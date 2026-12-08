"use client";

import { useRef, useState } from "react";
import SimCanvas, { type PointerInfo } from "@/shared/SimCanvas";
import { Controls, Readout, Readouts, Segmented, Select, Slider, Toggle, useTl } from "@/saga/components/controls";
import { fmtInt } from "@/saga/lib/sim/helpers";
import { tl as translate } from "@/saga/lib/labStrings";
import * as D from "@/saga/lib/sim/draw";

/* =====================================================================
 * Lab 4.1 — The premise builder: assemble a one-sentence premise from a
 * protagonist, a want, an obstacle and the stakes. Every part carries
 * weight — cast, world, threads — and the scope gauge estimates how many
 * words the idea wants, against the genre's usual band.
 * ===================================================================== */

type Part = { value: string; label: string; cast: number; world: number; threads: number };

const WHO: Part[] = [
  { value: "w1", label: "A retired midwife", cast: 2, world: 0, threads: 2 },
  { value: "w2", label: "A teenage chess prodigy", cast: 1, world: 0, threads: 1 },
  { value: "w3", label: "The last lighthouse keeper on the coast", cast: 1, world: 1, threads: 1 },
  { value: "w4", label: "A disgraced royal cartographer", cast: 2, world: 3, threads: 2 },
];
const WANT: Part[] = [
  { value: "m1", label: "must find a child born in secret forty years ago", cast: 2, world: 1, threads: 2 },
  { value: "m2", label: "must win one last tournament", cast: 1, world: 0, threads: 1 },
  { value: "m3", label: "must keep the light burning through one more winter", cast: 0, world: 1, threads: 0 },
  { value: "m4", label: "must map the uncharted pass before the war reaches it", cast: 2, world: 3, threads: 2 },
];
const OBSTACLE: Part[] = [
  { value: "o1", label: "the only record burned with the old hospital", cast: 1, world: 0, threads: 1 },
  { value: "o2", label: "the one person who can help is the rival betrayed years ago", cast: 2, world: 0, threads: 2 },
  { value: "o3", label: "someone in the family is lying about what happened", cast: 3, world: 0, threads: 2 },
  { value: "o4", label: "the snows close the pass in nine days", cast: 1, world: 2, threads: 1 },
];
const STAKES: Part[] = [
  { value: "s1", label: "an innocent man hangs for someone else's crime", cast: 2, world: 1, threads: 2 },
  { value: "s2", label: "the family farm goes to the bank", cast: 1, world: 0, threads: 1 },
  { value: "s3", label: "a secret that holds a whole town together comes apart", cast: 3, world: 1, threads: 3 },
  { value: "s4", label: "two kingdoms march into a war nobody can win", cast: 3, world: 3, threads: 3 },
];

type Genre = "thriller" | "romance" | "fantasy" | "crime" | "literary";
const GENRES: Array<{ value: Genre; label: string }> = [
  { value: "thriller", label: "thriller" },
  { value: "romance", label: "romance" },
  { value: "fantasy", label: "fantasy" },
  { value: "crime", label: "crime" },
  { value: "literary", label: "literary" },
];
/** Typical manuscript bands in words — a guide, not a rule. */
const BAND: Record<Genre, [number, number]> = {
  thriller: [80000, 100000],
  romance: [70000, 90000],
  fantasy: [100000, 130000],
  crime: [70000, 90000],
  literary: [70000, 100000],
};

const byValue = (list: Part[], v: string) => list.find((p) => p.value === v) ?? list[0];

export function PremiseLab() {
  const tl = useTl();
  const [who, setWho] = useState("w1");
  const [want, setWant] = useState("m1");
  const [obstacle, setObstacle] = useState("o1");
  const [stakes, setStakes] = useState("s1");
  const [genre, setGenre] = useState<Genre>("crime");

  const parts = [byValue(WHO, who), byValue(WANT, want), byValue(OBSTACLE, obstacle), byValue(STAKES, stakes)];
  const cast = parts.reduce((s, p) => s + p.cast, 0);
  const world = parts.reduce((s, p) => s + p.world, 0);
  const threads = parts.reduce((s, p) => s + p.threads, 0);
  const score = cast + world + threads;
  const est = score * 4500;
  const [lo, hi] = BAND[genre];
  const size = est < 17500 ? "short story" : est < 40000 ? "novella" : est <= 110000 ? "novel" : "big novel — or a series";
  const fit = est < lo * 0.85 ? "small for the genre: add a subplot or widen the stakes" : est > hi * 1.15 ? "big for the genre: narrow the world or the cast" : "sits inside the genre's usual band";

  const sentence = `${tl(parts[0].label)} ${tl(parts[1].label)}${tl(", but ")}${tl(parts[2].label)}${tl(" — or ")}${tl(parts[3].label)}.`;
  const wordCount = sentence.split(/\s+/).filter((w) => /\p{L}/u.test(w)).length;

  const draw = (ctx: CanvasRenderingContext2D) => {
    D.panel(ctx, 20, 16, 860, 120, "#10161f");
    D.label(ctx, translate("your premise"), 90, 34, { size: 10, color: D.COL.muted });
    D.wrapText(ctx, sentence, 44, 62, 812, 24, { size: 17 });

    // weight bars
    const bars: Array<[string, number, string]> = [
      ["cast", cast, D.COL.accent],
      ["world", world, D.COL.sky],
      ["subplot threads", threads, D.COL.violet],
    ];
    bars.forEach(([name, v, col], i) => {
      const y = 162 + i * 36;
      D.label(ctx, translate(name), 120, y + 10, { size: 11, color: D.COL.muted, align: "right" });
      D.barGauge(ctx, 130, y, 200, 20, v / 12, col, `${v}`);
    });

    // scope gauge: 0 .. 150k words, with the genre band overlaid
    const GX = 380;
    const GW = 480;
    const GY = 190;
    const toX = (w: number) => GX + (Math.min(w, 150000) / 150000) * GW;
    const zones: Array<[number, number, string, string]> = [
      [0, 17500, "short story", "#1a2434"],
      [17500, 40000, "novella", "#1f2b3e"],
      [40000, 110000, "novel", "#24324a"],
      [110000, 150000, "epic", "#2b3a55"],
    ];
    for (const [a, b, name, fill] of zones) {
      ctx.fillStyle = fill;
      ctx.fillRect(toX(a), GY, toX(b) - toX(a), 34);
      D.label(ctx, translate(name), (toX(a) + toX(b)) / 2, GY + 48, { size: 9, color: D.COL.muted });
    }
    ctx.strokeStyle = D.COL.amber;
    ctx.lineWidth = 2;
    ctx.strokeRect(toX(lo), GY - 6, toX(hi) - toX(lo), 46);
    D.label(ctx, `${translate(genre)} ${fmtInt(lo / 1000)}–${fmtInt(hi / 1000)}k`, (toX(lo) + toX(hi)) / 2, GY - 16, { size: 10, color: D.COL.amber });
    D.arrow(ctx, toX(est), GY + 80, toX(est), GY + 38, D.COL.accent, 3, 10);
    D.label(ctx, `≈ ${fmtInt(est)} ${translate("words")}`, toX(est), GY + 92, { size: 12, bold: true, color: D.COL.accent });
  };

  return (
    <>
      <SimCanvas width={900} height={300} draw={draw} label="A one-sentence premise assembled from four parts, with bars for cast, world and subplot weight and a scope gauge in words against the genre's usual length" />
      <Controls>
        <Select label="Protagonist" options={WHO} value={who} onChange={setWho} />
        <Select label="Want" options={WANT} value={want} onChange={setWant} />
        <Select label="Obstacle" options={OBSTACLE} value={obstacle} onChange={setObstacle} />
        <Select label="Stakes" options={STAKES} value={stakes} onChange={setStakes} />
        <Segmented label="Genre" options={GENRES} value={genre} onChange={setGenre} />
      </Controls>
      <Readouts>
        <Readout label="Idea size" value={`${tl(size)} · ≈ ${fmtInt(est)} ${tl("words")}`} tone="amber" />
        <Readout label="Genre fit" value={fit} tone={fit.startsWith("sits") ? "good" : "warn"} />
        <Readout label="Premise length" value={`${wordCount} ${tl("words")}`} tone={wordCount <= 40 ? "good" : "amber"} />
      </Readouts>
    </>
  );
}

/* =====================================================================
 * Lab 4.2 — The viewpoint camera: one dinner, eight pieces of information.
 * Move the camera between objective, first person, close third and
 * omniscient — and between heads — and see what each can and cannot know.
 * ===================================================================== */

type Pov = "objective" | "first" | "close" | "omni";
const POVS: Array<{ value: Pov; label: string }> = [
  { value: "objective", label: "objective (camera)" },
  { value: "first", label: "first person" },
  { value: "close", label: "close third" },
  { value: "omni", label: "omniscient" },
];
const PEOPLE = ["Ada", "Ben", "Clara", "Dev"];

type Info = { text: string; kind: "action" | "thought" | "offstage" | "future"; who?: string; seenBy?: string[] };
const INFO: Info[] = [
  { text: "Ben spills the wine.", kind: "action", seenBy: PEOPLE },
  { text: "Clara slips a fork into her bag.", kind: "action", seenBy: ["Clara", "Dev"] },
  { text: "Ada has decided to sell the restaurant tonight.", kind: "thought", who: "Ada" },
  { text: "Ben is sure Ada knows about his debts.", kind: "thought", who: "Ben" },
  { text: "Clara is here to buy the restaurant under a false name.", kind: "thought", who: "Clara" },
  { text: "Dev recognises Clara from a newspaper photo.", kind: "thought", who: "Dev" },
  { text: "Outside, a bailiff is parking his car.", kind: "offstage" },
  { text: "In a year, none of them will be speaking to each other.", kind: "future" },
];

function knows(info: Info, pov: Pov, head: string, past: boolean): boolean {
  if (pov === "omni") return true;
  if (info.kind === "offstage") return false;
  if (info.kind === "future") return pov === "first" && past; // a narrator looking back
  if (info.kind === "thought") return pov !== "objective" && info.who === head;
  // actions: the camera sees the whole room; a viewpoint character only what they witness
  return pov === "objective" || (info.seenBy ?? []).includes(head);
}

const SAMPLE: Record<string, string> = {
  "objective-past": "Ben spilled the wine. Nobody reached for a napkin.",
  "objective-present": "Ben spills the wine. Nobody reaches for a napkin.",
  "first-past": "I watched the wine spread across the cloth and said nothing. I didn't know yet that it was the last dinner we would ever share.",
  "first-present": "I watch the wine spread across the cloth and say nothing.",
  "close-past": "{name} watched the wine spread across the cloth. Of course it was Ben. Of course it was tonight.",
  "close-present": "{name} watches the wine spread across the cloth. Of course it's Ben. Of course it's tonight.",
  "omni-past": "The wine spread across the cloth, and four people thought four different things — while outside, a car door closed.",
  "omni-present": "The wine spreads across the cloth, and four people think four different things — while outside, a car door closes.",
};

const TRADE: Record<Pov, string> = {
  objective: "maximum mystery, minimum intimacy: the reader must read faces",
  first: "maximum intimacy and voice — but only one head, and blind to the rest",
  close: "intimacy with flexibility: one head at a time, in the narrator's grammar",
  omni: "the whole picture and a narrator's wisdom — at the cost of closeness",
};

export function PovLab() {
  const tl = useTl();
  const [pov, setPov] = useState<Pov>("close");
  const [head, setHead] = useState("Ada");
  const [past, setPast] = useState(true);
  const ptr = useRef({ x: -100, y: -100, held: false });

  const seats: Record<string, [number, number]> = { Ada: [170, 70], Ben: [270, 160], Clara: [170, 250], Dev: [70, 160] };
  const visible = INFO.map((i) => knows(i, pov, head, past));
  const count = visible.filter(Boolean).length;
  const sample = tl(SAMPLE[`${pov}-${past ? "past" : "present"}`]).replace("{name}", head);
  const headMatters = pov === "first" || pov === "close";

  const onClick = (p: PointerInfo) => {
    for (const name of PEOPLE) {
      const [x, y] = seats[name];
      if (Math.hypot(p.x - x, p.y - y) < 34) setHead(name);
    }
  };

  const draw = (ctx: CanvasRenderingContext2D, _dt: number, t: number) => {
    // the table and the four diners
    D.ring(ctx, 170, 160, 60, D.COL.line, 3);
    ctx.fillStyle = "rgba(51,68,94,0.35)";
    ctx.beginPath();
    ctx.arc(170, 160, 58, 0, Math.PI * 2);
    ctx.fill();
    D.label(ctx, "🍷", 170, 160, { size: 22 });
    for (const name of PEOPLE) {
      const [x, y] = seats[name];
      const on = headMatters && name === head;
      if (on) D.glow(ctx, x, y, 42, D.COL.accent, 0.6 + 0.2 * Math.sin(t * 3));
      D.dot(ctx, x, y, 22, on ? D.COL.accent : "#2b3a55");
      D.label(ctx, name, x, y, { size: 11, bold: true, color: on ? "#2e0a14" : D.COL.text });
    }
    if (pov === "omni") D.ring(ctx, 170, 160, 132, "rgba(246,178,107,0.6)", 2);
    if (pov === "objective") {
      ctx.setLineDash([4, 5]);
      D.wire(ctx, [[20, 20], [320, 20], [320, 300], [20, 300], [20, 20]], "rgba(76,201,240,0.5)", 1.5);
      ctx.setLineDash([]);
      D.label(ctx, translate("the camera sees the room, not the minds"), 170, 312, { size: 9, color: D.COL.sky });
    } else if (headMatters) {
      D.label(ctx, translate("click a diner to move into their head"), 170, 312, { size: 9, color: D.COL.muted });
    }

    // the information list
    D.label(ctx, translate("what this viewpoint can put on the page"), 610, 18, { size: 11, color: D.COL.muted });
    INFO.forEach((info, i) => {
      const y = 36 + i * 30;
      const on = visible[i];
      D.card(ctx, 360, y, 510, 26, on ? D.COL.good : D.COL.line, { dim: !on });
      D.label(ctx, on ? "✓" : "?", 378, y + 13, { size: 12, bold: true, color: on ? D.COL.good : D.COL.muted });
      D.label(ctx, translate(on ? info.text : `(${info.kind})`), 394, y + 13, { size: 11, align: "left", color: on ? D.COL.text : D.COL.muted });
    });
    D.wrapText(ctx, `“${sample}”`, 360, 290, 510, 15, { size: 11, italic: true, color: D.COL.amber });
    D.pointer(ctx, ptr.current.x, ptr.current.y, ptr.current.held);
  };

  return (
    <>
      <SimCanvas
        width={900}
        height={330}
        draw={draw}
        onClick={onClick}
        onPointerMove={(p) => {
          ptr.current.x = p.x;
          ptr.current.y = p.y;
        }}
        onPointerDown={() => (ptr.current.held = true)}
        onPointerUp={() => (ptr.current.held = false)}
        label="Four diners around a table and eight pieces of information about the evening; the chosen viewpoint reveals some and hides the rest"
      />
      <Controls>
        <Segmented label="Viewpoint" options={POVS} value={pov} onChange={setPov} />
        <Toggle label="Tense" value={past} onChange={setPast} on="past" off="present" />
      </Controls>
      <Readouts>
        <Readout label="Can reveal" value={`${count} / ${INFO.length}`} tone={count === INFO.length ? "amber" : "good"} />
        <Readout label="Whose head" value={headMatters ? head : tl(pov === "omni" ? "everyone's" : "nobody's")} />
        <Readout label="Trade-off" value={TRADE[pov]} />
      </Readouts>
    </>
  );
}

/* =====================================================================
 * Lab 4.3 — The thread weave: three plot threads across 24 chapters.
 * Click cells to weave them; the loom flags threads left alone longer
 * than a reader's memory, threads that start late and threads that never
 * come back to be resolved.
 * ===================================================================== */

const THREADS = [
  { id: "A", name: "A · main plot", color: "#fb7185" },
  { id: "B", name: "B · love story", color: "#4cc9f0" },
  { id: "C", name: "C · the mentor's secret", color: "#c792ea" },
];
const CH = 24;

function presetGrid(kind: "neglected" | "woven"): boolean[][] {
  const g = THREADS.map(() => Array.from({ length: CH }, () => false));
  if (kind === "neglected") {
    for (let c = 0; c < CH; c++) if (c !== 9 && c !== 17) g[0][c] = true;
    for (const c of [1, 2, 4, 14, 15, 21]) g[1][c] = true;
    for (const c of [3, 7]) g[2][c] = true;
  } else {
    for (let c = 0; c < CH; c++) if (c % 4 !== 3 || c > 20) g[0][c] = true;
    for (const c of [1, 3, 6, 9, 12, 15, 18, 20, 22]) g[1][c] = true;
    for (const c of [2, 5, 8, 11, 14, 17, 19, 21, 23]) g[2][c] = true;
  }
  return g;
}

export function WeaveLab() {
  const tl = useTl();
  const [grid, setGrid] = useState<boolean[][]>(() => presetGrid("neglected"));
  const [memory, setMemory] = useState(5);
  const ptr = useRef({ x: -100, y: -100, held: false });

  const GX = 200;
  const GY = 40;
  const CW = 27;
  const RH = 54;

  type Issue = { thread: number; text: string; from?: number; to?: number };
  const issues: Issue[] = [];
  grid.forEach((row, ti) => {
    const on = row.map((v, i) => (v ? i : -1)).filter((i) => i >= 0);
    const name = THREADS[ti].id;
    if (on.length === 0) {
      issues.push({ thread: ti, text: `${name}: ${tl("never appears")}` });
      return;
    }
    if (ti === 0 && on[0] > 0) issues.push({ thread: ti, text: `${name}: ${tl("the main plot should start in chapter 1")}` });
    if (on[0] >= CH / 2) issues.push({ thread: ti, text: `${name}: ${tl("starts after the midpoint")}` });
    for (let k = 1; k < on.length; k++) {
      const gap = on[k] - on[k - 1] - 1;
      if (gap > memory) issues.push({ thread: ti, text: `${name}: ${tl("absent for")} ${gap} ${tl("chapters")} (${on[k - 1] + 2}–${on[k]})`, from: on[k - 1] + 1, to: on[k] - 1 });
    }
    const last = on[on.length - 1];
    if (last < CH * 0.75) issues.push({ thread: ti, text: `${name}: ${tl("never resolved — last seen in chapter")} ${last + 1}`, from: last + 1, to: CH - 1 });
  });
  const empty = grid[0].map((_, c) => grid.every((row) => !row[c])).filter(Boolean).length;
  if (empty) issues.push({ thread: -1, text: `${empty} ${tl("chapter(s) carry no thread at all")}` });

  const onClick = (p: PointerInfo) => {
    const c = Math.floor((p.x - GX) / CW);
    const r = Math.floor((p.y - GY) / RH);
    if (c < 0 || c >= CH || r < 0 || r >= THREADS.length) return;
    setGrid((g) => g.map((row, ri) => (ri === r ? row.map((v, ci) => (ci === c ? !v : v)) : row)));
  };

  const draw = (ctx: CanvasRenderingContext2D) => {
    for (let c = 0; c < CH; c++) {
      D.label(ctx, `${c + 1}`, GX + c * CW + CW / 2, GY - 12, { size: 9, color: c === CH / 2 ? D.COL.amber : D.COL.muted });
    }
    THREADS.forEach((th, r) => {
      D.label(ctx, translate(th.name), GX - 10, GY + r * RH + RH / 2, { size: 11, align: "right", color: th.color });
      for (let c = 0; c < CH; c++) {
        const x = GX + c * CW;
        const y = GY + r * RH;
        ctx.fillStyle = grid[r][c] ? th.color : "#161f2c";
        ctx.beginPath();
        ctx.roundRect(x + 2, y + 6, CW - 4, RH - 12, 4);
        ctx.fill();
      }
    });
    // flagged stretches
    for (const iss of issues) {
      if (iss.thread < 0 || iss.from === undefined || iss.to === undefined) continue;
      const y = GY + iss.thread * RH;
      ctx.strokeStyle = D.COL.bad;
      ctx.lineWidth = 2;
      ctx.setLineDash([4, 3]);
      ctx.strokeRect(GX + iss.from * CW + 1, y + 3, (iss.to - iss.from + 1) * CW - 2, RH - 6);
      ctx.setLineDash([]);
    }
    ctx.setLineDash([3, 5]);
    D.wire(ctx, [[GX + (CH / 2) * CW, GY - 4], [GX + (CH / 2) * CW, GY + THREADS.length * RH]], "rgba(246,178,107,0.6)", 1.2);
    D.wire(ctx, [[GX + CH * 0.75 * CW, GY - 4], [GX + CH * 0.75 * CW, GY + THREADS.length * RH]], "rgba(143,160,179,0.4)", 1);
    ctx.setLineDash([]);
    D.label(ctx, translate("midpoint"), GX + (CH / 2) * CW, GY + THREADS.length * RH + 12, { size: 9, color: D.COL.amber });
    D.label(ctx, translate("last quarter"), GX + CH * 0.75 * CW + 40, GY + THREADS.length * RH + 12, { size: 9, color: D.COL.muted });
    D.label(ctx, translate("click cells to weave a thread through a chapter"), 450, 238, { size: 10, color: D.COL.muted });
    D.pointer(ctx, ptr.current.x, ptr.current.y, ptr.current.held);
  };

  return (
    <>
      <SimCanvas
        width={900}
        height={250}
        draw={draw}
        onClick={onClick}
        onPointerMove={(p) => {
          ptr.current.x = p.x;
          ptr.current.y = p.y;
        }}
        onPointerDown={() => (ptr.current.held = true)}
        onPointerUp={() => (ptr.current.held = false)}
        label="A grid of three plot threads across twenty-four chapters; click cells to toggle a thread in a chapter, and neglected stretches are outlined in red"
      />
      <Controls>
        <Slider label="Reader memory (chapters a thread may rest)" min={2} max={8} step={1} value={memory} onChange={setMemory} fmt={(v) => `${v}`} />
        <div className="ctl-row">
          <button type="button" className="btn secondary small" onClick={() => setGrid(presetGrid("neglected"))}>
            {tl("a neglected draft")}
          </button>
          <button type="button" className="btn secondary small" onClick={() => setGrid(presetGrid("woven"))}>
            {tl("a woven draft")}
          </button>
        </div>
      </Controls>
      <Readouts>
        <Readout label="Problems" value={`${issues.length}`} tone={issues.length ? "warn" : "good"} />
        <Readout label="Flags" value={issues.length ? issues.map((i) => i.text).join(" · ") : tl("every thread stays alive and comes home")} tone={issues.length ? "amber" : "good"} />
      </Readouts>
    </>
  );
}
