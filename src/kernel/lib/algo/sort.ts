/**
 * Five sorting algorithms that record what they do: every comparison of two
 * keys and every swap or write. A lab replays the record one operation at a
 * time; the counting-only mode measures the same code on larger inputs.
 */

export type SortAlgo = "bubble" | "insertion" | "selection" | "merge" | "quick";

export interface Item {
  key: number;
  /** Position in the input, to tell equal keys apart (stability). */
  id: number;
}

export type SortOp =
  | { t: "cmp"; i: number; j: number }
  | { t: "swap"; i: number; j: number }
  /** Write `item` to position i (merge sort copies back from its buffer). */
  | { t: "set"; i: number; item: Item };

export interface SortRun {
  ops: SortOp[];
  comparisons: number;
  /** Swaps, plus single writes for merge sort. */
  moves: number;
  result: Item[];
  stable: boolean;
}

export function runSort(algo: SortAlgo, keys: readonly number[], record = true): SortRun {
  const a: Item[] = keys.map((key, id) => ({ key, id }));
  const ops: SortOp[] = [];
  let comparisons = 0;
  let moves = 0;
  /** True when a[i] must come after a[j]. */
  const greater = (i: number, j: number) => {
    comparisons++;
    if (record) ops.push({ t: "cmp", i, j });
    return a[i].key > a[j].key;
  };
  const swap = (i: number, j: number) => {
    moves++;
    if (record) ops.push({ t: "swap", i, j });
    [a[i], a[j]] = [a[j], a[i]];
  };
  const n = a.length;

  if (algo === "bubble") {
    for (let end = n - 1; end > 0; end--) {
      let swapped = false;
      for (let i = 0; i < end; i++) {
        if (greater(i, i + 1)) {
          swap(i, i + 1);
          swapped = true;
        }
      }
      if (!swapped) break; // a pass without a swap: already sorted
    }
  } else if (algo === "insertion") {
    for (let i = 1; i < n; i++) {
      for (let j = i; j > 0 && greater(j - 1, j); j--) swap(j - 1, j);
    }
  } else if (algo === "selection") {
    for (let i = 0; i < n - 1; i++) {
      let min = i;
      for (let j = i + 1; j < n; j++) if (greater(min, j)) min = j;
      if (min !== i) swap(i, min);
    }
  } else if (algo === "merge") {
    const sort = (lo: number, hi: number) => {
      if (hi - lo < 1) return;
      const mid = lo + Math.floor((hi - lo) / 2);
      sort(lo, mid);
      sort(mid + 1, hi);
      const buf: Item[] = [];
      let i = lo;
      let j = mid + 1;
      while (i <= mid && j <= hi) {
        // take from the right half only when it is strictly smaller: equal keys keep their order
        if (greater(i, j)) buf.push(a[j++]);
        else buf.push(a[i++]);
      }
      while (i <= mid) buf.push(a[i++]);
      while (j <= hi) buf.push(a[j++]);
      buf.forEach((item, k) => {
        moves++;
        if (record) ops.push({ t: "set", i: lo + k, item });
        a[lo + k] = item;
      });
    };
    sort(0, n - 1);
  } else {
    // quicksort, Lomuto partition, the last element of each range as pivot
    const stack: Array<[number, number]> = [[0, n - 1]];
    while (stack.length) {
      const [lo, hi] = stack.pop()!;
      if (lo >= hi) continue;
      let store = lo;
      for (let i = lo; i < hi; i++) {
        if (greater(hi, i)) {
          if (i !== store) swap(i, store);
          store++;
        }
      }
      if (store !== hi) swap(store, hi);
      stack.push([store + 1, hi], [lo, store - 1]);
    }
  }

  let stable = true;
  for (let i = 1; i < n; i++) if (a[i].key === a[i - 1].key && a[i].id < a[i - 1].id) stable = false;
  return { ops, comparisons, moves, result: a, stable };
}

/** The array after the first `count` recorded operations. */
export function replay(keys: readonly number[], ops: readonly SortOp[], count: number): Item[] {
  const a: Item[] = keys.map((key, id) => ({ key, id }));
  for (let k = 0; k < count && k < ops.length; k++) {
    const op = ops[k];
    if (op.t === "swap") [a[op.i], a[op.j]] = [a[op.j], a[op.i]];
    else if (op.t === "set") a[op.i] = op.item;
  }
  return a;
}

export type InputKind = "random" | "sorted" | "reversed" | "few";

/** An input of n keys of the given kind; `seed` makes the random ones replayable. */
export function makeInput(kind: InputKind, n: number, seed: number): number[] {
  let x = (seed * 7919 + 101) >>> 0;
  const rand = () => {
    x = (Math.imul(x, 1664525) + 1013904223) >>> 0;
    return (x >>> 8) / 16777216;
  };
  if (kind === "sorted") return Array.from({ length: n }, (_, i) => i + 1);
  if (kind === "reversed") return Array.from({ length: n }, (_, i) => n - i);
  if (kind === "few") return Array.from({ length: n }, () => 1 + Math.floor(rand() * 4) * Math.max(1, Math.floor(n / 4)));
  const a = Array.from({ length: n }, (_, i) => i + 1);
  for (let i = n - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/** Mean comparisons of an algorithm over `runs` seeded random inputs of size n. */
export function meanComparisons(algo: SortAlgo, n: number, runs: number): number {
  let total = 0;
  for (let s = 1; s <= runs; s++) total += runSort(algo, makeInput("random", n, s), false).comparisons;
  return total / runs;
}
