/**
 * Three short programs written out as numbered pseudocode, each with a
 * tracer that really runs the algorithm and records, after every executed
 * line, which line it was and what every variable holds.
 */

export interface TraceStep {
  /** Index into `lines` of the line just executed. */
  line: number;
  vars: Record<string, number | string>;
}

export interface TracedProgram {
  id: string;
  name: string;
  lines: string[];
  /** Variable names in the order of the table's columns. */
  vars: string[];
  run: (a: number, b: number) => TraceStep[];
  result: string;
}

const MAX_STEPS = 400;

export const PROGRAMS: TracedProgram[] = [
  {
    id: "gcd",
    name: "Greatest common divisor (Euclid)",
    lines: ["input a, b", "while b ≠ 0", "    r ← a mod b", "    a ← b", "    b ← r", "output a"],
    vars: ["a", "b", "r"],
    result: "a",
    run: (a0, b0) => {
      const out: TraceStep[] = [];
      let a = a0;
      let b = b0;
      let r: number | string = "–";
      const rec = (line: number) => out.push({ line, vars: { a, b, r } });
      rec(0);
      while (out.length < MAX_STEPS) {
        rec(1);
        if (b === 0) break;
        r = a % b;
        rec(2);
        a = b;
        rec(3);
        b = r;
        rec(4);
      }
      rec(5);
      return out;
    },
  },
  {
    id: "max",
    name: "Largest number in a list",
    lines: ["input list L of length n", "best ← L[0]", "for i from 1 to n − 1", "    if L[i] > best", "        best ← L[i]", "output best"],
    vars: ["i", "L[i]", "best"],
    result: "best",
    run: (seed, n) => {
      const L = listFor(seed, n);
      const out: TraceStep[] = [];
      let best: number | string = "–";
      let i: number | string = "–";
      const rec = (line: number) => out.push({ line, vars: { i, "L[i]": typeof i === "number" && i < L.length ? L[i] : "–", best } });
      rec(0);
      best = L[0];
      rec(1);
      for (let k = 1; k < L.length; k++) {
        i = k;
        rec(2);
        rec(3);
        if (L[k] > (best as number)) {
          best = L[k];
          rec(4);
        }
      }
      i = L.length;
      rec(2);
      rec(5);
      return out;
    },
  },
  {
    id: "prime",
    name: "Is a a prime number? (trial division)",
    lines: ["input a", "d ← 2", "while d · d ≤ a", "    if a mod d = 0", "        output \"not prime\" and stop", "    d ← d + 1", "output \"prime\""],
    vars: ["a", "d", "a mod d"],
    result: "answer",
    run: (a) => {
      const out: TraceStep[] = [];
      let d: number | string = "–";
      const rec = (line: number) => out.push({ line, vars: { a, d, "a mod d": typeof d === "number" ? a % d : "–" } });
      rec(0);
      d = 2;
      rec(1);
      while (out.length < MAX_STEPS) {
        rec(2);
        if ((d as number) * (d as number) > a) break;
        rec(3);
        if (a % (d as number) === 0) {
          rec(4);
          return out;
        }
        d = (d as number) + 1;
        rec(5);
      }
      rec(6);
      return out;
    },
  },
];

/** The list the "largest number" program works on: n values from a seed. */
export function listFor(seed: number, n: number): number[] {
  let x = (seed * 2654435761) >>> 0;
  const out: number[] = [];
  for (let i = 0; i < n; i++) {
    x = (Math.imul(x, 1664525) + 1013904223) >>> 0;
    out.push(1 + (x >>> 16) % 99);
  }
  return out;
}
