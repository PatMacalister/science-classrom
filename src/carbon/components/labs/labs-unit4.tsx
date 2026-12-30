"use client";

import { useState } from "react";
import { Actions, Controls, Readout, Readouts, Segmented, Select, Slider, Toggle, useTl } from "@/carbon/components/controls";
import Mol from "@/carbon/components/Mol";
import { Ball3D, Chart, Legend, Note, Say, clearTurn, num, signed, useGroupText, useNameText, type Turn } from "./kit";
import { formula, molarMass, parse, unsaturation, type Mol as Molecule } from "@/carbon/lib/chem/mol";
import { carbonEnvironments, hydrogenEnvironments, stereocentres } from "@/carbon/lib/chem/canon";
import { groupIds } from "@/carbon/lib/chem/detect";
import { apply, bestFit, build3d, mirror, type Model3 } from "@/carbon/lib/chem/shape3d";
import { GAS_R, IR_BANDS } from "@/carbon/lib/chem/data";

/* ================================================================== */
/* 4.1  Mirror images                                                   */
/* ================================================================== */

const MIRRORS = [
  { smiles: "C(Cl)Br", name: "bromochloromethane" },
  { smiles: "C(F)(Cl)Br", name: "bromochlorofluoromethane" },
  { smiles: "CCO", name: "ethanol" },
  { smiles: "CC(O)CC", name: "butan-2-ol" },
  { smiles: "CC(Cl)C", name: "2-chloropropane" },
  { smiles: "CC(O)C(O)=O", name: "lactic acid" },
  { smiles: "CC(N)C(O)=O", name: "alanine" },
];

const moved = (m: Model3, r: ReturnType<typeof bestFit>["r"]): Model3 => ({ ...m, atoms: m.atoms.map((a) => ({ ...a, p: apply(r, a.p) })) });

export function MirrorLab() {
  const tl = useTl();
  const [smiles, setSmiles] = useState("C(F)(Cl)Br");
  // both models open in views in which no atom hides the letter of another
  const views = (sm: string): [Turn, Turn] => {
    const first = build3d(parse(sm));
    if (!first) return [{ yaw: 0.5, pitch: 0.3 }, { yaw: -0.5, pitch: 0.3 }];
    const t = clearTurn(first, { yaw: 0.5, pitch: 0.3 });
    return [t, clearTurn(mirror(first), { yaw: -t.yaw, pitch: t.pitch })];
  };
  const [turn, setTurn] = useState<Turn>(() => views("C(F)(Cl)Br")[0]);
  const [turn2, setTurn2] = useState<Turn>(() => views("C(F)(Cl)Br")[1]);
  const [overlay, setOverlay] = useState(false);
  const m = parse(smiles);
  const model = build3d(m);
  if (!model) return null;
  const image = mirror(model);
  const fit = bestFit(model, image);
  const centres = stereocentres(m);
  const chiral = centres.length > 0;
  const name = MIRRORS.find((x) => x.smiles === smiles)?.name ?? "";
  const yawSlider = (t: Turn, set: (t: Turn) => void, label: string) => (
    <Slider label={label} min={-3.14} max={3.14} step={0.02} value={Math.max(-3.14, Math.min(3.14, t.yaw))} onChange={(v) => set({ ...t, yaw: v })} fmt={(v) => `${Math.round((v * 180) / Math.PI)}°`} />
  );
  return (
    <>
      <Controls>
        <Select label="Molecule" options={MIRRORS.map((x) => ({ value: x.smiles, label: x.name }))} value={smiles} onChange={(v) => { setSmiles(v); setOverlay(false); const [a, b] = views(v); setTurn(a); setTurn2(b); }} />
        <Toggle label="Lay the mirror image on the original (best possible fit)" value={overlay} onChange={setOverlay} />
      </Controls>
      {overlay ? (
        <div className="cb-stage">
          <h4>{tl("Original (solid) and mirror image (pale), turned to match as well as possible")}</h4>
          <Ball3D model={model} ghost={moved(image, fit.r)} turn={turn} onTurn={setTurn} marked={centres} label={`${tl(name)}: ${tl("the original with its mirror image laid over it. Drag sideways or use the arrow keys to turn both together.")}`} />
        </div>
      ) : (
        <div className="cb-pair">
          <div className="cb-stage">
            <h4>{tl("Original")}</h4>
            <Ball3D model={model} turn={turn} onTurn={setTurn} marked={centres} height={230} label={`${tl(name)}: ${tl("the original. Drag sideways or use the arrow keys to turn it.")}`} />
          </div>
          <div className="cb-stage">
            <h4>{tl("Mirror image")}</h4>
            <Ball3D model={image} turn={turn2} onTurn={setTurn2} marked={centres} height={230} label={`${tl(name)}: ${tl("the mirror image. Drag sideways or use the arrow keys to turn it.")}`} />
          </div>
        </div>
      )}
      <Controls>
        {yawSlider(turn, setTurn, overlay ? "Turn both" : "Turn the original")}
        {overlay ? null : yawSlider(turn2, setTurn2, "Turn the mirror image")}
        <Slider label="Tilt" min={-1.5} max={1.5} step={0.02} value={turn.pitch} onChange={(v) => { setTurn({ ...turn, pitch: v }); setTurn2({ ...turn2, pitch: v }); }} fmt={(v) => `${Math.round((v * 180) / Math.PI)}°`} />
      </Controls>
      {overlay ? (
        <Say tone={chiral ? "warn" : "good"}>
          {tl(
            chiral
              ? "However the mirror image is turned, some atoms do not land on their twins. The two are different molecules: enantiomers. The molecule is chiral."
              : "Every atom lands on its twin. The mirror image is the same molecule again. The molecule is not chiral.",
          )}
        </Say>
      ) : (
        <Say>{tl("Turn the mirror image and try to make it look exactly like the original. Then let the lab try.")}</Say>
      )}
      <Readouts>
        <Readout label="Formula" value={formula(m)} />
        <Readout label="Carbons with four different neighbours" value={String(centres.length)} tone={chiral ? "amber" : undefined} />
        <Readout label="Atoms that land on their twin in the best fit" value={`${fit.hits} / ${model.atoms.length}`} tone={fit.hits === model.atoms.length ? "good" : "warn"} />
        <Readout label="Chiral?" value={chiral ? "yes" : "no"} />
      </Readouts>
      <Note>{tl("Simplified: the models are rigid, built from ideal angles. Real molecules rotate about their single bonds all the time. That changes their shape from moment to moment but never turns one enantiomer into the other. The carbon with four different neighbours is ringed.")}</Note>
    </>
  );
}

/* ================================================================== */
/* 4.2  Finding the structure                                           */
/* ================================================================== */

interface Puzzle {
  formula: string;
  unknown: string;
  candidates: string[];
}

const PUZZLES: Puzzle[] = [
  { formula: "C₂H₆O", unknown: "CCO", candidates: ["CCO", "COC"] },
  { formula: "C₃H₈O", unknown: "CC(C)O", candidates: ["CCCO", "CC(C)O", "CCOC"] },
  { formula: "C₃H₆O", unknown: "CC(C)=O", candidates: ["CCC=O", "CC(C)=O"] },
  { formula: "C₂H₄O₂", unknown: "COC=O", candidates: ["CC(O)=O", "COC=O"] },
  { formula: "C₄H₈O₂", unknown: "CC(C)C(O)=O", candidates: ["CCCC(O)=O", "CC(C)C(O)=O", "CC(=O)OCC", "COC(=O)CC"] },
  { formula: "C₄H₁₀O", unknown: "CC(C)(C)O", candidates: ["CCCCO", "CCC(C)O", "CC(C)CO", "CC(C)(C)O", "CCOCC"] },
];

interface Evidence {
  oh: boolean;
  acidOh: boolean;
  co: boolean;
  cO: boolean;
  h: number[];
  c: number;
}

function evidence(m: Molecule): Evidence {
  const g = groupIds(m);
  const acid = g.includes("acid");
  return {
    oh: g.includes("alcohol"),
    acidOh: acid,
    co: acid || g.includes("aldehyde") || g.includes("ketone") || g.includes("ester"),
    cO: acid || g.includes("alcohol") || g.includes("ether") || g.includes("ester"),
    h: hydrogenEnvironments(m).map((e) => e.count).sort((a, b) => b - a),
    c: carbonEnvironments(m),
  };
}

/** The dip of one band on the sketched spectrum: a smooth valley between two wavenumbers. */
function dip(x: number, from: number, to: number, depth: number): number {
  const mid = (from + to) / 2;
  const half = (to - from) / 2;
  const d = (x - mid) / half;
  return depth * Math.exp(-2.2 * d * d);
}

export function SpectraLab() {
  const tl = useTl();
  const nameOf = useNameText();
  const groupText = useGroupText();
  const [at, setAt] = useState(0);
  const [clues, setClues] = useState(1);
  const [pick, setPick] = useState<string | null>(null);
  const p = PUZZLES[at];
  const u = parse(p.unknown);
  const ev = evidence(u);
  const bands: Array<{ from: number; to: number; depth: number }> = [{ ...IR_BANDS["C–H"], depth: 0.45 }];
  if (ev.oh) bands.push({ ...IR_BANDS["O–H of an alcohol"], depth: 0.6 });
  if (ev.acidOh) bands.push({ ...IR_BANDS["O–H of a carboxylic acid"], depth: 0.55 });
  if (ev.co) bands.push({ ...IR_BANDS["C=O"], depth: 0.85 });
  if (ev.cO) bands.push({ ...IR_BANDS["C–O"], depth: 0.6 });
  const curve = (x: number) => 0.95 - Math.min(0.9, bands.reduce((s, b) => s + dip(x, b.from, b.to, b.depth), 0));
  const xs: number[] = [];
  for (let x = 4000; x >= 600; x -= 20) xs.push(x);
  const chosen = pick ? parse(pick) : null;
  const ce = chosen ? evidence(chosen) : null;
  const clash: string[] = [];
  if (ce) {
    if (ce.oh !== ev.oh || ce.acidOh !== ev.acidOh) clash.push("The O–H region of its spectrum would look different.");
    if (ce.co !== ev.co) clash.push(ev.co ? "It has no C=O, but the spectrum shows a C=O band." : "It has a C=O, but the spectrum shows no C=O band.");
    if (ce.h.join(":") !== ev.h.join(":")) clash.push("Its hydrogens fall into different groups.");
    if (ce.c !== ev.c) clash.push("It has a different number of kinds of carbon.");
  }
  const right = pick === p.unknown;
  const set = (k: number) => { setAt(k); setClues(1); setPick(null); };
  return (
    <>
      <Controls>
        <Select label="Unknown substance" options={PUZZLES.map((x, k) => ({ value: String(k), label: `${k + 1}: ${x.formula}` }))} value={String(at)} onChange={(v) => set(Number(v))} />
        <Actions actions={[{ label: "show the next clue", onClick: () => setClues(clues + 1), disabled: clues >= 4 }]} />
      </Controls>
      <Readouts>
        <Readout label="Clue 1 · molar mass (mass spectrum)" value={`${num(molarMass(u), 1)} g/mol`} />
        <Readout label="Formula" value={formula(u)} tone="amber" />
        <Readout label="Rings plus double bonds" value={String(unsaturation(u))} />
        {clues >= 3 ? <Readout label="Clue 3 · kinds of hydrogen (¹H NMR) and how many of each" value={`${ev.h.length}: ${ev.h.join(" : ")}`} /> : null}
        {clues >= 4 ? <Readout label="Clue 4 · kinds of carbon (¹³C NMR)" value={String(ev.c)} /> : null}
      </Readouts>
      {clues >= 2 ? (
        <div className="cb-stage">
          <h4>{tl("Clue 2 · infrared spectrum (sketch from typical band positions)")}</h4>
          <Chart
            label="Sketch of an infrared spectrum: how much light passes through the sample at each wavenumber. Dips mark bonds that absorb."
            x={{ min: -4000, max: -600, ticks: [-4000, -3000, -2000, -1000], title: "wavenumber in cm⁻¹", fmt: (v) => String(-v) }}
            y={{ min: 0, max: 1, ticks: [], title: "light passing through" }}
            height={230}
          >
            {(pl) => (
              <>
                <polyline fill="none" stroke="var(--accent)" strokeWidth={2} points={xs.map((x) => `${pl.px(-x).toFixed(1)},${pl.py(curve(x)).toFixed(1)}`).join(" ")} />
                {ev.oh || ev.acidOh ? (
                  <text x={pl.px(ev.acidOh ? -3000 : -3400)} y={pl.bottom - 8} textAnchor="middle" fill="var(--text)">O–H</text>
                ) : null}
                {ev.co ? (
                  <text x={pl.px(-1715)} y={pl.bottom - 8} textAnchor="middle" fill="var(--text)">C=O</text>
                ) : null}
              </>
            )}
          </Chart>
          <Legend items={[{ color: "var(--accent)", text: "sketched spectrum of the unknown" }]} />
          <table className="cb-table">
            <tbody>
              <tr><td>{tl("Broad O–H band of an alcohol (3200 to 3550 cm⁻¹)")}</td><td>{tl(ev.oh ? "present" : "absent")}</td></tr>
              <tr><td>{tl("Very broad O–H band of a carboxylic acid (2500 to 3300 cm⁻¹)")}</td><td>{tl(ev.acidOh ? "present" : "absent")}</td></tr>
              <tr><td>{tl("Strong C=O band (1680 to 1750 cm⁻¹)")}</td><td>{tl(ev.co ? "present" : "absent")}</td></tr>
            </tbody>
          </table>
        </div>
      ) : null}
      <h4>{tl("Which structure is it? Tap a candidate.")}</h4>
      <div className="cb-cards">
        {p.candidates.map((c) => {
          const cm = parse(c);
          return (
            <button key={c} type="button" className={"cb-card" + (pick === c ? " on" : "")} aria-pressed={pick === c} onClick={() => setPick(c)}>
              <Mol mol={cm} bond={28} label={nameOf(cm)} />
              <span>{nameOf(cm)}</span>
            </button>
          );
        })}
      </div>
      {pick && chosen ? (
        right ? (
          <Say tone="good">
            {tl("Every clue fits. The unknown is")} {nameOf(chosen)} ({groupText(chosen)}). {clues < 4 ? tl("You got there without all the clues. Check that the remaining ones agree.") : ""}
          </Say>
        ) : clash.length ? (
          <Say tone="warn">
            {nameOf(chosen)}: {clash.map((c) => tl(c)).join(" ")}
          </Say>
        ) : (
          <Say tone="warn">{tl("This candidate fits every clue shown so far, and yet it is not the one. Open another clue.")}</Say>
        )
      ) : null}
      <Note>{tl("Simplified: the infrared curve is a sketch drawn from the typical ranges of the bands, not a measurement. Of the NMR spectra the lab uses only the number of signals and their sizes, as counted from the symmetry of the molecule. A real spectrum also shows where each signal lies and how it is split, which gives far more information.")}</Note>
    </>
  );
}

/* ================================================================== */
/* 4.3  Energy profiles                                                 */
/* ================================================================== */

const SUP = "⁰¹²³⁴⁵⁶⁷⁸⁹";
const sup = (e: number) => (e < 0 ? "⁻" : "") + String(Math.abs(e)).split("").map((d) => SUP[Number(d)]).join("");

/** A smooth hill between two levels, peaking at `top` (cosine pieces). */
function hill(t: number, from: number, top: number, to: number): number {
  const s = (a: number, b: number, x: number) => a + (b - a) * (0.5 - 0.5 * Math.cos(Math.PI * x));
  return t < 0.5 ? s(from, top, t * 2) : s(top, to, (t - 0.5) * 2);
}

/** A vertical arrow in a chart, from one height to another. */
function Arrow({ x, from, to, color }: { x: number; from: number; to: number; color: string }) {
  const s = to < from ? 1 : -1;
  return (
    <g stroke={color} strokeWidth={1.5} fill="none" strokeLinecap="round">
      <line x1={x} x2={x} y1={from} y2={to} />
      <polyline points={`${x - 4},${to + 6 * s} ${x},${to} ${x + 4},${to + 6 * s}`} />
    </g>
  );
}

export function ProfileLab() {
  const tl = useTl();
  const [ea, setEa] = useState(75);
  const [dh, setDh] = useState(-40);
  const [temp, setTemp] = useState(25);
  const [cat, setCat] = useState(false);
  const [steps, setSteps] = useState("one");
  const T = temp + 273.15;
  const eaCat = Math.max(ea - 25, Math.max(dh, 0) + 5);
  const eaNow = cat ? eaCat : ea;
  const frac = (e: number, t: number) => Math.exp((-e * 1000) / (GAS_R * t));
  const rel = frac(eaNow, T) / frac(ea, 298.15);
  const mid = Math.min(eaNow - 15, Math.max(dh, 0) + 20);
  const second = Math.max(mid + 12, eaNow * 0.6);
  const level = (x: number, e: number) => {
    if (x < 0.1) return 0;
    if (x > 0.9) return dh;
    const t = (x - 0.1) / 0.8;
    if (steps === "one") return hill(t, 0, e, dh);
    return t < 0.5 ? hill(t * 2, 0, e, mid) : hill((t - 0.5) * 2, mid, second, dh);
  };
  const xs = Array.from({ length: 161 }, (_, k) => k / 160);
  const top = Math.max(ea, 0) + 15;
  const low = Math.min(dh, 0) - 15;
  const sci = (v: number) => {
    if (v === 0) return "0";
    const e = Math.floor(Math.log10(v));
    return e > -3 && e < 5 ? num(v, e < 0 ? 3 : e < 2 ? 2 : 0) : `${num(v / 10 ** e, 1)} · 10${sup(e)}`;
  };
  return (
    <>
      <div className="cb-stage">
        <Chart
          label="Energy profile of a reaction: the energy of the reacting particles from starting materials on the left to products on the right"
          x={{ min: 0, max: 1, ticks: [], title: "progress of the reaction →" }}
          y={{ min: low, max: top, ticks: [Math.round(dh / 10) * 10, 0, Math.round(ea / 10) * 10].filter((v, k, a) => a.indexOf(v) === k), title: "energy in kJ/mol", fmt: (v) => signed(v) }}
          height={280}
        >
          {(p) => (
            <>
              <line x1={p.left} x2={p.right} y1={p.py(0)} y2={p.py(0)} stroke="var(--line)" strokeDasharray="3 4" />
              {cat ? <polyline fill="none" stroke="var(--muted)" strokeWidth={1.5} strokeDasharray="5 4" points={xs.map((x) => `${p.px(x).toFixed(1)},${p.py(level(x, ea)).toFixed(1)}`).join(" ")} /> : null}
              <polyline fill="none" stroke="var(--accent)" strokeWidth={2.5} points={xs.map((x) => `${p.px(x).toFixed(1)},${p.py(level(x, eaNow)).toFixed(1)}`).join(" ")} />
              <text x={p.px(0.02)} y={p.py(0) + 15} fill="var(--text)">{tl("start")}</text>
              <text x={p.px(0.98)} y={p.py(dh) + 15} textAnchor="end" fill="var(--text)">{tl("products")}</text>
              {steps === "two" ? <text x={p.px(0.5)} y={p.py(mid) + 16} textAnchor="middle" fill="var(--text)">{tl("intermediate")}</text> : null}
              {/* the two quantities the sliders set, marked on the curve itself */}
              <Arrow x={p.px(steps === "one" ? 0.5 : 0.3)} from={p.py(0)} to={p.py(eaNow)} color="var(--amber)" />
              <text x={p.px(steps === "one" ? 0.5 : 0.3) + 6} y={(p.py(0) + p.py(eaNow)) / 2} fill="var(--amber)" dominantBaseline="central">Eₐ</text>
              {Math.abs(dh) >= 10 ? (
                <>
                  <Arrow x={p.px(0.95)} from={p.py(0)} to={p.py(dh)} color="var(--text)" />
                  <text x={p.px(0.95) - 6} y={(p.py(0) + p.py(dh)) / 2} textAnchor="end" fill="var(--text)" dominantBaseline="central">ΔH</text>
                </>
              ) : null}
            </>
          )}
        </Chart>
        <Legend items={cat ? [{ color: "var(--accent)", text: "with catalyst" }, { color: "var(--muted)", text: "without catalyst", dashed: true }] : [{ color: "var(--accent)", text: "energy along the route" }]} />
      </div>
      <Controls>
        <Slider label="Activation energy, Eₐ" min={30} max={120} step={5} value={ea} onChange={setEa} fmt={(v) => `${v} kJ/mol`} />
        <Slider label="Energy change of the reaction, ΔH" min={-80} max={20} step={5} value={dh} onChange={setDh} fmt={(v) => `${signed(v)} kJ/mol`} />
        <Slider label="Temperature" min={0} max={100} step={5} value={temp} onChange={setTemp} fmt={(v) => `${v} °C`} />
        <Toggle label="Catalyst (lowers the hill by 25 kJ/mol)" value={cat} onChange={setCat} />
        <Segmented label="Steps" options={[{ value: "one", label: "one step" }, { value: "two", label: "two steps with an intermediate" }]} value={steps} onChange={setSteps} />
      </Controls>
      <Readouts>
        <Readout label="Hill to climb now" value={`${eaNow} kJ/mol`} tone="amber" />
        <Readout label="Hill for the way back" value={`${eaNow - dh} kJ/mol`} />
        <Readout label="The reaction" value={dh < 0 ? "gives off energy (exothermic)" : dh > 0 ? "takes up energy (endothermic)" : "neither gives off nor takes up energy"} />
        <Readout label="Share of collisions with enough energy (model)" value={sci(frac(eaNow, T))} />
        <Readout label="Rate compared with 25 °C and no catalyst (model)" value={`× ${sci(rel)}`} tone={rel > 1.001 ? "good" : rel < 0.999 ? "warn" : undefined} />
      </Readouts>
      {steps === "one" ? <Say>{tl("The arrow Eₐ is the hill every collision has to climb. ΔH is the difference between start and end. A catalyst changes Eₐ, never ΔH.")}</Say> : null}
      {steps === "two" ? <Say>{tl("Two hills, one valley between them. The valley is an intermediate: a real particle that exists for a short time. The higher hill decides the rate of the whole reaction.")}</Say> : null}
      <Note>{tl("A model, not a measurement. The share of collisions is e^(−Ea/RT) and the rate is taken to be proportional to it (Arrhenius), with everything else unchanged. The curve between the levels is drawn freehand: only the heights of start, top and end carry meaning. The catalyst here lowers the hill by a fixed 25 kJ/mol, and real catalysts differ widely.")}</Note>
    </>
  );
}
