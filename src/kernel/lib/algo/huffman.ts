/** Huffman coding and run-length encoding, built step by step. */

export interface HNode {
  id: number;
  w: number;
  /** Set on leaves. */
  sym?: string;
  left?: HNode;
  right?: HNode;
}

export interface HuffmanResult {
  /** Symbols with their counts, most frequent first. */
  freq: Array<[string, number]>;
  /** The forest before any merge and after each merge; the last stage is the finished tree. */
  stages: HNode[][];
  codes: Record<string, string>;
  /** Total length of the message in Huffman code. */
  bits: number;
  /** Bits per symbol of a fixed-length code for this alphabet. */
  fixedWidth: number;
  /** Shannon's lower bound for the whole message, in bits. */
  entropyBits: number;
}

const byWeight = (a: HNode, b: HNode) => a.w - b.w || a.id - b.id;

export function huffman(text: string): HuffmanResult {
  const counts = new Map<string, number>();
  for (const ch of text) counts.set(ch, (counts.get(ch) ?? 0) + 1);
  const freq = [...counts.entries()].sort((a, b) => b[1] - a[1] || (a[0] < b[0] ? -1 : 1));
  let nextId = 0;
  let forest: HNode[] = freq.map(([sym, w]) => ({ id: nextId++, w, sym })).sort(byWeight);
  const stages: HNode[][] = [forest];
  while (forest.length > 1) {
    const [a, b, ...rest] = forest;
    // the two lightest trees become the children of a new node
    forest = [...rest, { id: nextId++, w: a.w + b.w, left: a, right: b }].sort(byWeight);
    stages.push(forest);
  }
  const codes: Record<string, string> = {};
  const walk = (n: HNode | undefined, prefix: string) => {
    if (!n) return;
    if (n.sym !== undefined) codes[n.sym] = prefix || "0";
    walk(n.left, prefix + "0");
    walk(n.right, prefix + "1");
  };
  walk(forest[0], "");
  const n = [...text].length;
  let bits = 0;
  let entropyBits = 0;
  for (const [sym, c] of freq) {
    bits += c * codes[sym].length;
    entropyBits += c * Math.log2(n / c);
  }
  return { freq, stages, codes, bits, fixedWidth: Math.max(1, Math.ceil(Math.log2(Math.max(1, freq.length)))), entropyBits };
}

/** Run-length encoding: each run of equal symbols as (symbol, length). */
export function runLength(text: string): Array<[string, number]> {
  const out: Array<[string, number]> = [];
  for (const ch of text) {
    const last = out[out.length - 1];
    if (last && last[0] === ch) last[1]++;
    else out.push([ch, 1]);
  }
  return out;
}

/** Width of a tree in leaves, for laying it out. */
export const leaves = (n: HNode): number => (n.sym !== undefined ? 1 : leaves(n.left!) + leaves(n.right!));
export const depthOf = (n: HNode): number => (n.sym !== undefined ? 0 : 1 + Math.max(depthOf(n.left!), depthOf(n.right!)));
