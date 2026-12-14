"use client";

import { useState } from "react";
import SimCanvas from "@/shared/SimCanvas";
import { pickTarget } from "@/biome/components/labs/touch";
import { Actions, Controls, PickSlider, Readout, Readouts, Segmented, Select, Slider, useTl } from "@/biome/components/controls";
import { fmtInt, rng } from "@/biome/lib/sim/helpers";
import * as D from "@/biome/lib/sim/draw";
import * as P from "@/biome/lib/sim/plot";

/* =====================================================================
 * Lab 5.1 — Reading trees. Task one: order five animals on a ladder-shaped
 * tree so that the character table needs the fewest changes; the count is
 * Fitch's parsimony algorithm run on the tree as arranged. Task two: decide
 * whether a redrawn tree shows the same relationships; the answer is found
 * by comparing the sets of clades, never the picture.
 * ===================================================================== */

type Tree = number | [Tree, Tree];

const TAXA = ["Lamprey", "Trout", "Frog", "Lizard", "Mouse"];
const CHARACTERS = [
  { name: "jaws", has: [1, 2, 3, 4] },
  { name: "four limbs", has: [2, 3, 4] },
  { name: "egg with amnion", has: [3, 4] },
  { name: "hair", has: [4] },
];
const TRUE_ORDER = [0, 1, 2, 3, 4];

/** A ladder: the first species branches off first, the last two are each other's closest relatives. */
function ladder(order: number[]): Tree {
  let t: Tree = [order[order.length - 2], order[order.length - 1]];
  for (let i = order.length - 3; i >= 0; i--) t = [order[i], t];
  return t;
}

/** Fitch's algorithm for one two-state character: the least number of changes the tree needs. */
function fitch(tree: Tree, has: number[]): number {
  let changes = 0;
  const visit = (t: Tree): number => {
    // the set of states a node may have, as a bit mask: 1 = absent, 2 = present
    if (typeof t === "number") return has.includes(t) ? 2 : 1;
    const a = visit(t[0]);
    const b = visit(t[1]);
    if (a & b) return a & b;
    changes++;
    return a | b;
  };
  visit(tree);
  return changes;
}

function cladeSets(tree: Tree): string[] {
  const out: string[] = [];
  const visit = (t: Tree): number[] => {
    if (typeof t === "number") return [t];
    const m = [...visit(t[0]), ...visit(t[1])].sort();
    out.push(m.join(""));
    return m;
  };
  visit(tree);
  return out.sort();
}

const tipsOf = (t: Tree): number[] => (typeof t === "number" ? [t] : [...tipsOf(t[0]), ...tipsOf(t[1])]);
const heightOf = (t: Tree): number => (typeof t === "number" ? 0 : 1 + Math.max(heightOf(t[0]), heightOf(t[1])));

/** The same tree with some of its nodes turned over: a different picture of the same relationships. */
function rotate(t: Tree, rand: () => number): Tree {
  if (typeof t === "number") return t;
  const a = rotate(t[0], rand);
  const b = rotate(t[1], rand);
  return rand() < 0.5 ? [b, a] : [a, b];
}

function relabel(t: Tree, map: number[]): Tree {
  return typeof t === "number" ? map[t] : [relabel(t[0], map), relabel(t[1], map)];
}

/** The redrawn tree of one round: rotated, and in about half the rounds with two species exchanged. */
function redrawn(round: number): Tree {
  const rand = rng(round * 7919 + 101);
  let t = ladder(TRUE_ORDER);
  if (rand() < 0.5) {
    const i = Math.floor(rand() * 5);
    let j = Math.floor(rand() * 4);
    if (j >= i) j++;
    const map = [0, 1, 2, 3, 4];
    [map[i], map[j]] = [map[j], map[i]];
    t = relabel(t, map);
  }
  return rotate(t, rand);
}

interface TipSpot {
  taxon: number;
  x: number;
  y: number;
}

/** Draw a tree with the root at the left; returns where the tips ended up. */
function drawCladogram(ctx: CanvasRenderingContext2D, tree: Tree, x: number, y: number, w: number, h: number, names: string[], color: string, picked = -1): TipSpot[] {
  const tips = tipsOf(tree);
  const rowH = h / tips.length;
  const dx = (w - 110) / Math.max(1, heightOf(tree));
  const tipX = x + w - 100;
  const spots: TipSpot[] = [];
  const place = (t: Tree): { y: number; x: number } => {
    if (typeof t === "number") {
      const ty = y + (tips.indexOf(t) + 0.5) * rowH;
      D.dot(ctx, tipX, ty, t === picked ? 7 : 4, t === picked ? D.COL.amber : color);
      D.label(ctx, names[t], tipX + 10, ty, { size: 13, align: "left", bold: t === picked, color: t === picked ? D.COL.amber : D.COL.text, maxW: 88 });
      spots.push({ taxon: t, x: tipX + 30, y: ty });
      return { y: ty, x: tipX };
    }
    const a = place(t[0]);
    const b = place(t[1]);
    const nx = tipX - heightOf(t) * dx;
    D.wire(ctx, [[a.x, a.y], [nx, a.y], [nx, b.y], [b.x, b.y]], color, 2.5);
    return { y: (a.y + b.y) / 2, x: nx };
  };
  const root = place(tree);
  D.wire(ctx, [[root.x - 14, root.y], [root.x, root.y]], color, 2.5);
  return spots;
}

export function TreeLab() {
  const tl = useTl();
  const [task, setTask] = useState<"build" | "compare">("build");
  const [order, setOrder] = useState([3, 0, 4, 2, 1]);
  const [picked, setPicked] = useState(-1);
  const [round, setRound] = useState(1);
  const [answer, setAnswer] = useState<boolean | null>(null);
  const [score, setScore] = useState({ right: 0, total: 0 });

  const names = TAXA.map((n) => tl(n));
  const tree = ladder(order);
  const perChar = CHARACTERS.map((c) => fitch(tree, c.has));
  const steps = perChar.reduce((s, v) => s + v, 0);
  const best = CHARACTERS.length;

  const truth = ladder(TRUE_ORDER);
  const other = redrawn(round);
  const isSame = cladeSets(other).join("|") === cladeSets(truth).join("|");

  const swap = (a: number, b: number) => {
    const next = order.slice();
    const i = next.indexOf(a);
    const j = next.indexOf(b);
    [next[i], next[j]] = [next[j], next[i]];
    setOrder(next);
  };
  const shift = (dir: -1 | 1) => {
    if (picked < 0) return;
    const i = order.indexOf(picked);
    const j = i + dir;
    if (j < 0 || j >= order.length) return;
    swap(order[i], order[j]);
  };
  const judge = (says: boolean) => {
    if (answer !== null) return;
    setAnswer(says);
    setScore({ right: score.right + (says === isSame ? 1 : 0), total: score.total + 1 });
  };

  // tip positions of the tree being built, for taps on the canvas
  const buildSpots = order.map((t, i) => ({ taxon: t, x: 380, y: 70 + (i + 0.5) * 60 }));

  const draw = (ctx: CanvasRenderingContext2D) => {
    ctx.fillStyle = D.COL.space;
    ctx.fillRect(0, 0, 900, 440);
    if (task === "build") {
      D.panel(ctx, 10, 10, 880, 420);
      D.label(ctx, "your tree", 220, 34, { size: 13, bold: true });
      drawCladogram(ctx, tree, 30, 70, 420, 300, names, D.COL.s1, picked);
      // the character table, one row per tip
      CHARACTERS.forEach((c, k) => {
        const cx = 520 + k * 95;
        D.label(ctx, c.name, cx, 34, { size: 12, color: D.COL.muted, maxW: 90 });
        order.forEach((t, i) => {
          const cy = 70 + (i + 0.5) * 60;
          if (c.has.includes(t)) D.dot(ctx, cx, cy, 9, D.COL.accent);
          else D.ring(ctx, cx, cy, 9, "rgba(143,160,179,0.6)", 1.5);
        });
        D.label(ctx, `${perChar[k]}`, cx, 392, { size: 15, mono: true, bold: true, color: perChar[k] > 1 ? D.COL.bad : D.COL.good });
      });
      D.label(ctx, "changes this tree needs →", 460, 392, { size: 12, color: D.COL.muted, align: "right", maxW: 420 });
      D.label(ctx, "filled: has the character", 700, 416, { size: 12, color: D.COL.muted });
    } else {
      D.panel(ctx, 10, 10, 435, 420);
      D.label(ctx, "tree A", 228, 34, { size: 13, bold: true });
      drawCladogram(ctx, truth, 30, 60, 400, 340, names, D.COL.s1);
      D.panel(ctx, 455, 10, 435, 420);
      D.label(ctx, "tree B", 673, 34, { size: 13, bold: true });
      drawCladogram(ctx, other, 475, 60, 400, 340, names, answer === null ? D.COL.s2 : isSame ? D.COL.good : D.COL.bad);
    }
  };

  return (
    <>
      <SimCanvas
        width={900}
        height={440}
        draw={draw}
        onClick={(p) => {
          if (task !== "build") return;
          const hit = pickTarget(p, buildSpots.map((s) => ({ x: s.x, y: s.y, hw: 60, hh: 22 })));
          if (hit < 0) return;
          const taxon = buildSpots[hit].taxon;
          if (picked >= 0 && picked !== taxon) {
            swap(picked, taxon);
            setPicked(-1);
          } else setPicked(picked === taxon ? -1 : taxon);
        }}
        label="A tree of five animals beside a table of four characters, with the number of changes the tree needs for each character; or two drawings of trees to compare"
      />
      <Controls>
        <Segmented
          label="Task"
          options={[
            { value: "build", label: "Build the tree" },
            { value: "compare", label: "Same tree or not?" },
          ]}
          value={task}
          onChange={setTask}
        />
        {task === "build" ? (
          <>
            <Select
              label="Species to move"
              options={[{ value: "-1", label: "choose…" }, ...TAXA.map((n, i) => ({ value: String(i), label: n }))]}
              value={String(picked)}
              onChange={(v) => setPicked(Number(v))}
            />
            <Actions
              actions={[
                { label: "↑ Branch off earlier", onClick: () => shift(-1), disabled: picked < 0 },
                { label: "↓ Branch off later", onClick: () => shift(1), disabled: picked < 0 },
                { label: "↺ Shuffle", onClick: () => { setOrder([3, 0, 4, 2, 1]); setPicked(-1); } },
              ]}
            />
          </>
        ) : (
          <Actions
            actions={[
              { label: "Same relationships", onClick: () => judge(true), disabled: answer !== null },
              { label: "Different relationships", onClick: () => judge(false), disabled: answer !== null },
              { label: "Next pair →", onClick: () => { setRound(round + 1); setAnswer(null); } },
            ]}
          />
        )}
      </Controls>
      {task === "build" ? (
        <Readouts>
          <Readout label="Changes this tree needs" value={String(steps)} tone={steps === best ? "good" : "warn"} />
          <Readout label="Fewest possible" value={String(best)} />
          <Readout label="Verdict" value={steps === best ? "most parsimonious tree found" : "a shorter tree exists"} tone={steps === best ? "good" : "amber"} />
          <Readout label="Branches off first" value={names[order[0]]} />
          <Readout label="Closest relatives" value={`${names[order[3]]} + ${names[order[4]]}`} />
        </Readouts>
      ) : (
        <Readouts>
          <Readout label="Pair" value={String(round)} />
          <Readout label="Your answer" value={answer === null ? "—" : answer ? "same" : "different"} />
          <Readout label="Result" value={answer === null ? "—" : answer === isSame ? "correct" : "not correct"} tone={answer === null ? undefined : answer === isSame ? "good" : "warn"} />
          <Readout label="The trees are" value={answer === null ? "—" : isSame ? "the same: only nodes were rotated" : "different: the clades differ"} />
          <Readout label="Score" value={`${score.right} / ${score.total}`} tone="amber" />
        </Readouts>
      )}
    </>
  );
}

/* =====================================================================
 * Lab 5.2 — Mimicry with predators that learn. Twenty birds each hold a
 * probability of attacking prey that carries a warning pattern. A bad
 * meal lowers it, a good meal raises it, and with time birds forget and
 * sample again. In the Batesian setting a share of the patterned prey is
 * harmless; in the Müllerian setting two distasteful species share the
 * pattern and with it the cost of teaching the birds.
 * ===================================================================== */

const MI_BIRDS = 20;
const MI_DAYS = 60;
const MI_MEETS = 3;
const MI_NAIVE = 0.9;
const MI_GOOD = 0.25;
const MI_FORGET = 0.02;
const MI_PREY = 1000;

interface MimicRun {
  /** Mean attack probability of the birds, per day. */
  attack: number[];
  attacks: number;
  mimicsEaten: number;
  modelsAttacked: number;
}

function mimicRun(seed: number, share: number, nasty: number, muellerian: boolean): MimicRun {
  const rand = rng(seed * 6007 + 17);
  const bad = 0.6 * nasty;
  const birds = Array<number>(MI_BIRDS).fill(MI_NAIVE);
  const attack: number[] = [MI_NAIVE];
  let attacks = 0;
  let mimicsEaten = 0;
  let modelsAttacked = 0;
  for (let day = 1; day <= MI_DAYS; day++) {
    for (let b = 0; b < MI_BIRDS; b++) {
      for (let k = 0; k < MI_MEETS; k++) {
        if (rand() >= birds[b]) continue; // the bird lets this one pass
        attacks++;
        const harmless = !muellerian && rand() < share;
        if (harmless) {
          mimicsEaten++;
          birds[b] += MI_GOOD * (1 - birds[b]);
        } else {
          modelsAttacked++;
          birds[b] -= bad * birds[b];
        }
      }
      birds[b] += MI_FORGET * (MI_NAIVE - birds[b]);
    }
    attack.push(birds.reduce((s, v) => s + v, 0) / MI_BIRDS);
  }
  return { attack, attacks, mimicsEaten, modelsAttacked };
}

/** The same learning rules followed by an average bird: attack probability on the last day. */
function mimicExpected(share: number, nasty: number): number {
  const bad = 0.6 * nasty;
  let a = MI_NAIVE;
  for (let day = 1; day <= MI_DAYS; day++) {
    for (let k = 0; k < MI_MEETS; k++) a += a * (share * MI_GOOD * (1 - a) - (1 - share) * bad * a);
    a += MI_FORGET * (MI_NAIVE - a);
  }
  return a;
}

function drawInsect(ctx: CanvasRenderingContext2D, x: number, y: number, harmless: boolean) {
  ctx.fillStyle = "#f6b26b";
  ctx.beginPath();
  ctx.ellipse(x - 9, y, 10, 7, -0.4, 0, Math.PI * 2);
  ctx.ellipse(x + 9, y, 10, 7, 0.4, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#101825";
  ctx.fillRect(x - 1.5, y - 8, 3, 16);
  D.dot(ctx, x - 10, y, 2.5, "#101825");
  D.dot(ctx, x + 10, y, 2.5, "#101825");
  D.ring(ctx, x, y, 17, harmless ? D.COL.s1 : D.COL.bad, 1.5);
}

const MI_TIME: P.Frame = { x: 70, y: 150, w: 420, h: 210, x0: 0, x1: MI_DAYS, y0: 0, y1: 1 };
const MI_CURVE: P.Frame = { x: 600, y: 150, w: 270, h: 210, x0: 0, x1: 0.9, y0: 0, y1: 1 };

export function MimicryLab() {
  const [seed, setSeed] = useState(1);
  const [kind, setKind] = useState<"bates" | "mueller">("bates");
  const [share, setShare] = useState(0.2);
  const [nasty, setNasty] = useState(0.6);

  const muellerian = kind === "mueller";
  const run = mimicRun(seed, share, nasty, muellerian);
  const late = run.attack.slice(40).reduce((s, v) => s + v, 0) / run.attack.slice(40).length;
  const perHead = run.attacks / MI_PREY;
  const alone = share > 0 ? run.attacks / (MI_PREY * share) : NaN;

  const draw = (ctx: CanvasRenderingContext2D) => {
    ctx.fillStyle = D.COL.space;
    ctx.fillRect(0, 0, 900, 440);
    D.panel(ctx, 10, 10, 880, 100);
    D.label(ctx, muellerian ? "twenty prey with the pattern: two distasteful species" : "twenty prey with the pattern", 450, 26, { size: 13, bold: true, maxW: 860 });
    const mimics = Math.round(share * 20);
    for (let i = 0; i < 20; i++) drawInsect(ctx, 52 + i * 42, 62, !muellerian && i >= 20 - mimics);
    D.ring(ctx, 300, 96, 6, D.COL.bad, 1.5);
    D.label(ctx, muellerian ? "distasteful (both species)" : "distasteful model", 312, 96, { size: 12, color: D.COL.muted, align: "left" });
    if (!muellerian) {
      D.ring(ctx, 540, 96, 6, D.COL.s1, 1.5);
      D.label(ctx, "harmless mimic", 552, 96, { size: 12, color: D.COL.muted, align: "left" });
    }

    D.panel(ctx, 10, 120, 500, 310);
    P.axes(ctx, MI_TIME, { xTicks: [0, 20, 40, 60], yTicks: [0, 0.5, 1], fmtY: (v) => `${v * 100} %`, xLabel: "days", title: "share of patterned prey the birds attack" });
    P.line(ctx, MI_TIME, run.attack.map((v, d) => [d, v]), D.COL.accent, 2.5);

    D.panel(ctx, 520, 120, 370, 310);
    if (muellerian) {
      const bf: P.Frame = { x: 600, y: 170, w: 270, h: 190, x0: 0, x1: 2, y0: 0, y1: Math.max(0.5, Math.ceil(Math.min(alone || 0, 6) * 2) / 2) };
      P.axes(ctx, bf, { yTicks: [0, bf.y1 / 2, bf.y1], fmtY: (v) => v.toFixed(2), title: "attacks per individual of species 2" });
      const bars: Array<[string, number, string]> = [["sharing the pattern", perHead, D.COL.good], ["with a pattern of its own", isNaN(alone) ? 0 : alone, D.COL.bad]];
      bars.forEach(([name, v, color], i) => {
        const top = P.py(bf, Math.min(v, bf.y1));
        ctx.fillStyle = color;
        ctx.fillRect(P.px(bf, i + 0.25), top, bf.w / 4, P.py(bf, 0) - top);
        D.label(ctx, name, P.px(bf, i + 0.5), bf.y + bf.h + 16, { size: 12, maxW: 132 });
      });
    } else {
      P.axes(ctx, MI_CURVE, { xTicks: [0, 0.3, 0.6, 0.9], yTicks: [0, 0.5, 1], fmtX: (v) => `${Math.round(v * 100)} %`, fmtY: (v) => `${v * 100} %`, xLabel: "share of mimics", title: "attacked on day 60 (average bird)" });
      const pts: Array<[number, number]> = [];
      for (let f = 0; f <= 0.9001; f += 0.02) pts.push([f, mimicExpected(f, nasty)]);
      P.line(ctx, MI_CURVE, pts, D.COL.amber, 2.5);
      P.mark(ctx, MI_CURVE, share, run.attack[MI_DAYS], D.COL.accent, 5);
    }
  };

  return (
    <>
      <SimCanvas
        width={900}
        height={440}
        draw={draw}
        label="Prey that share a warning pattern, the share of them that twenty learning birds attack over sixty days, and how that share depends on the proportion of harmless mimics"
      />
      <Controls>
        <Segmented
          label="Kind of mimicry"
          options={[
            { value: "bates", label: "Batesian (harmless mimic)" },
            { value: "mueller", label: "Müllerian (both distasteful)" },
          ]}
          value={kind}
          onChange={setKind}
        />
        <Slider label={muellerian ? "Share that is species 2" : "Share of mimics"} min={0} max={0.9} step={0.05} value={share} onChange={setShare} fmt={(v) => `${Math.round(v * 100)} %`} />
        <Slider label="How distasteful the model is" min={0.1} max={1} step={0.05} value={nasty} onChange={setNasty} fmt={(v) => v.toFixed(2)} />
        <Actions actions={[{ label: "New run", onClick: () => setSeed(seed + 1) }]} />
      </Controls>
      <Readouts>
        <Readout label="Attacked, days 40–60" value={`${Math.round(late * 100)} %`} tone={late > 0.5 ? "warn" : "good"} />
        <Readout label="Protection against a naive bird" value={`${Math.max(0, Math.round((1 - late / MI_NAIVE) * 100))} %`} tone="amber" />
        <Readout label="Attacks in 60 days" value={fmtInt(run.attacks)} />
        {muellerian ? (
          <>
            <Readout label="Attacks per individual, pattern shared" value={perHead.toFixed(2)} tone="good" />
            <Readout label="Species 2 with a pattern of its own" value={isNaN(alone) ? "—" : alone.toFixed(2)} tone="warn" />
          </>
        ) : (
          <>
            <Readout label="Mimics eaten" value={fmtInt(run.mimicsEaten)} />
            <Readout label="Models attacked" value={fmtInt(run.modelsAttacked)} />
            <Readout label="Average bird, day 60" value={`${Math.round(mimicExpected(share, nasty) * 100)} %`} />
          </>
        )}
        <Readout label="Run number" value={String(seed)} />
      </Readouts>
    </>
  );
}

/* =====================================================================
 * Lab 5.3 — The equilibrium theory of island biogeography (MacArthur and
 * Wilson). Species arrive at a rate i·(P − S) that falls with distance and
 * die out at a rate e·S that falls with area; the two balance at
 * S* = P·i / (i + e). Repeating the balance for many areas gives the
 * species–area curve, to which S = cA^z is fitted by least squares on
 * logarithmic axes. The rate constants are illustrative.
 * ===================================================================== */

const IS_POOL = 200;
const IS_AREAS = [1, 3, 10, 30, 100, 300, 1000, 3000, 10000];
const arrive = (dist: number) => 0.05 * Math.exp(-dist / 300);
const dieOut = (area: number) => 0.2 * area ** -0.4;
const balance = (area: number, dist: number) => (IS_POOL * arrive(dist)) / (arrive(dist) + dieOut(area));

const IS_RATES: P.Frame = { x: 70, y: 50, w: 380, h: 310, x0: 0, x1: IS_POOL, y0: 0, y1: 10 };
const IS_SAR: P.Frame = { x: 570, y: 50, w: 300, h: 310, x0: 1, x1: 10000, y0: 1, y1: 300, logX: true, logY: true };

export function IslandLab() {
  const tl = useTl();
  const [areaIdx, setAreaIdx] = useState(4);
  const [dist, setDist] = useState(100);

  const area = IS_AREAS[areaIdx];
  const i = arrive(dist);
  const e = dieOut(area);
  const S = balance(area, dist);
  const turnover = e * S;
  const t90 = Math.log(10) / (i + e);
  // least-squares fit of log S on log A across the nine areas
  const lx = IS_AREAS.map((a) => Math.log10(a));
  const ly = IS_AREAS.map((a) => Math.log10(balance(a, dist)));
  const mx = lx.reduce((s, v) => s + v, 0) / lx.length;
  const my = ly.reduce((s, v) => s + v, 0) / ly.length;
  const z = lx.reduce((s, v, k) => s + (v - mx) * (ly[k] - my), 0) / lx.reduce((s, v) => s + (v - mx) ** 2, 0);
  const c = 10 ** (my - z * mx);
  const halved = balance(area / 2, dist);
  const top = Math.max(2, Math.ceil(Math.max(i * IS_POOL, e * IS_POOL) / 2) * 2);
  const rates = { ...IS_RATES, y1: top };

  const draw = (ctx: CanvasRenderingContext2D) => {
    ctx.fillStyle = D.COL.space;
    ctx.fillRect(0, 0, 900, 440);
    D.panel(ctx, 10, 10, 470, 420);
    P.axes(ctx, rates, { xTicks: [0, 50, 100, 150, 200], yTicks: [0, top / 2, top], fmtY: (v) => v.toFixed(1), xLabel: "species on the island", title: "species per year" });
    P.line(ctx, rates, [[0, i * IS_POOL], [IS_POOL, 0]], D.COL.s1, 2.5);
    P.line(ctx, rates, [[0, 0], [IS_POOL, e * IS_POOL]], D.COL.s4, 2.5);
    P.vline(ctx, rates, S, "rgba(221,230,240,0.7)");
    P.mark(ctx, rates, S, turnover, D.COL.accent, 6);
    D.label(ctx, `S* = ${S.toFixed(0)}`, P.px(rates, S) + (S > IS_POOL * 0.7 ? -8 : 8), rates.y + 14, { size: 13, color: D.COL.accent, bold: true, align: S > IS_POOL * 0.7 ? "right" : "left" });
    P.legend(ctx, 80, 412, [[D.COL.s1, "arrivals"], [D.COL.s4, "extinctions"]]);

    D.panel(ctx, 490, 10, 400, 420);
    P.axes(ctx, IS_SAR, { xTicks: [1, 10, 100, 1000, 10000], yTicks: [1, 10, 100], fmtX: (v) => fmtInt(v), xLabel: "area (km²)", title: "species against area (both axes logarithmic)" });
    P.line(ctx, IS_SAR, [[1, c], [10000, c * 10000 ** z]], D.COL.amber, 1.8, [5, 4]);
    const curve: Array<[number, number]> = [];
    for (let k = 0; k <= 80; k++) {
      const a = 10 ** (k / 20);
      curve.push([a, balance(a, dist)]);
    }
    P.line(ctx, IS_SAR, curve, D.COL.s5, 2.5);
    P.mark(ctx, IS_SAR, area, S, D.COL.accent, 6);
    D.label(ctx, `S = ${c.toFixed(1)} · A^${z.toFixed(2)}`, 860, 340, { size: 13, color: D.COL.amber, align: "right", mono: true });
  };

  return (
    <>
      <SimCanvas
        width={900}
        height={440}
        draw={draw}
        label="Arrival and extinction rates against the number of species on an island, crossing at the equilibrium, and the resulting species–area curve on logarithmic axes with a fitted power law"
      />
      <Controls>
        <PickSlider label="Island area" values={IS_AREAS} index={areaIdx} onChange={setAreaIdx} fmt={(v) => `${fmtInt(v)} km²`} />
        <Slider label="Distance from the mainland" min={0} max={1500} step={25} value={dist} onChange={setDist} fmt={(v) => `${fmtInt(v)} km`} />
      </Controls>
      <Readouts>
        <Readout label="Species at equilibrium S*" value={S.toFixed(0)} tone="good" />
        <Readout label="Mainland pool" value={String(IS_POOL)} />
        <Readout label="Turnover at equilibrium" value={`${turnover.toFixed(2)} ${tl("species per year")}`} tone="amber" />
        <Readout label="90 % of S* reached after" value={`${t90.toFixed(0)} ${tl("years")}`} />
        <Readout label="Fitted exponent z" value={z.toFixed(2)} />
        <Readout label="Fitted constant c" value={c.toFixed(1)} />
        <Readout label="With half the area" value={`${halved.toFixed(0)} (${Math.round((1 - halved / S) * 100)} % ${tl("fewer")})`} tone="warn" />
      </Readouts>
    </>
  );
}
