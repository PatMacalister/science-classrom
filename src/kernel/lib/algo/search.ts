/** Linear and binary search, recording every element they look at. */

export interface SearchRun {
  /** Indices examined, in order. One comparison with the target per index. */
  probes: number[];
  /** For binary search: the range [lo, hi] still open before each probe. */
  ranges: Array<[number, number]>;
  /** Index of the target, or −1. */
  found: number;
}

export function linearSearch(a: readonly number[], target: number): SearchRun {
  const probes: number[] = [];
  const ranges: Array<[number, number]> = [];
  for (let i = 0; i < a.length; i++) {
    probes.push(i);
    ranges.push([i, a.length - 1]);
    if (a[i] === target) return { probes, ranges, found: i };
  }
  return { probes, ranges, found: -1 };
}

/** Requires `a` sorted ascending. */
export function binarySearch(a: readonly number[], target: number): SearchRun {
  const probes: number[] = [];
  const ranges: Array<[number, number]> = [];
  let lo = 0;
  let hi = a.length - 1;
  while (lo <= hi) {
    const mid = lo + Math.floor((hi - lo) / 2);
    probes.push(mid);
    ranges.push([lo, hi]);
    if (a[mid] === target) return { probes, ranges, found: mid };
    if (a[mid] < target) lo = mid + 1;
    else hi = mid - 1;
  }
  return { probes, ranges, found: -1 };
}

/** The most probes binary search can need on n elements: ⌊log₂ n⌋ + 1. */
export const maxBinaryProbes = (n: number): number => (n < 1 ? 0 : Math.floor(Math.log2(n)) + 1);

/** A sorted list of n distinct numbers with gaps, so that some targets are missing. */
export function sortedList(n: number, seed: number): number[] {
  let x = (seed * 40503 + 17) >>> 0;
  const out: number[] = [];
  let v = 0;
  for (let i = 0; i < n; i++) {
    x = (Math.imul(x, 1103515245) + 12345) >>> 0;
    v += 1 + ((x >>> 16) % 4);
    out.push(v);
  }
  return out;
}
