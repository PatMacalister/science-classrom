/** Edit distance (Levenshtein) by tabulation, with the alignment traced back through the table. */

export interface EditResult {
  /** d[i][j]: the distance between the first i letters of a and the first j letters of b. */
  d: number[][];
  distance: number;
  /** One column per step of the alignment; "-" marks a gap. */
  alignA: string[];
  alignB: string[];
  /** "=" match, "s" substitution, "i" insertion (into a), "d" deletion (from a). */
  ops: string[];
  /** The cells on the traced-back route, as [i, j]. */
  route: Array<[number, number]>;
}

export function editDistance(aText: string, bText: string): EditResult {
  const a = [...aText];
  const b = [...bText];
  const d: number[][] = Array.from({ length: a.length + 1 }, () => Array<number>(b.length + 1).fill(0));
  for (let i = 0; i <= a.length; i++) d[i][0] = i;
  for (let j = 0; j <= b.length; j++) d[0][j] = j;
  for (let i = 1; i <= a.length; i++) {
    for (let j = 1; j <= b.length; j++) {
      const sub = d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1);
      d[i][j] = Math.min(sub, d[i - 1][j] + 1, d[i][j - 1] + 1);
    }
  }
  const alignA: string[] = [];
  const alignB: string[] = [];
  const ops: string[] = [];
  const route: Array<[number, number]> = [];
  let i = a.length;
  let j = b.length;
  route.push([i, j]);
  while (i > 0 || j > 0) {
    if (i > 0 && j > 0 && d[i][j] === d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)) {
      ops.push(a[i - 1] === b[j - 1] ? "=" : "s");
      alignA.push(a[--i]);
      alignB.push(b[--j]);
    } else if (i > 0 && d[i][j] === d[i - 1][j] + 1) {
      ops.push("d");
      alignA.push(a[--i]);
      alignB.push("-");
    } else {
      ops.push("i");
      alignA.push("-");
      alignB.push(b[--j]);
    }
    route.push([i, j]);
  }
  return { d, distance: d[a.length][b.length], alignA: alignA.reverse(), alignB: alignB.reverse(), ops: ops.reverse(), route };
}

/**
 * How many calls the plain recursive definition makes for words of lengths
 * m and n: calls(i, j) = 1 + calls(i−1, j) + calls(i, j−1) + calls(i−1, j−1),
 * with a single call when either length is 0.
 */
export function naiveCalls(m: number, n: number): number {
  const c: number[][] = Array.from({ length: m + 1 }, () => Array<number>(n + 1).fill(1));
  for (let i = 1; i <= m; i++) for (let j = 1; j <= n; j++) c[i][j] = 1 + c[i - 1][j] + c[i][j - 1] + c[i - 1][j - 1];
  return c[m][n];
}
