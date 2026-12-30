"use client";

import { useState } from "react";
import { Controls, Readout, Readouts, Segmented, Select, Slider, subs, useTl } from "@/carbon/components/controls";
import { useLang } from "@/carbon/lib/i18n";
import Mol from "@/carbon/components/Mol";
import { Ball3D, Chart, Legend, Note, PickMol, Say, Sketcher, clearTurn, emptySketch, formulaText, massText, num, signed, useGroupText, useNameText, type SketchState, type Turn } from "./kit";
import { composition, formula, hybrid, hydrogens, molarMass, neighbours, parse, unsaturation, type Mol as Molecule } from "@/carbon/lib/chem/mol";
import { condensed } from "@/carbon/lib/chem/build";
import { angleAt, build3d } from "@/carbon/lib/chem/shape3d";
import { LIB_BY_ID, mol } from "@/carbon/lib/chem/library";
import { PROPS, SERIES } from "@/carbon/lib/chem/data";

/** The name of a library molecule in the reader's language. */
export function useLibName(): (id: string) => string {
  const { lang } = useLang();
  return (id) => (lang === "de" ? LIB_BY_ID[id].de : LIB_BY_ID[id].en);
}

/* ================================================================== */
/* 0.1  Carbon in three dimensions                                      */
/* ================================================================== */

const SHAPES = ["methane", "ethane", "propane", "ethene", "propene", "ethyne", "propyne", "methanol", "chloromethane", "ethanol"];

const SHAPE_WORD = { sp3: "tetrahedral", sp2: "flat (trigonal)", sp: "straight (linear)" } as const;

export function Build3DLab() {
  const tl = useTl();
  const libName = useLibName();
  const [id, setId] = useState("methane");
  // each molecule opens in a view in which no atom hides the letter of another
  const [turn, setTurn] = useState<Turn>(() => {
    const first = build3d(mol(LIB_BY_ID.methane.smiles));
    return first ? clearTurn(first) : { yaw: 0.6, pitch: 0.35 };
  });
  const [letters, setLetters] = useState("on");
  const m = mol(LIB_BY_ID[id].smiles);
  const model = build3d(m);
  const choose = (next: string) => {
    setId(next);
    const nm = build3d(mol(LIB_BY_ID[next].smiles));
    if (nm) setTurn(clearTurn(nm));
  };
  if (!model) return null;
  // the angle at each carbon, between its first two neighbours in the model
  const carbons = m.atoms.map((a, i) => i).filter((i) => m.atoms[i].el === "C");
  const angles = carbons.map((c) => {
    const at = model.atoms.findIndex((a) => a.el !== "H" && a.heavy === c);
    const around = model.bonds.filter((b) => b.a === at || b.b === at).map((b) => (b.a === at ? b.b : b.a));
    return { c, angle: around.length >= 2 ? angleAt(model, at, around[0], around[1]) : NaN, n: around.length, hyb: hybrid(m, c) };
  });
  const cc = model.bonds.find((b) => model.atoms[b.a].el === "C" && model.atoms[b.b].el === "C");
  const dist = cc ? Math.hypot(...model.atoms[cc.a].p.map((v, k) => v - model.atoms[cc.b].p[k])) * 100 : NaN;
  return (
    <>
      <div className="cb-stage">
        <Ball3D model={model} turn={turn} onTurn={setTurn} letters={letters === "on"} label={`${tl("Ball-and-stick model of")} ${libName(id)}. ${tl("Drag sideways or use the arrow keys to turn it.")}`} />
      </div>
      <Controls>
        <Select label="Molecule" options={SHAPES.map((s) => ({ value: s, label: `${libName(s)} · ${formula(mol(LIB_BY_ID[s].smiles))}` }))} value={id} onChange={choose} />
        <Slider label="Turn" min={-3.14} max={3.14} step={0.02} value={Math.max(-3.14, Math.min(3.14, turn.yaw))} onChange={(v) => setTurn({ ...turn, yaw: v })} fmt={(v) => `${Math.round((v * 180) / Math.PI)}°`} />
        <Slider label="Tilt" min={-1.5} max={1.5} step={0.02} value={turn.pitch} onChange={(v) => setTurn({ ...turn, pitch: v })} fmt={(v) => `${Math.round((v * 180) / Math.PI)}°`} />
        <Segmented label="Letters on the atoms" options={[{ value: "on", label: "on" }, { value: "off", label: "off" }]} value={letters} onChange={setLetters} />
      </Controls>
      <Readouts>
        <Readout label="Formula" value={formula(m)} tone="amber" />
        {angles.map((a, k) => (
          <Readout key={a.c} label={`${tl("Carbon")} ${k + 1}: ${a.n} ${tl("neighbours")}`} value={`${tl(SHAPE_WORD[a.hyb])} · ${num(a.angle, 1)}°`} />
        ))}
        <Readout label="Carbon–carbon distance in this model" value={cc ? `${Math.round(dist)} pm (${tl(cc.order === 1 ? "single bond" : cc.order === 2 ? "double bond" : "triple bond")})` : tl("no carbon–carbon bond")} />
      </Readouts>
      <Note>{tl("Simplified: the model is assembled from ideal angles (109.5°, 120°, 180°) and typical bond lengths. Real molecules deviate by a few degrees and a few picometres, and they vibrate and rotate about their single bonds all the time.")}</Note>
    </>
  );
}

/* ================================================================== */
/* 0.2  Three ways to write one molecule                                */
/* ================================================================== */

const WRITTEN = ["butane", "isobutane", "propene", "ethanol", "propan-2-ol", "propanone", "ethanoic-acid", "isooctane", "cyclohexane", "benzene"];

export function NotationsLab() {
  const tl = useTl();
  const libName = useLibName();
  const [id, setId] = useState("isobutane");
  const [picked, setPicked] = useState<number | null>(null);
  const m = mol(LIB_BY_ID[id].smiles);
  const hs = hydrogens(m);
  const nb = neighbours(m);
  const comp = composition(m);
  const hidden = m.atoms.reduce((s, a, i) => s + (a.el === "C" ? hs[i] : 0), 0);
  const cond = condensed(m);
  const at = picked !== null && picked < m.atoms.length ? picked : null;
  const lines = at === null ? 0 : m.bonds.reduce((s, b) => s + (b.a === at || b.b === at ? b.order : 0), 0);
  return (
    <>
      <Controls>
        <Select label="Molecule" options={WRITTEN.map((s) => ({ value: s, label: libName(s) }))} value={id} onChange={(v) => { setId(v); setPicked(null); }} />
      </Controls>
      <div className="cb-pair">
        <div className="cb-stage">
          <h4>{tl("Full structural formula: every atom, every bond")}</h4>
          <Mol mol={m} mode="full" bond={34} label={`${tl("Full structural formula of")} ${libName(id)}`} />
        </div>
        <div className="cb-stage">
          <h4>{tl("Skeletal formula: tap a corner or an end")}</h4>
          <PickMol mol={m} bond={40} selected={at === null ? [] : [at]} onPick={(i) => setPicked(i === at ? null : i)} label={`${tl("Skeletal formula of")} ${libName(id)}. ${tl("Tap an atom to count its hydrogens.")}`} />
        </div>
      </div>
      <div className="cb-eq">
        {tl("Condensed formula")}: {cond ? subs(cond) : tl("not used for rings")}
      </div>
      {at === null ? (
        <Say>{tl("Tap an atom in the skeletal formula. The lab counts the lines that meet there and works out the hydrogens nobody drew.")}</Say>
      ) : m.atoms[at].el === "C" ? (
        <Say tone="good">
          {tl("Carbon")} {at + 1}: {nb[at].length} {tl("neighbours")}, {lines} {tl("lines (a double line counts twice)")}. 4 − {lines} = {hs[at]} {tl("hydrogens that the skeletal formula leaves out")}.
        </Say>
      ) : (
        <Say>
          {m.atoms[at].el}: {tl("atoms other than carbon are always written out, together with their hydrogens")} ({hs[at]} H).
        </Say>
      )}
      <Readouts>
        <Readout label="Molecular formula" value={formula(m)} tone="amber" />
        <Readout label="Carbon atoms (corners and ends)" value={String(comp.C ?? 0)} />
        <Readout label="Hydrogens in total" value={String(comp.H ?? 0)} />
        <Readout label="Hydrogens the skeletal formula hides" value={String(hidden)} />
        <Readout label="Molar mass" value={`${num(molarMass(m), 2)} g/mol`} />
      </Readouts>
    </>
  );
}

/* ================================================================== */
/* 0.2b  The sketcher                                                   */
/* ================================================================== */

export function SketchLab() {
  const tl = useTl();
  const groupText = useGroupText();
  const nameText = useNameText();
  const [state, setState] = useState<SketchState>(() => emptySketch(parse("CCO")));
  const m = state.mol;
  const comp = m.atoms.length ? composition(m) : {};
  return (
    <>
      <div className="cb-stage">
        <Sketcher state={state} onChange={setState} />
      </div>
      <Readouts>
        <Readout label="Molecular formula" value={formulaText(m)} tone="amber" />
        <Readout label="Molar mass" value={massText(m)} />
        <Readout label="Hydrogens filled in for you" value={String(comp.H ?? 0)} />
        <Readout label="Rings plus double bonds" value={m.atoms.length ? String(unsaturation(m)) : "–"} />
        <Readout label="Systematic name" value={m.atoms.length ? nameText(m) : "–"} />
        <Readout label="Functional groups found" value={m.atoms.length ? groupText(m) : "–"} />
      </Readouts>
      <Note>{tl("The sketcher draws the molecule afresh after every step, so the picture may turn or flip. The molecule is the same: only which atom is bonded to which counts. Bond angles and lengths in the drawing are schematic.")}</Note>
    </>
  );
}

/* ================================================================== */
/* 0.3  The chain grows                                                 */
/* ================================================================== */

type Family = "alkane" | "alkene" | "alkyne";

const FAMILY_COLOR: Record<Family, string> = { alkane: "#d4dce8", alkene: "#fbbf24", alkyne: "#f472b6" };
const GENERAL: Record<Family, string> = { alkane: "CₙH₂ₙ₊₂", alkene: "CₙH₂ₙ", alkyne: "CₙH₂ₙ₋₂" };

function chain(family: Family, n: number): Molecule {
  const head = family === "alkane" ? "C" : family === "alkene" ? "C=C" : "C#C";
  const used = family === "alkane" ? 1 : 2;
  return parse(head + "C".repeat(Math.max(0, n - used)));
}

export function ChainLab() {
  const tl = useTl();
  const libName = useLibName();
  const nameText = useNameText();
  const [family, setFamily] = useState<Family>("alkane");
  const [n, setN] = useState(4);
  const least = family === "alkane" ? 1 : 2;
  const count = Math.max(least, n);
  const m = chain(family, count);
  const id = SERIES[family][count] ?? null;
  const bp = id ? PROPS[id]?.bp : undefined;
  const comp = composition(m);
  const points = (f: Family) => SERIES[f].map((s, k) => ({ k, bp: s ? PROPS[s]?.bp : undefined })).filter((p): p is { k: number; bp: number } => p.bp !== undefined);
  return (
    <>
      <div className="cb-stage">
        <Mol mol={m} bond={34} label={`${tl("Skeletal formula of")} ${id ? libName(id) : nameText(m)}`} />
      </div>
      <Controls>
        <Segmented label="Family" options={[{ value: "alkane", label: "alkane: single bonds only" }, { value: "alkene", label: "alkene: one C=C" }, { value: "alkyne", label: "alkyne: one C≡C" }]} value={family} onChange={(v) => setFamily(v as Family)} />
        <Slider label="Carbon atoms in the chain" min={least} max={10} step={1} value={count} onChange={setN} />
      </Controls>
      <Readouts>
        <Readout label="Name" value={nameText(m)} tone="amber" />
        <Readout label="Formula" value={`${formula(m)}  (${GENERAL[family]})`} />
        <Readout label="Molar mass" value={`${num(molarMass(m), 2)} g/mol`} />
        <Readout label="Hydrogens per carbon" value={num((comp.H ?? 0) / (comp.C ?? 1), 2)} />
        <Readout label="Boiling point (measured)" value={bp === undefined ? tl("not in this table") : `${signed(bp, 1)} °C`} />
        <Readout label="At 20 °C it is" value={bp === undefined ? "–" : bp < 20 ? "a gas" : "a liquid"} tone={bp === undefined ? undefined : bp < 20 ? "warn" : "good"} />
      </Readouts>
      <div className="cb-stage">
        <Chart
          label="Measured boiling points of the straight-chain alkanes, alk-1-enes and alk-1-ynes against the number of carbon atoms, with a line at room temperature"
          x={{ min: 0.5, max: 10.5, ticks: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10], title: "carbon atoms" }}
          y={{ min: -200, max: 200, ticks: [-200, -100, 0, 100, 200], title: "boiling point in °C", fmt: (v) => signed(v) }}
        >
          {(p) => (
            <>
              <line x1={p.left} x2={p.right} y1={p.py(20)} y2={p.py(20)} stroke="var(--good)" strokeWidth={1.5} strokeDasharray="5 4" />
              {(["alkane", "alkene", "alkyne"] as Family[]).map((f) =>
                points(f).map((pt) => (
                  <circle key={`${f}${pt.k}`} cx={p.px(pt.k)} cy={p.py(pt.bp)} r={f === family ? 5 : 3.5} fill={FAMILY_COLOR[f]} fillOpacity={f === family ? 1 : 0.55} stroke="#0c1017" strokeWidth={1} />
                )),
              )}
              {bp !== undefined ? <circle cx={p.px(count)} cy={p.py(bp)} r={9} fill="none" stroke="var(--accent)" strokeWidth={2} /> : null}
            </>
          )}
        </Chart>
        <Legend items={[{ color: FAMILY_COLOR.alkane, text: "alkanes" }, { color: FAMILY_COLOR.alkene, text: "alk-1-enes" }, { color: FAMILY_COLOR.alkyne, text: "alk-1-ynes" }, { color: "var(--good)", text: "room temperature, 20 °C", dashed: true }]} />
      </div>
      <Note>{tl("Every point is a measured boiling point at normal pressure. Ethyne is missing because it turns from solid to gas without melting at normal pressure. No curve is drawn: the trend is yours to see.")}</Note>
    </>
  );
}
