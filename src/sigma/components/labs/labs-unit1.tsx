"use client";

import { useState } from "react";
import { Actions, Controls, PickSlider, Readout, Readouts, Segmented, Slider, Toggle } from "@/sigma/components/controls";
import { LabCanvas, SeedBar, SeedReadout, backdrop, useSeed, type Region } from "@/sigma/components/labs/common";
import { binomPmf } from "@/sigma/lib/stats/dist";
import {
  DEVICE_P,
  gameMoments,
  montyGame,
  montyTally,
  playGame,
  runTrials,
  simulateBinomial,
  type Device,
  type Prize,
} from "@/sigma/lib/stats/sims";
import { fmtInt, fmtNum, fmtPct, fmtSigned } from "@/sigma/lib/sim/helpers";
import { tl as ctl } from "@/sigma/lib/labStrings";
import * as D from "@/sigma/lib/sim/draw";
import * as P from "@/sigma/lib/sim/plot";

/* The phone layouts of this unit's labs: the parts of the 900 × 440 design that LabCanvas stacks (see Region in common.tsx). */
const R_COIN: Region[] = [{ x: 90, y: 20, w: 760, h: 400, padL: 62, padR: 26 }];
const R_BASE_RATE: Region[] = [
  { x: 40, y: 16, w: 820, h: 340, square: true },
  { x: 40, y: 352, w: 820, h: 140 },
];
const R_MONTY: Region[] = [
  { x: 50, y: 14, w: 410, h: 404, padL: 4, padR: 4 },
  { x: 540, y: 36, w: 300, h: 346, padL: 46, padR: 14, sy: 0.8 },
];
const R_BINOMIAL: Region[] = [{ x: 90, y: 20, w: 760, h: 400, padL: 62, padR: 14 }];
const R_GAME: Region[] = [{ x: 100, y: 20, w: 750, h: 400, padL: 70, padR: 28 }];

/* =====================================================================
 * Lab 1.1 — Ten thousand flips. A seeded run of coin flips or dice rolls;
 * the running proportion of hits is plotted against the number of trials.
 * ===================================================================== */

const TRIAL_COUNTS = [10, 20, 50, 100, 200, 500, 1000, 2000, 5000, 10000];

export function CoinLab() {
  const s = useSeed();
  const [device, setDevice] = useState<Device>("coin");
  const [ni, setNi] = useState(6);
  const n = TRIAL_COUNTS[ni];
  const p = DEVICE_P[device];
  const streakLen = device === "coin" ? 4 : 2;
  const run = runTrials(device, n, s.seed, streakLen);
  const hits = run.hits[n - 1];
  const prop = hits / n;

  const draw = (ctx: CanvasRenderingContext2D) => {
    backdrop(ctx);
    const f: P.Frame = { x: 90, y: 56, w: 760, h: 300, x0: 1, x1: 10000, y0: 0, y1: 1, logX: true };
    P.axes(ctx, f, {
      xTicks: [1, 10, 100, 1000, 10000],
      yTicks: [0, 0.25, 0.5, 0.75, 1],
      fmtX: (v) => fmtInt(v),
      fmtY: (v) => v.toFixed(2),
      xLabel: "number of trials (each step to the right is ten times as many)",
      yLabel: "share of hits so far",
      title: "running share of hits",
    });
    // the band in which, at each n, about 95 of 100 runs lie: p ± 2·√(p(1 − p)/n)
    const upper: Array<[number, number]> = [];
    const lower: Array<[number, number]> = [];
    for (let e = 0; e <= 4; e += 0.05) {
      const k = Math.pow(10, e);
      const half = 2 * Math.sqrt((p * (1 - p)) / k);
      upper.push([k, Math.min(1, p + half)]);
      lower.push([k, Math.max(0, p - half)]);
    }
    P.line(ctx, f, upper, D.alpha(D.COL.s3, 0.8), 1.5, [5, 4]);
    P.line(ctx, f, lower, D.alpha(D.COL.s3, 0.8), 1.5, [5, 4]);
    P.hline(ctx, f, p, D.COL.good);
    const pts: Array<[number, number]> = [];
    let last = 0;
    for (let i = 1; i <= n; i++) {
      // every trial at first, then only where the curve has moved a pixel to the right
      const x = P.px(f, i);
      if (i < 60 || x - last >= 1 || i === n) {
        pts.push([i, run.hits[i - 1] / i]);
        last = x;
      }
    }
    P.line(ctx, f, pts, D.COL.accent, 2.5);
    P.mark(ctx, f, n, prop, D.COL.accent, 5);
    P.legend(ctx, 100, 412, [
      [D.COL.accent, "this run"],
      [D.COL.good, "probability"],
      [D.COL.s3, "at each point, about 95 of 100 runs"],
    ]);
  };

  return (
    <>
      <LabCanvas
        regions={R_COIN}
        draw={draw}
        label="The share of hits in a run of coin flips or dice rolls, plotted against the number of trials on a scale where each step is ten times as many, with the probability as a level line and a band that narrows to the right"
      />
      <Controls>
        <Segmented
          label="Count as a hit"
          options={[
            { value: "coin", label: "Coin: heads" },
            { value: "die", label: "One die: a six" },
            { value: "dice", label: "Two dice: sum of 7" },
          ]}
          value={device}
          onChange={setDevice}
        />
        <PickSlider label="Number of trials" values={TRIAL_COUNTS} index={ni} onChange={setNi} fmt={(v) => fmtInt(v)} />
        <SeedBar s={s} label="New run" />
      </Controls>
      <Readouts>
        <Readout label="Hits" value={`${fmtInt(hits)} / ${fmtInt(n)}`} />
        <Readout label="Share of hits" value={prop.toFixed(4)} />
        <Readout label="Probability" value={p.toFixed(4)} tone="good" />
        <Readout label="Gap in the share" value={Math.abs(prop - p).toFixed(4)} />
        <Readout label="Gap in the count (hits minus expected)" value={fmtSigned(hits - n * p, 1)} />
        <Readout label="Longest streak of hits" value={String(run.longestStreak)} />
        <Readout
          label={device === "coin" ? "After 4 heads in a row, the next flip was heads" : "After 2 hits in a row, the next roll was a hit"}
          value={run.afterStreak.chances ? `${run.afterStreak.hits} / ${run.afterStreak.chances} = ${fmtPct(run.afterStreak.hits / run.afterStreak.chances, 0)}` : "–"}
        />
        <SeedReadout s={s} />
      </Readouts>
    </>
  );
}

/* =====================================================================
 * Lab 1.2 — A thousand people and a test. Prevalence, sensitivity and
 * specificity set the four groups; the answer is read off the counts.
 * ===================================================================== */

const PREVALENCES = [0.1, 0.2, 0.5, 1, 2, 5, 10, 20, 30, 50];

export function BaseRateLab() {
  const [pi, setPi] = useState(7);
  const [sens, setSens] = useState(90);
  const [spec, setSpec] = useState(91);
  const sick = Math.round(10 * PREVALENCES[pi]);
  const healthy = 1000 - sick;
  const tp = Math.round((sick * sens) / 100);
  const fn = sick - tp;
  const fp = Math.round((healthy * (100 - spec)) / 100);
  const tn = healthy - fp;
  const ppv = tp + fp > 0 ? tp / (tp + fp) : NaN;
  const npv = tn + fn > 0 ? tn / (tn + fn) : NaN;

  const draw = (ctx: CanvasRenderingContext2D) => {
    backdrop(ctx);
    // 1,000 people in 20 rows of 50: the sick first, then the healthy; within each, positive tests first
    const kinds = [
      { n: tp, fill: D.COL.accent, ring: D.COL.accent },
      { n: fn, fill: "", ring: D.COL.accent },
      { n: fp, fill: D.COL.s1, ring: D.COL.s1 },
      { n: tn, fill: "", ring: "#3a4a60" },
    ];
    let k = 0;
    for (const kind of kinds) {
      for (let i = 0; i < kind.n; i++, k++) {
        const col = Math.floor(k / 20);
        const row = k % 20;
        const x = 58 + col * 16;
        const y = 34 + row * 16;
        if (kind.fill) D.dot(ctx, x, y, 5.5, kind.fill);
        else D.ring(ctx, x, y, 5, kind.ring, 1.5);
      }
    }
    const legend: Array<[string, string, boolean, number]> = [
      [D.COL.accent, "sick, test positive", true, tp],
      [D.COL.accent, "sick, test negative", false, fn],
      [D.COL.s1, "healthy, test positive", true, fp],
      ["#3a4a60", "healthy, test negative", false, tn],
    ];
    // four in a row on a desktop, two rows of two in the phone layout
    const phone = !!D.narrow();
    legend.forEach(([color, text, filled, count], i) => {
      const x = phone ? 60 + (i % 2) * 410 : 60 + i * 212;
      const y = phone ? 374 + Math.floor(i / 2) * 50 : 374;
      const dx = phone ? 28 : 14;
      if (filled) D.dot(ctx, x, y, 7, color);
      else D.ring(ctx, x, y, 6.5, color, 2);
      D.label(ctx, text, x + dx, y, { size: 12, align: "left", maxW: phone ? 370 : 190 });
      D.label(ctx, String(count), x + dx, y + 22, { size: 15, bold: true, mono: true, align: "left" });
    });
    D.label(ctx, "filled = positive test", 450, phone ? 474 : 420, { size: 12, color: D.COL.muted, maxW: 500 });
  };

  return (
    <>
      <LabCanvas
        regions={R_BASE_RATE}
        draw={draw}
        label="One thousand people as dots in four groups: sick with a positive test, sick with a negative test, healthy with a positive test and healthy with a negative test, with the count of each group"
      />
      <Controls>
        <PickSlider label="Share of people who are sick" values={PREVALENCES} index={pi} onChange={setPi} fmt={(v) => `${v} %`} />
        <Slider label="Sensitivity: positive tests among the sick" min={50} max={100} step={1} value={sens} onChange={setSens} fmt={(v) => `${v} %`} />
        <Slider label="Specificity: negative tests among the healthy" min={50} max={100} step={1} value={spec} onChange={setSpec} fmt={(v) => `${v} %`} />
      </Controls>
      <Readouts>
        <Readout label="Sick" value={`${sick} / 1,000`} />
        <Readout label="Positive tests in all" value={String(tp + fp)} />
        <Readout label="of them really sick" value={String(tp)} />
        <Readout label="of them healthy (false alarms)" value={String(fp)} tone={fp > tp ? "warn" : undefined} />
        <Readout label="P(sick | positive test)" value={fmtPct(ppv)} tone={ppv < 0.5 ? "warn" : "good"} />
        <Readout label="P(healthy | negative test)" value={fmtPct(npv)} />
      </Readouts>
    </>
  );
}

/* =====================================================================
 * Lab 1.2b — Three doors. A seeded series of games; staying and switching
 * are scored on the same games.
 * ===================================================================== */

export function MontyLab() {
  const s = useSeed();
  const [games, setGames] = useState(100);
  const tally = montyTally(s.seed, games);
  const last = games > 0 ? montyGame(s.seed, games - 1) : null;

  const draw = (ctx: CanvasRenderingContext2D) => {
    backdrop(ctx);
    D.label(ctx, last ? `${ctl("game")} ${fmtInt(games)}` : "no game played yet", 250, 36, { size: 14, bold: true, maxW: 380 });
    for (let d = 0; d < 3; d++) {
      const x = 70 + d * 125;
      const isCar = last?.car === d;
      const open = last?.opened === d;
      D.cell(ctx, x, 70, 105, 190, "", { fill: open ? D.COL.space : D.COL.cellLit, stroke: last?.pick === d ? D.COL.accent : D.COL.line, width: last?.pick === d ? 4 : 1.5 });
      D.label(ctx, `${ctl("door")} ${d + 1}`, x + 52, 92, { size: 13, color: D.COL.muted, maxW: 95 });
      if (last) D.label(ctx, isCar ? "car" : "goat", x + 52, 168, { size: 20, bold: true, color: isCar ? D.COL.good : open ? D.COL.muted : D.COL.text, maxW: 95 });
      if (open) D.label(ctx, "opened by the host", x + 52, 236, { size: 12, color: D.COL.muted, maxW: 98 });
      if (last?.pick === d) D.label(ctx, "first choice", x + 52, 278, { size: 13, bold: true, color: D.COL.accent, maxW: 110 });
      if (last?.other === d) D.label(ctx, "after switching", x + 52, 278, { size: 13, bold: true, color: D.COL.s1, maxW: 110 });
    }
    if (last) {
      const stayWins = last.pick === last.car;
      D.label(ctx, stayWins ? "this game: staying wins the car" : "this game: switching wins the car", 250, 320, { size: 14, color: stayWins ? D.COL.accent : D.COL.s1, bold: true, maxW: 400 });
    }
    D.wrapText(ctx, "The host knows where the car is and always opens a door with a goat that you did not choose.", 60, 356, 390, 18, { size: 12, color: D.COL.muted });
    // win shares
    const f: P.Frame = { x: 540, y: 70, w: 300, h: 270, x0: 0, x1: 2, y0: 0, y1: 1 };
    P.axes(ctx, f, { yTicks: [0, 0.25, 0.5, 0.75, 1], fmtY: (v) => v.toFixed(2), title: "share of games won" });
    const shares: Array<[string, number, string]> = [
      ["stay", games ? tally.stay / games : 0, D.COL.accent],
      ["switch", games ? tally.swap / games : 0, D.COL.s1],
    ];
    shares.forEach(([name, v, color], i) => {
      const x = P.px(f, i + 0.2);
      const w = P.px(f, i + 0.8) - x;
      ctx.fillStyle = color;
      ctx.fillRect(x, P.py(f, v), w, P.py(f, 0) - P.py(f, v));
      D.label(ctx, name, x + w / 2, f.y + f.h + 18, { size: 14, bold: true, maxW: 130 });
    });
    P.hline(ctx, f, 1 / 3, D.COL.muted, "1/3");
    P.hline(ctx, f, 2 / 3, D.COL.muted, "2/3");
    // the values go on last, on a backing, so that the dashed reference lines never run through the digits
    if (games) {
      shares.forEach(([, v], i) => {
        const x = P.px(f, i + 0.2);
        const w = P.px(f, i + 0.8) - x;
        D.label(ctx, v.toFixed(3), x + w / 2, P.py(f, v) - 12, { size: 14, bold: true, mono: true, plate: "rgba(11,17,25,0.9)" });
      });
    }
  };

  return (
    <>
      <LabCanvas
        regions={R_MONTY}
        draw={draw}
        label="Three doors of the most recent game, showing the first choice, the door the host opened and where the car was, next to two bars for the share of games won by staying and by switching"
      />
      <Controls>
        <Actions
          label="Play"
          actions={[
            { label: "1 game", onClick: () => setGames(games + 1) },
            { label: "100 games", onClick: () => setGames(games + 100) },
            { label: "1,000 games", onClick: () => setGames(games + 1000) },
            { label: "↺ Back to 0", onClick: () => setGames(0), disabled: games === 0 },
          ]}
        />
        <SeedBar s={s} label="New series" />
      </Controls>
      <Readouts>
        <Readout label="Games played" value={fmtInt(games)} />
        <Readout label="Won by staying" value={games ? `${fmtInt(tally.stay)} = ${fmtPct(tally.stay / games)}` : "–"} />
        <Readout label="Won by switching" value={games ? `${fmtInt(tally.swap)} = ${fmtPct(tally.swap / games)}` : "–"} tone="good" />
        <SeedReadout s={s} />
      </Readouts>
    </>
  );
}

/* =====================================================================
 * Lab 1.3 — The binomial distribution: exact bars for n and p, with the
 * result of 1,000 simulated rounds laid over them.
 * ===================================================================== */

export function BinomialLab() {
  const s = useSeed();
  const [n, setN] = useState(20);
  const [p, setP] = useState(0.5);
  const [kRaw, setK] = useState(10);
  const [sim, setSim] = useState(true);
  const k = Math.min(kRaw, n);
  const pmf = Array.from({ length: n + 1 }, (_, i) => binomPmf(i, n, p));
  const counts = simulateBinomial(n, p, 1000, s.seed);
  const cdf = pmf.slice(0, k + 1).reduce((a, b) => a + b, 0);
  const simMean = counts.reduce((a, c, i) => a + c * i, 0) / 1000;
  const simAtMost = counts.slice(0, k + 1).reduce((a, b) => a + b, 0) / 1000;

  const draw = (ctx: CanvasRenderingContext2D) => {
    backdrop(ctx);
    const top = Math.max(...pmf, ...(sim ? counts.map((c) => c / 1000) : [0])) * 1.15;
    const f: P.Frame = { x: 90, y: 56, w: 760, h: 300, x0: -0.5, x1: n + 0.5, y0: 0, y1: top };
    const xStep = n > 24 ? 5 : n > 12 ? 2 : 1;
    const xTicks: number[] = [];
    for (let i = 0; i <= n; i += xStep) xTicks.push(i);
    const yStep = top > 0.5 ? 0.2 : top > 0.25 ? 0.1 : top > 0.12 ? 0.05 : 0.02;
    const yTicks: number[] = [];
    for (let v = 0; v <= top; v += yStep) yTicks.push(Number(v.toFixed(2)));
    P.axes(ctx, f, { xTicks, yTicks, fmtY: (v) => v.toFixed(2), xLabel: "number of successes", yLabel: "probability", title: "exact probabilities (bars)" });
    ctx.save();
    for (let i = 0; i <= n; i++) {
      const xa = P.px(f, i - 0.4);
      const xb = P.px(f, i + 0.4);
      ctx.fillStyle = i <= k ? D.COL.accent : D.alpha(D.COL.accent, 0.4);
      ctx.fillRect(xa, P.py(f, pmf[i]), xb - xa, P.py(f, 0) - P.py(f, pmf[i]));
    }
    ctx.restore();
    if (sim) counts.forEach((c, i) => P.mark(ctx, f, i, c / 1000, D.COL.s1, 4.5));
    P.vline(ctx, f, n * p, D.COL.good);
    P.legend(ctx, 100, 412, [
      [D.COL.accent, "at most k successes"],
      [D.COL.good, "expected value"],
      ...(sim ? ([[D.COL.s1, "share in 1,000 simulated rounds"]] as Array<[string, string]>) : []),
    ]);
  };

  return (
    <>
      <LabCanvas
        regions={R_BINOMIAL}
        draw={draw}
        label="Bars for the exact probability of each number of successes in n trials, with dots for the share of 1,000 simulated rounds that gave that number and a line at the expected value"
      />
      <Controls>
        <Slider label="Trials n" min={1} max={40} step={1} value={n} onChange={setN} />
        <Slider label="Probability of success p" min={0.05} max={0.95} step={0.05} value={p} onChange={setP} fmt={(v) => v.toFixed(2)} />
        <Slider label="Successes k" min={0} max={n} step={1} value={k} onChange={setK} />
        <Toggle label="Simulated rounds" value={sim} onChange={setSim} on="shown" off="hidden" />
        <SeedBar s={s} label="New simulation" />
      </Controls>
      <Readouts>
        <Readout label="Expected value n · p" value={fmtNum(n * p, 2)} tone="good" />
        <Readout label="Standard deviation" value={fmtNum(Math.sqrt(n * p * (1 - p)), 2)} />
        <Readout label="P(exactly k)" value={pmf[k].toFixed(4)} />
        <Readout label="P(at most k)" value={cdf.toFixed(4)} />
        <Readout label="Simulated: at most k" value={sim ? simAtMost.toFixed(3) : "–"} />
        <Readout label="Simulated mean" value={sim ? fmtNum(simMean, 2) : "–"} />
        <SeedReadout s={s} />
      </Readouts>
    </>
  );
}

/* =====================================================================
 * Lab 1.3b — What a game is worth. A stake and prizes give the expected
 * value of one play; a seeded series of plays shows the balance drifting
 * along it.
 * ===================================================================== */

type GameId = "coin" | "roulette" | "scratch" | "own";

const GAMES: Record<Exclude<GameId, "own">, { stake: number; prizes: Prize[] }> = {
  // heads pays 2 for a stake of 1
  coin: { stake: 1, prizes: [{ p: 0.5, pay: 2 }] },
  // one number on a wheel with 37 pockets: the stake back plus 35 times the stake
  roulette: { stake: 1, prizes: [{ p: 1 / 37, pay: 36 }] },
  // an invented scratch card
  scratch: { stake: 2, prizes: [{ p: 1 / 2000, pay: 500 }, { p: 1 / 50, pay: 20 }, { p: 1 / 5, pay: 2 }] },
};

const PLAY_COUNTS = [10, 100, 1000, 10000];

export function GameLab() {
  const s = useSeed();
  const [id, setId] = useState<GameId>("roulette");
  const [stake, setStake] = useState(1);
  const [chance, setChance] = useState(25);
  const [prize, setPrize] = useState(3);
  const [ni, setNi] = useState(2);
  const game = id === "own" ? { stake, prizes: [{ p: chance / 100, pay: prize }] } : GAMES[id];
  const n = PLAY_COUNTS[ni];
  const mo = gameMoments(game.stake, game.prizes);
  const balance = playGame(game.stake, game.prizes, n, s.seed);
  const end = balance[n - 1];

  const draw = (ctx: CanvasRenderingContext2D) => {
    backdrop(ctx);
    let lo = Math.min(0, mo.ev * n - 2 * mo.sd * Math.sqrt(n));
    let hi = Math.max(0, mo.ev * n + 2 * mo.sd * Math.sqrt(n));
    for (let i = 0; i < n; i++) {
      if (balance[i] < lo) lo = balance[i];
      if (balance[i] > hi) hi = balance[i];
    }
    const pad = Math.max(1, (hi - lo) * 0.08);
    const f: P.Frame = { x: 100, y: 56, w: 750, h: 300, x0: 0, x1: n, y0: lo - pad, y1: hi + pad };
    const span = hi - lo + 2 * pad;
    const step = Math.pow(10, Math.floor(Math.log10(span / 3)));
    const yStep = span / step > 15 ? step * 5 : span / step > 6 ? step * 2 : step;
    const yTicks: number[] = [];
    for (let v = Math.ceil((lo - pad) / yStep) * yStep; v <= hi + pad; v += yStep) yTicks.push(Math.round(v * 100) / 100);
    P.axes(ctx, f, { xTicks: [0, n / 4, n / 2, (3 * n) / 4, n], yTicks, fmtX: (v) => fmtInt(v), fmtY: (v) => fmtInt(v), xLabel: "plays", yLabel: "balance", title: "balance after each play" });
    P.hline(ctx, f, 0, D.COL.muted);
    const band = (sign: number) => Array.from({ length: 81 }, (_, j): [number, number] => [(n * j) / 80, (mo.ev * n * j) / 80 + sign * 2 * mo.sd * Math.sqrt((n * j) / 80)]);
    P.line(ctx, f, band(1), D.alpha(D.COL.s3, 0.8), 1.5, [5, 4]);
    P.line(ctx, f, band(-1), D.alpha(D.COL.s3, 0.8), 1.5, [5, 4]);
    P.line(ctx, f, [[0, 0], [n, mo.ev * n]], D.COL.good, 2);
    const pts: Array<[number, number]> = [[0, 0]];
    const every = Math.max(1, Math.floor(n / 1500));
    for (let i = 0; i < n; i += every) pts.push([i + 1, balance[i]]);
    pts.push([n, end]);
    P.line(ctx, f, pts, D.COL.accent, 2);
    P.legend(ctx, 110, 412, [
      [D.COL.accent, "this series"],
      [D.COL.good, "expected value × plays"],
      [D.COL.s3, "at each point, about 95 of 100 series"],
    ]);
  };

  return (
    <>
      <LabCanvas
        regions={R_GAME}
        draw={draw}
        label="The balance of a player over a series of plays of a game of chance, with a straight line for the expected value times the number of plays and a band around it"
      />
      <Controls>
        <Segmented
          label="Game"
          options={[
            { value: "roulette", label: "Roulette: one number" },
            { value: "coin", label: "Coin: double or nothing" },
            { value: "scratch", label: "Scratch card (invented)" },
            { value: "own", label: "Your own game" },
          ]}
          value={id}
          onChange={setId}
        />
        {id === "own" ? (
          <>
            <Slider label="Stake per play" min={1} max={10} step={1} value={stake} onChange={setStake} />
            <Slider label="Chance of winning" min={1} max={99} step={1} value={chance} onChange={setChance} fmt={(v) => `${v} %`} />
            <Slider label="Paid out on a win" min={1} max={200} step={1} value={prize} onChange={setPrize} />
          </>
        ) : null}
        <PickSlider label="Plays" values={PLAY_COUNTS} index={ni} onChange={setNi} fmt={(v) => fmtInt(v)} />
        <SeedBar s={s} label="New series" />
      </Controls>
      <Readouts>
        <Readout label="Stake per play" value={String(game.stake)} />
        <Readout label="Expected value per play" value={fmtSigned(mo.ev, 3)} tone={Math.abs(mo.ev) < 0.0005 ? "good" : mo.ev < 0 ? "warn" : "amber"} />
        <Readout label="Fair game?" value={Math.abs(mo.ev) < 0.0005 ? "yes" : "no"} />
        <Readout label="Standard deviation per play" value={fmtNum(mo.sd, 2)} />
        <Readout label="Expected balance" value={fmtSigned(mo.ev * n, 1)} />
        <Readout label="Balance in this series" value={fmtSigned(end, 0)} />
        <Readout label="Average result per play" value={fmtSigned(end / n, 3)} />
        <SeedReadout s={s} />
      </Readouts>
    </>
  );
}
