"use client";

import { useState } from "react";
import { Actions, Controls, Readout, Readouts, Segmented, Select, Toggle, useTl } from "@/carbon/components/controls";
import { useLang } from "@/carbon/lib/i18n";
import Mol from "@/carbon/components/Mol";
import { GROUP_LABEL, Note, PickMol, Say, num, useNameText } from "./kit";
import { bondsAt, formula, hydrogens, molarMass, other, parse, type Mol as Molecule } from "@/carbon/lib/chem/mol";
import { detectGroups } from "@/carbon/lib/chem/detect";
import { addAcross, bondsToOxygen, oxidise } from "@/carbon/lib/chem/build";
import { PAULING } from "@/carbon/lib/chem/data";

export { EsterLab } from "./join";

/* ================================================================== */
/* 3.1  Where the electrons are                                         */
/* ================================================================== */

/**
 * A rough bookkeeping of bond polarity: for every bond to another heavy
 * atom, the difference of the Pauling electronegativities times the bond
 * order; hydrogens count only on O and N. C–H bonds are left out, as they
 * are in every textbook drawing of partial charges.
 */
function pull(m: Molecule): number[] {
  const hs = hydrogens(m);
  const at = bondsAt(m);
  return m.atoms.map((a, i) => {
    let s = 0;
    for (const k of at[i]) {
      const j = other(m.bonds[k], i);
      s += m.bonds[k].order * ((PAULING[m.atoms[j].el] ?? 2.55) - (PAULING[a.el] ?? 2.55));
    }
    if (a.el !== "C") s += hs[i] * (PAULING.H - (PAULING[a.el] ?? 2.55));
    return s;
  });
}

interface Target {
  smiles: string;
  name: string;
  /** What comes to visit: a particle rich in electrons, or one short of them. */
  visitor: "nucleophile" | "electrophile";
}

const TARGETS: Target[] = [
  { smiles: "CCBr", name: "bromoethane", visitor: "nucleophile" },
  { smiles: "CC=O", name: "ethanal", visitor: "nucleophile" },
  { smiles: "CC(C)=O", name: "propanone", visitor: "nucleophile" },
  { smiles: "CC(=O)OC", name: "methyl ethanoate", visitor: "nucleophile" },
  { smiles: "CCCCl", name: "1-chloropropane", visitor: "nucleophile" },
  { smiles: "CC=C", name: "propene", visitor: "electrophile" },
  { smiles: "CCN", name: "ethylamine", visitor: "electrophile" },
];

export function PolarityLab() {
  const tl = useTl();
  const [at, setAt] = useState(0);
  const [pick, setPick] = useState<number | null>(null);
  const t = TARGETS[at];
  const m = parse(t.smiles);
  const p = pull(m);
  const tags: Record<number, string> = {};
  p.forEach((v, i) => {
    if (v > 0.3) tags[i] = "δ+";
    else if (v < -0.3) tags[i] = "δ−";
  });
  // Where the visitor goes: the most electron-poor carbon, or the electron-rich spot.
  let goal: number[];
  if (t.visitor === "nucleophile") {
    const best = Math.max(...p);
    goal = p.map((v, i) => (v === best ? i : -1)).filter((i) => i >= 0);
  } else {
    const dbl = m.bonds.find((b) => b.order === 2 && m.atoms[b.a].el === "C" && m.atoms[b.b].el === "C");
    goal = dbl ? [dbl.a, dbl.b] : m.atoms.map((a, i) => (a.el === "N" ? i : -1)).filter((i) => i >= 0);
  }
  const right = pick !== null && goal.includes(pick);
  const el = pick === null ? "" : m.atoms[pick].el;
  return (
    <>
      <Controls>
        <Select label="Molecule" options={TARGETS.map((x, k) => ({ value: String(k), label: x.name }))} value={String(at)} onChange={(v) => { setAt(Number(v)); setPick(null); }} />
      </Controls>
      <Say>
        {tl(t.visitor === "nucleophile" ? "A nucleophile is on its way: a particle with an electron pair to offer, such as OH⁻. Tap the atom it will bond to." : "An electrophile is on its way: a particle short of electrons, such as H⁺. Tap an atom it will bond to.")}
      </Say>
      <div className="cb-stage">
        <PickMol mol={m} bond={52} selected={pick === null ? [] : [pick]} marked={pick === null ? [] : goal} onPick={setPick} tags={tags} label={`${tl(t.name)}. ${tl("Atoms that pull electrons towards themselves are marked δ−, atoms that lose them δ+.")}`} />
      </div>
      {pick === null ? null : (
        <Say tone={right ? "good" : "warn"}>
          {tl(
            right
              ? t.visitor === "nucleophile"
                ? "Yes. This carbon is bonded to an atom that pulls electrons away from it. It is the most electron-poor place in the molecule, and an electron pair is welcome there."
                : "Yes. This is where the molecule has electrons to give: the second pair of a double bond, or a lone pair on nitrogen."
              : t.visitor === "nucleophile"
                ? "Not here. A particle that brings electrons looks for the place with the fewest. Look for the carbon marked δ+ with the strongest pull on it."
                : "Not here. A particle short of electrons looks for the place with the most: a double bond or a lone pair.",
          )}
        </Say>
      )}
      <Readouts>
        <Readout label="Tapped atom" value={pick === null ? "–" : el} />
        <Readout label="Its electronegativity (Pauling)" value={pick === null ? "–" : num(PAULING[el] ?? 0, 2)} />
        <Readout label="Electron pull on it from its neighbours" value={pick === null ? "–" : (p[pick] > 0 ? "+" : p[pick] < 0 ? "−" : "") + num(Math.abs(p[pick]), 2)} tone={pick !== null && p[pick] > 0.3 ? "amber" : undefined} />
        <Readout label="Visitor" value={t.visitor} />
      </Readouts>
      <Note>
        {tl("The δ marks come from simple bookkeeping: for each bond, the difference of the two electronegativities, times the bond order. C–H bonds are left out. This finds the right atom in simple molecules, but it is not a measured charge. Real charge distributions are calculated with quantum mechanics.")}
      </Note>
    </>
  );
}

/* ================================================================== */
/* 3.2  Addition and substitution                                       */
/* ================================================================== */

const ALKENES = [
  { smiles: "C=C", name: "ethene" },
  { smiles: "CC=C", name: "propene" },
  { smiles: "CCC=C", name: "but-1-ene" },
  { smiles: "CC=CC", name: "but-2-ene" },
  { smiles: "CC(C)=C", name: "2-methylpropene" },
  { smiles: "CCCC=C", name: "pent-1-ene" },
];

type Reagent = "H2" | "Br2" | "HBr" | "H2O";
const REAGENTS: Array<{ id: Reagent; label: string; mass: number; note: string }> = [
  { id: "H2", label: "H₂", mass: 2.016, note: "Hydrogen adds only with a metal catalyst such as nickel or palladium. This is how liquid plant oils are hardened." },
  { id: "Br2", label: "Br₂", mass: 159.81, note: "Bromine adds at room temperature without help. The orange-brown colour of the bromine disappears: the classic test for a C=C double bond." },
  { id: "HBr", label: "HBr", mass: 80.91, note: "Hydrogen bromide adds in two steps: first H⁺ to one carbon, then Br⁻ to the other." },
  { id: "H2O", label: "H₂O", mass: 18.015, note: "Water adds only with an acid as catalyst and at high temperature and pressure. Industry makes ethanol from ethene this way." },
];

const ALKANES = [
  { name: "methane", smiles: "C", products: [{ smiles: "CCl", share: "" }] },
  { name: "ethane", smiles: "CC", products: [{ smiles: "CCCl", share: "" }] },
  { name: "propane", smiles: "CCC", products: [{ smiles: "CCCCl", share: "" }, { smiles: "CC(Cl)C", share: "" }] },
];

export function AdditionLab() {
  const tl = useTl();
  const nameOf = useNameText();
  const [view, setView] = useState<"addition" | "substitution">("addition");
  const [alkene, setAlkene] = useState("CC=C");
  const [reagent, setReagent] = useState<Reagent>("Br2");
  const [major, setMajor] = useState(true);
  const [alkane, setAlkane] = useState("methane");
  const m = parse(alkene);
  const r = REAGENTS.find((x) => x.id === reagent) ?? REAGENTS[0];
  const product =
    reagent === "H2" ? addAcross(m, null, null) : reagent === "Br2" ? addAcross(m, "Br", "Br") : reagent === "HBr" ? addAcross(m, null, "Br", major) : addAcross(m, null, "OH", major);
  const hs = hydrogens(m);
  const dbl = m.bonds.find((b) => b.order === 2);
  const lopsided = dbl ? hs[dbl.a] !== hs[dbl.b] : false;
  const matters = lopsided && (reagent === "HBr" || reagent === "H2O");
  const sub = ALKANES.find((x) => x.name === alkane) ?? ALKANES[0];
  return (
    <>
      <Controls>
        <Segmented label="Reaction type" options={[{ value: "addition", label: "addition to an alkene" }, { value: "substitution", label: "substitution on an alkane" }]} value={view} onChange={(v) => setView(v as "addition" | "substitution")} />
        {view === "addition" ? (
          <>
            <Select label="Alkene" options={ALKENES.map((x) => ({ value: x.smiles, label: x.name }))} value={alkene} onChange={setAlkene} />
            <Segmented label="What is added" options={REAGENTS.map((x) => ({ value: x.id, label: x.label }))} value={reagent} onChange={(v) => setReagent(v as Reagent)} />
            {matters ? <Toggle label="H goes to the carbon that already has more H (main product)" value={major} onChange={setMajor} /> : null}
          </>
        ) : (
          <Segmented label="Alkane" options={ALKANES.map((x) => ({ value: x.name, label: x.name }))} value={alkane} onChange={setAlkane} />
        )}
      </Controls>
      {view === "addition" && product ? (
        <>
          <div className="cb-pair">
            <div className="cb-stage">
              <h4>{nameOf(m)} + {r.label}</h4>
              <Mol mol={m} bond={34} highlight={dbl ? [dbl.a, dbl.b] : []} label={`${nameOf(m)}. ${tl("The two carbons of the double bond are marked.")}`} />
            </div>
            <div className="cb-stage">
              <h4>→ {nameOf(product)}</h4>
              <Mol mol={product} bond={34} highlight={dbl ? [dbl.a, dbl.b] : []} label={`${nameOf(product)}. ${tl("The same two carbons, now joined by a single bond, each with one new neighbour.")}`} />
            </div>
          </div>
          <Say>{tl(r.note)}</Say>
          {matters ? (
            <Say tone={major ? "good" : "warn"}>
              {tl(major ? "Main product. The H goes to the carbon of the double bond that already carries more hydrogens (Markovnikov's rule)." : "Minor product. It forms only in small amounts, because the route to it passes through a less stable intermediate.")}
            </Say>
          ) : null}
          <Readouts>
            <Readout label="Products formed" value={tl("1 (nothing is left over)")} tone="good" />
            <Readout label="Formula: alkene + reagent" value={`${formula(m)} + ${r.label}`} />
            <Readout label="Formula of the product" value={formula(product)} />
            <Readout label="Mass check" value={`${num(molarMass(m), 2)} + ${num(r.mass, 2)} = ${num(molarMass(product), 2)} g/mol`} />
            <Readout label="C=C double bonds left" value={String(product.bonds.filter((b) => b.order === 2).length)} />
          </Readouts>
        </>
      ) : null}
      {view === "substitution" ? (
        <>
          <div className="cb-pair">
            <div className="cb-stage">
              <h4>{tl(sub.name)} + Cl₂ ({tl("in light")})</h4>
              <Mol smiles={sub.smiles} mode="full" bond={34} label={tl(sub.name)} />
            </div>
            <div className="cb-stage">
              <h4>→ {sub.products.map((p) => nameOf(parse(p.smiles))).join(` ${tl("or")} `)} + HCl</h4>
              <div className="cb-molrow">
                {sub.products.map((p) => (
                  <Mol key={p.smiles} smiles={p.smiles} mode="full" bond={34} label={nameOf(parse(p.smiles))} />
                ))}
              </div>
            </div>
          </div>
          <Say>{tl("An alkane has no double bond to open. A chlorine atom can only come in if a hydrogen goes out: one atom is swapped for another, and HCl is left over as a second product. The reaction needs ultraviolet light to start.")}</Say>
          {sub.products.length > 1 ? <Say tone="warn">{tl("Propane has two kinds of hydrogen, so two different products form side by side. And the reaction does not stop after one swap: a second and third hydrogen can be replaced as well. Substitution on alkanes gives mixtures.")}</Say> : null}
          <Readouts>
            <Readout label="Products formed" value={tl("2 (the wanted one and HCl)")} tone="amber" />
            <Readout label="Formula: alkane + reagent" value={`${formula(parse(sub.smiles))} + Cl₂`} />
            <Readout label="Formulas of the products" value={`${formula(parse(sub.products[0].smiles))} + HCl`} />
            <Readout label="Share of the starting mass that ends up in the wanted product" value={`${num((100 * molarMass(parse(sub.products[0].smiles))) / (molarMass(parse(sub.smiles)) + 70.9), 0)} %`} />
          </Readouts>
        </>
      ) : null}
      <Note>{tl("The lab applies the rules: it shows which product the rules predict, not how fast it forms or how much of it. Real reactions also give side products.")}</Note>
    </>
  );
}

/* ================================================================== */
/* 3.3  The oxidation ladder                                            */
/* ================================================================== */

const STARTS = [
  { smiles: "CCO", name: "ethanol" },
  { smiles: "CCCO", name: "propan-1-ol" },
  { smiles: "CC(O)C", name: "propan-2-ol" },
  { smiles: "CCC(C)O", name: "butan-2-ol" },
  { smiles: "CC(C)(C)O", name: "2-methylpropan-2-ol" },
];

const STOP: Record<string, string> = {
  tertiary: "No further. The carbon that carries the OH has no hydrogen to give up. A tertiary alcohol cannot be oxidised without breaking the carbon skeleton.",
  ketone: "No further. The C=O carbon of a ketone has two carbon neighbours and no hydrogen. The next step would have to break a C–C bond.",
  acid: "Top of the ladder. The carbon already has three bonds to oxygen. The only step left is to break the skeleton, which ends in carbon dioxide.",
  none: "Nothing here to oxidise step by step.",
};

/** The carbon that carries the oxygen: the one this ladder is about. */
function ladderCarbon(m: Molecule): number {
  const g = detectGroups(m).find((x) => x.id === "alcohol" || x.id === "aldehyde" || x.id === "ketone" || x.id === "acid");
  return g ? g.atoms[0] : 0;
}

export function OxidationLab() {
  const tl = useTl();
  const nameOf = useNameText();
  const [start, setStart] = useState("CCO");
  const [steps, setSteps] = useState(0);
  const rungs: Molecule[] = [parse(start)];
  let stopped: string | null = null;
  for (let k = 0; k < steps; k++) {
    const next = oxidise(rungs[rungs.length - 1]);
    if (!next.product) {
      stopped = next.why;
      break;
    }
    rungs.push(next.product);
  }
  const now = rungs[rungs.length - 1];
  const peek = oxidise(now);
  const c = ladderCarbon(now);
  const group = detectGroups(now).find((x) => x.id === "alcohol" || x.id === "aldehyde" || x.id === "ketone" || x.id === "acid");
  return (
    <>
      <Controls>
        <Select label="Start with" options={STARTS.map((x) => ({ value: x.smiles, label: x.name }))} value={start} onChange={(v) => { setStart(v); setSteps(0); }} />
        <Actions actions={[{ label: "oxidise one step", onClick: () => setSteps(rungs.length) }, { label: "start again", onClick: () => setSteps(0), disabled: steps === 0 }]} />
      </Controls>
      <div className="cb-molrow">
        {rungs.map((m, k) => (
          <div className="cb-stage" key={k}>
            <h4>{k + 1}. {nameOf(m)}</h4>
            <Mol mol={m} bond={32} highlight={[ladderCarbon(m)]} label={`${tl("Step")} ${k + 1}: ${nameOf(m)}. ${tl("The carbon that carries the oxygen is marked.")}`} />
          </div>
        ))}
      </div>
      {stopped || (!peek.product && steps > 0) ? <Say tone="warn">{tl(STOP[stopped ?? (peek.product ? "none" : peek.why)])}</Say> : null}
      {!stopped && peek.product && steps > 0 ? <Say tone="good">{tl("One step up: the marked carbon has gained one bond to oxygen and lost one bond to hydrogen (or, in the last step, gained an oxygen).")}</Say> : null}
      {steps === 0 ? <Say>{tl("Press “oxidise one step” and watch the marked carbon.")}</Say> : null}
      <Readouts>
        <Readout label="Now" value={nameOf(now)} tone="amber" />
        <Readout label="Functional group" value={group ? GROUP_LABEL[group.id] : "–"} />
        <Readout label="Bonds from the marked carbon to oxygen" value={String(bondsToOxygen(now, c))} />
        <Readout label="Hydrogens on the marked carbon" value={String(hydrogens(now)[c])} />
        <Readout label="Formula" value={formula(now)} />
      </Readouts>
      <Note>{tl("The oxidising agent is left out: the lab shows only what happens to the organic molecule. Which agent is used, and whether the aldehyde is removed in time, decides where a real oxidation stops. Burning takes every carbon to the very top at once: carbon dioxide, four bonds to oxygen.")}</Note>
    </>
  );
}

/* ================================================================== */
/* 3.4  Kitchen chemistry workbench                                     */
/* ================================================================== */

type Colour = "red" | "purple" | "blue" | "green";
const COLOUR_MEANS: Record<Colour, string> = {
  red: "acidic",
  purple: "about neutral",
  blue: "slightly basic",
  green: "basic",
};
const LIQUIDS = ["vinegar", "lemon juice", "sparkling water", "tap water", "baking soda in water", "soapy water"];

const SUGAR_TESTS = [
  { id: "sugar", label: "table sugar (sucrose)", foams: true, why: "Yeast has an enzyme that splits sucrose into glucose and fructose, and it ferments both." },
  { id: "glucose", label: "glucose (dextrose)", foams: true, why: "Glucose is the sugar yeast takes in most readily." },
  { id: "sweetener", label: "sweetener tablet", foams: false, why: "A sweetener fits the sweetness receptor on your tongue, but not the enzymes of the yeast. To the yeast it is not food." },
  { id: "none", label: "nothing (control)", foams: false, why: "Without sugar there is nothing to ferment. This glass shows what the yeast does on its own." },
];

export function KitchenLab() {
  const tl = useTl();
  const { lang } = useLang();
  const [exp, setExp] = useState<"cabbage" | "oil" | "yeast">("cabbage");
  const [seen, setSeen] = useState<Record<string, Colour | "">>({});
  const [oilGuess, setOilGuess] = useState("");
  const [yeastGuess, setYeastGuess] = useState<Record<string, boolean>>({});
  const [reveal, setReveal] = useState(false);
  const logged = LIQUIDS.filter((l) => seen[l]);
  return (
    <>
      <Controls>
        <Segmented label="Experiment" options={[{ value: "cabbage", label: "red cabbage indicator" }, { value: "oil", label: "oil, water, washing-up liquid" }, { value: "yeast", label: "yeast and sweeteners" }]} value={exp} onChange={(v) => { setExp(v as "cabbage" | "oil" | "yeast"); setReveal(false); }} />
      </Controls>
      {exp === "cabbage" ? (
        <>
          <Say>{tl("Enter the colour you saw for each liquid. The bench sorts the liquids for you.")}</Say>
          <div className="cb-scroll">
            <table className="cb-table">
              <thead>
                <tr>
                  <th>{tl("Liquid")}</th>
                  <th>{tl("Colour you saw")}</th>
                  <th>{tl("That means")}</th>
                </tr>
              </thead>
              <tbody>
                {LIQUIDS.map((l) => (
                  <tr key={l}>
                    <td>{tl(l)}</td>
                    <td>
                      <select className="cb-select" aria-label={`${tl("Colour you saw")}: ${tl(l)}`} value={seen[l] ?? ""} onChange={(e) => setSeen({ ...seen, [l]: e.target.value as Colour | "" })}>
                        <option value="">{tl("not tested yet")}</option>
                        <option value="red">{tl("red to pink")}</option>
                        <option value="purple">{tl("purple (unchanged)")}</option>
                        <option value="blue">{tl("blue")}</option>
                        <option value="green">{tl("green to yellow-green")}</option>
                      </select>
                    </td>
                    <td>{seen[l] ? tl(COLOUR_MEANS[seen[l] as Colour]) : "–"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <Readouts>
            <Readout label="Liquids tested" value={`${logged.length} / ${LIQUIDS.length}`} />
            <Readout label="Acidic" value={String(logged.filter((l) => seen[l] === "red").length)} />
            <Readout label="About neutral" value={String(logged.filter((l) => seen[l] === "purple").length)} />
            <Readout label="Basic" value={String(logged.filter((l) => seen[l] === "blue" || seen[l] === "green").length)} />
          </Readouts>
          <div className="cb-stage">
            <h4>{tl("The acid in vinegar")}</h4>
            <Mol smiles="CC(O)=O" mode="full" bond={32} label={lang === "de" ? "Ethansäure (Essigsäure)" : "ethanoic acid (acetic acid)"} />
          </div>
          <Note>{tl("The dye of red cabbage is an anthocyanin, a molecule with several rings and OH groups. It takes up or gives off H⁺ depending on its surroundings, and each form absorbs different light. The colours given here are the usual ones. Yours may differ a little with the cabbage and the amount of dye.")}</Note>
        </>
      ) : null}
      {exp === "oil" ? (
        <>
          <Controls>
            <Segmented label="Your prediction: after shaking oil and water with one drop of washing-up liquid, the mixture will" options={[{ value: "separate", label: "separate as before" }, { value: "cloudy", label: "stay cloudy much longer" }, { value: "clear", label: "turn clear" }]} value={oilGuess} onChange={setOilGuess} />
            <Actions actions={[{ label: "show the explanation", onClick: () => setReveal(true), disabled: !oilGuess }]} />
          </Controls>
          {reveal ? (
            <>
              <Say tone={oilGuess === "cloudy" ? "good" : "warn"}>{tl("It stays cloudy much longer. The molecules of washing-up liquid have a water-loving head and an oil-loving chain. The chains dip into the oil droplets, the heads stay in the water, and the coated droplets can no longer merge.")}</Say>
              <div className="cb-stage">
                <h4>{tl("A soap-like molecule: long chain, water-loving head")}</h4>
                <Mol smiles="CCCCCCCCCCCCCCCCCC(O)=O" bond={22} label={tl("Stearic acid, the fatty acid behind a typical soap: a chain of 18 carbons with a COOH group at one end")} />
              </div>
            </>
          ) : (
            <Say>{tl("Predict first, then do the experiment, then open the explanation.")}</Say>
          )}
          <Readouts>
            <Readout label="Density of sunflower oil" value="0.92 g/cm³" />
            <Readout label="Density of water" value="1.00 g/cm³" />
            <Readout label="So the oil" value="floats" />
          </Readouts>
          <Note>{tl("The picture shows the fatty acid of a soap. Modern washing-up liquids use other molecules built on the same plan: a long hydrocarbon chain with a charged or strongly polar head.")}</Note>
        </>
      ) : null}
      {exp === "yeast" ? (
        <>
          <Say>{tl("Four glasses with the same amount of yeast and warm water. Tick the ones you expect to foam.")}</Say>
          <Controls>
            {SUGAR_TESTS.map((s) => (
              <Toggle key={s.id} label={s.label} value={!!yeastGuess[s.id]} onChange={(v) => setYeastGuess({ ...yeastGuess, [s.id]: v })} />
            ))}
            <Actions actions={[{ label: "show the explanation", onClick: () => setReveal(true) }]} />
          </Controls>
          {reveal ? (
            <div className="cb-scroll">
              <table className="cb-table">
                <thead>
                  <tr>
                    <th>{tl("Glass")}</th>
                    <th>{tl("You said")}</th>
                    <th>{tl("Usually")}</th>
                    <th>{tl("Why")}</th>
                  </tr>
                </thead>
                <tbody>
                  {SUGAR_TESTS.map((s) => (
                    <tr key={s.id}>
                      <td>{tl(s.label)}</td>
                      <td>{tl(yeastGuess[s.id] ? "foams" : "no foam")} {!!yeastGuess[s.id] === s.foams ? "✓" : "✗"}</td>
                      <td>{tl(s.foams ? "foams" : "no foam")}</td>
                      <td>{tl(s.why)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : null}
          <Readouts>
            <Readout label="Your predictions that match" value={reveal ? `${SUGAR_TESTS.filter((s) => !!yeastGuess[s.id] === s.foams).length} / ${SUGAR_TESTS.length}` : "–"} />
            <Readout label="The reaction" value="C₆H₁₂O₆ → 2 C₂H₅OH + 2 CO₂" />
          </Readouts>
          <Note>{tl("“Usually” is what normally happens with fresh baker's yeast in about 20 to 40 minutes. Some sweetener tablets contain a little real sugar or lactose as filler and may foam weakly. If yours does, read the list of ingredients: that is a result too.")}</Note>
        </>
      ) : null}
    </>
  );
}
