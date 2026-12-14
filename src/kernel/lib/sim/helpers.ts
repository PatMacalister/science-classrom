/** Shared math / formatting helpers for the interactive labs. */

export const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));

export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

export const DEG = Math.PI / 180;

/** Whole number with grouping: 4600 -> "4,600". Language-neutral on purpose. */
export function fmtInt(v: number): string {
  return Math.round(v)
    .toString()
    .replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}

/** A number to `sig` significant figures, without trailing zeros or exponent. */
export function fmtSig(v: number, sig = 3): string {
  if (v === 0 || !isFinite(v)) return String(v);
  const digits = Math.max(0, sig - 1 - Math.floor(Math.log10(Math.abs(v))));
  const s = v.toFixed(Math.min(digits, 10));
  return Math.abs(v) >= 1000 ? fmtInt(Number(s)) : s;
}

const SI_PREFIXES: Array<[number, string]> = [
  [1e9, "G"],
  [1e6, "M"],
  [1e3, "k"],
  [1, ""],
  [1e-3, "m"],
  [1e-6, "µ"],
  [1e-9, "n"],
  [1e-12, "p"],
];

/** Format a value with an engineering SI prefix: 2500 -> "2.5 kJ". */
export function fmtSI(value: number, unit = "", sig = 3): string {
  if (!isFinite(value)) return "∞ " + unit;
  if (value === 0) return "0 " + unit;
  const abs = Math.abs(value);
  let factor = 1e-12;
  let prefix = "p";
  for (const [f, p] of SI_PREFIXES) {
    if (abs >= f) {
      factor = f;
      prefix = p;
      break;
    }
  }
  let s = (value / factor).toPrecision(sig);
  if (s.includes("e")) s = Number(s).toString();
  if (s.includes(".")) s = s.replace(/\.?0+$/, "");
  return `${s} ${prefix}${unit}`;
}

/** Fixed decimals, e.g. fmtFixed(3.14159, 2) -> "3.14". */
export const fmtFixed = (v: number, digits = 2) => v.toFixed(digits);

const SUPERSCRIPTS: Record<string, string> = {
  "0": "⁰", "1": "¹", "2": "²", "3": "³", "4": "⁴",
  "5": "⁵", "6": "⁶", "7": "⁷", "8": "⁸", "9": "⁹", "-": "⁻",
};

/** Scientific notation with unicode superscripts: 6.02e23 -> "6.0 × 10²³". */
export function fmtSci(value: number, sig = 2): string {
  if (value === 0) return "0";
  const exp = Math.floor(Math.log10(Math.abs(value)));
  const mant = value / Math.pow(10, exp);
  const expStr = String(exp)
    .split("")
    .map((c) => SUPERSCRIPTS[c] ?? c)
    .join("");
  return `${mant.toPrecision(sig)} × 10${expStr}`;
}

/**
 * A duration in seconds as a number and an English unit word, for example
 * ["3.2", "days"]. Labs translate the unit and join the two. Past the age of
 * the universe the number is empty and the "unit" is the whole phrase.
 */
export function fmtDuration(seconds: number): [string, string] {
  if (!isFinite(seconds) || seconds > 4.35e17) return ["", "longer than the age of the universe"];
  const units: Array<[number, string]> = [
    [31557600, "years"],
    [86400, "days"],
    [3600, "hours"],
    [60, "minutes"],
    [1, "s"],
    [1e-3, "ms"],
    [1e-6, "µs"],
    [1e-9, "ns"],
  ];
  for (const [size, name] of units) {
    if (seconds >= size) {
      const v = seconds / size;
      return [v >= 100000 ? fmtSci(v) : fmtSig(v, 3), name];
    }
  }
  return ["", "under 1 ns"];
}
