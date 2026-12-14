/**
 * Toy cryptography for understanding only: the Caesar cipher with a
 * frequency-analysis cracker, and Diffie–Hellman key exchange with small
 * primes. Real systems use vetted libraries and numbers hundreds of digits long.
 */

/** base^exp mod m by repeated squaring. */
export function modPow(base: number, exp: number, m: number): number {
  let result = 1;
  let b = base % m;
  let e = exp;
  while (e > 0) {
    if (e & 1) result = (result * b) % m;
    b = (b * b) % m;
    e >>= 1;
  }
  return result;
}

export function isPrime(n: number): boolean {
  if (n < 2) return false;
  for (let d = 2; d * d <= n; d++) if (n % d === 0) return false;
  return true;
}

/** The generators of the multiplicative group mod a prime p: g whose powers reach every number 1…p−1. */
export function primitiveRoots(p: number): number[] {
  const factors: number[] = [];
  let m = p - 1;
  for (let d = 2; d * d <= m; d++) {
    if (m % d === 0) {
      factors.push(d);
      while (m % d === 0) m /= d;
    }
  }
  if (m > 1) factors.push(m);
  const out: number[] = [];
  for (let g = 2; g < p; g++) if (factors.every((f) => modPow(g, (p - 1) / f, p) !== 1)) out.push(g);
  return out;
}

export interface DhExchange {
  A: number;
  B: number;
  /** The shared secret as each side computes it. */
  sAlice: number;
  sBob: number;
  /** Exponents the eavesdropper tries (1, 2, 3, …) until g^x = A, and the x found. */
  eveTries: number;
  eveSecret: number;
}

export function diffieHellman(p: number, g: number, a: number, b: number): DhExchange {
  const A = modPow(g, a, p);
  const B = modPow(g, b, p);
  let x = 1;
  while (x < p && modPow(g, x, p) !== A) x++;
  return { A, B, sAlice: modPow(B, a, p), sBob: modPow(A, b, p), eveTries: x, eveSecret: modPow(B, x, p) };
}

/** Shifts the letters A–Z and a–z by k places; everything else is left alone. */
export function caesar(text: string, k: number): string {
  const shift = ((k % 26) + 26) % 26;
  let out = "";
  for (const ch of text) {
    const c = ch.charCodeAt(0);
    if (ch.length === 1 && c >= 65 && c <= 90) out += String.fromCharCode(65 + ((c - 65 + shift) % 26));
    else if (ch.length === 1 && c >= 97 && c <= 122) out += String.fromCharCode(97 + ((c - 97 + shift) % 26));
    else out += ch;
  }
  return out;
}

/** Approximate letter frequencies in per cent, A to Z. */
export const LETTER_FREQ: Record<"en" | "de", number[]> = {
  en: [8.2, 1.5, 2.8, 4.3, 12.7, 2.2, 2.0, 6.1, 7.0, 0.15, 0.8, 4.0, 2.4, 6.7, 7.5, 1.9, 0.1, 6.0, 6.3, 9.1, 2.8, 1.0, 2.4, 0.15, 2.0, 0.07],
  de: [6.5, 1.9, 3.1, 5.1, 17.4, 1.7, 3.0, 4.8, 7.6, 0.3, 1.2, 3.4, 2.5, 9.8, 2.5, 0.8, 0.02, 7.0, 7.3, 6.2, 4.4, 0.7, 1.9, 0.03, 0.04, 1.1],
};

export function letterCounts(text: string): number[] {
  const counts = Array<number>(26).fill(0);
  for (const ch of text.toUpperCase()) {
    const c = ch.charCodeAt(0) - 65;
    if (ch.length === 1 && c >= 0 && c < 26) counts[c]++;
  }
  return counts;
}

export interface Crack {
  /** Chi-squared misfit of the text shifted back by each key 0…25; smaller fits better. */
  scores: number[];
  best: number;
  letters: number;
}

/** Tries all 26 keys and scores each candidate plaintext against the language's letter frequencies. */
export function crackCaesar(cipher: string, lang: "en" | "de"): Crack {
  const counts = letterCounts(cipher);
  const letters = counts.reduce((s, v) => s + v, 0);
  const expected = LETTER_FREQ[lang];
  const scores: number[] = [];
  for (let k = 0; k < 26; k++) {
    let chi = 0;
    for (let i = 0; i < 26; i++) {
      const e = (expected[i] / 100) * letters;
      const o = counts[(i + k) % 26]; // plaintext letter i was shifted to i + k
      chi += e > 0 ? ((o - e) * (o - e)) / e : 0;
    }
    scores.push(letters ? chi : 0);
  }
  let best = 0;
  for (let k = 1; k < 26; k++) if (scores[k] < scores[best]) best = k;
  return { scores, best, letters };
}
