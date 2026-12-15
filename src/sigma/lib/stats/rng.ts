/**
 * The random number generator behind every lab of this course. All draws come
 * from mulberry32, a small 32-bit generator with a full period of 2³²: fast,
 * well mixed for classroom simulations, and completely determined by its
 * seed, so that "sample no. 7" is the same sample on every device and can be
 * replayed. Nothing in a lab calls Math.random().
 */

export type Rng = () => number;

/** A generator of uniform numbers in [0, 1) from an integer seed. */
export function rng(seed: number): Rng {
  let a = (seed | 0) ^ 0x9e3779b9;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** An independent stream for part `k` of sample `seed` (a lab, a replicate, a group). */
export function stream(seed: number, k: number): Rng {
  let h = Math.imul(seed | 0, 0x85ebca6b) ^ Math.imul((k | 0) + 0x632be5ab, 0xc2b2ae35);
  h ^= h >>> 16;
  h = Math.imul(h, 0x27d4eb2f);
  h ^= h >>> 15;
  return rng(h);
}

/** A whole number from 0 to n − 1. */
export const randInt = (r: Rng, n: number) => Math.floor(r() * n);

/** A standard normal draw (Box–Muller; the second value of the pair is discarded). */
export function randNormal(r: Rng): number {
  let u = r();
  while (u <= 1e-12) u = r();
  return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * r());
}

/** An exponential draw with mean 1. */
export function randExp(r: Rng): number {
  let u = r();
  while (u <= 1e-12) u = r();
  return -Math.log(u);
}

/** The number of successes in n trials with success probability p, by counting. */
export function randBinomial(r: Rng, n: number, p: number): number {
  let k = 0;
  for (let i = 0; i < n; i++) if (r() < p) k++;
  return k;
}

/** A shuffled copy (Fisher–Yates). */
export function shuffled<T>(items: readonly T[], r: Rng): T[] {
  const out = [...items];
  for (let i = out.length - 1; i > 0; i--) {
    const j = randInt(r, i + 1);
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

/** n values drawn from the list with replacement. */
export function resample(items: readonly number[], r: Rng, n = items.length): number[] {
  const out = new Array<number>(n);
  for (let i = 0; i < n; i++) out[i] = items[randInt(r, items.length)];
  return out;
}

/** k different indices out of 0 … n − 1, in random order. */
export function pickIndices(n: number, k: number, r: Rng): number[] {
  const idx = Array.from({ length: n }, (_, i) => i);
  for (let i = 0; i < k; i++) {
    const j = i + randInt(r, n - i);
    [idx[i], idx[j]] = [idx[j], idx[i]];
  }
  return idx.slice(0, k);
}
