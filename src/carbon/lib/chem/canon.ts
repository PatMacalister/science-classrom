/**
 * A canonical form: one string per structure, whatever order its atoms were
 * drawn in. Two drawings are the same compound (the same constitution;
 * cis/trans and mirror images are not told apart here) exactly when their
 * canonical strings are equal. This is what lets the isomer lab say "you
 * have drawn that one already".
 *
 * Method: atoms are sorted into classes by what they are and what they are
 * bonded to, the classes are refined until nothing changes, and where
 * symmetric atoms remain tied each of them is tried as "the first" in turn
 * and the smallest resulting string is kept.
 */

import { hydrogens, neighbours, type Mol } from "./mol";

function refine(mol: Mol, start: number[]): number[] {
  const nb = neighbours(mol);
  const orderOf = new Map<string, number>();
  for (const bd of mol.bonds) {
    orderOf.set(`${bd.a},${bd.b}`, bd.order);
    orderOf.set(`${bd.b},${bd.a}`, bd.order);
  }
  let rank = start.slice();
  let classes = new Set(rank).size;
  for (;;) {
    const sig = rank.map((r, i) => {
      const around = nb[i].map((j) => `${orderOf.get(`${i},${j}`)}:${rank[j]}`).sort();
      return `${String(r).padStart(4, "0")}|${around.join(",")}`;
    });
    const sorted = [...new Set(sig)].sort();
    const next = sig.map((s) => sorted.indexOf(s));
    const n = sorted.length;
    rank = next;
    if (n === classes) break;
    classes = n;
  }
  return rank;
}

function initial(mol: Mol): number[] {
  const h = hydrogens(mol);
  const sig = mol.atoms.map((a, i) => `${a.el}|${h[i]}|${a.charge ?? 0}`);
  const sorted = [...new Set(sig)].sort();
  return sig.map((s) => sorted.indexOf(s));
}

/**
 * Symmetry classes: atoms with the same number cannot be told apart by their
 * surroundings (the two CH₃ of propane, the six CH of benzene).
 */
export function symmetryClasses(mol: Mol): number[] {
  return refine(mol, initial(mol));
}

function write(mol: Mol, rank: number[]): string {
  const h = hydrogens(mol);
  const order = mol.atoms.map((_, i) => i).sort((p, q) => rank[p] - rank[q]);
  const pos: number[] = [];
  order.forEach((atom, k) => {
    pos[atom] = k;
  });
  const atoms = order.map((i) => `${mol.atoms[i].el}${h[i]}${mol.atoms[i].charge ? (mol.atoms[i].charge as number > 0 ? "+" : "-") : ""}`);
  const bonds = mol.bonds
    .map((bd) => {
      const lo = Math.min(pos[bd.a], pos[bd.b]);
      const hi = Math.max(pos[bd.a], pos[bd.b]);
      return `${String(lo).padStart(3, "0")}-${String(hi).padStart(3, "0")}:${bd.order}`;
    })
    .sort();
  return `${atoms.join(".")}/${bonds.join(",")}`;
}

/** The canonical string of a structure. */
export function canonical(mol: Mol): string {
  if (!mol.atoms.length) return "";
  let best = "";
  let budget = 4000;
  const search = (rank: number[]) => {
    if (budget-- <= 0) return;
    const count = new Map<number, number>();
    for (const r of rank) count.set(r, (count.get(r) ?? 0) + 1);
    let tied = -1;
    for (const [r, c] of [...count.entries()].sort((p, q) => p[0] - q[0])) {
      if (c > 1) {
        tied = r;
        break;
      }
    }
    if (tied < 0) {
      const s = write(mol, rank);
      if (!best || s < best) best = s;
      return;
    }
    // make room, then put each tied atom first in turn
    rank.forEach((r, i) => {
      if (r !== tied) return;
      const split = rank.map((v, j) => (j === i ? v * 2 : v * 2 + (v >= tied ? 1 : 0)));
      search(refine(mol, split));
    });
  };
  search(refine(mol, initial(mol)));
  return best;
}

/** Are two drawings the same compound? */
export const sameCompound = (p: Mol, q: Mol) => canonical(p) === canonical(q);

/**
 * Carbons that carry four different groups (stereocentres): an sp³ carbon
 * with at most one hydrogen whose neighbours all fall into different
 * symmetry classes.
 */
export function stereocentres(mol: Mol): number[] {
  const cls = symmetryClasses(mol);
  const nb = neighbours(mol);
  const h = hydrogens(mol);
  const out: number[] = [];
  mol.atoms.forEach((a, i) => {
    if (a.el !== "C" || nb[i].length + h[i] !== 4 || h[i] > 1) return;
    if (mol.bonds.some((bd) => (bd.a === i || bd.b === i) && bd.order !== 1)) return;
    if (new Set(nb[i].map((j) => cls[j])).size === nb[i].length) out.push(i);
  });
  return out;
}

/**
 * Hydrogen environments: groups of hydrogens that sit on equivalent atoms,
 * as a proton NMR spectrum would count them (a first approximation that
 * ignores finer differences). Returns the number of hydrogens in each group,
 * with one atom of the group.
 */
export function hydrogenEnvironments(mol: Mol): Array<{ atom: number; count: number }> {
  const cls = symmetryClasses(mol);
  const h = hydrogens(mol);
  const groups = new Map<number, { atom: number; count: number }>();
  mol.atoms.forEach((_, i) => {
    if (!h[i]) return;
    const g = groups.get(cls[i]);
    if (g) g.count += h[i];
    else groups.set(cls[i], { atom: i, count: h[i] });
  });
  return [...groups.values()];
}

/** Carbon environments, as a carbon-13 spectrum would count them. */
export function carbonEnvironments(mol: Mol): number {
  const cls = symmetryClasses(mol);
  return new Set(mol.atoms.map((a, i) => (a.el === "C" ? cls[i] : -1)).filter((c) => c >= 0)).size;
}
