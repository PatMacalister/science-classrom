/**
 * A small systematic namer. It covers open-chain compounds up to ten carbons
 * in the main chain with unbranched side chains (methyl, ethyl, propyl) and
 * halogens as prefixes, and at most ONE of: a C=C or C≡C bond, an alcohol
 * group, an aldehyde, a ketone, a carboxylic acid or a primary amine.
 * Anything else it declines to name and says why. It never guesses.
 *
 * Rules applied, in this order: the main chain is the longest chain that
 * contains the group or the multiple bond; among equally long chains the one
 * with more side groups; the chain is numbered so that the group (then the
 * multiple bond, then the side groups) gets the lowest numbers; prefixes are
 * listed alphabetically. Names follow the current IUPAC style with the
 * number directly before what it locates ("but-1-ene", "propan-2-ol").
 * cis and trans are written only where each carbon of the double bond
 * carries exactly one hydrogen and the drawing says which is meant.
 */

import { hydrogens, neighbours, ringCount, bondBetween, type Mol } from "./mol";

export type NameFail = "empty" | "ring" | "elements" | "other" | "many" | "branch" | "long" | "pieces";

export type NameKind = "alkane" | "alkene" | "alkyne" | "alcohol" | "aldehyde" | "ketone" | "acid" | "amine" | "haloalkane";

export type NameResult =
  | { ok: true; en: string; de: string; kind: NameKind; /** main chain, atom 1 first */ chain: number[] }
  | { ok: false; reason: NameFail };

const STEM = ["meth", "eth", "prop", "but", "pent", "hex", "hept", "oct", "non", "dec"];
const MULT = ["", "", "di", "tri", "tetra", "penta", "hexa", "hepta", "octa", "nona", "deca"];
const PREFIX_EN: Record<string, string> = { C1: "methyl", C2: "ethyl", C3: "propyl", Br: "bromo", Cl: "chloro", F: "fluoro" };
const PREFIX_DE: Record<string, string> = { C1: "methyl", C2: "ethyl", C3: "propyl", Br: "brom", Cl: "chlor", F: "fluor" };

const cap = (s: string) => s.replace(/[a-zäöü]/, (c) => c.toUpperCase());

function cmp(p: number[], q: number[]): number {
  for (let i = 0; i < Math.max(p.length, q.length); i++) {
    const d = (p[i] ?? -Infinity) - (q[i] ?? -Infinity);
    if (d) return d;
  }
  return 0;
}

export function nameOf(mol: Mol): NameResult {
  const n = mol.atoms.length;
  if (!n) return { ok: false, reason: "empty" };
  if (ringCount(mol) > 0) return { ok: false, reason: "ring" };
  const nb = neighbours(mol);
  const h = hydrogens(mol);
  const el = (i: number) => mol.atoms[i].el;
  if (mol.atoms.some((a) => a.charge || a.el === "S")) return { ok: false, reason: "elements" };
  const carbons = mol.atoms.map((_, i) => i).filter((i) => el(i) === "C");
  if (!carbons.length) return { ok: false, reason: "elements" };
  // one piece?
  {
    const seen = new Set([0]);
    const stack = [0];
    while (stack.length) for (const j of nb[stack.pop() as number]) if (!seen.has(j)) {
      seen.add(j);
      stack.push(j);
    }
    if (seen.size !== n) return { ok: false, reason: "pieces" };
  }

  /* ---- what is on the carbon skeleton ---- */
  let principal: { kind: NameKind; carbon: number } | null = null;
  let principals = 0;
  const halogenOn = new Map<number, string[]>();
  const used = new Set<number>(); // hetero atoms accounted for
  for (const c of carbons) {
    const os = nb[c].filter((j) => el(j) === "O");
    const dbl = os.filter((o) => bondBetween(mol, c, o)?.order === 2);
    const oh = os.filter((o) => bondBetween(mol, c, o)?.order === 1 && h[o] === 1 && nb[o].length === 1);
    if (dbl.length > 1) return { ok: false, reason: "other" };
    if (dbl.length === 1) {
      used.add(dbl[0]);
      const cc = nb[c].filter((j) => el(j) === "C").length;
      if (oh.length === 1 && nb[c].length - 2 === cc) {
        used.add(oh[0]);
        principal = { kind: "acid", carbon: c };
      } else if (os.length === 1 && nb[c].length - 1 === cc && cc === 2) principal = { kind: "ketone", carbon: c };
      else if (os.length === 1 && nb[c].length - 1 === cc && cc <= 1) principal = { kind: "aldehyde", carbon: c };
      else return { ok: false, reason: "other" };
      principals++;
    } else if (oh.length) {
      if (oh.length > 1) return { ok: false, reason: "many" };
      used.add(oh[0]);
      principal = { kind: "alcohol", carbon: c };
      principals++;
    }
    for (const j of nb[c]) {
      if (el(j) === "N") {
        if (nb[j].length !== 1 || h[j] !== 2 || bondBetween(mol, c, j)?.order !== 1) return { ok: false, reason: "other" };
        used.add(j);
        principal = { kind: "amine", carbon: c };
        principals++;
      }
      if (el(j) === "F" || el(j) === "Cl" || el(j) === "Br") {
        used.add(j);
        halogenOn.set(c, [...(halogenOn.get(c) ?? []), el(j)]);
      }
    }
  }
  if (mol.atoms.some((a, i) => a.el !== "C" && !used.has(i))) return { ok: false, reason: "other" };
  const multi = mol.bonds.filter((bd) => bd.order > 1 && el(bd.a) === "C" && el(bd.b) === "C");
  if (principals > 1 || multi.length > 1 || (principals && multi.length)) return { ok: false, reason: "many" };
  const must: number[] = principal ? [principal.carbon] : multi.length ? [multi[0].a, multi[0].b] : [];

  /* ---- every chain of carbons, in both directions ---- */
  const cnb = (i: number) => nb[i].filter((j) => el(j) === "C");
  const paths: number[][] = [];
  const walk = (path: number[]) => {
    paths.push(path.slice());
    const last = path[path.length - 1];
    for (const j of cnb(last)) {
      if (path.includes(j)) continue;
      path.push(j);
      walk(path);
      path.pop();
    }
  };
  for (const c of carbons) walk([c]);

  interface Side {
    locant: number;
    key: string; // C1, C2, C3, Cl, Br, F, or "?" for a side chain this namer does not cover
  }
  const sidesOf = (path: number[]): Side[] => {
    const inPath = new Set(path);
    const out: Side[] = [];
    path.forEach((c, k) => {
      for (const x of halogenOn.get(c) ?? []) out.push({ locant: k + 1, key: x });
      for (const j of cnb(c)) {
        if (inPath.has(j)) continue;
        // a side chain: follow it; it must be a plain unbranched run of carbons
        let len = 0;
        let ok = true;
        let prev = c;
        let cur = j;
        for (;;) {
          len++;
          if (nb[cur].some((x) => el(x) !== "C") || mol.bonds.some((bd) => (bd.a === cur || bd.b === cur) && bd.order > 1)) ok = false;
          const next = cnb(cur).filter((x) => x !== prev);
          if (next.length > 1) ok = false;
          if (next.length !== 1) break;
          prev = cur;
          cur = next[0];
        }
        out.push({ locant: k + 1, key: ok && len <= 3 ? `C${len}` : "?" });
      }
    });
    return out;
  };

  let best: { path: number[]; score: number[]; sides: Side[] } | null = null;
  for (const path of paths) {
    if (!must.every((c) => path.includes(c))) continue;
    if (principal && (principal.kind === "acid" || principal.kind === "aldehyde") && path[0] !== principal.carbon) continue;
    const sides = sidesOf(path);
    const pLoc = principal ? path.indexOf(principal.carbon) + 1 : 0;
    const mLoc = multi.length ? Math.min(path.indexOf(multi[0].a), path.indexOf(multi[0].b)) + 1 : 0;
    // lowest numbers for all side groups together, then for the one named first in the alphabet
    const byName = [...sides].sort((p, q) => (PREFIX_EN[p.key] ?? "~").localeCompare(PREFIX_EN[q.key] ?? "~") || p.locant - q.locant);
    const score = [-path.length, -sides.length, pLoc, mLoc, ...sides.map((s) => s.locant).sort((p, q) => p - q), ...byName.map((s) => s.locant)];
    if (!best || cmp(score, best.score) < 0) best = { path, score, sides };
  }
  if (!best) return { ok: false, reason: "other" };
  const { path, sides } = best;
  if (path.length > 10) return { ok: false, reason: "long" };
  if (sides.some((s) => s.key === "?")) return { ok: false, reason: "branch" };

  /* ---- put the name together ---- */
  const len = path.length;
  const stem = STEM[len - 1];
  const kind: NameKind = principal ? principal.kind : multi.length ? (multi[0].order === 2 ? "alkene" : "alkyne") : halogenOn.size ? "haloalkane" : "alkane";
  const pLoc = principal ? path.indexOf(principal.carbon) + 1 : 0;
  const mLoc = multi.length ? Math.min(path.indexOf(multi[0].a), path.indexOf(multi[0].b)) + 1 : 0;

  let parentEn: string;
  let parentDe: string;
  switch (kind) {
    case "alkene":
      parentEn = len <= 3 ? `${stem}ene` : `${stem}-${mLoc}-ene`;
      parentDe = len <= 3 ? `${stem}en` : `${stem}-${mLoc}-en`;
      break;
    case "alkyne":
      parentEn = len <= 3 ? `${stem}yne` : `${stem}-${mLoc}-yne`;
      parentDe = len <= 3 ? `${stem}in` : `${stem}-${mLoc}-in`;
      break;
    case "alcohol":
      parentEn = parentDe = len <= 2 ? `${stem}anol` : `${stem}an-${pLoc}-ol`;
      break;
    case "aldehyde":
      parentEn = parentDe = `${stem}anal`;
      break;
    case "ketone":
      parentEn = len <= 4 ? `${stem}anone` : `${stem}an-${pLoc}-one`;
      parentDe = len <= 4 ? `${stem}anon` : `${stem}an-${pLoc}-on`;
      break;
    case "acid":
      parentEn = `${stem}anoic acid`;
      parentDe = `${stem}ansäure`;
      break;
    case "amine":
      parentEn = len <= 2 ? `${stem}anamine` : `${stem}an-${pLoc}-amine`;
      parentDe = len <= 2 ? `${stem}anamin` : `${stem}an-${pLoc}-amin`;
      break;
    default:
      parentEn = `${stem}ane`;
      parentDe = `${stem}an`;
  }

  const keys = [...new Set(sides.map((s) => s.key))].sort((p, q) => PREFIX_EN[p].localeCompare(PREFIX_EN[q]));
  // No locant where none is needed: on one carbon, or one side group on a two-carbon chain. With an OH or NH₂ on
  // that chain the two carbons differ (1-chloroethanol is not 2-chloroethanol), so the locant stays.
  const bare = len === 1 || (len === 2 && sides.length === 1 && kind !== "alcohol" && kind !== "amine");
  // more equal side groups than this namer has a multiplying prefix for: decline rather than drop the prefix
  if (keys.some((k) => sides.filter((s) => s.key === k).length >= MULT.length)) return { ok: false, reason: "many" };
  const part = (dict: Record<string, string>) =>
    keys
      .map((k) => {
        const locs = sides.filter((s) => s.key === k).map((s) => s.locant).sort((p, q) => p - q);
        return `${bare ? "" : `${locs.join(",")}-`}${MULT[locs.length] ?? ""}${dict[k]}`;
      })
      .join(bare ? "" : "-");
  let en = part(PREFIX_EN) + parentEn;
  let de = part(PREFIX_DE) + parentDe;

  if (kind === "alkene" && multi[0].stereo && h[multi[0].a] === 1 && h[multi[0].b] === 1) {
    const word = multi[0].stereo.cis ? "cis" : "trans";
    en = `${word}-${en}`;
    de = `${word}-${de}`;
    return { ok: true, en, de: de.replace(/^(cis|trans)-(\d[\d,]*-)?(.)/, (_, w, l, c) => `${w}-${l ?? ""}${c.toUpperCase()}`), kind, chain: path };
  }
  return { ok: true, en, de: de.replace(/^([\d,]*-)?(.*)$/, (_, l, rest) => `${l ?? ""}${cap(rest)}`), kind, chain: path };
}
