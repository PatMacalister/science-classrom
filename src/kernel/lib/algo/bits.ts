/** Bits, bytes and UTF-8: the arithmetic behind the first two lessons. */

/** The `n` bits of `v`, most significant first. */
export const bitsOf = (v: number, n = 8): number[] => Array.from({ length: n }, (_, i) => (v >> (n - 1 - i)) & 1);

/** An n-bit pattern read as a two's-complement number. */
export const asSigned = (v: number, n = 8): number => (v & (1 << (n - 1)) ? v - (1 << n) : v);

export const hex = (v: number, digits = 2): string => v.toString(16).toUpperCase().padStart(digits, "0");

export interface ByteSum {
  /** The eight result bits as a number 0…255. */
  sum: number;
  /** Carry into each bit position, most significant first; index 0 is the carry out of the byte. */
  carries: number[];
  carryOut: boolean;
  /** True when both inputs have the same sign bit and the result has the other one. */
  signedOverflow: boolean;
}

/** Adds two bytes column by column, as a ripple-carry adder does. */
export function addBytes(a: number, b: number): ByteSum {
  const carries = Array<number>(9).fill(0);
  let sum = 0;
  let carry = 0;
  for (let bit = 0; bit < 8; bit++) {
    const x = (a >> bit) & 1;
    const y = (b >> bit) & 1;
    const s = x + y + carry;
    sum |= (s & 1) << bit;
    carry = s >> 1;
    carries[7 - bit] = carry; // the carry out of column `bit`, drawn above the next column
  }
  const sa = a >> 7;
  const sb = b >> 7;
  const sr = sum >> 7;
  return { sum, carries, carryOut: carry === 1, signedOverflow: sa === sb && sr !== sa };
}

/** The UTF-8 bytes of one Unicode code point. */
export function utf8Bytes(cp: number): number[] {
  if (cp < 0x80) return [cp];
  if (cp < 0x800) return [0xc0 | (cp >> 6), 0x80 | (cp & 0x3f)];
  if (cp < 0x10000) return [0xe0 | (cp >> 12), 0x80 | ((cp >> 6) & 0x3f), 0x80 | (cp & 0x3f)];
  return [0xf0 | (cp >> 18), 0x80 | ((cp >> 12) & 0x3f), 0x80 | ((cp >> 6) & 0x3f), 0x80 | (cp & 0x3f)];
}

export interface EncodedChar {
  char: string;
  cp: number;
  bytes: number[];
}

/** Every code point of a text with its UTF-8 bytes. */
export function utf8Encode(text: string): EncodedChar[] {
  const out: EncodedChar[] = [];
  for (const char of text) {
    const cp = char.codePointAt(0) ?? 0;
    out.push({ char, cp, bytes: utf8Bytes(cp) });
  }
  return out;
}

/** Mulberry32: a small seeded generator, so that every "random" input can be replayed. */
export function seeded(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** A seeded shuffle (Fisher–Yates) of 0…n−1 or of the given items. */
export function shuffled<T>(items: readonly T[], seed: number): T[] {
  const rand = seeded(seed);
  const a = [...items];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
