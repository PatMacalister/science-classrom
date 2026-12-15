/** Summaries of a list of numbers, as the lessons define them. */

export const sum = (xs: readonly number[]) => xs.reduce((a, b) => a + b, 0);

export const mean = (xs: readonly number[]) => (xs.length ? sum(xs) / xs.length : NaN);

/** Sample variance (n − 1 in the denominator). */
export function variance(xs: readonly number[]): number {
  if (xs.length < 2) return NaN;
  const m = mean(xs);
  return sum(xs.map((x) => (x - m) ** 2)) / (xs.length - 1);
}

/** Sample standard deviation. */
export const sd = (xs: readonly number[]) => Math.sqrt(variance(xs));

export const sorted = (xs: readonly number[]) => [...xs].sort((a, b) => a - b);

/**
 * The q-quantile (0 ≤ q ≤ 1) by linear interpolation between the sorted
 * values: position q·(n − 1). The median of an even number of values is the
 * mean of the two middle ones. Quartile conventions differ between textbooks
 * and programs; this is the one most spreadsheets and plotting libraries use.
 */
export function quantile(xs: readonly number[], q: number): number {
  if (!xs.length) return NaN;
  const s = sorted(xs);
  const pos = q * (s.length - 1);
  const lo = Math.floor(pos);
  const hi = Math.ceil(pos);
  return s[lo] + (s[hi] - s[lo]) * (pos - lo);
}

export const median = (xs: readonly number[]) => quantile(xs, 0.5);

/** The most frequent value(s) after rounding to `step`; empty when every value occurs once. */
export function modes(xs: readonly number[], step = 1): number[] {
  const counts = new Map<number, number>();
  for (const x of xs) {
    const k = Math.round(x / step) * step;
    counts.set(k, (counts.get(k) ?? 0) + 1);
  }
  const top = Math.max(0, ...counts.values());
  if (top < 2) return [];
  return [...counts.entries()].filter(([, c]) => c === top).map(([v]) => v).sort((a, b) => a - b);
}

export interface FiveNumbers {
  min: number;
  q1: number;
  median: number;
  q3: number;
  max: number;
  iqr: number;
  /** Ends of the whiskers: the most extreme values within 1.5 × IQR of the box. */
  whiskerLo: number;
  whiskerHi: number;
  /** Values beyond the whiskers. */
  outliers: number[];
}

/** The five-number summary with Tukey's 1.5 × IQR rule for the whiskers. */
export function fiveNumbers(xs: readonly number[]): FiveNumbers {
  const s = sorted(xs);
  const q1 = quantile(s, 0.25);
  const q3 = quantile(s, 0.75);
  const iqr = q3 - q1;
  const inside = s.filter((x) => x >= q1 - 1.5 * iqr && x <= q3 + 1.5 * iqr);
  return {
    min: s[0],
    q1,
    median: quantile(s, 0.5),
    q3,
    max: s[s.length - 1],
    iqr,
    whiskerLo: inside[0],
    whiskerHi: inside[inside.length - 1],
    outliers: s.filter((x) => x < q1 - 1.5 * iqr || x > q3 + 1.5 * iqr),
  };
}

/** Counts per bin for bins [lo + i·w, lo + (i + 1)·w); the last bin includes its right edge. */
export function histogram(xs: readonly number[], lo: number, width: number, bins: number): number[] {
  const counts = new Array<number>(bins).fill(0);
  for (const x of xs) {
    let i = Math.floor((x - lo) / width);
    if (i === bins && x <= lo + bins * width + 1e-9) i = bins - 1;
    if (i >= 0 && i < bins) counts[i]++;
  }
  return counts;
}

/** Pearson's correlation coefficient. */
export function correlation(xs: readonly number[], ys: readonly number[]): number {
  const n = xs.length;
  if (n < 2) return NaN;
  const mx = mean(xs);
  const my = mean(ys);
  let sxy = 0;
  let sxx = 0;
  let syy = 0;
  for (let i = 0; i < n; i++) {
    sxy += (xs[i] - mx) * (ys[i] - my);
    sxx += (xs[i] - mx) ** 2;
    syy += (ys[i] - my) ** 2;
  }
  return sxx > 0 && syy > 0 ? sxy / Math.sqrt(sxx * syy) : NaN;
}

export interface Fit {
  slope: number;
  intercept: number;
  r: number;
  /** Sum of squared residuals of the fitted line. */
  sse: number;
}

/** Sum of squared vertical distances from the points to the line y = intercept + slope·x. */
export function sumSquares(xs: readonly number[], ys: readonly number[], slope: number, intercept: number): number {
  let s = 0;
  for (let i = 0; i < xs.length; i++) s += (ys[i] - intercept - slope * xs[i]) ** 2;
  return s;
}

/** The least-squares line. */
export function leastSquares(xs: readonly number[], ys: readonly number[]): Fit {
  const mx = mean(xs);
  const my = mean(ys);
  let sxy = 0;
  let sxx = 0;
  for (let i = 0; i < xs.length; i++) {
    sxy += (xs[i] - mx) * (ys[i] - my);
    sxx += (xs[i] - mx) ** 2;
  }
  const slope = sxx > 0 ? sxy / sxx : 0;
  const intercept = my - slope * mx;
  return { slope, intercept, r: correlation(xs, ys), sse: sumSquares(xs, ys, slope, intercept) };
}
