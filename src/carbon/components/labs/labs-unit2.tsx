"use client";

import { useState } from "react";
import { Actions, Controls, Readout, Readouts, Segmented, Slider, useTl } from "@/carbon/components/controls";
import { useLang } from "@/carbon/lib/i18n";
import Mol from "@/carbon/components/Mol";
import { Chart, GROUP_LABEL, Legend, Note, Say, num, signed } from "./kit";
import { formula, hydrogens, molarMass, parse, type Mol as Molecule } from "@/carbon/lib/chem/mol";
import { detectGroups, type GroupId } from "@/carbon/lib/chem/detect";
import { LIB_BY_ID, lib } from "@/carbon/lib/chem/library";
import { PROPS, SERIES } from "@/carbon/lib/chem/data";

export { AmideLab } from "./join";

/* ================================================================== */
/* 2.1  Same size, different group                                      */
/* ================================================================== */

const SAME_SIZE = ["propane", "dimethyl-ether", "ethanal", "ethanol", "methanoic-acid"];

/** Can a molecule give a hydrogen bond (O–H or N–H), take one (an O or N), or neither? */
function bonding(m: Molecule): "both" | "takes" | "none" {
  const hs = hydrogens(m);
  const on = m.atoms.map((a, i) => i).filter((i) => m.atoms[i].el === "O" || m.atoms[i].el === "N");
  if (on.some((i) => hs[i] > 0)) return "both";
  return on.length ? "takes" : "none";
}

const BONDING_TEXT = {
  both: "It has an O–H: its molecules give hydrogen bonds to each other and take them.",
  takes: "It has an oxygen but no O–H: the molecule is polar and can take a hydrogen bond from water, but its own molecules cannot give each other any.",
  none: "No oxygen, no polar bond: only the weak attraction between electron clouds holds these molecules together.",
} as const;

function solubilityText(id: string, tl: (s: string) => string): string {
  const s = PROPS[id]?.sol;
  if (s === undefined) return tl("not in this table");
  if (s === "miscible") return tl("mixes in any ratio");
  return `${num(s, s < 1 ? 3 : 0)} g/L`;
}

export function GroupSwapLab() {
  const tl = useTl();
  const { lang } = useLang();
  const libName = (id: string) => (lang === "de" ? LIB_BY_ID[id].de : LIB_BY_ID[id].en);
  const [view, setView] = useState<"groups" | "chain">("groups");
  const [pick, setPick] = useState("ethanol");
  const [n, setN] = useState(2);
  const alcoholId = SERIES.alcohol[n] as string;
  const alkaneId = SERIES.alkane[n] as string;
  const shown = view === "groups" ? pick : alcoholId;
  const m = lib(shown);
  const bp = PROPS[shown]?.bp;
  const series = (ids: Array<string | null>) => ids.map((id, k) => ({ k, bp: id ? PROPS[id]?.bp : undefined })).filter((p): p is { k: number; bp: number } => p.bp !== undefined && p.k <= 5);
  return (
    <>
      <Controls>
        <Segmented label="Compare" options={[{ value: "groups", label: "different groups, same size" }, { value: "chain", label: "one group, longer chain" }]} value={view} onChange={(v) => setView(v as "groups" | "chain")} />
        {view === "groups" ? (
          <Segmented label="Molecule" options={SAME_SIZE.map((id) => ({ value: id, label: formula(lib(id)) + " · " + libName(id).split(" (")[0] }))} value={pick} onChange={setPick} />
        ) : (
          <Slider label="Carbon atoms in the alcohol" min={1} max={5} step={1} value={n} onChange={setN} />
        )}
      </Controls>
      <div className="cb-stage">
        <Mol mol={m} mode={m.atoms.length <= 3 ? "full" : "skeletal"} bond={34} label={libName(shown)} />
      </div>
      <Say>{tl(BONDING_TEXT[bonding(m)])}</Say>
      <Readouts>
        <Readout label="Name" value={libName(shown)} tone="amber" />
        <Readout label="Molar mass" value={`${num(molarMass(m), 1)} g/mol`} />
        <Readout label="Boiling point (measured)" value={bp === undefined ? "not in this table" : `${signed(bp, 1)} °C`} />
        <Readout label="Solubility in water (measured)" value={solubilityText(shown, tl)} />
        {view === "chain" ? <Readout label="Alkane with as many carbons boils at" value={`${signed(PROPS[alkaneId]?.bp ?? 0, 1)} °C`} /> : null}
      </Readouts>
      <div className="cb-stage">
        {view === "groups" ? (
          <Chart
            label="Measured boiling points of five molecules of nearly the same molar mass: propane, dimethyl ether, ethanal, ethanol and methanoic acid"
            x={{ min: 0, max: 5, ticks: [], title: "" }}
            y={{ min: -60, max: 120, ticks: [-60, -30, 0, 30, 60, 90, 120], title: "boiling point in °C", fmt: (v) => signed(v) }}
            height={270}
          >
            {(p) => {
              const bw = Math.min(46, (p.right - p.left) / 6.5);
              return (
                <>
                  <line x1={p.left} x2={p.right} y1={p.py(0)} y2={p.py(0)} stroke="var(--muted)" strokeWidth={1} />
                  {SAME_SIZE.map((id, k) => {
                    const v = PROPS[id]?.bp ?? 0;
                    const x = p.px(k + 0.5);
                    const top = Math.min(p.py(v), p.py(0));
                    return (
                      <g key={id}>
                        <rect x={x - bw / 2} y={top} width={bw} height={Math.abs(p.py(v) - p.py(0))} fill={id === pick ? "var(--accent)" : "var(--accent-dim)"} />
                        <text x={x} y={v >= 0 ? p.py(v) - 9 : p.py(v) + 11} textAnchor="middle" dominantBaseline="central" fill="var(--text)">
                          {tl(signed(v, 0))}
                        </text>
                        <text x={x} y={p.bottom + 14} textAnchor="middle" dominantBaseline="central" fill={id === pick ? "var(--text)" : "var(--muted)"}>
                          {k + 1}
                        </text>
                      </g>
                    );
                  })}
                </>
              );
            }}
          </Chart>
        ) : (
          <Chart
            label="Measured boiling points of the alcohols with one to five carbons and of the alkanes with the same number of carbons"
            x={{ min: 0.5, max: 5.5, ticks: [1, 2, 3, 4, 5], title: "carbon atoms" }}
            y={{ min: -200, max: 200, ticks: [-200, -100, 0, 100, 200], title: "boiling point in °C", fmt: (v) => signed(v) }}
          >
            {(p) => (
              <>
                {series(SERIES.alkane).map((pt) => (
                  <circle key={`a${pt.k}`} cx={p.px(pt.k)} cy={p.py(pt.bp)} r={4.5} fill="var(--muted)" stroke="#0c1017" />
                ))}
                {series(SERIES.alcohol).map((pt) => (
                  <circle key={`o${pt.k}`} cx={p.px(pt.k)} cy={p.py(pt.bp)} r={5} fill="#f26d6d" stroke="#0c1017" />
                ))}
                <line x1={p.px(n)} x2={p.px(n)} y1={p.py(PROPS[alkaneId]?.bp ?? 0)} y2={p.py(PROPS[alcoholId]?.bp ?? 0)} stroke="var(--accent)" strokeWidth={2} strokeDasharray="4 3" />
              </>
            )}
          </Chart>
        )}
        {view === "groups" ? (
          <ol className="cb-legend" style={{ listStyle: "decimal inside" }}>
            {SAME_SIZE.map((id) => (
              <li key={id}>{libName(id).split(" (")[0]}</li>
            ))}
          </ol>
        ) : (
          <Legend items={[{ color: "#f26d6d", text: "alcohols (one OH at the end)" }, { color: "var(--muted)", text: "alkanes" }, { color: "var(--accent)", text: "the gap the OH group makes", dashed: true }]} />
        )}
      </div>
      <Note>{tl("All values are measured. The five molecules of the first view have molar masses between 44 and 46 g/mol, so size alone cannot explain the spread of their boiling points.")}</Note>
    </>
  );
}

/* ================================================================== */
/* 2.2  Spot the group                                                  */
/* ================================================================== */

const SPOT: Array<{ smiles: string; group: GroupId }> = [
  { smiles: "CCC=O", group: "aldehyde" },
  { smiles: "CC(=O)OC", group: "ester" },
  { smiles: "CCC(O)=O", group: "acid" },
  { smiles: "CC(=O)CC", group: "ketone" },
  { smiles: "CCOC", group: "ether" },
  { smiles: "CC(N)=O", group: "amide" },
  { smiles: "CC(O)CC", group: "alcohol" },
  { smiles: "CCOC(=O)CC", group: "ester" },
  { smiles: "CCCCC=O", group: "aldehyde" },
  { smiles: "CCC(=O)NC", group: "amide" },
  { smiles: "CC(C)C(C)=O", group: "ketone" },
  { smiles: "COC(C)C", group: "ether" },
  { smiles: "CC(C)C(O)=O", group: "acid" },
  { smiles: "CC(C)CO", group: "alcohol" },
  { smiles: "CCC(=O)CC", group: "ketone" },
  { smiles: "COC(=O)CCC", group: "ester" },
];

const CHOICES: GroupId[] = ["alcohol", "ether", "aldehyde", "ketone", "acid", "ester", "amide"];

const TELL: Partial<Record<GroupId, string>> = {
  alcohol: "An OH on a carbon that has no C=O: an alcohol.",
  ether: "An oxygen between two carbons, neither of them a C=O carbon: an ether.",
  aldehyde: "A C=O at the end of the chain, so its carbon still carries an H: an aldehyde.",
  ketone: "A C=O with a carbon on either side: a ketone.",
  acid: "C=O and OH on the same carbon: a carboxylic acid.",
  ester: "C=O and, on the same carbon, an O that leads on to another carbon: an ester.",
  amide: "C=O with a nitrogen on the same carbon: an amide.",
};

export function SpotGroupLab() {
  const tl = useTl();
  const [at, setAt] = useState(0);
  const [answer, setAnswer] = useState<GroupId | null>(null);
  const [score, setScore] = useState({ right: 0, asked: 0 });
  const item = SPOT[at];
  const m = parse(item.smiles);
  const match = detectGroups(m).find((g) => g.id === item.group);
  const right = answer === item.group;
  const choose = (g: GroupId) => {
    if (answer !== null) return;
    setAnswer(g);
    setScore({ right: score.right + (g === item.group ? 1 : 0), asked: score.asked + 1 });
  };
  return (
    <>
      <div className="cb-stage">
        <Mol mol={m} bond={38} highlight={answer !== null && match ? match.atoms : []} label={tl(answer === null ? "A molecule with one functional group. Which group is it?" : "The same molecule with its functional group marked")} />
      </div>
      <Controls>
        <Actions label="Which group is this?" actions={CHOICES.map((g) => ({ label: GROUP_LABEL[g], onClick: () => choose(g), active: answer === null ? undefined : g === item.group, disabled: answer !== null && g !== item.group && g !== answer }))} />
        <Actions actions={[{ label: "next molecule →", onClick: () => { setAt((at + 1) % SPOT.length); setAnswer(null); }, disabled: answer === null }]} />
      </Controls>
      {answer === null ? (
        <Say>{tl("Find the oxygen or nitrogen first. Then ask: is there a C=O? What else sits on that carbon?")}</Say>
      ) : (
        <Say tone={right ? "good" : "warn"}>
          {tl(right ? "Right." : "Not this one.")} {tl(TELL[item.group] ?? "")}
        </Say>
      )}
      <Readouts>
        <Readout label="Molecule" value={`${at + 1} / ${SPOT.length}`} />
        <Readout label="Right so far" value={`${score.right} / ${score.asked}`} tone={score.asked && score.right === score.asked ? "good" : undefined} />
        <Readout label="Formula" value={formula(m)} />
      </Readouts>
      <Note>{tl("Each molecule here has exactly one of the seven groups. Real molecules often carry several, and then the groups can change each other's behaviour.")}</Note>
    </>
  );
}
