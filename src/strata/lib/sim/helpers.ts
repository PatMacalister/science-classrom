/** Shared math / formatting helpers for the interactive labs. */

export const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));

export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

/** Whole number with grouping: 4600 -> "4,600". Language-neutral on purpose. */
export function fmtInt(v: number): string {
  return Math.round(v)
    .toString()
    .replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}

/**
 * A span of years in the unit a geologist would use: "5,730 yr",
 * "12.5 kyr", "66 Myr", "4.6 Gyr".
 */
export function fmtYears(y: number): string {
  const a = Math.abs(y);
  if (a >= 1e9) return `${(y / 1e9).toFixed(a >= 1e10 ? 0 : 2).replace(/\.?0+$/, "")} Gyr`;
  if (a >= 1e6) return `${(y / 1e6).toFixed(a >= 1e8 ? 0 : 1).replace(/\.0$/, "")} Myr`;
  if (a >= 1e4) return `${(y / 1e3).toFixed(1).replace(/\.0$/, "")} kyr`;
  return `${fmtInt(y)} yr`;
}

/** Mulberry32 — deterministic PRNG so particle sims are stable across frames. */
export function rng(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
