/**
 * The random number generator behind every lab of this course. All draws come
 * from mulberry32, a small 32-bit generator with a full period of 2³²: fast,
 * well mixed for classroom simulations, and completely determined by its
 * seed, so that "run no. 7" is the same run on every device and can be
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

/** An independent stream for part `k` of sample `seed` (a lab, a box, a species). */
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
