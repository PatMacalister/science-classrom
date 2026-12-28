/**
 * A three-dimensional ball-and-stick model for small open-chain molecules.
 *
 * Every atom gets the textbook geometry of its hybridisation: four
 * directions at 109.5° (tetrahedral) around an sp³ atom, three at 120° in a
 * plane around an sp² atom, two at 180° around an sp atom. Lone pairs take
 * a direction without showing (so water-like oxygens are bent and amines are
 * pyramids). Chains are built in the stretched zig-zag conformation with
 * typical bond lengths. Real molecules vibrate and rotate around their
 * single bonds; this is one frozen, idealised pose. Rings are not built.
 */

import { bondBetween, hybrid, hydrogens, neighbours, ringCount, type El, type Mol } from "./mol";

export type V3 = [number, number, number];

export interface Atom3 {
  el: El | "H";
  p: V3;
  /** The heavy atom this is (or, for a hydrogen, the heavy atom it sits on). */
  heavy: number;
}

export interface Model3 {
  atoms: Atom3[];
  bonds: Array<{ a: number; b: number; order: number }>;
}

const add = (a: V3, b: V3): V3 => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
const sub = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const mul = (a: V3, s: number): V3 => [a[0] * s, a[1] * s, a[2] * s];
const dot = (a: V3, b: V3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const cross = (a: V3, b: V3): V3 => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const len = (a: V3) => Math.hypot(a[0], a[1], a[2]);
const unit = (a: V3): V3 => {
  const l = len(a) || 1;
  return [a[0] / l, a[1] / l, a[2] / l];
};

/** Typical bond lengths in ångström (1 Å = 100 pm). */
const LENGTH: Record<string, number> = {
  "C-C1": 1.54, "C-C2": 1.34, "C-C3": 1.2, "C-H1": 1.09, "C-O1": 1.43, "C-O2": 1.21, "H-O1": 0.96,
  "C-N1": 1.47, "C-N2": 1.28, "C-N3": 1.16, "H-N1": 1.01, "C-Cl1": 1.77, "Br-C1": 1.94, "C-F1": 1.35,
  "C-S1": 1.82, "H-S1": 1.34,
};
export function bondLength(p: string, q: string, order: number): number {
  const key = `${[p, q].sort().join("-")}${order}`;
  return LENGTH[key] ?? 1.5;
}

const TET = Math.acos(-1 / 3); // 109.47°

/** The other directions around an atom whose bond to its parent points along `back`. */
function slots(kind: "sp3" | "sp2" | "sp", back: V3, ref: V3 | null): V3[] {
  const e = unit(back);
  if (kind === "sp") return [mul(e, -1)];
  // a direction perpendicular to e: opposite to the reference (the "anti" position)
  let p: V3 = ref ? sub(ref, mul(e, dot(ref, e))) : [0, 0, 0];
  if (len(p) < 1e-6) p = Math.abs(e[0]) < 0.9 ? cross(e, [1, 0, 0]) : cross(e, [0, 1, 0]);
  p = unit(mul(p, -1));
  const q = cross(e, p);
  if (kind === "sp2") {
    const c = Math.cos((2 * Math.PI) / 3);
    const s = Math.sin((2 * Math.PI) / 3);
    return [add(mul(e, c), mul(p, s)), add(mul(e, c), mul(p, -s))];
  }
  const c = Math.cos(TET);
  const s = Math.sin(TET);
  return [0, 1, 2].map((k) => {
    const phi = (k * 2 * Math.PI) / 3;
    return add(mul(e, c), add(mul(p, s * Math.cos(phi)), mul(q, s * Math.sin(phi))));
  });
}

/** Build the model, or null for a molecule with rings. */
export function build3d(mol: Mol): Model3 | null {
  if (!mol.atoms.length || ringCount(mol) > 0) return null;
  const nb = neighbours(mol);
  const h = hydrogens(mol);
  const atoms: Atom3[] = [];
  const bonds: Model3["bonds"] = [];
  const index = new Array<number>(mol.atoms.length).fill(-1);
  const kindOf = (i: number) => hybrid(mol, i);

  // start in the middle of the molecule so that the picture is centred
  const root = 0;
  const place = (i: number, pos: V3, from: number, back: V3 | null, ref: V3 | null) => {
    index[i] = atoms.length;
    atoms.push({ el: mol.atoms[i].el, p: pos, heavy: i });
    const kind = kindOf(i);
    let dirs: V3[];
    if (back) dirs = slots(kind, back, ref);
    else if (kind === "sp") dirs = [[1, 0, 0], [-1, 0, 0]];
    else if (kind === "sp2") dirs = [0, 1, 2].map((k): V3 => [Math.cos((k * 2 * Math.PI) / 3), Math.sin((k * 2 * Math.PI) / 3), 0]);
    else {
      const first: V3 = [1, 0, 0];
      dirs = [first, ...slots("sp3", first, [0, 1, 0])];
    }
    const kids = nb[i].filter((j) => j !== from);
    // the longest branch goes into the first direction (anti to where the chain came from)
    const depth = (j: number, prev: number): number => 1 + Math.max(0, ...nb[j].filter((q) => q !== prev).map((q) => depth(q, j)));
    kids.sort((p, q) => depth(q, i) - depth(p, i));
    let slot = 0;
    const backUnit = back ? unit(back) : null;
    for (const j of kids) {
      const d = dirs[slot++];
      if (!d) break;
      const order = bondBetween(mol, i, j)?.order ?? 1;
      const L = bondLength(mol.atoms[i].el, mol.atoms[j].el, order);
      const here = atoms.length;
      place(j, add(pos, mul(d, L)), i, mul(d, -1), backUnit ? backUnit : dirs.find((v) => v !== d) ?? null);
      bonds.push({ a: index[i], b: here, order });
    }
    for (let k = 0; k < h[i]; k++) {
      const d = dirs[slot++];
      if (!d) break;
      const L = bondLength(mol.atoms[i].el, "H", 1);
      bonds.push({ a: index[i], b: atoms.length, order: 1 });
      atoms.push({ el: "H", p: add(pos, mul(d, L)), heavy: i });
    }
  };
  place(root, [0, 0, 0], -1, null, null);

  // centre on the centroid
  const c = atoms.reduce((s, a) => add(s, a.p), [0, 0, 0] as V3);
  const mid = mul(c, 1 / atoms.length);
  for (const a of atoms) a.p = sub(a.p, mid);
  return { atoms, bonds };
}

/** The mirror image (x → −x). */
export function mirror(m: Model3): Model3 {
  return { atoms: m.atoms.map((a) => ({ ...a, p: [-a.p[0], a.p[1], a.p[2]] as V3 })), bonds: m.bonds };
}

export type Mat3 = [V3, V3, V3];

export const IDENTITY: Mat3 = [[1, 0, 0], [0, 1, 0], [0, 0, 1]];

export const apply = (r: Mat3, v: V3): V3 => [dot(r[0], v), dot(r[1], v), dot(r[2], v)];

export function matMul(a: Mat3, b: Mat3): Mat3 {
  const col = (k: number): V3 => [b[0][k], b[1][k], b[2][k]];
  return a.map((row) => [dot(row, col(0)), dot(row, col(1)), dot(row, col(2))]) as Mat3;
}

/** Rotation about the vertical axis (yaw) and the horizontal one (pitch), in radians. */
export function rotation(yaw: number, pitch: number): Mat3 {
  const [cy, sy, cp, sp] = [Math.cos(yaw), Math.sin(yaw), Math.cos(pitch), Math.sin(pitch)];
  const ry: Mat3 = [[cy, 0, sy], [0, 1, 0], [-sy, 0, cy]];
  const rx: Mat3 = [[1, 0, 0], [0, cp, -sp], [0, sp, cp]];
  return matMul(rx, ry);
}

/** How many atoms of `b` (turned by `r`) lie on an atom of the same element of `a`. */
export function overlap(a: Model3, b: Model3, r: Mat3, tol = 0.35): number {
  let hits = 0;
  for (const q of b.atoms) {
    const p = apply(r, q.p);
    if (a.atoms.some((o) => o.el === q.el && len(sub(o.p, p)) < tol)) hits++;
  }
  return hits;
}

/** The rotation that takes the frame (b1, b2) onto (a1, a2). */
function frameRotation(a1: V3, a2: V3, b1: V3, b2: V3): Mat3 | null {
  const fa1 = unit(a1);
  const fa3 = cross(fa1, a2);
  const fb1 = unit(b1);
  const fb3 = cross(fb1, b2);
  if (len(fa3) < 1e-3 || len(fb3) < 1e-3) return null;
  const A: V3[] = [fa1, unit(cross(unit(fa3), fa1)), unit(fa3)];
  const B: V3[] = [fb1, unit(cross(unit(fb3), fb1)), unit(fb3)];
  // R = A^T-columns times B-rows: R v = sum_k A_k (B_k . v)
  const rows: V3[] = [0, 1, 2].map((i): V3 => [0, 1, 2].map((j) => A[0][i] * B[0][j] + A[1][i] * B[1][j] + A[2][i] * B[2][j]) as V3);
  return rows as Mat3;
}

/**
 * The best a rigid turn can do: tries every way of laying two atoms of `b`
 * on two like atoms of `a` and returns the turn with the most atoms
 * coinciding. If that is all of them, the two models are superimposable.
 */
export function bestFit(a: Model3, b: Model3): { r: Mat3; hits: number } {
  let best = { r: IDENTITY, hits: overlap(a, b, IDENTITY) };
  const n = b.atoms.length;
  for (let i = 0; i < n && best.hits < n; i++) {
    for (let j = 0; j < n && best.hits < n; j++) {
      if (i === j) continue;
      const [b1, b2] = [b.atoms[i], b.atoms[j]];
      if (len(b1.p) < 0.3) continue;
      for (const a1 of a.atoms) {
        if (a1.el !== b1.el || Math.abs(len(a1.p) - len(b1.p)) > 0.1) continue;
        for (const a2 of a.atoms) {
          if (a2 === a1 || a2.el !== b2.el || Math.abs(len(a2.p) - len(b2.p)) > 0.1) continue;
          const r = frameRotation(a1.p, a2.p, b1.p, b2.p);
          if (!r) continue;
          const hits = overlap(a, b, r);
          if (hits > best.hits) best = { r, hits };
        }
      }
    }
  }
  return best;
}

/** Angle between the bonds from atom `centre` to atoms `p` and `q`, in degrees. */
export function angleAt(m: Model3, centre: number, p: number, q: number): number {
  const u = unit(sub(m.atoms[p].p, m.atoms[centre].p));
  const v = unit(sub(m.atoms[q].p, m.atoms[centre].p));
  return (Math.acos(Math.max(-1, Math.min(1, dot(u, v)))) * 180) / Math.PI;
}
