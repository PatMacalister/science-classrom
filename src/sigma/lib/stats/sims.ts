/**
 * The simulations behind the labs. Everything here is a pure function of its
 * inputs and a seed: the same call always returns the same draws, so a lab
 * can recompute its picture on every render and a sample can be replayed.
 */

import { betaInv, normalCdf, normalInv, tCdf, tCrit } from "./dist";
import { correlation, mean, quantile, sd, variance } from "./describe";
import { pickIndices, randExp, randInt, randNormal, resample, shuffled, stream, type Rng } from "./rng";

/* ------------------------------------------------------------------ */
/* Data sets with a shape (all invented)                               */
/* ------------------------------------------------------------------ */

export type Shape = "symmetric" | "skewed" | "bimodal";

/** n whole-number values between 0 and 100 with the given shape. */
export function shapedData(shape: Shape, n: number, seed: number): number[] {
  const r = stream(seed, shape === "symmetric" ? 11 : shape === "skewed" ? 12 : 13);
  const out: number[] = [];
  while (out.length < n) {
    let v: number;
    if (shape === "symmetric") v = 50 + 12 * randNormal(r);
    else if (shape === "skewed") v = 8 + 16 * randExp(r);
    else v = r() < 0.5 ? 30 + 7 * randNormal(r) : 68 + 8 * randNormal(r);
    v = Math.round(v);
    if (v >= 0 && v <= 100) out.push(v);
  }
  return out;
}

/* ------------------------------------------------------------------ */
/* Coins and dice                                                      */
/* ------------------------------------------------------------------ */

export type Device = "coin" | "die" | "dice";

/** Probability of the event watched on each device: heads, a six, a sum of seven. */
export const DEVICE_P: Record<Device, number> = { coin: 1 / 2, die: 1 / 6, dice: 1 / 6 };

/** One trial: did the event happen? */
function trial(device: Device, r: Rng): boolean {
  if (device === "coin") return r() < 0.5;
  if (device === "die") return randInt(r, 6) === 5;
  return randInt(r, 6) + randInt(r, 6) + 2 === 7;
}

export interface Run {
  /** hits[i] = number of hits among the first i + 1 trials. */
  hits: Int32Array;
  n: number;
  /** Longest run of hits in a row. */
  longestStreak: number;
  /** After `streakLen` hits in a row: how many such moments, and how often the next trial was a hit too. */
  afterStreak: { chances: number; hits: number };
}

/** A sequence of n trials. Longer runs with the same seed extend shorter ones. */
export function runTrials(device: Device, n: number, seed: number, streakLen = 4): Run {
  const r = stream(seed, 21);
  const hits = new Int32Array(n);
  let total = 0;
  let streak = 0;
  let longest = 0;
  const after = { chances: 0, hits: 0 };
  for (let i = 0; i < n; i++) {
    const hit = trial(device, r);
    if (streak >= streakLen) {
      after.chances++;
      if (hit) after.hits++;
    }
    streak = hit ? streak + 1 : 0;
    if (streak > longest) longest = streak;
    if (hit) total++;
    hits[i] = total;
  }
  return { hits, n, longestStreak: longest, afterStreak: after };
}

/** Two dice rolled n times: the count of each sum (index 0 = sum 2) and the sevens per block of 20. */
export function rollTwoDice(n: number, seed: number): { sums: number[]; sevensPerBlock: number[] } {
  const r = stream(seed, 22);
  const sums = new Array<number>(11).fill(0);
  const sevensPerBlock: number[] = [];
  for (let i = 0; i < n; i++) {
    const s = randInt(r, 6) + randInt(r, 6) + 2;
    sums[s - 2]++;
    if (i % 20 === 0) sevensPerBlock.push(0);
    if (s === 7) sevensPerBlock[sevensPerBlock.length - 1]++;
  }
  return { sums, sevensPerBlock };
}

/** Theoretical probability of each sum of two dice (index 0 = sum 2). */
export const TWO_DICE_P = [1, 2, 3, 4, 5, 6, 5, 4, 3, 2, 1].map((w) => w / 36);

/* ------------------------------------------------------------------ */
/* Monty Hall                                                          */
/* ------------------------------------------------------------------ */

export interface MontyGame {
  car: number;
  pick: number;
  opened: number;
  /** The door a switching player ends up with. */
  other: number;
}

/** Game number i of a seeded series: three doors, the host opens a goat door the player did not pick. */
export function montyGame(seed: number, i: number): MontyGame {
  const r = stream(seed, 3000 + i);
  const car = randInt(r, 3);
  const pick = randInt(r, 3);
  const goats = [0, 1, 2].filter((d) => d !== pick && d !== car);
  const opened = goats[randInt(r, goats.length)];
  const other = [0, 1, 2].find((d) => d !== pick && d !== opened)!;
  return { car, pick, opened, other };
}

/** Wins of "stay" and of "switch" over the first n games. */
export function montyTally(seed: number, n: number): { stay: number; swap: number } {
  let stay = 0;
  for (let i = 0; i < n; i++) {
    const g = montyGame(seed, i);
    if (g.pick === g.car) stay++;
  }
  return { stay, swap: n - stay };
}

/* ------------------------------------------------------------------ */
/* Binomial simulation and games of chance                             */
/* ------------------------------------------------------------------ */

/** Counts of 0 … n successes over `reps` simulated rounds of n trials. */
export function simulateBinomial(n: number, p: number, reps: number, seed: number): number[] {
  const r = stream(seed, 31);
  const counts = new Array<number>(n + 1).fill(0);
  for (let i = 0; i < reps; i++) {
    let k = 0;
    for (let j = 0; j < n; j++) if (r() < p) k++;
    counts[k]++;
  }
  return counts;
}

export interface Prize {
  /** Probability of this prize in one play. */
  p: number;
  /** What it pays. */
  pay: number;
}

/** Expected net result and standard deviation of one play of a game with a stake and up to a few prizes. */
export function gameMoments(stake: number, prizes: Prize[]): { ev: number; sd: number } {
  const pNone = Math.max(0, 1 - prizes.reduce((a, z) => a + z.p, 0));
  const ev = prizes.reduce((a, z) => a + z.p * z.pay, 0) - stake;
  const second = prizes.reduce((a, z) => a + z.p * (z.pay - stake) ** 2, 0) + pNone * stake * stake;
  return { ev, sd: Math.sqrt(Math.max(0, second - ev * ev)) };
}

/** The running balance over n plays (balance[i] after i + 1 plays). */
export function playGame(stake: number, prizes: Prize[], n: number, seed: number): Float64Array {
  const r = stream(seed, 32);
  const balance = new Float64Array(n);
  let b = 0;
  for (let i = 0; i < n; i++) {
    let u = r();
    let win = 0;
    for (const z of prizes) {
      if (u < z.p) {
        win = z.pay;
        break;
      }
      u -= z.p;
    }
    b += win - stake;
    balance[i] = b;
  }
  return balance;
}

/* ------------------------------------------------------------------ */
/* A town to sample from                                               */
/* ------------------------------------------------------------------ */

export interface Person {
  x: number;
  y: number;
  value: number;
}

/**
 * 400 people on a 20 × 20 grid of streets. The value (hours of sport a week)
 * is higher near the sports ground in the lower right corner, so a sample
 * taken at its gate is not a fair picture of the town.
 */
export function town(seed: number): Person[] {
  const r = stream(seed, 41);
  const people: Person[] = [];
  for (let gy = 0; gy < 20; gy++) {
    for (let gx = 0; gx < 20; gx++) {
      const x = gx + 0.5 + (r() - 0.5) * 0.5;
      const y = gy + 0.5 + (r() - 0.5) * 0.5;
      const near = Math.exp(-((19.5 - x) ** 2 + (19.5 - y) ** 2) / 60);
      const value = Math.max(0, Math.round((2.2 + 5.5 * near + 1.4 * randNormal(r)) * 2) / 2);
      people.push({ x, y, value });
    }
  }
  return people;
}

/** Indices of a sample of n: simple random, or the n people nearest to a spot by the gate. */
export function drawSample(people: Person[], n: number, method: "random" | "convenience", seed: number, k: number): number[] {
  const r = stream(seed, 5000 + k);
  if (method === "random") return pickIndices(people.length, n, r);
  const sx = 16.5 + 3 * r();
  const sy = 16.5 + 3 * r();
  return people
    .map((p, i) => ({ i, d: (p.x - sx) ** 2 + (p.y - sy) ** 2 }))
    .sort((a, b) => a.d - b.d)
    .slice(0, n)
    .map((p) => p.i);
}

/* ------------------------------------------------------------------ */
/* Central limit theorem                                               */
/* ------------------------------------------------------------------ */

export type Parent = "uniform" | "skewed" | "bimodal" | "heavy";

/** Mean and standard deviation of each parent distribution (NaN where they do not exist). */
export const PARENT_MOMENTS: Record<Parent, { mu: number; sigma: number }> = {
  uniform: { mu: 5, sigma: 10 / Math.sqrt(12) },
  skewed: { mu: 2, sigma: 2 },
  bimodal: { mu: 5, sigma: Math.sqrt(0.8 * 0.8 + 2.5 * 2.5) },
  heavy: { mu: NaN, sigma: NaN },
};

/** One draw. Uniform on 0…10; exponential with mean 2; two bells at 2.5 and 7.5; Cauchy centred on 5. */
export function drawParent(parent: Parent, r: Rng): number {
  if (parent === "uniform") return 10 * r();
  if (parent === "skewed") return 2 * randExp(r);
  if (parent === "bimodal") return (r() < 0.5 ? 2.5 : 7.5) + 0.8 * randNormal(r);
  return 5 + Math.tan(Math.PI * (r() - 0.5));
}

/** Density of each parent at x (for the picture). */
export function parentPdf(parent: Parent, x: number): number {
  if (parent === "uniform") return x >= 0 && x <= 10 ? 0.1 : 0;
  if (parent === "skewed") return x >= 0 ? 0.5 * Math.exp(-x / 2) : 0;
  const bell = (m: number, s: number) => Math.exp(-((x - m) ** 2) / (2 * s * s)) / (s * Math.sqrt(2 * Math.PI));
  if (parent === "bimodal") return 0.5 * bell(2.5, 0.8) + 0.5 * bell(7.5, 0.8);
  return 1 / (Math.PI * (1 + (x - 5) ** 2));
}

/** The means of `reps` samples of size n. */
export function sampleMeans(parent: Parent, n: number, reps: number, seed: number): Float64Array {
  const r = stream(seed, 51);
  const out = new Float64Array(reps);
  for (let i = 0; i < reps; i++) {
    let s = 0;
    for (let j = 0; j < n; j++) s += drawParent(parent, r);
    out[i] = s / n;
  }
  return out;
}

/* ------------------------------------------------------------------ */
/* Scatter plots                                                       */
/* ------------------------------------------------------------------ */

export type Pt = [number, number];

/**
 * Four invented sets of twelve points with the same correlation (0.70 to two
 * decimals) and very different shapes: an even cloud, a curve, a flat cloud
 * with one far point, and two clumps. Each shape has one free parameter (its
 * noise or the position of a point), found by bisection so that r comes out
 * at the target. Coordinates are on a 0…100 scale.
 */
export function sameRSets(target = 0.7): Record<"cloud" | "curve" | "outlier" | "clumps", Pt[]> {
  const xs = Array.from({ length: 12 }, (_, i) => 12 + i * 7);
  const noise = (k: number) => {
    const r = stream(77, k);
    return xs.map(() => randNormal(r));
  };
  const rOf = (pts: Pt[]) => correlation(pts.map((p) => p[0]), pts.map((p) => p[1]));
  /** Bisection on a parameter t in [lo, hi] for which r falls as t grows. */
  const solve = (make: (t: number) => Pt[], lo: number, hi: number): Pt[] => {
    for (let i = 0; i < 60; i++) {
      const mid = (lo + hi) / 2;
      if (rOf(make(mid)) > target) lo = mid;
      else hi = mid;
    }
    return make((lo + hi) / 2).map(([x, y]): Pt => [Math.round(x * 10) / 10, Math.round(y * 10) / 10]);
  };
  const e1 = noise(1);
  const cloud = solve((t) => xs.map((x, i): Pt => [x, 18 + 0.62 * x + t * e1[i]]), 0, 80);
  // a rising curve that flattens and turns down: a straight line is the wrong description
  const e2 = noise(2);
  const curve = solve((t) => xs.map((x, i): Pt => [x, 12 + 2.3 * x - (0.0125 + t) * x * x + 0.8 * e2[i]]), 0, 0.02);
  // eleven points with no trend and one point far up on the right
  const e3 = noise(3);
  const base = xs.slice(0, 11).map((_, i): Pt => [14 + i * 4.2, 38 + 6 * e3[i] - 0.25 * i]);
  const outlier = solve((t) => [...base, [92, 96 - t] as Pt], 0, 60);
  // two clumps: inside each there is no trend at all
  const e4 = noise(4);
  const e5 = noise(5);
  const clumps = solve(
    (t) => xs.map((_, i): Pt => (i < 6 ? [22 + 4 * e5[i], 30 + t * e4[i]] : [76 + 4 * e5[i], 62 + t * e4[i]])),
    0,
    80
  );
  return { cloud, curve, outlier, clumps };
}

/** Invented (x, y) data around a line, for the line-fitting lab. */
export function lineData(n: number, seed: number): Pt[] {
  const r = stream(seed, 61);
  const slope = 0.35 + 0.5 * r();
  const icpt = 12 + 25 * r();
  const pts: Pt[] = [];
  for (let i = 0; i < n; i++) {
    const x = 8 + (84 * (i + 0.2 + 0.6 * r())) / n;
    const y = Math.min(96, Math.max(4, icpt + slope * x + 9 * randNormal(r)));
    pts.push([Math.round(x * 10) / 10, Math.round(y * 10) / 10]);
  }
  return pts;
}

/**
 * Two tests taken by the same n people. Each score is skill plus luck of the
 * day; `luck` is the share of the score variance that is luck (0…1). Scores
 * have mean 60 and standard deviation 12 on both tests.
 */
export function twoTests(n: number, luck: number, seed: number): Pt[] {
  const r = stream(seed, 62);
  const a = Math.sqrt(1 - luck);
  const b = Math.sqrt(luck);
  const pts: Pt[] = [];
  for (let i = 0; i < n; i++) {
    const skill = randNormal(r);
    pts.push([60 + 12 * (a * skill + b * randNormal(r)), 60 + 12 * (a * skill + b * randNormal(r))]);
  }
  return pts;
}

/** Mean first and second score of the top and the bottom tenth on the first test. */
export function tenthMeans(pts: Pt[]): { top: [number, number]; bottom: [number, number] } {
  const order = [...pts].sort((p, q) => p[0] - q[0]);
  const k = Math.max(1, Math.round(pts.length / 10));
  const lo = order.slice(0, k);
  const hi = order.slice(-k);
  return {
    top: [mean(hi.map((p) => p[0])), mean(hi.map((p) => p[1]))],
    bottom: [mean(lo.map((p) => p[0])), mean(lo.map((p) => p[1]))],
  };
}

/* ------------------------------------------------------------------ */
/* Confidence intervals                                                */
/* ------------------------------------------------------------------ */

export interface Interval {
  mean: number;
  lo: number;
  hi: number;
  covers: boolean;
}

export type Population = "bell" | "skewed";

/** True mean of the populations the interval lab samples from. */
export const POP_MEAN = 50;

function drawPopulation(pop: Population, r: Rng): number {
  // both have mean 50 and standard deviation 10
  return pop === "bell" ? 50 + 10 * randNormal(r) : 40 + 10 * randExp(r);
}

/** `count` samples of size n, each with its t interval for the mean at the given confidence level. */
export function intervalBatch(pop: Population, n: number, conf: number, count: number, seed: number): Interval[] {
  const r = stream(seed, 71);
  const tc = tCrit(n - 1, conf);
  const out: Interval[] = [];
  for (let i = 0; i < count; i++) {
    const xs: number[] = [];
    for (let j = 0; j < n; j++) xs.push(drawPopulation(pop, r));
    const m = mean(xs);
    const half = (tc * sd(xs)) / Math.sqrt(n);
    out.push({ mean: m, lo: m - half, hi: m + half, covers: m - half <= POP_MEAN && POP_MEAN <= m + half });
  }
  return out;
}

/* ------------------------------------------------------------------ */
/* Tests                                                               */
/* ------------------------------------------------------------------ */

/** Welch's two-sample t test: the statistic, its degrees of freedom and the two-sided p-value. */
export function welch(a: readonly number[], b: readonly number[]): { t: number; df: number; p: number; diff: number } {
  const va = variance(a) / a.length;
  const vb = variance(b) / b.length;
  const diff = mean(a) - mean(b);
  const se = Math.sqrt(va + vb);
  if (!(se > 0)) return { t: 0, df: a.length + b.length - 2, p: 1, diff };
  const t = diff / se;
  const df = (va + vb) ** 2 / (va ** 2 / (a.length - 1) + vb ** 2 / (b.length - 1));
  return { t, df, p: 2 * (1 - tCdf(Math.abs(t), df)), diff };
}

/** Two groups of n from normal populations one standard deviation wide whose means differ by `d` standard deviations. */
export function twoGroups(n: number, d: number, r: Rng): [number[], number[]] {
  const a: number[] = [];
  const b: number[] = [];
  for (let i = 0; i < n; i++) a.push(d + randNormal(r));
  for (let i = 0; i < n; i++) b.push(randNormal(r));
  return [a, b];
}

/** p-values of `tests` independent comparisons of two groups of n with true difference d. */
export function pValues(tests: number, n: number, d: number, seed: number): number[] {
  const r = stream(seed, 81);
  const out: number[] = [];
  for (let i = 0; i < tests; i++) {
    const [a, b] = twoGroups(n, d, r);
    out.push(welch(a, b).p);
  }
  return out;
}

/** Power of a two-sided two-sample test by the normal approximation. */
export function powerApprox(d: number, n: number, alpha: number): number {
  const z = normalInv(1 - alpha / 2);
  const shift = d * Math.sqrt(n / 2);
  return 1 - normalCdf(z - shift) + normalCdf(-z - shift);
}

/** An invented two-group experiment: scores of a treated and a control group. */
export function experimentData(effect: "none" | "small" | "clear", seed: number): { a: number[]; b: number[] } {
  const r = stream(seed, effect === "none" ? 91 : effect === "small" ? 92 : 93);
  const shift = effect === "none" ? 0 : effect === "small" ? 2.5 : 6;
  const draw = (m: number) => Array.from({ length: 10 }, () => Math.round(m + 4 * randNormal(r)));
  return { a: draw(14 + shift), b: draw(14) };
}

/** Shuffle number k: the pooled values dealt again into two groups, and the difference of their means. */
export function shuffleOnce(a: readonly number[], b: readonly number[], seed: number, k: number): { order: number[]; diff: number } {
  const pooled = [...a, ...b];
  const order = shuffled(pooled.map((_, i) => i), stream(seed, 9000 + k));
  let sa = 0;
  let sb = 0;
  order.forEach((idx, pos) => {
    if (pos < a.length) sa += pooled[idx];
    else sb += pooled[idx];
  });
  return { order, diff: sa / a.length - sb / b.length };
}

/** The differences of the first k shuffles. */
export function shuffleDiffs(a: readonly number[], b: readonly number[], seed: number, k: number): number[] {
  const out: number[] = [];
  for (let i = 0; i < k; i++) out.push(shuffleOnce(a, b, seed, i).diff);
  return out;
}

/* ------------------------------------------------------------------ */
/* Bootstrap                                                           */
/* ------------------------------------------------------------------ */

/** `reps` bootstrap values of a statistic of one sample. */
export function bootstrap(xs: readonly number[], stat: (v: readonly number[]) => number, reps: number, seed: number): number[] {
  const r = stream(seed, 101);
  const out: number[] = [];
  for (let i = 0; i < reps; i++) out.push(stat(resample(xs, r)));
  return out;
}

/** `reps` bootstrap values of the difference of two group means, each group resampled on its own. */
export function bootstrapDiff(a: readonly number[], b: readonly number[], reps: number, seed: number): number[] {
  const r = stream(seed, 102);
  const out: number[] = [];
  for (let i = 0; i < reps; i++) out.push(mean(resample(a, r)) - mean(resample(b, r)));
  return out;
}

/** The middle `conf` share of a list of bootstrap values (the percentile interval). */
export function percentileInterval(values: readonly number[], conf = 0.95): [number, number] {
  return [quantile(values, (1 - conf) / 2), quantile(values, 1 - (1 - conf) / 2)];
}

/**
 * Invented before/after data for twelve people: reaction times in
 * hundredths of a second without and with a short warm-up. People differ a
 * lot from each other and only a little from themselves.
 */
export function pairedData(seed: number): { before: number[]; after: number[] } {
  const r = stream(seed, 103);
  const before: number[] = [];
  const after: number[] = [];
  for (let i = 0; i < 12; i++) {
    const person = 42 + 7 * randNormal(r);
    before.push(Math.round(person + 1.5 * randNormal(r)));
    after.push(Math.round(person - 2.5 + 1.5 * randNormal(r)));
  }
  return { before, after };
}

/* ------------------------------------------------------------------ */
/* Tables of counts                                                    */
/* ------------------------------------------------------------------ */

export interface TableStats {
  rowTotals: number[];
  colTotals: number[];
  total: number;
  expected: number[][];
  chi2: number;
  df: number;
}

export function tableStats(table: number[][]): TableStats {
  const rowTotals = table.map((row) => row.reduce((a, b) => a + b, 0));
  const colTotals = table[0].map((_, j) => table.reduce((a, row) => a + row[j], 0));
  const total = rowTotals.reduce((a, b) => a + b, 0);
  const expected = table.map((_, i) => colTotals.map((c) => (total > 0 ? (rowTotals[i] * c) / total : 0)));
  let chi2 = 0;
  table.forEach((row, i) =>
    row.forEach((o, j) => {
      const e = expected[i][j];
      if (e > 0) chi2 += (o - e) ** 2 / e;
    })
  );
  return { rowTotals, colTotals, total, expected, chi2, df: (table.length - 1) * (table[0].length - 1) };
}

/**
 * Chi-square values of `reps` tables with the same row and column totals in
 * which row and column have nothing to do with each other: the column labels
 * of all individuals are shuffled and the table is counted again.
 */
export function nullChiSquares(table: number[][], reps: number, seed: number): number[] {
  const st = tableStats(table);
  if (st.total === 0 || st.total > 5000) return [];
  const cols: number[] = [];
  st.colTotals.forEach((c, j) => {
    for (let k = 0; k < c; k++) cols.push(j);
  });
  const r = stream(seed, 111);
  const out: number[] = [];
  const nr = table.length;
  const nc = table[0].length;
  for (let rep = 0; rep < reps; rep++) {
    const mix = shuffled(cols, r);
    const t = Array.from({ length: nr }, () => new Array<number>(nc).fill(0));
    let at = 0;
    for (let i = 0; i < nr; i++) for (let k = 0; k < st.rowTotals[i]; k++) t[i][mix[at++]]++;
    let chi2 = 0;
    for (let i = 0; i < nr; i++)
      for (let j = 0; j < nc; j++) {
        const e = st.expected[i][j];
        if (e > 0) chi2 += (t[i][j] - e) ** 2 / e;
      }
    out.push(chi2);
  }
  return out;
}

/* ------------------------------------------------------------------ */
/* Randomisation                                                       */
/* ------------------------------------------------------------------ */

export interface Subject {
  fit: boolean;
  treated: boolean;
  outcome: number;
}

/**
 * 200 invented people, half of them fit to begin with (the hidden variable).
 * Fit people score 8 points higher whatever they are given. Either a coin
 * decides who is treated, or people choose, and the fit choose the treatment
 * four times in five while the others choose it one time in five.
 */
export function assign(method: "coin" | "choice", effect: number, seed: number): Subject[] {
  const r = stream(seed, 121);
  const out: Subject[] = [];
  for (let i = 0; i < 200; i++) {
    const fit = i % 2 === 0;
    const u = r();
    const treated = method === "coin" ? u < 0.5 : u < (fit ? 0.8 : 0.2);
    const outcome = 50 + (fit ? 8 : 0) + (treated ? effect : 0) + 5 * randNormal(r);
    out.push({ fit, treated, outcome });
  }
  return out;
}

/* ------------------------------------------------------------------ */
/* A coin of unknown bias                                              */
/* ------------------------------------------------------------------ */

/** Heads among the first n flips of a coin with heads probability p. */
export function headsAfter(p: number, n: number, seed: number): number {
  const r = stream(seed, 131);
  let h = 0;
  for (let i = 0; i < n; i++) if (r() < p) h++;
  return h;
}

/** The central 95 % of a beta distribution. */
export const credible95 = (a: number, b: number): [number, number] => [betaInv(0.025, a, b), betaInv(0.975, a, b)];
