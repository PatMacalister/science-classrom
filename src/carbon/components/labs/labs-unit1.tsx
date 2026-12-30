"use client";

import { useState } from "react";
import { Actions, Controls, Readout, Readouts, Segmented, useTl } from "@/carbon/components/controls";
import { useLang } from "@/carbon/lib/i18n";
import Mol, { useWidth } from "@/carbon/components/Mol";
import { Chart, Note, Say, Sketcher, emptySketch, formulaText, signed, useNameText, type SketchState } from "./kit";
import { formula, parse, type Mol as Molecule } from "@/carbon/lib/chem/mol";
import { canonical } from "@/carbon/lib/chem/canon";
import { alkaneIsomers } from "@/carbon/lib/chem/build";
import { nameOf } from "@/carbon/lib/chem/name";
import { LIBRARY } from "@/carbon/lib/chem/library";
import { BOND_PM, HYDROGENATION, PROPS } from "@/carbon/lib/chem/data";

/** Structure without cis/trans marks, for comparing what a learner built with a target. */
function plain(m: Molecule): Molecule {
  return { atoms: m.atoms, bonds: m.bonds.map((b) => ({ a: b.a, b: b.b, order: b.order })) };
}
const key = (m: Molecule) => canonical(plain(m));

/* ================================================================== */
/* 1.1  Name it, build it                                               */
/* ================================================================== */

const TASKS = ["CC(C)CC", "CC(C)(C)C", "CCC(C)CC", "CC=CC", "CC(C)C=C", "CCC(O)C", "CC(Cl)C", "CCC=O", "CC(=O)CC", "CCCC(O)=O", "CC(C)CO", "CCC(C)C(C)C"];

export function NameTrainerLab() {
  const tl = useTl();
  const { lang } = useLang();
  const [task, setTask] = useState(0);
  const [state, setState] = useState<SketchState>(() => emptySketch(parse("CCC")));
  const [solved, setSolved] = useState<number[]>([]);
  const target = parse(TASKS[task]);
  const tn = nameOf(target);
  const wanted = tn.ok ? (lang === "de" ? tn.de : tn.en) : "";
  const m = state.mol;
  const hit = m.atoms.length > 0 && key(m) === key(target);
  const mine = m.atoms.length ? nameOf(m) : null;
  const done = solved.includes(task) || hit;
  const change = (s: SketchState) => {
    setState(s);
    if (s.mol.atoms.length && key(s.mol) === key(target) && !solved.includes(task)) setSolved([...solved, task]);
  };
  const go = (k: number) => {
    setTask((k + TASKS.length) % TASKS.length);
    setState(emptySketch(parse("CCC")));
  };
  return (
    <>
      <div className="cb-eq">
        {tl("Build this molecule")}: <b>{wanted}</b>
      </div>
      <div className="cb-stage">
        <Sketcher state={state} onChange={change} />
      </div>
      {hit ? (
        <Say tone="good">{tl("That is it. Your drawing and the name describe the same molecule, however the picture happens to be turned.")}</Say>
      ) : (
        <Say>
          {mine && !mine.ok ? (
            tl("The namer has no name for this drawing. Compare its formula with the formula of the target.")
          ) : (
            <>
              {tl("Your molecule is called")}: <b>{mine ? (lang === "de" ? mine.de : mine.en) : "–"}</b>. {tl("Compare stem, numbers and ending with the task.")}
            </>
          )}
        </Say>
      )}
      <Controls>
        <Actions label="Task" actions={[{ label: "← previous", onClick: () => go(task - 1) }, { label: "next →", onClick: () => go(task + 1) }, { label: "start again from propane", onClick: () => setState(emptySketch(parse("CCC"))) }]} />
      </Controls>
      <Readouts>
        <Readout label="Task" value={`${task + 1} / ${TASKS.length}`} />
        <Readout label="Solved so far" value={`${solved.length} / ${TASKS.length}`} tone={done ? "good" : undefined} />
        <Readout label="Formula of your molecule" value={formulaText(m)} tone="amber" />
        <Readout label="Formula of the target" value={formula(target)} />
      </Readouts>
      <Note>{tl("The namer covers open chains of up to ten carbons with one main group and methyl, ethyl, propyl and halogen side groups. It does not tell cis from trans in what you draw. Rings and molecules with several different groups are outside its range.")}</Note>
    </>
  );
}

/* ================================================================== */
/* 1.2  The isomer hunt                                                 */
/* ================================================================== */

interface Hunt {
  id: string;
  formula: string;
  start: string;
  all: string[];
}

const alk = (n: number) => alkaneIsomers(n).map((m) => canonical(m));
const HUNTS: Hunt[] = [
  { id: "C4H10", formula: "C4H10", start: "CCCC", all: [] },
  { id: "C5H12", formula: "C5H12", start: "CCCCC", all: [] },
  { id: "C6H14", formula: "C6H14", start: "CCCCCC", all: [] },
  { id: "C7H16", formula: "C7H16", start: "CCCCCCC", all: [] },
  { id: "C3H8O", formula: "C3H8O", start: "CCCO", all: ["CCCO", "CC(O)C", "COCC"] },
  { id: "C4H10O", formula: "C4H10O", start: "CCCCO", all: ["CCCCO", "CCC(O)C", "CC(C)CO", "CC(C)(C)O", "COCCC", "COC(C)C", "CCOCC"] },
];

let libKeys: Map<string, string> | null = null;
/** The library entry that is this compound, if there is one (for its measured boiling point). */
function libraryId(m: Molecule): string | undefined {
  if (!libKeys) {
    libKeys = new Map();
    for (const e of LIBRARY) {
      try {
        const k = key(parse(e.smiles));
        if (!libKeys.has(k)) libKeys.set(k, e.id);
      } catch {
        /* an entry the parser does not take is simply not matched */
      }
    }
  }
  return libKeys.get(key(m));
}

export function IsomerLab() {
  const tl = useTl();
  const nameText = useNameText();
  const [hunt, setHunt] = useState("C5H12");
  const h = HUNTS.find((q) => q.id === hunt) ?? HUNTS[1];
  const [state, setState] = useState<SketchState>(() => emptySketch(parse("CCCCC")));
  const [found, setFound] = useState<Record<string, Molecule[]>>({});
  const [said, setSaid] = useState<{ text: string; tone?: "good" | "warn" }>({ text: "" });
  const [shown, setShown] = useState(false);
  const mine = found[h.id] ?? [];
  const total = h.all.length ? h.all.length : alk(Number(h.id.slice(1, 2))).length;
  const m = state.mol;
  const add = () => {
    if (!m.atoms.length) return setSaid({ text: "Draw a molecule first.", tone: "warn" });
    if (formula(m, true) !== h.formula) return setSaid({ text: "That molecule has a different formula. An isomer must have exactly the same atoms.", tone: "warn" });
    if (mine.some((q) => key(q) === key(m))) return setSaid({ text: "You already have this one. It may be drawn differently, but every atom has the same neighbours.", tone: "warn" });
    setFound({ ...found, [h.id]: [...mine, m] });
    setSaid({ text: mine.length + 1 === total ? "That was the last one. There are no more ways to join these atoms." : "A new isomer. Added to your collection.", tone: "good" });
  };
  const pick = (id: string) => {
    const q = HUNTS.find((x) => x.id === id) ?? HUNTS[0];
    setHunt(id);
    setState(emptySketch(parse(q.start)));
    setSaid({ text: "" });
    setShown(false);
  };
  const allMols: Molecule[] = h.all.length ? h.all.map((s) => parse(s)) : alkaneIsomers(Number(h.id.slice(1, 2)));
  const missing = allMols.filter((q) => !mine.some((f) => key(f) === key(q)));
  const card = (q: Molecule, k: number) => {
    const id = libraryId(q);
    const bp = id ? PROPS[id]?.bp : undefined;
    return (
      <div className="cb-card" key={k}>
        <Mol mol={q} bond={24} label={nameText(q)} />
        <b>{nameText(q)}</b>
        {bp !== undefined ? `${tl("boils at")} ${tl(`${signed(bp, 1)} °C`)}` : tl("boiling point not in this table")}
      </div>
    );
  };
  return (
    <>
      <Controls>
        <Segmented label="Molecular formula" options={HUNTS.map((q) => ({ value: q.id, label: formula(parse(q.start)) }))} value={h.id} onChange={pick} />
      </Controls>
      <div className="cb-stage">
        <Sketcher state={state} onChange={(s) => { setState(s); setSaid({ text: "" }); }} elements={h.formula.includes("O") ? ["C", "O"] : ["C"]} />
      </div>
      <Controls>
        <Actions actions={[{ label: "Add to my collection", onClick: add }, { label: shown ? "Hide the missing ones" : "Show the ones I am missing", onClick: () => setShown(!shown) }]} />
      </Controls>
      {said.text ? <Say tone={said.tone}>{tl(said.text)}</Say> : null}
      <Readouts>
        <Readout label="Formula of your drawing" value={formulaText(m)} tone={m.atoms.length && formula(m, true) === h.formula ? "good" : "warn"} />
        <Readout label="Name of your drawing" value={m.atoms.length ? nameText(m) : "–"} />
        <Readout label="Isomers found" value={`${mine.length} / ${total}`} tone="amber" />
      </Readouts>
      {mine.length ? <div className="cb-cards">{mine.map(card)}</div> : null}
      {shown && missing.length ? (
        <>
          <p className="cb-note">{tl("Still missing from your collection:")}</p>
          <div className="cb-cards">{missing.map(card)}</div>
        </>
      ) : null}
      <Note>{tl("The lab compares molecules by which atom is bonded to which, not by how they are drawn. It counts structural isomers only: mirror-image forms, which butan-2-ol has, are not counted separately here. Boiling points are measured values where the table has them.")}</Note>
    </>
  );
}

/* ================================================================== */
/* 1.3  Benzene: two drawings, one molecule                             */
/* ================================================================== */

type RingView = "a" | "b" | "real";

export function ResonanceLab() {
  const tl = useTl();
  const [view, setView] = useState<RingView>("a");
  const [ref, width] = useWidth<HTMLDivElement>();
  const w = width || 320;
  const h = 250;
  const r = 72;
  const cx = w / 2;
  const cy = h / 2;
  const pt = (k: number, rad = r) => ({ x: cx + rad * Math.sin((k * Math.PI) / 3), y: cy - rad * Math.cos((k * Math.PI) / 3) });
  const isDouble = (k: number) => (view === "a" ? k % 2 === 0 : view === "b" ? k % 2 === 1 : false);
  const expected = 3 * HYDROGENATION.cyclohexene;
  const gap = expected - HYDROGENATION.benzene;
  return (
    <>
      <div className="cb-stage" ref={ref}>
        <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} role="img" aria-label={tl(view === "real" ? "Benzene as it is measured: a regular hexagon with six equal bonds and a circle for the six shared electrons" : "Benzene drawn with alternating single and double bonds, each bond labelled with the length such a bond would have")} fontFamily="'Segoe UI', system-ui, sans-serif" fontSize={12.5}>
          {[0, 1, 2, 3, 4, 5].map((k) => {
            const p = pt(k);
            const q = pt(k + 1);
            const mid = pt(k + 0.5, r * 0.866 + 24);
            const side = Math.abs(p.x - q.x) < 1;
            const inner1 = pt(k + 0.12, r - 11);
            const inner2 = pt(k + 0.88, r - 11);
            return (
              <g key={k}>
                <line x1={p.x} y1={p.y} x2={q.x} y2={q.y} stroke="var(--text)" strokeWidth={2} strokeLinecap="round" />
                {isDouble(k) ? <line x1={inner1.x} y1={inner1.y} x2={inner2.x} y2={inner2.y} stroke="var(--text)" strokeWidth={2} strokeLinecap="round" /> : null}
                <text x={side ? pt(k + 0.5, r * 0.866 + 9).x : mid.x} y={mid.y} textAnchor={side ? (mid.x < p.x && mid.x < q.x ? "end" : "start") : "middle"} dominantBaseline="central" fill={view === "real" ? "var(--good)" : isDouble(k) ? "#fbbf24" : "var(--muted)"}>
                  {view === "real" ? BOND_PM.benzene : isDouble(k) ? BOND_PM.double : BOND_PM.single} pm
                </text>
              </g>
            );
          })}
          {view === "real" ? <circle cx={cx} cy={cy} r={r * 0.55} fill="none" stroke="var(--text)" strokeWidth={2} /> : null}
        </svg>
      </div>
      <Controls>
        <Segmented label="Show" options={[{ value: "a", label: "drawing 1" }, { value: "b", label: "drawing 2" }, { value: "real", label: "what is measured" }]} value={view} onChange={(v) => setView(v as RingView)} />
      </Controls>
      {view === "real" ? (
        <Say tone="good">{tl("Measured: six equal bonds of 140 pm, between a single and a double bond. Neither drawing is the molecule. The six electrons belong to the whole ring.")}</Say>
      ) : (
        <Say>{tl("If the double bonds sat where this drawing puts them, the ring would have three short and three long sides. Switch to the other drawing: the short sides are now somewhere else. Then look at what is measured.")}</Say>
      )}
      <div className="cb-stage">
        <Chart
          label="Heat given off when hydrogen is added: cyclohexene with one double bond, three times that value as expected for three separate double bonds, and the measured value for benzene"
          x={{ min: 0, max: 3, ticks: [], title: "" }}
          y={{ min: 0, max: 400, ticks: [0, 100, 200, 300, 400], title: "heat given off in kJ/mol" }}
          height={250}
        >
          {(p) => {
            const bars = [
              { v: HYDROGENATION.cyclohexene, text: "cyclohexene", sub: "measured", color: "#fbbf24" },
              { v: expected, text: "3 × 120", sub: "expected", color: "var(--muted)" },
              { v: HYDROGENATION.benzene, text: "benzene", sub: "measured", color: "var(--good)" },
            ];
            const bw = Math.min(70, (p.right - p.left) / 4.2);
            return (
              <>
                {bars.map((b, k) => {
                  const x = p.px(k + 0.5);
                  return (
                    <g key={k}>
                      <rect x={x - bw / 2} y={p.py(b.v)} width={bw} height={p.bottom - p.py(b.v)} fill={b.color} fillOpacity={k === 1 ? 0.35 : 0.9} stroke={b.color} strokeDasharray={k === 1 ? "5 4" : undefined} />
                      <text x={x} y={p.py(b.v) - 9} textAnchor="middle" dominantBaseline="central" fill="var(--text)">
                        {b.v}
                      </text>
                      <text x={x} y={p.bottom + 13} textAnchor="middle" dominantBaseline="central" fill="var(--text)">
                        {tl(b.text)}
                      </text>
                      <text x={x} y={p.bottom + 29} textAnchor="middle" dominantBaseline="central" fill="var(--muted)">
                        {tl(b.sub)}
                      </text>
                    </g>
                  );
                })}
              </>
            );
          }}
        </Chart>
      </div>
      <Readouts>
        <Readout label="Expected for three separate double bonds" value={`3 × ${HYDROGENATION.cyclohexene} = ${expected} kJ/mol`} />
        <Readout label="Measured for benzene" value={`${HYDROGENATION.benzene} kJ/mol`} tone="good" />
        <Readout label="Benzene is more stable than the drawing by" value={`${gap} kJ/mol`} tone="amber" />
      </Readouts>
      <Note>{tl("The bond lengths in the two drawings are typical values for isolated single and double bonds, not measurements on benzene. The middle bar is a calculation, three times the measured value of cyclohexene, and not a measurement: a ring with three separate double bonds does not exist to be measured.")}</Note>
    </>
  );
}
