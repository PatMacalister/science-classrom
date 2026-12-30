"use client";

import { useEffect, useState, type KeyboardEvent, type PointerEvent, type ReactNode } from "react";
import { useLang } from "@/carbon/lib/i18n";
import { useTl } from "@/carbon/components/controls";
import { ELEMENT_COLOR, fitBond, letterSize, useWidth } from "@/carbon/components/Mol";
import { depict, type DrawMode } from "@/carbon/lib/chem/layout";
import { EL_NAME, bondBetween, clone, components, formula, hydrogens, molarMass, parse, valenceOf, without, type El, type Mol } from "@/carbon/lib/chem/mol";
import { canonical } from "@/carbon/lib/chem/canon";
import { LIBRARY } from "@/carbon/lib/chem/library";
import { groupIds, type GroupId } from "@/carbon/lib/chem/detect";
import { nameOf } from "@/carbon/lib/chem/name";
import { apply, rotation, type Model3 } from "@/carbon/lib/chem/shape3d";

/**
 * Shared pieces of Carbon's labs. Every picture is SVG drawn in real pixels
 * (letters keep their size on a phone), every action is a button or a
 * slider, and nothing has to be dragged: a tap selects, a button acts.
 */

/* ---------- numbers ---------- */

/** A number with a fixed count of decimals; German notation is applied where the string is shown. */
export const num = (v: number, digits = 1) => v.toFixed(digits);

/** Unicode minus for negative numbers. */
export const signed = (v: number, digits = 0) => (v < 0 ? `−${Math.abs(v).toFixed(digits)}` : v.toFixed(digits));

/* ---------- a sentence the lab says about its state ---------- */

export function Say({ tone, children }: { tone?: "good" | "warn"; children: ReactNode }) {
  return (
    <p className={`cb-say${tone ? ` ${tone}` : ""}`} role="status" aria-live="polite">
      {children}
    </p>
  );
}

/** The small print: where a lab simplifies. */
export function Note({ children }: { children: ReactNode }) {
  return <p className="cb-note">{children}</p>;
}

/* ---------- names of the functional groups ---------- */

export const GROUP_LABEL: Record<GroupId, string> = {
  alkene: "C=C double bond",
  alkyne: "C≡C triple bond",
  arene: "benzene ring",
  haloalkane: "halogen on carbon",
  alcohol: "alcohol",
  phenol: "phenol",
  ether: "ether",
  acetal: "hemiacetal or acetal",
  aldehyde: "aldehyde",
  ketone: "ketone",
  acid: "carboxylic acid",
  carboxylate: "carboxylate ion",
  ester: "ester",
  acylhalide: "acid halide",
  amide: "amide",
  amine: "amine",
  ammonium: "ammonium ion",
  nitrile: "nitrile",
  thiol: "thiol",
  sulfide: "sulfide",
};

/** The groups of a molecule as one translated phrase ("alcohol · ester"), or "none". */
export function useGroupText(): (mol: Mol) => string {
  const tl = useTl();
  return (mol) => {
    const ids = groupIds(mol);
    if (ids.length) return ids.map((g) => tl(GROUP_LABEL[g])).join(" · ");
    return mol.atoms.every((a) => a.el === "C") ? tl("none: a plain hydrocarbon chain") : tl("none of the groups this course covers");
  };
}

/** Names for molecules the namer declines: the library, and a few esters used in the labs. */
const EXTRA_NAMES: Array<{ smiles: string; en: string; de: string }> = [
  { smiles: "COC=O", en: "methyl methanoate", de: "Methylmethanoat" },
  { smiles: "COC(=O)CC", en: "methyl propanoate", de: "Methylpropanoat" },
  { smiles: "CC(=O)OC", en: "methyl ethanoate", de: "Methylethanoat" },
];
const BY_CANON = new Map<string, { en: string; de: string }>();
for (const e of [...LIBRARY, ...EXTRA_NAMES]) {
  try {
    const key = canonical(parse(e.smiles));
    if (!BY_CANON.has(key)) BY_CANON.set(key, { en: e.en, de: e.de });
  } catch {
    // an entry the parser does not take is simply not offered as a name
  }
}
const knownName = (mol: Mol) => BY_CANON.get(canonical(mol));

/** The systematic name in the reader's language, or a dash where the namer declines. */
export function useNameText(): (mol: Mol) => string {
  const { lang } = useLang();
  const tl = useTl();
  return (mol) => {
    const n = nameOf(mol);
    if (n.ok) return lang === "de" ? n.de : n.en;
    const known = knownName(mol);
    if (known) return (lang === "de" ? known.de : known.en).split(" (")[0];
    const ids = groupIds(mol);
    return ids.length === 1 && ids[0] === "ether" ? tl("an ether (this namer stops before ethers)") : tl("outside what this namer covers");
  };
}

/* ---------- a structure drawn to fit, with atoms that can be picked ---------- */

/** Smallest tap target of an atom, in pixels. */
const MIN_TAP = 40;

const ELEMENT_WORD: Record<string, string> = { C: "carbon", N: "nitrogen", O: "oxygen", S: "sulfur", F: "fluorine", Cl: "chlorine", Br: "bromine" };

export function PickMol({
  mol,
  mode = "skeletal",
  bond = 44,
  least = 30,
  selected = [],
  marked = [],
  onPick,
  label,
  dots = true,
  tags,
}: {
  mol: Mol;
  /** A short mark written beside an atom (δ+, δ−). */
  tags?: Record<number, string>;
  mode?: DrawMode;
  bond?: number;
  least?: number;
  selected?: number[];
  /** Atoms shaded to point something out (a group, a stereocentre). */
  marked?: number[];
  onPick?: (atom: number) => void;
  label: string;
  /** Show a dot on every unlabelled carbon so that it can be tapped. */
  dots?: boolean;
}) {
  const tl = useTl();
  const [ref, width] = useWidth<HTMLDivElement>();
  const d = depict(mol, mode);
  const pad = 0.55;
  const w = d.box.x1 - d.box.x0 + 2 * pad;
  const h = Math.max(d.box.y1 - d.box.y0 + 2 * pad, 2.2);
  // Atoms that can be tapped keep a target of at least 40 px: a drawing too wide for that scrolls inside its box.
  const px = fitBond(bond, w, width, onPick ? Math.max(least, MIN_TAP) : least);
  const fs = letterSize(px) / px;
  const last = selected.length ? selected[selected.length - 1] : -1;
  const lastX = last >= 0 && last < d.x.length ? (d.x[last] - d.box.x0 + pad) * px : -1;
  useEffect(() => {
    // keep the atom picked last in view when the drawing is wider than its box
    const el = ref.current;
    if (!el || lastX < 0 || el.scrollWidth <= el.clientWidth) return;
    if (lastX < el.scrollLeft + 30 || lastX > el.scrollLeft + el.clientWidth - 30) el.scrollLeft = Math.max(0, lastX - el.clientWidth / 2);
  }, [ref, lastX, width]);
  const labelled = new Set(d.labels.map((l) => l.atom));
  const hs = hydrogens(mol);
  const sel = new Set(selected);
  const mk = new Set(marked);
  const cy = (d.box.y0 + d.box.y1) / 2;
  const key = (i: number) => (e: KeyboardEvent) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      onPick?.(i);
    }
  };
  if (!mol.atoms.length) return <div className="cb-molbox cb-empty" ref={ref} />;
  return (
    <div className="cb-molbox" ref={ref}>
      <svg className="cb-mol" role="group" aria-label={label} viewBox={`${d.box.x0 - pad} ${cy - h / 2} ${w} ${h}`} width={Math.round(w * px)} height={Math.round(h * px)}>
        {mol.bonds.map((bd, k) =>
          mk.has(bd.a) && mk.has(bd.b) ? <line key={`m${k}`} x1={d.x[bd.a]} y1={d.y[bd.a]} x2={d.x[bd.b]} y2={d.y[bd.b]} stroke="var(--accent)" strokeOpacity={0.28} strokeWidth={0.5} strokeLinecap="round" /> : null,
        )}
        {mol.atoms.map((_, i) => (mk.has(i) ? <circle key={`k${i}`} cx={d.x[i]} cy={d.y[i]} r={0.34} fill="var(--accent)" fillOpacity={0.28} /> : null))}
        {d.lines.map((l, k) => (
          <line key={k} x1={l.x1} y1={l.y1} x2={l.x2} y2={l.y2} stroke="var(--text)" strokeWidth={1.7 / px} strokeLinecap="round" />
        ))}
        {dots ? mol.atoms.map((_, i) => (labelled.has(i) ? null : <circle key={`d${i}`} cx={d.x[i]} cy={d.y[i]} r={3 / px} fill="var(--muted)" />)) : null}
        {/* the ring of a picked atom lies under the letters, which cut a gap into it where they cross */}
        {mol.atoms.map((a, i) =>
          sel.has(i) ? <circle key={`s${i}`} cx={d.x[i]} cy={d.y[i]} r={0.36} fill="none" stroke="var(--accent)" strokeWidth={2.4 / px} /> : null,
        )}
        {d.labels.map((l, k) => (
          <text key={`t${k}`} stroke={sel.has(l.atom) ? "var(--bg2)" : undefined} strokeWidth={sel.has(l.atom) ? 4 / px : undefined} paintOrder="stroke" x={l.anchor === "middle" ? l.x : d.x[l.atom] + (l.x - d.x[l.atom]) * (fs / 0.5)} y={l.y} fontSize={fs} textAnchor={l.anchor} dominantBaseline="central" fill={ELEMENT_COLOR[l.el] ?? "var(--text)"} fontFamily="'Segoe UI', system-ui, sans-serif">
            {l.text}
          </text>
        ))}
        {tags
          ? Object.entries(tags).map(([i, text]) => (
              <text key={`g${i}`} x={d.x[Number(i)] + 0.3} y={d.y[Number(i)] - 0.42} fontSize={fs * 0.9} textAnchor="middle" dominantBaseline="central" fill={text.includes("+") ? "#fbbf24" : "#4cc9f0"} fontFamily="'Segoe UI', system-ui, sans-serif">
                {text}
              </text>
            ))
          : null}
        {onPick
          ? mol.atoms.map((a, i) => (
              <circle
                key={`h${i}`}
                className="cb-hit"
                cx={d.x[i]}
                cy={d.y[i]}
                r={Math.max(0.52, MIN_TAP / 2 / px)}
                fill="transparent"
                role="button"
                tabIndex={0}
                aria-pressed={sel.has(i)}
                aria-label={`${tl(ELEMENT_WORD[a.el])} ${i + 1}: ${hs[i]} H`}
                onClick={() => onPick(i)}
                onKeyDown={key(i)}
              />
            ))
          : null}
      </svg>
    </div>
  );
}

/* ---------- the sketcher: grow a molecule atom by atom ---------- */

const SKETCH_ELEMENTS: El[] = ["C", "O", "N", "Cl", "Br", "F", "S"];
export const MAX_ATOMS = 24;

export interface SketchState {
  mol: Mol;
  /** Up to two picked atoms; the last one is where a new atom is attached. */
  picked: number[];
  past: Mol[];
  /** What the last action did or why it was refused (an English key for the dictionary). */
  said: string;
  refused: boolean;
}

export const emptySketch = (mol: Mol = { atoms: [], bonds: [] }): SketchState => ({ mol, picked: mol.atoms.length ? [mol.atoms.length - 1] : [], past: [], said: "", refused: false });

function refuse(s: SketchState, said: string): SketchState {
  return { ...s, said, refused: true };
}
function commit(s: SketchState, mol: Mol, picked: number[], said: string): SketchState {
  return { mol, picked, past: [...s.past.slice(-30), s.mol], said, refused: false };
}

/** Attach a new atom to the picked one (or start the molecule with it). */
export function sketchAdd(s: SketchState, el: El): SketchState {
  if (!s.mol.atoms.length) return commit(s, { atoms: [{ el }], bonds: [] }, [0], "First atom placed. Its free bonds are filled with hydrogen.");
  if (s.mol.atoms.length >= MAX_ATOMS) return refuse(s, "That is the largest molecule this sketcher takes.");
  const at = s.picked[s.picked.length - 1];
  if (at === undefined) return refuse(s, "Pick the atom the new one should be attached to.");
  if (hydrogens(s.mol)[at] < 1) return refuse(s, "No free bond there: every bond of that atom is in use.");
  const mol = clone(s.mol);
  mol.atoms.push({ el });
  mol.bonds.push({ a: at, b: mol.atoms.length - 1, order: 1 });
  return commit(s, mol, [mol.atoms.length - 1], "Atom attached. One hydrogen made way for it.");
}

/** Swap the element of the picked atom. */
export function sketchChange(s: SketchState, el: El): SketchState {
  const at = s.picked[s.picked.length - 1];
  if (at === undefined) return refuse(s, "Pick the atom to change.");
  const used = valenceOf(s.mol.atoms[at]) - hydrogens(s.mol)[at];
  if (valenceOf({ el }) < used) return refuse(s, "That element makes fewer bonds than this atom already has.");
  const mol = clone(s.mol);
  mol.atoms[at] = { el };
  return commit(s, mol, [at], "Element changed. The hydrogens were recounted.");
}

/** Set the order of the bond between the two picked atoms, or join them to close a ring. */
export function sketchBond(s: SketchState, order: 1 | 2 | 3): SketchState {
  if (s.picked.length < 2) return refuse(s, "Pick two atoms first: tap one, then the other.");
  const [i, j] = s.picked;
  const hs = hydrogens(s.mol);
  const bd = bondBetween(s.mol, i, j);
  const had = bd ? bd.order : 0;
  if (had === order) return refuse(s, "That is the bond already there.");
  if (hs[i] + had < order || hs[j] + had < order) return refuse(s, "Not enough free bonds: one of the two atoms would exceed its valence.");
  const mol = clone(s.mol);
  if (bd) {
    const k = s.mol.bonds.indexOf(bd);
    mol.bonds[k] = { a: bd.a, b: bd.b, order };
  } else mol.bonds.push({ a: i, b: j, order });
  for (const q of mol.bonds) if (q.stereo && (q.a === i || q.b === i || q.a === j || q.b === j)) delete q.stereo;
  return commit(s, mol, [i, j], bd ? "Bond changed. The hydrogens were recounted." : "Ring closed. Each of the two atoms gave up one hydrogen.");
}

/** Remove the picked atoms, unless that would leave the molecule in pieces. */
export function sketchDelete(s: SketchState): SketchState {
  if (!s.picked.length) return refuse(s, "Pick the atom to remove.");
  const mol = without(s.mol, s.picked);
  if (components(mol) > 1) return refuse(s, "Removing that atom would split the molecule in two. Remove from an end.");
  return commit(s, mol, mol.atoms.length ? [mol.atoms.length - 1] : [], "Atom removed.");
}

export function sketchUndo(s: SketchState): SketchState {
  if (!s.past.length) return s;
  const mol = s.past[s.past.length - 1];
  return { mol, picked: mol.atoms.length ? [mol.atoms.length - 1] : [], past: s.past.slice(0, -1), said: "Last step undone.", refused: false };
}

export function sketchPick(s: SketchState, atom: number): SketchState {
  const picked = s.picked.includes(atom) ? s.picked.filter((p) => p !== atom) : [...s.picked, atom].slice(-2);
  return { ...s, picked, said: "", refused: false };
}

export function Sketcher({
  state,
  onChange,
  elements = SKETCH_ELEMENTS,
  label = "The molecule you are drawing. Tap an atom to pick it.",
}: {
  state: SketchState;
  onChange: (s: SketchState) => void;
  elements?: El[];
  label?: string;
}) {
  const tl = useTl();
  const [tool, setTool] = useState<"add" | "change">("add");
  const [mode, setMode] = useState<DrawMode>("skeletal");
  const two = state.picked.length === 2;
  const bonded = two ? bondBetween(state.mol, state.picked[0], state.picked[1]) : undefined;
  return (
    <div className="cb-sketch">
      <PickMol mol={state.mol} mode={mode} selected={state.picked} onPick={(i) => onChange(sketchPick(state, i))} label={tl(label)} />
      {!state.mol.atoms.length ? <p className="cb-note">{tl("Empty. Start with a carbon: press C.")}</p> : null}
      <div className="cb-tools">
        <div className="cb-toolrow">
          <span className="cb-toollabel">{tl(tool === "add" ? "Attach to the picked atom" : "Change the picked atom to")}</span>
          <div className="seg">
            {elements.map((el) => (
              <button key={el} type="button" className="seg-btn cb-el" aria-label={tl(EL_NAME[el])} onClick={() => onChange(tool === "add" ? sketchAdd(state, el) : sketchChange(state, el))}>
                {el}
              </button>
            ))}
          </div>
        </div>
        <div className="cb-toolrow">
          <span className="cb-toollabel">{tl("Bond between two picked atoms")}</span>
          <div className="seg">
            {([1, 2, 3] as const).map((o) => (
              <button key={o} type="button" className={`seg-btn${bonded?.order === o ? " active" : ""}`} aria-pressed={bonded?.order === o} disabled={!two} onClick={() => onChange(sketchBond(state, o))}>
                {tl(o === 1 ? "single" : o === 2 ? "double" : "triple")}
              </button>
            ))}
          </div>
        </div>
        <div className="cb-toolrow">
          <span className="cb-toollabel">{tl("Tools")}</span>
          <div className="seg">
            <button type="button" className={`seg-btn${tool === "change" ? " active" : ""}`} aria-pressed={tool === "change"} onClick={() => setTool(tool === "add" ? "change" : "add")}>
              {tl("change element")}
            </button>
            <button type="button" className={`seg-btn${mode === "full" ? " active" : ""}`} aria-pressed={mode === "full"} onClick={() => setMode(mode === "full" ? "skeletal" : "full")}>
              {tl("show every atom")}
            </button>
            <button type="button" className="seg-btn" disabled={!state.picked.length} onClick={() => onChange(sketchDelete(state))}>
              {tl("remove atom")}
            </button>
            <button type="button" className="seg-btn" disabled={!state.past.length} onClick={() => onChange(sketchUndo(state))}>
              {tl("undo")}
            </button>
            <button type="button" className="seg-btn" disabled={!state.mol.atoms.length} onClick={() => onChange(commit(state, { atoms: [], bonds: [] }, [], "Cleared."))}>
              {tl("clear")}
            </button>
          </div>
        </div>
      </div>
      {state.said ? <Say tone={state.refused ? "warn" : undefined}>{tl(state.said)}</Say> : null}
    </div>
  );
}

/** Formula and molar mass as plain strings for a readout. */
export const formulaText = (mol: Mol) => (mol.atoms.length ? formula(mol) : "–");
export const massText = (mol: Mol) => (mol.atoms.length ? `${molarMass(mol).toFixed(2)} g/mol` : "–");

/* ---------- a ball-and-stick model that turns ---------- */

const BALL: Record<string, { r: number; fill: string; ink: string }> = {
  C: { r: 0.38, fill: "#7d8797", ink: "#0c1017" },
  H: { r: 0.25, fill: "#eef2f7", ink: "#0c1017" },
  O: { r: 0.36, fill: "#f26d6d", ink: "#0c1017" },
  N: { r: 0.36, fill: "#4cc9f0", ink: "#0c1017" },
  S: { r: 0.42, fill: "#ffd166", ink: "#0c1017" },
  F: { r: 0.33, fill: "#86efac", ink: "#0c1017" },
  Cl: { r: 0.42, fill: "#4ade80", ink: "#0c1017" },
  Br: { r: 0.45, fill: "#e0915a", ink: "#0c1017" },
};

export interface Turn {
  yaw: number;
  pitch: number;
}

/**
 * How clearly a view shows every atom: the smallest distance, in ångström, by which the centre of an atom
 * clears the rim of any ball in front of it. Below zero a letter is hidden behind another atom.
 */
function clearance(m: Model3, t: Turn): number {
  const rot = rotation(t.yaw, t.pitch);
  const v = m.atoms.map((a) => apply(rot, a.p));
  let least = Infinity;
  for (let i = 0; i < v.length; i++)
    for (let j = 0; j < v.length; j++) {
      if (i === j || v[j][2] <= v[i][2]) continue;
      least = Math.min(least, Math.hypot(v[i][0] - v[j][0], v[i][1] - v[j][1]) - (BALL[m.atoms[j].el] ?? BALL.C).r);
    }
  return least;
}

/** A starting view near `start` in which no atom hides the letter of another (or the best there is). */
export function clearTurn(m: Model3, start: Turn = { yaw: 0.6, pitch: 0.35 }): Turn {
  let best = start;
  let bestC = clearance(m, start);
  if (bestC >= 0.3) return start;
  for (const dp of [0, 0.15, -0.15, 0.3, -0.3, 0.45, -0.45])
    for (const dy of [0, 0.15, -0.15, 0.3, -0.3, 0.45, -0.45, 0.6, -0.6, 0.75, -0.75, 0.9, -0.9]) {
      const t = { yaw: start.yaw + dy, pitch: start.pitch + dp };
      const c = clearance(m, t);
      if (c >= 0.3) return t;
      if (c > bestC) {
        bestC = c;
        best = t;
      }
    }
  return best;
}

/** Radius of the model about its centre, in ångström, plus a margin for the balls. */
function reach(m: Model3): { c: [number, number, number]; r: number } {
  const c: [number, number, number] = [0, 0, 0];
  for (const a of m.atoms) for (let k = 0; k < 3; k++) c[k] += a.p[k] / m.atoms.length;
  let r = 0;
  for (const a of m.atoms) r = Math.max(r, Math.hypot(a.p[0] - c[0], a.p[1] - c[1], a.p[2] - c[2]));
  return { c, r: r + 0.6 };
}

export function Ball3D({
  model,
  turn,
  onTurn,
  label,
  height = 260,
  letters = true,
  marked = [],
  ghost,
}: {
  model: Model3;
  turn: Turn;
  onTurn?: (t: Turn) => void;
  label: string;
  height?: number;
  letters?: boolean;
  /** Heavy atoms to ring (a stereocentre). */
  marked?: number[];
  /** A second model drawn faintly in the same view, already in the same frame. */
  ghost?: Model3;
}) {
  const [ref, width] = useWidth<HTMLDivElement>();
  const [grab, setGrab] = useState<{ x: number; yaw: number } | null>(null);
  const w = width || 320;
  const { c, r } = reach(model);
  const scale = Math.min(w, height) / (2 * r);
  const rot = rotation(turn.yaw, turn.pitch);
  const place = (m: Model3) =>
    m.atoms.map((a) => {
      const v = apply(rot, [a.p[0] - c[0], a.p[1] - c[1], a.p[2] - c[2]]);
      return { x: w / 2 + v[0] * scale, y: height / 2 - v[1] * scale, z: v[2] };
    });
  const pts = place(model);
  const items: Array<{ z: number; node: ReactNode }> = [];
  model.bonds.forEach((bd, k) => {
    const p = pts[bd.a];
    const q = pts[bd.b];
    const dx = q.x - p.x;
    const dy = q.y - p.y;
    const len = Math.hypot(dx, dy) || 1;
    const nx = (-dy / len) * 3.4;
    const ny = (dx / len) * 3.4;
    const offs = bd.order === 1 ? [0] : bd.order === 2 ? [-1, 1] : [-1.7, 0, 1.7];
    // The stick is drawn over the atom behind it, so it starts at that atom's rim and never crosses its letter.
    const rim = (i: number, z: number) => Math.min(len * 0.45, (BALL[model.atoms[i].el] ?? BALL.C).r * scale * (1 + z * 0.035) + 2) / len;
    const ta = p.z <= q.z ? rim(bd.a, p.z) : 0;
    const tb = q.z < p.z ? rim(bd.b, q.z) : 0;
    const ax = p.x + dx * ta;
    const ay = p.y + dy * ta;
    const bx = q.x - dx * tb;
    const by = q.y - dy * tb;
    items.push({
      z: (p.z + q.z) / 2,
      node: (
        <g key={`b${k}`}>
          {offs.map((o, n) => (
            <line key={n} x1={ax + nx * o} y1={ay + ny * o} x2={bx + nx * o} y2={by + ny * o} stroke="#b9c3d1" strokeWidth={bd.order === 1 ? 5 : 3.2} strokeLinecap="round" />
          ))}
        </g>
      ),
    });
  });
  const mk = new Set(marked);
  const radius = (i: number) => (BALL[model.atoms[i].el] ?? BALL.C).r * scale * (1 + pts[i].z * 0.035);
  // A heavy atom whose letter sits behind another ball gets a small badge at the rim of that ball, drawn on top.
  const badges: ReactNode[] = [];
  model.atoms.forEach((a, i) => {
    const b = BALL[a.el] ?? BALL.C;
    const p = pts[i];
    const rr = radius(i);
    let cover = -1;
    if (letters && a.el !== "H")
      model.atoms.forEach((_, j) => {
        if (j !== i && pts[j].z > p.z && Math.hypot(pts[j].x - p.x, pts[j].y - p.y) < radius(j) + 5 && (cover < 0 || pts[j].z > pts[cover].z)) cover = j;
      });
    if (cover >= 0) {
      const q = pts[cover];
      const d = Math.hypot(p.x - q.x, p.y - q.y);
      const ux = d > 1 ? (p.x - q.x) / d : -0.7071;
      const uy = d > 1 ? (p.y - q.y) / d : -0.7071;
      const bx = q.x + ux * (radius(cover) + 10);
      const by = q.y + uy * (radius(cover) + 10);
      badges.push(
        <g key={`l${i}`}>
          <circle cx={bx} cy={by} r={10} fill={b.fill} stroke="#0c1017" strokeWidth={1.5} />
          <text x={bx} y={by} fontSize={12.5} textAnchor="middle" dominantBaseline="central" fill={b.ink} fontWeight={700} fontFamily="'Segoe UI', system-ui, sans-serif">
            {a.el}
          </text>
        </g>,
      );
    }
    items.push({
      z: p.z,
      node: (
        <g key={`a${i}`}>
          <circle cx={p.x} cy={p.y} r={rr} fill={b.fill} stroke="#0c1017" strokeWidth={1} />
          {a.el !== "H" && mk.has(a.heavy) ? <circle cx={p.x} cy={p.y} r={rr + 4} fill="none" stroke="var(--accent)" strokeWidth={2.5} /> : null}
          {letters && rr >= 9 && cover < 0 ? (
            <text x={p.x} y={p.y} fontSize={Math.max(12, Math.min(15, rr))} textAnchor="middle" dominantBaseline="central" fill={b.ink} fontWeight={600} fontFamily="'Segoe UI', system-ui, sans-serif">
              {a.el}
            </text>
          ) : null}
        </g>
      ),
    });
  });
  items.sort((p, q) => p.z - q.z);
  const gp = ghost ? place(ghost) : [];
  const down = (e: PointerEvent<SVGSVGElement>) => {
    if (!onTurn) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    setGrab({ x: e.clientX, yaw: turn.yaw });
  };
  const move = (e: PointerEvent<SVGSVGElement>) => {
    if (grab && onTurn) onTurn({ yaw: grab.yaw + (e.clientX - grab.x) * 0.012, pitch: turn.pitch });
  };
  const keys = (e: KeyboardEvent<SVGSVGElement>) => {
    if (!onTurn) return;
    const step = 0.12;
    if (e.key === "ArrowLeft") onTurn({ yaw: turn.yaw - step, pitch: turn.pitch });
    else if (e.key === "ArrowRight") onTurn({ yaw: turn.yaw + step, pitch: turn.pitch });
    else if (e.key === "ArrowUp") onTurn({ yaw: turn.yaw, pitch: Math.max(-1.5, turn.pitch - step) });
    else if (e.key === "ArrowDown") onTurn({ yaw: turn.yaw, pitch: Math.min(1.5, turn.pitch + step) });
    else return;
    e.preventDefault();
  };
  return (
    <div className="cb-ballbox" ref={ref}>
      <svg
        className="cb-ball"
        role="img"
        aria-label={label}
        tabIndex={onTurn ? 0 : undefined}
        width={w}
        height={height}
        viewBox={`0 0 ${w} ${height}`}
        onPointerDown={down}
        onPointerMove={move}
        onPointerUp={() => setGrab(null)}
        onPointerCancel={() => setGrab(null)}
        onKeyDown={keys}
      >
        {ghost
          ? ghost.bonds.map((bd, k) => <line key={`g${k}`} x1={gp[bd.a].x} y1={gp[bd.a].y} x2={gp[bd.b].x} y2={gp[bd.b].y} stroke="var(--accent)" strokeOpacity={0.55} strokeWidth={3} strokeDasharray="5 4" strokeLinecap="round" />)
          : null}
        {items.map((it) => it.node)}
        {badges}
        {ghost
          ? ghost.atoms.map((a, i) => <circle key={`ga${i}`} cx={gp[i].x} cy={gp[i].y} r={(BALL[a.el] ?? BALL.C).r * scale * 0.55} fill="none" stroke={(BALL[a.el] ?? BALL.C).fill} strokeWidth={2.2} strokeDasharray="3 3" />)
          : null}
      </svg>
    </div>
  );
}

/* ---------- a small chart in real pixels ---------- */

export interface Axis {
  min: number;
  max: number;
  ticks: number[];
  title: string;
  fmt?: (v: number) => string;
}

export interface Plot {
  px: (x: number) => number;
  py: (y: number) => number;
  w: number;
  h: number;
  left: number;
  right: number;
  top: number;
  bottom: number;
}

export function Chart({ label, x, y, height = 260, children }: { label: string; x: Axis; y: Axis; height?: number; children: (p: Plot) => ReactNode }) {
  const tl = useTl();
  const [ref, width] = useWidth<HTMLDivElement>();
  const w = width || 320;
  const left = 46;
  const right = w - 14;
  const top = 30;
  const bottom = height - 44;
  const px = (v: number) => left + ((v - x.min) / (x.max - x.min)) * (right - left);
  const py = (v: number) => bottom - ((v - y.min) / (y.max - y.min)) * (bottom - top);
  const fx = x.fmt ?? ((v: number) => String(v));
  const fy = y.fmt ?? ((v: number) => String(v));
  const everyOther = w < 420 && x.ticks.length > 7;
  return (
    <div className="cb-chartbox" ref={ref}>
      <svg className="cb-chart" role="img" aria-label={tl(label)} width={w} height={height} viewBox={`0 0 ${w} ${height}`} fontFamily="'Segoe UI', system-ui, sans-serif" fontSize={12.5}>
        {y.ticks.map((t) => (
          <g key={`y${t}`}>
            <line x1={left} x2={right} y1={py(t)} y2={py(t)} stroke="var(--line)" strokeWidth={1} />
            <text x={left - 6} y={py(t)} textAnchor="end" dominantBaseline="central" fill="var(--muted)">
              {tl(fy(t))}
            </text>
          </g>
        ))}
        {x.ticks.map((t, k) =>
          everyOther && k % 2 ? null : (
            <g key={`x${t}`}>
              <line x1={px(t)} x2={px(t)} y1={bottom} y2={bottom + 4} stroke="var(--muted)" strokeWidth={1} />
              <text x={px(t)} y={bottom + 14} textAnchor="middle" dominantBaseline="central" fill="var(--muted)">
                {tl(fx(t))}
              </text>
            </g>
          ),
        )}
        <line x1={left} x2={right} y1={bottom} y2={bottom} stroke="var(--muted)" strokeWidth={1} />
        <line x1={left} x2={left} y1={top} y2={bottom} stroke="var(--muted)" strokeWidth={1} />
        <text x={4} y={12} fill="var(--text)" dominantBaseline="central">
          {tl(y.title)}
        </text>
        <text x={right} y={height - 10} textAnchor="end" fill="var(--text)" dominantBaseline="central">
          {tl(x.title)}
        </text>
        {children({ px, py, w, h: height, left, right, top, bottom })}
      </svg>
    </div>
  );
}

/** A row of chart legend entries, in the DOM so that it wraps on a phone. */
export function Legend({ items }: { items: Array<{ color: string; text: string; dashed?: boolean }> }) {
  const tl = useTl();
  return (
    <ul className="cb-legend">
      {items.map((it) => (
        <li key={it.text}>
          <span className="cb-swatch" style={{ background: it.dashed ? "transparent" : it.color, borderColor: it.color, borderStyle: it.dashed ? "dashed" : "solid" }} />
          {tl(it.text)}
        </li>
      ))}
    </ul>
  );
}
