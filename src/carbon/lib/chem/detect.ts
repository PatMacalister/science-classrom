/**
 * Functional-group detection by matching small patterns in the graph: for
 * every group, the atoms that make it up. A molecule can carry several
 * groups, and one atom can belong to more than one match only where
 * chemistry says so (the ring of a phenol is also an arene).
 */

import { aromaticAtoms, aromaticRings, bondsAt, hydrogens, other, type El, type Mol } from "./mol";

export type GroupId =
  | "alkene"
  | "alkyne"
  | "arene"
  | "haloalkane"
  | "alcohol"
  | "phenol"
  | "ether"
  | "acetal"
  | "aldehyde"
  | "ketone"
  | "acid"
  | "carboxylate"
  | "ester"
  | "acylhalide"
  | "amide"
  | "amine"
  | "ammonium"
  | "nitrile"
  | "thiol"
  | "sulfide";

export interface GroupMatch {
  id: GroupId;
  /** The atoms of the group (heavy atoms; their hydrogens belong to it). */
  atoms: number[];
}

const HALOGEN: El[] = ["F", "Cl", "Br"];

export function detectGroups(mol: Mol): GroupMatch[] {
  const at = bondsAt(mol);
  const h = hydrogens(mol);
  const arom = aromaticAtoms(mol);
  const out: GroupMatch[] = [];
  const el = (i: number) => mol.atoms[i].el;
  const nbs = (i: number) => at[i].map((k) => ({ j: other(mol.bonds[k], i), order: mol.bonds[k].order }));
  /** The doubly bonded oxygen of a carbon, or -1. */
  const oxo = (c: number) => nbs(c).find((n) => n.order === 2 && el(n.j) === "O")?.j ?? -1;
  const isCarbonyl = (c: number) => el(c) === "C" && oxo(c) >= 0;

  for (const ring of aromaticRings(mol)) {
    if (ring.every((i) => el(i) === "C")) out.push({ id: "arene", atoms: ring });
  }
  for (const bd of mol.bonds) {
    if (el(bd.a) === "C" && el(bd.b) === "C") {
      if (bd.order === 2 && !(arom[bd.a] && arom[bd.b])) out.push({ id: "alkene", atoms: [bd.a, bd.b] });
      if (bd.order === 3) out.push({ id: "alkyne", atoms: [bd.a, bd.b] });
    }
    if (bd.order === 3 && ((el(bd.a) === "C" && el(bd.b) === "N") || (el(bd.a) === "N" && el(bd.b) === "C"))) {
      out.push({ id: "nitrile", atoms: [bd.a, bd.b] });
    }
  }
  mol.atoms.forEach((atom, i) => {
    const n = nbs(i);
    if (HALOGEN.includes(atom.el) && n.length === 1 && el(n[0].j) === "C" && !isCarbonyl(n[0].j)) {
      out.push({ id: "haloalkane", atoms: [n[0].j, i] });
    }
    if (atom.el === "C") {
      const o = oxo(i);
      if (o < 0) return;
      const single = n.filter((x) => x.order === 1);
      const oh = single.find((x) => el(x.j) === "O" && h[x.j] === 1 && !mol.atoms[x.j].charge);
      const ominus = single.find((x) => el(x.j) === "O" && mol.atoms[x.j].charge === -1);
      const or = single.find((x) => el(x.j) === "O" && h[x.j] === 0 && !mol.atoms[x.j].charge);
      const nn = single.find((x) => el(x.j) === "N");
      const hal = single.find((x) => HALOGEN.includes(el(x.j)));
      if (oh) out.push({ id: "acid", atoms: [i, o, oh.j] });
      else if (ominus) out.push({ id: "carboxylate", atoms: [i, o, ominus.j] });
      else if (or) out.push({ id: "ester", atoms: [i, o, or.j] });
      else if (nn) out.push({ id: "amide", atoms: [i, o, nn.j] });
      else if (hal) out.push({ id: "acylhalide", atoms: [i, o, hal.j] });
      else if (h[i] >= 1) out.push({ id: "aldehyde", atoms: [i, o] });
      else if (single.length === 2 && single.every((x) => el(x.j) === "C")) out.push({ id: "ketone", atoms: [i, o] });
    }
    if (atom.el === "O" && !atom.charge && n.every((x) => x.order === 1)) {
      const cs = n.filter((x) => el(x.j) === "C");
      if (h[i] === 1 && cs.length === 1 && !isCarbonyl(cs[0].j)) {
        out.push({ id: arom[cs[0].j] ? "phenol" : "alcohol", atoms: [cs[0].j, i] });
      }
      if (h[i] === 0 && cs.length === 2 && !isCarbonyl(cs[0].j) && !isCarbonyl(cs[1].j)) {
        // a carbon that carries a second oxygen makes the C–O–C part of a hemiacetal or acetal (the ring oxygen of glucose), not a plain ether
        const twoO = cs.some((c) => nbs(c.j).some((x) => x.j !== i && x.order === 1 && el(x.j) === "O"));
        out.push({ id: twoO ? "acetal" : "ether", atoms: [cs[0].j, i, cs[1].j] });
      }
    }
    if (atom.el === "N" && n.every((x) => x.order === 1) && n.length >= 1) {
      if (n.some((x) => isCarbonyl(x.j))) return; // the nitrogen of an amide
      if (atom.charge === 1) out.push({ id: "ammonium", atoms: [i] });
      else if (n.every((x) => el(x.j) === "C")) out.push({ id: "amine", atoms: [i] });
    }
    if (atom.el === "S" && n.every((x) => x.order === 1)) {
      if (h[i] === 1 && n.length === 1 && el(n[0].j) === "C") out.push({ id: "thiol", atoms: [n[0].j, i] });
      if (h[i] === 0 && n.length === 2 && n.every((x) => el(x.j) === "C")) out.push({ id: "sulfide", atoms: [n[0].j, i, n[1].j] });
    }
  });
  return out;
}

/** The different groups of a molecule, each once, in a fixed order. */
export function groupIds(mol: Mol): GroupId[] {
  const order: GroupId[] = ["acid", "carboxylate", "ester", "amide", "acylhalide", "aldehyde", "ketone", "nitrile", "alcohol", "phenol", "thiol", "amine", "ammonium", "ether", "acetal", "sulfide", "haloalkane", "alkene", "alkyne", "arene"];
  const found = new Set(detectGroups(mol).map((g) => g.id));
  return order.filter((id) => found.has(id));
}

/** Primary, secondary or tertiary: how many carbons sit on the carbon that carries the group (alcohols, haloalkanes) or on the nitrogen (amines). */
export function degreeOf(mol: Mol, match: GroupMatch): 0 | 1 | 2 | 3 {
  const at = bondsAt(mol);
  const centre = match.id === "amine" ? match.atoms[0] : match.atoms[0];
  const carbons = at[centre].filter((k) => mol.atoms[other(mol.bonds[k], centre)].el === "C").length;
  return Math.min(3, carbons) as 0 | 1 | 2 | 3;
}
