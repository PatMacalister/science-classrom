"use client";

import { useRef, useState } from "react";
import SimCanvas, { hitRadius, type SimView } from "@/shared/SimCanvas";
import { Actions, Controls, Readout, Readouts, Segmented, Select, Slider, useTl } from "@/kernel/components/controls";
import { seeded } from "@/kernel/lib/algo/bits";
import { allDone, canStep, deadlocked, explore, finished, incrementsPerThread, programsOf, runSchedule, type Scenario, type ThreadOp } from "@/kernel/lib/algo/threads";
import { bruteForce, nearestNeighbour, routeCount, tourLength, twoOpt, type City } from "@/kernel/lib/algo/tsp";
import { clamp, fmtDuration, fmtInt, fmtSci } from "@/kernel/lib/sim/helpers";
import { focusRing, useCanvasKeys } from "@/kernel/components/labs/keys";
import { tl as ctl } from "@/kernel/lib/labStrings";
import * as D from "@/kernel/lib/sim/draw";

/* =====================================================================
 * Lab 6.1 — Two threads and one counter. Each thread's program is a list
 * of small steps; the reader is the scheduler and decides which thread
 * takes its next step. The state shown is the result of running that
 * schedule through the real step function, and "all schedules" is an
 * exhaustive enumeration of every possible order.
 * ===================================================================== */

const SCENARIOS: Array<{ value: Scenario; label: string }> = [
  { value: "race", label: "No lock: counter = counter + 1, twice each" },
  { value: "locked", label: "The same, guarded by a lock" },
  { value: "deadlock", label: "Two locks taken in opposite order" },
  { value: "ordered", label: "Two locks taken in the same order" },
];

function opText(op: ThreadOp): string {
  if (op.op === "load") return "r ← counter";
  if (op.op === "add") return "r ← r + 1";
  if (op.op === "store") return "counter ← r";
  return `${op.op} ${op.name}`;
}

export function ThreadsLab() {
  const [scenario, setScenario] = useState<Scenario>("race");
  const [schedule, setSchedule] = useState<number[]>([]);
  const progs = programsOf(scenario);
  const st = runSchedule(progs, schedule);
  const done = allDone(st, progs);
  const stuck = deadlocked(st, progs);
  const expected = 2 * incrementsPerThread(scenario);
  const all = explore(progs);
  const right = all.finals[expected] ?? 0;
  const names = ["A", "B"];
  const push = (t: number) => {
    if (canStep(st, progs, t)) setSchedule([...schedule, t]);
  };
  /** A schedule built by a rule: 0 = A to the end then B, 1 = strictly alternating. */
  const preset = (alternate: boolean) => {
    const out: number[] = [];
    let s = runSchedule(progs, []);
    let turn = 0;
    for (let guard = 0; guard < 60 && !allDone(s, progs) && !deadlocked(s, progs); guard++) {
      let t = alternate ? turn : finished(s, progs, 0) ? 1 : 0;
      if (!canStep(s, progs, t)) t = 1 - t;
      out.push(t);
      s = runSchedule(progs, out);
      turn = 1 - t;
    }
    setSchedule(out);
  };

  const draw = (ctx: CanvasRenderingContext2D) => {
    ctx.fillStyle = D.COL.space;
    ctx.fillRect(0, 0, 900, 440);
    [0, 1].forEach((t) => {
      const x0 = t === 0 ? 10 : 610;
      const color = t === 0 ? D.COL.s1 : D.COL.s3;
      D.panel(ctx, x0, 10, 280, 420);
      D.label(ctx, `${ctl("thread")} ${names[t]}`, x0 + 140, 32, { size: 15, bold: true, color });
      const lh = Math.min(30, 300 / progs[t].length);
      progs[t].forEach((op, i) => {
        const here = i === st.pc[t];
        const past = i < st.pc[t];
        const blocked = here && !canStep(st, progs, t);
        D.cell(ctx, x0 + 40, 52 + i * lh, 220, lh - 3, opText(op), { size: 13, fill: here ? D.alpha(blocked ? D.COL.bad : color, 0.3) : past ? "#0b0f17" : D.COL.cell, stroke: here ? (blocked ? D.COL.bad : color) : D.COL.line, color: past ? D.COL.muted : D.COL.text, bold: here });
        if (here) D.arrow(ctx, x0 + 14, 52 + i * lh + lh / 2 - 1, x0 + 36, 52 + i * lh + lh / 2 - 1, blocked ? D.COL.bad : color, 2.5, 8);
      });
      D.meter(ctx, x0 + 40, 372, 220, "its own register r", String(st.reg[t]), color);
      const state = finished(st, progs, t) ? "finished" : canStep(st, progs, t) ? "" : "waiting for a lock";
      if (state) D.label(ctx, state, x0 + 140, 356, { size: 13, color: finished(st, progs, t) ? D.COL.good : D.COL.bad, bold: true, maxW: 250 });
    });
    D.panel(ctx, 300, 10, 300, 420);
    D.label(ctx, "shared memory", 450, 32, { size: 14, bold: true, color: D.COL.muted });
    D.label(ctx, "counter", 450, 80, { size: 14, color: D.COL.muted });
    D.cell(ctx, 390, 96, 120, 80, String(st.counter), { size: 44, bold: true, fill: D.COL.cellLit, stroke: done ? (st.counter === expected ? D.COL.good : D.COL.bad) : D.COL.accent, width: 3 });
    D.label(ctx, `${ctl("should end at")} ${expected}`, 450, 196, { size: 13, color: D.COL.muted });
    const lockNames = scenario === "race" ? [] : scenario === "locked" ? ["L"] : ["X", "Y"];
    lockNames.forEach((name, i) => {
      const owner = st.locks[name];
      const x = 450 + (i - (lockNames.length - 1) / 2) * 130;
      D.cell(ctx, x - 55, 240, 110, 60, "", { fill: owner < 0 ? D.COL.cell : D.alpha(owner === 0 ? D.COL.s1 : D.COL.s3, 0.3), stroke: owner < 0 ? D.COL.line : owner === 0 ? D.COL.s1 : D.COL.s3, width: 2 });
      D.label(ctx, `${ctl("lock")} ${name}`, x, 258, { size: 13, color: D.COL.muted });
      D.label(ctx, owner < 0 ? "free" : `${ctl("held by")} ${names[owner]}`, x, 282, { size: 14, bold: true, maxW: 100 });
    });
    const verdict = stuck ? "DEADLOCK: each thread waits for the other" : done ? (st.counter === expected ? "finished with the right result" : "finished, but updates were lost") : "";
    if (verdict) D.wrapText(ctx, verdict, 450, 350, 270, 20, { size: 15, bold: true, align: "center", color: stuck || st.counter !== expected ? D.COL.bad : D.COL.good });
  };

  return (
    <>
      <SimCanvas
        width={900}
        height={440}
        draw={draw}
        label="Two threads, each with its list of steps and an arrow at its next step, on either side of the shared counter and the locks; a thread waiting for a lock is marked in red"
      />
      <Controls>
        <Select label="Scenario" options={SCENARIOS} value={scenario} onChange={(v) => { setScenario(v as Scenario); setSchedule([]); }} />
        <Actions
          label="You are the scheduler"
          actions={[
            { label: "Step thread A", onClick: () => push(0), disabled: !canStep(st, progs, 0) },
            { label: "Step thread B", onClick: () => push(1), disabled: !canStep(st, progs, 1) },
            { label: "◀ Back", onClick: () => setSchedule(schedule.slice(0, -1)), disabled: !schedule.length },
            { label: "↺ Reset", onClick: () => setSchedule([]) },
          ]}
        />
        <Actions
          label="Whole schedules"
          actions={[
            { label: "A to the end, then B", onClick: () => preset(false) },
            { label: "Strictly alternating", onClick: () => preset(true) },
          ]}
        />
      </Controls>
      <Readouts>
        <Readout label="Counter" value={String(st.counter)} tone={done ? (st.counter === expected ? "good" : "warn") : undefined} />
        <Readout label="Correct final value" value={String(expected)} />
        <Readout label="Schedule so far" value={schedule.map((t) => names[t]).join(" ") || "–"} />
        <Readout label="State" value={stuck ? "deadlock" : done ? (st.counter === expected ? "finished, correct" : "finished, updates lost") : "running"} tone={stuck || (done && st.counter !== expected) ? "warn" : done ? "good" : undefined} />
        <Readout label="All possible schedules" value={fmtInt(all.total)} tone="amber" />
        <Readout label="Of those, with the right result" value={fmtInt(right)} tone="good" />
        <Readout label="Of those, ending in deadlock" value={fmtInt(all.deadlocks)} tone={all.deadlocks ? "warn" : undefined} />
        <Readout label="Smallest final value possible" value={Object.keys(all.finals).length ? String(Math.min(...Object.keys(all.finals).map(Number))) : "–"} />
      </Readouts>
    </>
  );
}

/* =====================================================================
 * Lab 6.2 — The travelling salesman on a handful of cities. Brute force
 * really tries every round trip (up to nine cities); nearest neighbour
 * and 2-opt are the real heuristics. Cities can be dragged, moved with
 * the arrow keys, added and removed.
 * ===================================================================== */

const BRUTE_MAX = 9;
const TSP_MIN = 4;
const TSP_MAX = 14;
const MAP = { x: 20, y: 20, w: 580, h: 400 };
const TSP_SCENE =
  "A map with numbered cities that can be dragged and the chosen round trip drawn through them, next to bars comparing the length of the best possible route, the nearest-neighbour route and the route after 2-opt";
const TSP_KEYS =
  "Arrow keys move the selected city, with Shift in small steps; N or Enter selects the next city, P the previous one, a digit selects that city";

/** A place for one more city: of 40 reproducible candidates the one farthest from every city there is. */
function freeSpot(cities: City[]): City {
  const rand = seeded(cities.length * 131 + Math.round(cities.reduce((sum, c) => sum + c.x + 2 * c.y, 0)));
  let best: City = { x: MAP.x + MAP.w / 2, y: MAP.y + MAP.h / 2 };
  let bestD = -1;
  for (let k = 0; k < 40; k++) {
    const c = { x: MAP.x + 30 + rand() * (MAP.w - 60), y: MAP.y + 30 + rand() * (MAP.h - 60) };
    const d = Math.min(...cities.map((o) => Math.hypot(o.x - c.x, o.y - c.y)));
    if (d > bestD) {
      bestD = d;
      best = c;
    }
  }
  return best;
}

function scatter(n: number, seed: number): City[] {
  const rand = seeded(seed * 97 + 5);
  return Array.from({ length: n }, () => ({ x: MAP.x + 30 + rand() * (MAP.w - 60), y: MAP.y + 30 + rand() * (MAP.h - 60) }));
}

type TourKind = "brute" | "nn" | "opt";

export function TspLab() {
  const [cities, setCities] = useState<City[]>(() => scatter(7, 1));
  const [seed, setSeed] = useState(1);
  const [show, setShow] = useState<TourKind>("nn");
  const [picked, setPicked] = useState(0);
  const drag = useRef(-1);
  const tl = useTl();
  const n = cities.length;
  const sel = Math.min(picked, n - 1);
  const moveTo = (i: number, x: number, y: number) =>
    setCities(cities.map((c, k) => (k === i ? { x: clamp(x, MAP.x + 14, MAP.x + MAP.w - 14), y: clamp(y, MAP.y + 14, MAP.y + MAP.h - 14) } : c)));
  const resize = (v: number) => {
    let next = cities.slice(0, v);
    while (next.length < v) next = [...next, freeSpot(next)];
    setCities(next);
  };
  const keys = useCanvasKeys(TSP_SCENE, TSP_KEYS, (key, shift) => {
    const d = shift ? 2 : 12;
    const c = cities[sel];
    switch (key) {
      case "arrowleft":
        moveTo(sel, c.x - d, c.y);
        return true;
      case "arrowright":
        moveTo(sel, c.x + d, c.y);
        return true;
      case "arrowup":
        moveTo(sel, c.x, c.y - d);
        return true;
      case "arrowdown":
        moveTo(sel, c.x, c.y + d);
        return true;
      case "n":
      case "enter":
      case " ":
      case "pagedown":
        setPicked((sel + 1) % n);
        return true;
      case "p":
      case "pageup":
        setPicked((sel + n - 1) % n);
        return true;
      default:
        if (/^[1-9]$/.test(key) && Number(key) <= n) {
          setPicked(Number(key) - 1);
          return true;
        }
        return false;
    }
  });
  const nn = nearestNeighbour(cities);
  const opt = twoOpt(cities, nn);
  const brute = n <= BRUTE_MAX ? bruteForce(cities) : null;
  const lenNN = tourLength(cities, nn);
  const lenOpt = tourLength(cities, opt.tour);
  const shown = show === "brute" ? brute?.tour ?? null : show === "nn" ? nn : opt.tour;
  const routes = routeCount(n);
  const over = (len: number) => (brute ? `${fmtInt(len)} (+${((len / brute.length - 1) * 100).toFixed(1)} %)` : fmtInt(len));
  const [durNum, durUnit] = fmtDuration(routes * 1e-6);

  const draw = (ctx: CanvasRenderingContext2D, _dt: number, _t: number, view: SimView) => {
    ctx.fillStyle = D.COL.space;
    ctx.fillRect(0, 0, 900, 440);
    D.panel(ctx, 10, 10, 600, 420);
    if (shown) {
      const pts = shown.map((i): [number, number] => [cities[i].x, cities[i].y]);
      D.wire(ctx, [...pts, pts[0]], show === "brute" ? D.COL.good : show === "nn" ? D.COL.s2 : D.COL.s1, 3);
    } else D.label(ctx, "too many round trips to try them all", 310, 220, { size: 15, color: D.COL.bad, maxW: 560 });
    cities.forEach((c, i) => {
      D.dot(ctx, c.x, c.y, 13, i === 0 ? D.COL.accent : D.COL.cellLit);
      D.ring(ctx, c.x, c.y, 13, D.COL.text, 1.5);
      D.label(ctx, String(i + 1), c.x, c.y + 1, { size: 13, bold: true, mono: true, color: i === 0 ? "#0a0e14" : D.COL.text });
    });
    // the selected city: a thin amber ring always, the full focus ring while the keyboard is on the map
    const s = cities[sel];
    if (keys.focused) focusRing(ctx, s.x, s.y, 19, view.scale);
    else D.ring(ctx, s.x, s.y, 18, D.COL.amber, Math.max(2, 1.5 / Math.max(0.05, view.scale)));
    D.panel(ctx, 620, 10, 270, 420);
    D.label(ctx, "length of the round trip", 755, 34, { size: 13, color: D.COL.muted, bold: true, maxW: 250 });
    const bars: Array<[string, number | null, string]> = [["every route tried", brute ? brute.length : null, D.COL.good], ["nearest neighbour", lenNN, D.COL.s2], ["then 2-opt", lenOpt, D.COL.s1]];
    const maxLen = Math.max(lenNN, lenOpt, brute?.length ?? 0);
    bars.forEach(([name, len, color], i) => {
      const y = 70 + i * 100;
      D.label(ctx, name, 640, y, { size: 14, align: "left", maxW: 240 });
      if (len === null) D.label(ctx, "not attempted", 640, y + 34, { size: 14, align: "left", color: D.COL.muted });
      else {
        ctx.fillStyle = D.alpha(color, 0.75);
        ctx.fillRect(640, y + 18, (len / maxLen) * 230, 30);
        D.label(ctx, fmtInt(len), 648, y + 34, { size: 14, align: "left", mono: true, bold: true, color: "#0a0e14" });
      }
    });
    D.label(ctx, `${ctl("round trips that exist:")}`, 755, 372, { size: 13, color: D.COL.muted, maxW: 250 });
    D.label(ctx, routes < 1e12 ? fmtInt(routes) : fmtSci(routes), 755, 398, { size: 18, bold: true, mono: true, color: D.COL.amber, maxW: 250 });
  };

  return (
    <>
      <div {...keys.wrap}>
      <SimCanvas
        width={900}
        height={440}
        draw={draw}
        label={TSP_SCENE}
        onPointerDown={(p) => {
          let best = -1;
          let bestD = Infinity;
          cities.forEach((c, i) => {
            const d = Math.hypot(p.x - c.x, p.y - c.y);
            if (d < hitRadius(p, 18) && d < bestD) {
              bestD = d;
              best = i;
            }
          });
          drag.current = best;
          if (best >= 0) setPicked(best);
        }}
        onPointerMove={(p) => {
          const i = drag.current;
          if (i >= 0) moveTo(i, p.x, p.y);
        }}
        onPointerUp={() => (drag.current = -1)}
      />
      </div>
      <Controls>
        <Slider label="Number of cities" min={TSP_MIN} max={TSP_MAX} step={1} value={n} onChange={resize} />
        <Slider label="Selected city" min={1} max={n} step={1} value={sel + 1} onChange={(v) => setPicked(v - 1)} />
        <Actions
          label="Move the selected city"
          actions={[
            { label: "← left", onClick: () => moveTo(sel, cities[sel].x - 12, cities[sel].y) },
            { label: "→ right", onClick: () => moveTo(sel, cities[sel].x + 12, cities[sel].y) },
            { label: "↑ up", onClick: () => moveTo(sel, cities[sel].x, cities[sel].y - 12) },
            { label: "↓ down", onClick: () => moveTo(sel, cities[sel].x, cities[sel].y + 12) },
          ]}
        />
        <Actions
          actions={[
            { label: "Add a city", onClick: () => { setPicked(n); resize(n + 1); }, disabled: n >= TSP_MAX },
            { label: "Remove the selected city", onClick: () => setCities(cities.filter((_, k) => k !== sel)), disabled: n <= TSP_MIN },
          ]}
        />
        <Segmented label="Route shown" options={[{ value: "brute", label: "Best of all (brute force)" }, { value: "nn", label: "Nearest neighbour" }, { value: "opt", label: "After 2-opt" }]} value={show} onChange={setShow} />
        <Actions actions={[{ label: "New map", onClick: () => { setSeed(seed + 1); setCities(scatter(n, seed + 1)); } }, { label: "Map 1 again", onClick: () => { setSeed(1); setCities(scatter(n, 1)); } }]} />
      </Controls>
      <Readouts>
        <Readout label="Cities" value={String(n)} />
        <Readout label="Selected city" value={`${sel + 1} · x ${Math.round(cities[sel].x - MAP.x)} · y ${Math.round(cities[sel].y - MAP.y)}`} />
        <Readout label="Different round trips" value={routes < 1e12 ? fmtInt(routes) : fmtSci(routes)} tone="amber" />
        <Readout label="Shortest possible (all tried)" value={brute ? fmtInt(brute.length) : "not attempted"} tone={brute ? "good" : "warn"} />
        <Readout label="Nearest neighbour" value={over(lenNN)} />
        <Readout label="After 2-opt" value={over(lenOpt)} />
        <Readout label="2-opt improvements made" value={String(opt.swaps)} />
        <Readout label="Trying every route at a million per second" value={durNum ? `${durNum} ${tl(durUnit)}` : tl(durUnit)} tone="warn" />
        <Readout label="Map number" value={String(seed)} />
      </Readouts>
    </>
  );
}
