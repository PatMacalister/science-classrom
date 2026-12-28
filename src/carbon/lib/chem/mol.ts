/**
 * The molecule engine of Carbon Academy: a molecule as a graph.
 *
 * Only the heavy atoms (everything except hydrogen) are stored. The
 * hydrogens follow from the valence of each atom: carbon makes four bonds,
 * nitrogen three, oxygen and sulfur two, the halogens one, and whatever the
 * drawn bonds leave open is filled with hydrogen. A structure that asks an
 * atom for more bonds than it has is rejected with a sentence, not drawn.
 *
 * Structures are written as line notation in the data files (a small subset
 * of SMILES: C N O S F Cl Br, "=" and "#", branches in round brackets, ring
 * closure digits, "/" and "\" around a double bond for cis and trans, and
 * bracket atoms such as [O-] or [NH3+]).
 */

export type El = "C" | "N" | "O" | "S" | "F" | "Cl" | "Br";

export interface Atom {
  el: El;
  /** Formal charge (0 if absent). */
  charge?: number;
}

export interface Bond {
  a: number;
  b: number;
  order: 1 | 2 | 3;
  /**
   * Double bonds only: neighbour `x` of atom `a` and neighbour `y` of atom
   * `b` lie on the same side of the double bond (cis) or on opposite sides.
   */
  stereo?: { x: number; y: number; cis: boolean };
}

export interface Mol {
  atoms: Atom[];
  bonds: Bond[];
}

/** Standard atomic weights (abridged values), in g/mol. */
export const MASS: Record<El | "H", number> = {
  H: 1.008,
  C: 12.011,
  N: 14.007,
  O: 15.999,
  F: 18.998,
  S: 32.06,
  Cl: 35.45,
  Br: 79.904,
};

const VALENCE: Record<El, number> = { C: 4, N: 3, O: 2, S: 2, F: 1, Cl: 1, Br: 1 };

export const EL_NAME: Record<El | "H", string> = {
  H: "hydrogen",
  C: "carbon",
  N: "nitrogen",
  O: "oxygen",
  S: "sulfur",
  F: "fluorine",
  Cl: "chlorine",
  Br: "bromine",
};

/** How many bonds this atom makes: N⁺ four, O⁻ one, otherwise the usual number. */
export function valenceOf(atom: Atom): number {
  const q = atom.charge ?? 0;
  if (atom.el === "N") return 3 + q;
  if (atom.el === "O" || atom.el === "S") return 2 + q;
  if (atom.el === "C") return 4 - Math.abs(q);
  return VALENCE[atom.el];
}

/** Indices of the bonds at every atom. */
export function bondsAt(mol: Mol): number[][] {
  const out: number[][] = mol.atoms.map(() => []);
  mol.bonds.forEach((bd, i) => {
    out[bd.a].push(i);
    out[bd.b].push(i);
  });
  return out;
}

/** Neighbour atoms of every atom. */
export function neighbours(mol: Mol): number[][] {
  const out: number[][] = mol.atoms.map(() => []);
  for (const bd of mol.bonds) {
    out[bd.a].push(bd.b);
    out[bd.b].push(bd.a);
  }
  return out;
}

export const other = (bd: Bond, i: number) => (bd.a === i ? bd.b : bd.a);

/** The bond between two atoms, or undefined. */
export function bondBetween(mol: Mol, i: number, j: number): Bond | undefined {
  return mol.bonds.find((bd) => (bd.a === i && bd.b === j) || (bd.a === j && bd.b === i));
}

/** Sum of the bond orders at every atom. */
export function bondSums(mol: Mol): number[] {
  const s = mol.atoms.map(() => 0);
  for (const bd of mol.bonds) {
    s[bd.a] += bd.order;
    s[bd.b] += bd.order;
  }
  return s;
}

/** Hydrogens on every heavy atom (never negative; see `problems` for atoms that are over their valence). */
export function hydrogens(mol: Mol): number[] {
  const s = bondSums(mol);
  return mol.atoms.map((a, i) => Math.max(0, valenceOf(a) - s[i]));
}

export interface Problem {
  atom: number;
  el: El;
  bonds: number;
  allowed: number;
}

/** Atoms that carry more bonds than their valence allows. */
export function problems(mol: Mol): Problem[] {
  const s = bondSums(mol);
  const out: Problem[] = [];
  mol.atoms.forEach((a, i) => {
    const v = valenceOf(a);
    if (s[i] > v) out.push({ atom: i, el: a.el, bonds: s[i], allowed: v });
  });
  return out;
}

/** Counts of every element, hydrogen included. */
export function composition(mol: Mol): Record<string, number> {
  const c: Record<string, number> = {};
  const h = hydrogens(mol);
  mol.atoms.forEach((a, i) => {
    c[a.el] = (c[a.el] ?? 0) + 1;
    if (h[i]) c.H = (c.H ?? 0) + h[i];
  });
  return c;
}

const SUB = "₀₁₂₃₄₅₆₇₈₉";
export const subscript = (n: number) => String(n).split("").map((d) => SUB[Number(d)]).join("");

/** Elements in Hill order: C, H, then the rest alphabetically (all alphabetical without carbon). */
export function hillOrder(c: Record<string, number>): string[] {
  const keys = Object.keys(c).filter((k) => c[k] > 0);
  if (!keys.includes("C")) return keys.sort();
  const rest = keys.filter((k) => k !== "C" && k !== "H").sort();
  return ["C", ...(keys.includes("H") ? ["H"] : []), ...rest];
}

/** Molecular formula in Hill order, with subscript digits ("C₂H₆O") or plain ones ("C2H6O"). */
export function formula(mol: Mol, plain = false): string {
  const c = composition(mol);
  const q = mol.atoms.reduce((s, a) => s + (a.charge ?? 0), 0);
  const body = hillOrder(c)
    .map((k) => k + (c[k] > 1 ? (plain ? String(c[k]) : subscript(c[k])) : ""))
    .join("");
  if (q === 0) return body;
  const sign = q > 0 ? "+" : "−";
  return body + (plain ? (Math.abs(q) > 1 ? Math.abs(q) : "") + (q > 0 ? "+" : "-") : (Math.abs(q) > 1 ? "⁺⁻"[q > 0 ? 0 : 1].repeat(Math.abs(q)) : sign === "+" ? "⁺" : "⁻"));
}

/** Molar mass in g/mol. */
export function molarMass(mol: Mol): number {
  const c = composition(mol);
  let m = 0;
  for (const k of Object.keys(c)) m += c[k] * MASS[k as El | "H"];
  return m;
}

/** Mass fraction of one element (0 … 1). */
export function massFraction(mol: Mol, el: El | "H"): number {
  const c = composition(mol);
  return ((c[el] ?? 0) * MASS[el]) / molarMass(mol);
}

/**
 * Degree of unsaturation: rings plus pi bonds, from the formula alone,
 * (2C + 2 + N − H − X) / 2. Oxygen and sulfur do not enter.
 */
export function unsaturation(mol: Mol): number {
  const c = composition(mol);
  const x = (c.F ?? 0) + (c.Cl ?? 0) + (c.Br ?? 0);
  const q = mol.atoms.reduce((s, a) => s + (a.charge ?? 0), 0);
  return (2 * (c.C ?? 0) + 2 + (c.N ?? 0) - (c.H ?? 0) - x + q) / 2;
}

/** Number of separate pieces of the graph. */
export function components(mol: Mol): number {
  const nb = neighbours(mol);
  const seen = mol.atoms.map(() => false);
  let n = 0;
  for (let i = 0; i < mol.atoms.length; i++) {
    if (seen[i]) continue;
    n++;
    const stack = [i];
    seen[i] = true;
    while (stack.length) {
      const a = stack.pop() as number;
      for (const b of nb[a]) if (!seen[b]) {
        seen[b] = true;
        stack.push(b);
      }
    }
  }
  return n;
}

/** Number of rings: bonds − atoms + pieces. */
export const ringCount = (mol: Mol) => mol.bonds.length - mol.atoms.length + components(mol);

/**
 * The rings of the molecule: for every bond that lies in a ring, the smallest
 * ring through it (each ring once, as a list of atoms in order around it).
 */
export function rings(mol: Mol): number[][] {
  const nb = neighbours(mol);
  const found = new Map<string, number[]>();
  for (const bd of mol.bonds) {
    // shortest way from a to b that does not use the bond itself
    const prev = new Map<number, number>([[bd.a, -1]]);
    const queue = [bd.a];
    let hit = false;
    while (queue.length && !hit) {
      const u = queue.shift() as number;
      for (const v of nb[u]) {
        if (u === bd.a && v === bd.b) continue;
        if (prev.has(v)) continue;
        prev.set(v, u);
        if (v === bd.b) {
          hit = true;
          break;
        }
        queue.push(v);
      }
    }
    if (!hit) continue;
    const ring: number[] = [];
    for (let v = bd.b; v !== -1; v = prev.get(v) as number) ring.push(v);
    const key = [...ring].sort((p, q) => p - q).join(",");
    if (!found.has(key)) found.set(key, ring);
  }
  return [...found.values()].sort((p, q) => p.length - q.length);
}

/**
 * Rings drawn with alternating double bonds that are aromatic six-rings:
 * every ring atom has a double bond to another ring atom of the molecule
 * (so the C=O of a quinone does not count).
 */
export function aromaticRings(mol: Mol): number[][] {
  const all = rings(mol);
  const inRing = new Set(all.flat());
  return all.filter(
    (ring) =>
      ring.length === 6 &&
      ring.every((i) => mol.bonds.some((bd) => bd.order === 2 && (bd.a === i || bd.b === i) && inRing.has(other(bd, i)))),
  );
}

/** For every atom: is it part of an aromatic six-ring? */
export function aromaticAtoms(mol: Mol): boolean[] {
  const flag = mol.atoms.map(() => false);
  for (const ring of aromaticRings(mol)) for (const i of ring) flag[i] = true;
  return flag;
}

export type Hybrid = "sp3" | "sp2" | "sp";

/** Hybridisation of an atom from its bonds: a triple or two doubles sp, one double sp2, else sp3. */
export function hybrid(mol: Mol, i: number): Hybrid {
  let doubles = 0;
  let triples = 0;
  for (const bd of mol.bonds) {
    if (bd.a !== i && bd.b !== i) continue;
    if (bd.order === 2) doubles++;
    if (bd.order === 3) triples++;
  }
  if (triples || doubles >= 2) return "sp";
  return doubles === 1 ? "sp2" : "sp3";
}

/* ------------------------------------------------------------------ */
/* Line notation                                                       */
/* ------------------------------------------------------------------ */

export class ParseError extends Error {}

/** Read a structure from line notation. Throws ParseError with a plain message. */
export function parse(text: string): Mol {
  const atoms: Atom[] = [];
  const bonds: Bond[] = [];
  const stack: number[] = [];
  const open = new Map<string, { atom: number; order: 1 | 2 | 3 | 0 }>();
  /** Direction marks: for the bond written from p to q, "up" means q stands above p. */
  const marks: Array<{ p: number; q: number; up: boolean }> = [];
  let prev = -1;
  let order: 1 | 2 | 3 | 0 = 0;
  let mark: "" | "/" | "\\" = "";
  let i = 0;

  const add = (atom: Atom) => {
    atoms.push(atom);
    const me = atoms.length - 1;
    if (prev >= 0) {
      bonds.push({ a: prev, b: me, order: order || 1 });
      if (mark) marks.push({ p: prev, q: me, up: mark === "/" });
    }
    prev = me;
    order = 0;
    mark = "";
  };

  while (i < text.length) {
    const ch = text[i];
    if (ch === "(") {
      if (prev < 0) throw new ParseError("A branch needs an atom to start from.");
      stack.push(prev);
      i++;
    } else if (ch === ")") {
      if (!stack.length) throw new ParseError("A bracket closes that was never opened.");
      prev = stack.pop() as number;
      i++;
    } else if (ch === "-") {
      order = 1;
      i++;
    } else if (ch === "=") {
      order = 2;
      i++;
    } else if (ch === "#") {
      order = 3;
      i++;
    } else if (ch === "/" || ch === "\\") {
      mark = ch;
      i++;
    } else if (ch === ".") {
      prev = -1;
      i++;
    } else if (/\d/.test(ch)) {
      if (prev < 0) throw new ParseError("A ring number needs an atom.");
      const o = open.get(ch);
      if (o) {
        if (o.atom === prev) throw new ParseError("A ring cannot close on the atom it started from.");
        bonds.push({ a: o.atom, b: prev, order: order || o.order || 1 });
        open.delete(ch);
      } else {
        open.set(ch, { atom: prev, order });
      }
      order = 0;
      i++;
    } else if (ch === "[") {
      const end = text.indexOf("]", i);
      if (end < 0) throw new ParseError("A square bracket is not closed.");
      const m = text.slice(i + 1, end).match(/^(Cl|Br|C|N|O|S|F)(?:H(\d?))?([+-]?)$/);
      if (!m) throw new ParseError(`Cannot read the atom [${text.slice(i + 1, end)}].`);
      add({ el: m[1] as El, ...(m[3] ? { charge: m[3] === "+" ? 1 : -1 } : {}) });
      i = end + 1;
    } else {
      const two = text.slice(i, i + 2);
      if (two === "Cl" || two === "Br") {
        add({ el: two });
        i += 2;
      } else if ("CNOSF".includes(ch)) {
        add({ el: ch as El });
        i++;
      } else {
        throw new ParseError(`Cannot read "${ch}".`);
      }
    }
  }
  if (stack.length) throw new ParseError("A round bracket is not closed.");
  if (open.size) throw new ParseError("A ring number has no partner.");

  // cis and trans from the direction marks on both sides of a double bond
  for (const bd of bonds) {
    if (bd.order !== 2) continue;
    const side = (atom: number) => {
      for (const m of marks) {
        if (m.p === atom && m.q !== other(bd, atom)) return { nb: m.q, above: m.up };
        if (m.q === atom && m.p !== other(bd, atom)) return { nb: m.p, above: !m.up };
      }
      return null;
    };
    const sa = side(bd.a);
    const sb = side(bd.b);
    if (sa && sb) bd.stereo = { x: sa.nb, y: sb.nb, cis: sa.above === sb.above };
  }
  const mol = { atoms, bonds };
  const bad = problems(mol);
  if (bad.length) throw new ParseError(valenceMessage(bad[0]));
  return mol;
}

/** "Carbon makes four bonds, not five" for an atom over its valence. */
export function valenceMessage(p: Problem): string {
  return `A ${EL_NAME[p.el]} atom here has ${p.bonds} bonds, but ${EL_NAME[p.el]} makes at most ${p.allowed}.`;
}

/** A copy that can be changed without touching the original. */
export function clone(mol: Mol): Mol {
  return {
    atoms: mol.atoms.map((a) => ({ ...a })),
    bonds: mol.bonds.map((bd) => ({ ...bd, ...(bd.stereo ? { stereo: { ...bd.stereo } } : {}) })),
  };
}

/** The molecule without the listed atoms (bonds to them go too); the rest is renumbered. */
export function without(mol: Mol, drop: number[]): Mol {
  const gone = new Set(drop);
  const map: number[] = [];
  let n = 0;
  mol.atoms.forEach((_, i) => {
    map[i] = gone.has(i) ? -1 : n++;
  });
  return {
    atoms: mol.atoms.filter((_, i) => !gone.has(i)).map((a) => ({ ...a })),
    bonds: mol.bonds
      .filter((bd) => !gone.has(bd.a) && !gone.has(bd.b))
      .map((bd) => ({
        a: map[bd.a],
        b: map[bd.b],
        order: bd.order,
        ...(bd.stereo && !gone.has(bd.stereo.x) && !gone.has(bd.stereo.y) ? { stereo: { x: map[bd.stereo.x], y: map[bd.stereo.y], cis: bd.stereo.cis } } : {}),
      })),
  };
}

/** Two molecules as one graph (not yet bonded); the second one's atoms follow the first one's. */
export function merge(p: Mol, q: Mol): Mol {
  const off = p.atoms.length;
  const a = clone(p);
  const b = clone(q);
  return {
    atoms: [...a.atoms, ...b.atoms],
    bonds: [
      ...a.bonds,
      ...b.bonds.map((bd) => ({ ...bd, a: bd.a + off, b: bd.b + off, ...(bd.stereo ? { stereo: { x: bd.stereo.x + off, y: bd.stereo.y + off, cis: bd.stereo.cis } } : {}) })),
    ],
  };
}
