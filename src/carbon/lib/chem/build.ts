/**
 * Building and changing molecules: all isomers of an alkane, condensed
 * formulas, and the handful of graph operations the labs perform
 * (condensation of an acid with an alcohol or an amine, addition to a C=C
 * bond, the oxidation ladder of the alcohols, joining monomers to a chain).
 * Each operation edits the graph the way the reaction edits the molecule and
 * leaves the hydrogen count to the valence rules. They describe WHAT is
 * joined or exchanged, not how to carry a reaction out.
 */

import { canonical } from "./canon";
import { detectGroups } from "./detect";
import { bondBetween, bondsAt, clone, hydrogens, merge, neighbours, other, parse, ringCount, subscript, without, type El, type Mol } from "./mol";

/* ---------------- isomers ---------------- */

const alkaneCache = new Map<number, Mol[]>();

/** Every alkane with n carbons (constitutional isomers), each once. */
export function alkaneIsomers(n: number): Mol[] {
  if (n < 1) return [];
  const hit = alkaneCache.get(n);
  if (hit) return hit;
  let out: Mol[];
  if (n === 1) out = [parse("C")];
  else {
    const seen = new Set<string>();
    out = [];
    for (const m of alkaneIsomers(n - 1)) {
      const deg = neighbours(m).map((x) => x.length);
      m.atoms.forEach((_, i) => {
        if (deg[i] >= 4) return;
        const grown: Mol = { atoms: [...m.atoms.map((a) => ({ ...a })), { el: "C" }], bonds: [...m.bonds.map((b) => ({ ...b })), { a: i, b: m.atoms.length, order: 1 }] };
        const key = canonical(grown);
        if (!seen.has(key)) {
          seen.add(key);
          out.push(grown);
        }
      });
    }
  }
  alkaneCache.set(n, out);
  return out;
}

/** Each distinct way of changing one thing in a molecule (results that are the same compound are given once). */
function variants(mols: Mol[], change: (m: Mol) => Mol[]): Mol[] {
  const seen = new Set<string>();
  const out: Mol[] = [];
  for (const m of mols) for (const v of change(m)) {
    const key = canonical(v);
    if (!seen.has(key)) {
      seen.add(key);
      out.push(v);
    }
  }
  return out;
}

/** Every open-chain alkene with n carbons and one C=C bond (cis/trans not told apart). */
export function alkeneIsomers(n: number): Mol[] {
  return variants(alkaneIsomers(n), (m) => {
    const h = hydrogens(m);
    return m.bonds.map((bd, k): Mol | null => (h[bd.a] && h[bd.b] ? { atoms: m.atoms.map((a) => ({ ...a })), bonds: m.bonds.map((b, q) => ({ ...b, order: (q === k ? 2 : 1) as 1 | 2 })) } : null)).filter((x): x is Mol => !!x);
  });
}

/** Every alcohol with n carbons and one OH group. */
export function alcoholIsomers(n: number): Mol[] {
  return variants(alkaneIsomers(n), (m) => {
    const h = hydrogens(m);
    return m.atoms.map((_, i): Mol | null => (h[i] ? { atoms: [...m.atoms.map((a) => ({ ...a })), { el: "O" as El }], bonds: [...m.bonds.map((b) => ({ ...b })), { a: i, b: m.atoms.length, order: 1 as const }] } : null)).filter((x): x is Mol => !!x);
  });
}

/** Every carboxylic acid with n carbons and one COOH group. */
export function acidIsomers(n: number): Mol[] {
  return variants(alkaneIsomers(n), (m) => {
    const h = hydrogens(m);
    return m.atoms.map((_, i) => {
      if (h[i] < 3) return null;
      const k = m.atoms.length;
      return { atoms: [...m.atoms.map((a) => ({ ...a })), { el: "O" as El }, { el: "O" as El }], bonds: [...m.bonds.map((b) => ({ ...b })), { a: i, b: k, order: 2 as const }, { a: i, b: k + 1, order: 1 as const }] };
    }).filter((x): x is Mol => !!x);
  });
}

/* ---------------- condensed formula ---------------- */

/**
 * The condensed formula of an open-chain molecule, written along its longest
 * chain with side groups in brackets: CH₃CH(CH₃)CH₂OH. Returns "" for rings.
 */
export function condensed(mol: Mol): string {
  if (!mol.atoms.length || ringCount(mol) > 0) return "";
  const nb = neighbours(mol);
  const h = hydrogens(mol);
  const el = (i: number) => mol.atoms[i].el;
  // a doubly bonded oxygen is written into the group of its carbon (CHO, CO, COOH)
  const oxo = (i: number) => nb[i].filter((j) => el(j) === "O" && nb[j].length === 1 && bondBetween(mol, i, j)?.order === 2);
  const hidden = new Set<number>();
  mol.atoms.forEach((a, i) => {
    if (a.el === "C") for (const o of oxo(i)) hidden.add(o);
  });
  const group = (i: number) => {
    const q = mol.atoms[i].charge ? (mol.atoms[i].charge as number > 0 ? "⁺" : "⁻") : "";
    const hs = h[i] ? `H${h[i] > 1 ? subscript(h[i]) : ""}` : "";
    const os = el(i) === "C" ? oxo(i).length : 0;
    if (el(i) === "C") return `C${hs}${os ? `O${os > 1 ? subscript(os) : ""}` : ""}`;
    return `${el(i)}${hs}${q}`;
  };
  const depth = (i: number, from: number): number => 1 + Math.max(0, ...nb[i].filter((j) => j !== from && !hidden.has(j)).map((j) => depth(j, i)));
  // start at the end of the longest chain, preferring a carbon end
  let start = 0;
  let best = -1;
  mol.atoms.forEach((a, i) => {
    if (hidden.has(i)) return;
    const d = depth(i, -1) + (a.el === "C" ? 0.5 : 0);
    if (d > best) {
      best = d;
      start = i;
    }
  });
  const sym = (order: number) => (order === 2 ? "=" : order === 3 ? "≡" : "");
  const write = (i: number, from: number): string => {
    const kids = nb[i].filter((j) => j !== from && !hidden.has(j)).sort((p, q) => depth(p, i) - depth(q, i));
    let s = group(i);
    kids.forEach((j, k) => {
      const piece = sym(bondBetween(mol, i, j)?.order ?? 1) + write(j, i);
      s += k < kids.length - 1 ? `(${piece})` : piece;
    });
    return s;
  };
  return write(start, -1);
}

/* ---------------- reactions as graph edits ---------------- */

export interface Joined {
  product: Mol;
  /** Atoms of the product that form the new link (carbonyl C, its O, and the O or N it is now bonded to). */
  link: number[];
}

/**
 * Condensation: the OH of a carboxylic acid and an H of an alcohol or amine
 * leave as water, and the carbonyl carbon bonds to the O or N. Returns null
 * if the first molecule has no acid group or the second no OH/NH to give.
 * `acidSite` and `partnerSite` pick a group when there are several.
 */
export function condense(acid: Mol, partner: Mol, kind: "ester" | "amide", acidSite = 0, partnerSite = 0): Joined | null {
  const acids = detectGroups(acid).filter((g) => g.id === "acid");
  const h = hydrogens(partner);
  const sites = kind === "ester"
    ? detectGroups(partner).filter((g) => g.id === "alcohol" || g.id === "phenol").map((g) => g.atoms[1])
    : detectGroups(partner).filter((g) => g.id === "amine" && h[g.atoms[0]] > 0).map((g) => g.atoms[0]);
  if (!acids[acidSite] || sites[partnerSite] === undefined) return null;
  const [c, o, oh] = acids[acidSite].atoms;
  const both = merge(acid, partner);
  const x = acid.atoms.length + sites[partnerSite];
  both.bonds.push({ a: c, b: x, order: 1 });
  const product = without(both, [oh]);
  const shift = (i: number) => (i > oh ? i - 1 : i);
  return { product, link: [shift(c), shift(o), shift(x)] };
}

/**
 * Addition to the first C=C bond: the double bond becomes single and each
 * carbon gets one new partner (`null` stands for hydrogen). With an unequal
 * pair such as H–Br, `toRicher` says where the hydrogen goes: true puts it
 * on the carbon that already has more hydrogens (the main product by
 * Markovnikov's rule).
 */
export function addAcross(mol: Mol, x: El | "OH" | null, y: El | "OH" | null, toRicher = true): Mol | null {
  const k = mol.bonds.findIndex((bd) => bd.order === 2 && mol.atoms[bd.a].el === "C" && mol.atoms[bd.b].el === "C");
  if (k < 0) return null;
  const out = clone(mol);
  const bd = out.bonds[k];
  bd.order = 1;
  delete bd.stereo;
  const h = hydrogens(mol);
  // x is the hydrogen-like part when one of them is null
  let [ca, cb] = [bd.a, bd.b];
  const richerFirst = h[ca] >= h[cb];
  if (x === null && y !== null && richerFirst !== toRicher) [ca, cb] = [cb, ca];
  if (y === null && x !== null && richerFirst === toRicher) [ca, cb] = [cb, ca];
  const attach = (carbon: number, what: El | "OH" | null) => {
    if (what === null) return;
    out.atoms.push({ el: what === "OH" ? "O" : what });
    out.bonds.push({ a: carbon, b: out.atoms.length - 1, order: 1 });
  };
  attach(ca, x);
  attach(cb, y);
  return out;
}

export type OxStep = { product: Mol; from: "primary alcohol" | "secondary alcohol" | "aldehyde"; to: "aldehyde" | "ketone" | "acid" } | { product: null; why: "tertiary" | "ketone" | "acid" | "none" };

/**
 * One step up the oxidation ladder for the first alcohol or aldehyde group:
 * primary alcohol → aldehyde → carboxylic acid, secondary alcohol → ketone.
 * A tertiary alcohol has no hydrogen on the carbon to give up, and ketones
 * and acids are the top of their ladders.
 */
export function oxidise(mol: Mol): OxStep {
  const groups = detectGroups(mol);
  const h = hydrogens(mol);
  const ald = groups.find((g) => g.id === "aldehyde");
  if (ald) {
    const out = clone(mol);
    out.atoms.push({ el: "O" });
    out.bonds.push({ a: ald.atoms[0], b: out.atoms.length - 1, order: 1 });
    return { product: out, from: "aldehyde", to: "acid" };
  }
  const alc = groups.find((g) => g.id === "alcohol");
  if (alc) {
    const [c, o] = alc.atoms;
    if (h[c] === 0) return { product: null, why: "tertiary" };
    const out = clone(mol);
    (bondBetween(out, c, o) as { order: number }).order = 2;
    return h[c] >= 2 ? { product: out, from: "primary alcohol", to: "aldehyde" } : { product: out, from: "secondary alcohol", to: "ketone" };
  }
  if (groups.some((g) => g.id === "acid")) return { product: null, why: "acid" };
  if (groups.some((g) => g.id === "ketone")) return { product: null, why: "ketone" };
  return { product: null, why: "none" };
}

/** Carbon's average oxidation state count is not needed; the ladder is counted in C–O bonds on the carbon. */
export function bondsToOxygen(mol: Mol, carbon: number): number {
  return bondsAt(mol)[carbon].reduce((s, k) => s + (mol.atoms[other(mol.bonds[k], carbon)].el === "O" ? mol.bonds[k].order : 0), 0);
}

/**
 * An addition polymer chain of n units from a monomer with one C=C bond:
 * every double bond opens and the units join head to tail. The two chain
 * ends are simply capped with hydrogen.
 */
export function addPolymer(monomer: Mol, n: number): Mol | null {
  const k = monomer.bonds.findIndex((bd) => bd.order === 2 && monomer.atoms[bd.a].el === "C" && monomer.atoms[bd.b].el === "C");
  if (k < 0 || n < 1) return null;
  const unit = clone(monomer);
  unit.bonds[k].order = 1;
  delete unit.bonds[k].stereo;
  const [head, tail] = [unit.bonds[k].a, unit.bonds[k].b];
  let chain = clone(unit);
  for (let i = 1; i < n; i++) {
    const off = chain.atoms.length;
    chain = merge(chain, unit);
    chain.bonds.push({ a: off - unit.atoms.length + tail, b: off + head, order: 1 });
  }
  return chain;
}

/**
 * A condensation polymer chain: n pairs of an A–A and a B–B monomer (a
 * diacid with a diol or a diamine) joined alternately, one water lost per
 * link. Returns the chain and the number of water molecules set free.
 */
export function condensationPolymer(diacid: Mol, partner: Mol, kind: "ester" | "amide", pairs: number): { chain: Mol; water: number } | null {
  let chain: Mol | null = null;
  let water = 0;
  for (let i = 0; i < pairs; i++) {
    for (const piece of [diacid, partner]) {
      if (!chain) {
        chain = clone(piece);
        continue;
      }
      // the growing chain ends in an acid group or in an OH/NH2; join whichever fits
      const a: Joined | null = piece === diacid ? condense(piece, chain, kind, 0, lastSite(chain, kind)) : condense(chain, piece, kind, lastAcid(chain), 0);
      if (!a) return null;
      chain = a.product;
      water++;
    }
  }
  return chain ? { chain, water } : null;
}

function lastAcid(m: Mol): number {
  return detectGroups(m).filter((g) => g.id === "acid").length - 1;
}
function lastSite(m: Mol, kind: "ester" | "amide"): number {
  const h = hydrogens(m);
  const n = kind === "ester" ? detectGroups(m).filter((g) => g.id === "alcohol" || g.id === "phenol").length : detectGroups(m).filter((g) => g.id === "amine" && h[g.atoms[0]] > 0).length;
  return n - 1;
}
