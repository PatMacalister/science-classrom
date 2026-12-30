"use client";

import { useState } from "react";
import { Actions, Controls, Readout, Readouts, Segmented, Select, Slider, useTl } from "@/carbon/components/controls";
import { useLang } from "@/carbon/lib/i18n";
import Mol, { useWidth } from "@/carbon/components/Mol";
import { Chart, Legend, Note, Say, Sketcher, emptySketch, num, signed, useGroupText, useNameText, type SketchState } from "./kit";
import { MASS, composition, formula, molarMass, parse, problems, ringCount, unsaturation, type Mol as Molecule } from "@/carbon/lib/chem/mol";
import { stereocentres } from "@/carbon/lib/chem/canon";
import { detectGroups } from "@/carbon/lib/chem/detect";
import { condense } from "@/carbon/lib/chem/build";
import { LIB_BY_ID, lib } from "@/carbon/lib/chem/library";
import { FATTY } from "@/carbon/lib/chem/data";

/* ================================================================== */
/* 6.1  Fatty acids                                                     */
/* ================================================================== */

export function FattyAcidLab() {
  const tl = useTl();
  const { lang } = useLang();
  const [view, setView] = useState<"doubles" | "length">("doubles");
  const [doubles, setDoubles] = useState(1);
  const [length, setLength] = useState(18);
  const family = view === "doubles" ? FATTY.filter((f) => f.carbons === 18) : FATTY.filter((f) => f.doubles === 0);
  const one = view === "doubles" ? family.find((f) => f.doubles === doubles) ?? family[0] : family.find((f) => f.carbons === length) ?? family[0];
  const m = lib(one.id);
  const name = (lang === "de" ? LIB_BY_ID[one.id].de : LIB_BY_ID[one.id].en).split(" (")[0];
  const key = (f: (typeof FATTY)[number]) => (view === "doubles" ? f.doubles : f.carbons);
  const xs = family.map(key);
  return (
    <>
      <Controls>
        <Segmented label="Compare" options={[{ value: "doubles", label: "18 carbons, more or fewer double bonds" }, { value: "length", label: "no double bonds, longer or shorter chain" }]} value={view} onChange={(v) => setView(v as "doubles" | "length")} />
        {view === "doubles" ? (
          <Slider label="C=C double bonds in the chain" min={0} max={3} step={1} value={doubles} onChange={setDoubles} />
        ) : (
          <Segmented label="Carbon atoms" options={[{ value: "12", label: "12" }, { value: "16", label: "16" }, { value: "18", label: "18" }]} value={String(length)} onChange={(v) => setLength(Number(v))} />
        )}
      </Controls>
      <div className="cb-stage">
        <h4>{name}</h4>
        <Mol mol={m} bond={20} least={15} label={`${name}: ${tl("a chain of carbon atoms with a COOH group at one end")} (${one.carbons} C, ${one.doubles} C=C cis)`} />
      </div>
      <Readouts>
        <Readout label="Shorthand (carbons : double bonds)" value={`${one.carbons}:${one.doubles}`} />
        <Readout label="Formula" value={formula(m)} />
        <Readout label="Melting point (measured)" value={Number.isInteger(one.mp) ? `${tl("about")} ${signed(one.mp, 0)} °C` : `${signed(one.mp, 1)} °C`} tone="amber" />
        <Readout label="At 20 °C it is" value={one.mp > 20 ? "a solid" : "a liquid"} />
        <Readout label="Hydrogen needed to saturate one molecule" value={`${one.doubles} H₂`} />
        <Readout label="Plentiful in" value={one.found} />
      </Readouts>
      <div className="cb-stage">
        <Chart
          label={view === "doubles" ? "Measured melting points of four fatty acids with 18 carbons and zero to three cis double bonds" : "Measured melting points of three saturated fatty acids with 12, 16 and 18 carbons"}
          x={{ min: Math.min(...xs) - 0.6 * (view === "doubles" ? 1 : 2), max: Math.max(...xs) + 0.6 * (view === "doubles" ? 1 : 2), ticks: xs, title: view === "doubles" ? "C=C double bonds" : "carbon atoms" }}
          y={{ min: -20, max: 80, ticks: [-20, 0, 20, 40, 60, 80], title: "melting point in °C", fmt: (v) => signed(v) }}
          height={250}
        >
          {(p) => (
            <>
              <line x1={p.left} x2={p.right} y1={p.py(20)} y2={p.py(20)} stroke="#4cc9f0" strokeDasharray="4 4" />
              {family.map((f) => (
                <g key={f.id}>
                  <circle cx={p.px(key(f))} cy={p.py(f.mp)} r={f.id === one.id ? 8 : 5} fill={f.id === one.id ? "var(--accent)" : "var(--muted)"} stroke="#0c1017" />
                  <text x={p.px(key(f))} y={p.py(f.mp) + (f.mp > 20 || f.mp < 0 ? -17 : 19)} textAnchor="middle" dominantBaseline="central" fill="var(--text)">
                    {tl(signed(f.mp, 0))}
                  </text>
                </g>
              ))}
            </>
          )}
        </Chart>
        <Legend items={[{ color: "var(--accent)", text: "the chosen acid" }, { color: "var(--muted)", text: "the others (measured)" }, { color: "#4cc9f0", text: "room temperature", dashed: true }]} />
      </div>
      <Say>
        {tl(
          view === "doubles"
            ? "Each cis double bond puts a rigid kink into the chain. Kinked chains cannot lie close together, the attraction between them is weaker, and the melting point falls."
            : "Longer chains touch along more atoms. The attraction between them adds up, and the melting point rises.",
        )}
      </Say>
      <Note>{tl("All melting points are measured values for the free fatty acids. A fat is an ester of three such acids with glycerol, and natural fats are mixtures, so they soften over a range of temperature. The drawing is flat and shows the kink of a cis double bond only roughly.")}</Note>
    </>
  );
}

/* ================================================================== */
/* 6.2  Peptide builder                                                 */
/* ================================================================== */

const AMINO = [
  { id: "glycine", code: "Gly" },
  { id: "alanine", code: "Ala" },
  { id: "serine", code: "Ser" },
  { id: "valine", code: "Val" },
  { id: "cysteine", code: "Cys" },
  { id: "phenylalanine", code: "Phe" },
];
const MAX_RESIDUES = 5;

export function PeptideLab() {
  const tl = useTl();
  const { lang } = useLang();
  const [seq, setSeq] = useState<string[]>(["glycine", "alanine"]);
  const libName = (id: string) => (lang === "de" ? LIB_BY_ID[id].de : LIB_BY_ID[id].en);
  let chain: Molecule | null = null;
  for (const id of seq) {
    if (!chain) chain = lib(id);
    else chain = condense(chain, lib(id), "amide")?.product ?? chain;
  }
  const links = chain ? detectGroups(chain).filter((g) => g.id === "amide") : [];
  const code = (id: string) => AMINO.find((a) => a.id === id)?.code ?? "?";
  const parts = seq.reduce((s, id) => s + molarMass(lib(id)), 0);
  return (
    <>
      <Controls>
        <Actions label="Add an amino acid to the right-hand end" actions={AMINO.map((a) => ({ label: `${a.code} · ${libName(a.id)}`, onClick: () => setSeq([...seq, a.id]), disabled: seq.length >= MAX_RESIDUES }))} />
        <Actions label="Chain" actions={[{ label: "remove the last one", onClick: () => setSeq(seq.slice(0, -1)), disabled: seq.length === 0 }, { label: "reverse the order", onClick: () => setSeq([...seq].reverse()), disabled: seq.length < 2 }, { label: "clear", onClick: () => setSeq([]), disabled: seq.length === 0 }]} />
      </Controls>
      <div className="cb-stage">
        <h4>{seq.length ? seq.map(code).join("–") : tl("no amino acid yet")}</h4>
        {chain ? (
          <Mol mol={chain} bond={26} highlight={links.flatMap((g) => g.atoms.slice(0, 3))} label={`${tl("Peptide")} ${seq.map(code).join("–")}. ${tl("The atoms of each peptide bond are marked.")}`} />
        ) : (
          <p className="cb-empty">{tl("Add an amino acid to begin.")}</p>
        )}
      </div>
      {chain ? (
        <Readouts>
          <Readout label="Amino acids in the chain" value={String(seq.length)} />
          <Readout label="Peptide bonds" value={String(links.length)} tone="amber" />
          <Readout label="Water molecules set free" value={String(Math.max(0, seq.length - 1))} />
          <Readout label="Formula" value={formula(chain)} />
          <Readout label="Mass check" value={`${num(parts, 1)} − ${Math.max(0, seq.length - 1)} · 18.0 = ${num(molarMass(chain), 1)} g/mol`} />
          <Readout label="Different chains of this length from 20 amino acids" value={String(20 ** seq.length).replace(/\B(?=(\d{3})+(?!\d))/g, ",")} />
        </Readouts>
      ) : null}
      <Say>{tl("A peptide has a direction. The left-hand end keeps its free NH₂ group, the right-hand end its free COOH group. Reverse the order and you get a different molecule with the same formula.")}</Say>
      <Note>{tl("Simplified: the lab draws the chain flat and uncharged, and offers six of the twenty amino acids. In water the end groups carry charges, and a real chain folds into a three-dimensional shape. A cell builds peptides on the ribosome, one amino acid at a time, from activated building blocks.")}</Note>
    </>
  );
}

/* ================================================================== */
/* 6.3  The three-point fit                                             */
/* ================================================================== */

type Site = "hbond" | "charge" | "greasy" | "small";
const SITE_COLOR: Record<Site, string> = { hbond: "#f26d6d", charge: "#4cc9f0", greasy: "#fbbf24", small: "#8b98ad" };
const SITE_LETTER: Record<Site, string> = { hbond: "OH", charge: "N⁺", greasy: "R", small: "H" };
const SITE_WORD: Record<Site, string> = { hbond: "a group that forms hydrogen bonds", charge: "a positively charged group", greasy: "a hydrocarbon group", small: "a plain hydrogen" };

/** The pocket's three contact points, clockwise from the top, seen from above. */
const POCKET: Site[] = ["hbond", "charge", "greasy"];

const CANDIDATES: Array<{ id: string; label: string; arms: Site[]; about: string }> = [
  { id: "A", label: "molecule A", arms: ["hbond", "charge", "greasy"], about: "It has all three groups, in the order the pocket expects." },
  { id: "B", label: "molecule B: the mirror image of A", arms: ["hbond", "greasy", "charge"], about: "The same three groups, arranged as the mirror image." },
  { id: "C", label: "molecule C: the OH replaced by H", arms: ["small", "charge", "greasy"], about: "Like A, but without the group that forms hydrogen bonds." },
  { id: "D", label: "molecule D: no charged group", arms: ["hbond", "small", "greasy"], about: "Like A, but the charged group is missing." },
];

export function PocketLab() {
  const tl = useTl();
  const [ref, width] = useWidth<HTMLDivElement>();
  const [id, setId] = useState("A");
  const [turn, setTurn] = useState(0);
  const cand = CANDIDATES.find((c) => c.id === id) ?? CANDIDATES[0];
  const arms = [0, 1, 2].map((k) => cand.arms[(k + turn) % 3]);
  const hits = arms.filter((a, k) => a === POCKET[k]).length;
  const best = Math.max(...[0, 1, 2].map((t) => [0, 1, 2].filter((k) => cand.arms[(k + t) % 3] === POCKET[k]).length));
  const w = width || 320;
  const h = 306;
  const cx = w / 2;
  const cy = 153;
  const R = Math.min(122, w / 2 - 46);
  const r = R * 0.42;
  const at = (k: number, rad: number) => {
    const a = -Math.PI / 2 + (k * 2 * Math.PI) / 3;
    return [cx + rad * Math.cos(a), cy + rad * Math.sin(a)] as const;
  };
  return (
    <>
      <Controls>
        <Select label="Molecule to try" options={CANDIDATES.map((c) => ({ value: c.id, label: c.label }))} value={id} onChange={(v) => { setId(v); setTurn(0); }} />
        <Actions label="Turn the molecule in the pocket" actions={[{ label: "⟲ turn left", onClick: () => setTurn((turn + 1) % 3) }, { label: "turn right ⟳", onClick: () => setTurn((turn + 2) % 3) }]} />
      </Controls>
      <div className="cb-stage">
        <div className="cb-chartbox" ref={ref}>
          <svg className="cb-chart" role="img" aria-label={tl("A schematic binding pocket with three contact points and a molecule with three groups sitting in it. A contact counts when the group and the contact point are of the same kind.")} width={w} height={h} viewBox={`0 0 ${w} ${h}`} fontFamily="'Segoe UI', system-ui, sans-serif" fontSize={13}>
            <circle cx={cx} cy={cy} r={R + 27} fill="#131c29" stroke="var(--line)" />
            {POCKET.map((s, k) => {
              const [x, y] = at(k, R);
              const [mx, my] = at(k, r);
              const ok = arms[k] === s;
              return (
                <g key={k}>
                  <line x1={cx} y1={cy} x2={mx} y2={my} stroke="#c9d3e0" strokeWidth={4} />
                  {ok ? <line x1={at(k, r + 20)[0]} y1={at(k, r + 20)[1]} x2={at(k, R - 20)[0]} y2={at(k, R - 20)[1]} stroke="#4ade80" strokeWidth={3} strokeDasharray="3 5" /> : null}
                  <rect x={x - 38} y={y - 15} width={76} height={30} rx={8} fill="#16202e" stroke={SITE_COLOR[s]} strokeWidth={ok ? 3 : 1.5} />
                  <text x={x} y={y} textAnchor="middle" dominantBaseline="central" fill={SITE_COLOR[s]}>
                    {tl(s === "hbond" ? "H bond" : s === "charge" ? "− charge" : "oily")}
                  </text>
                  <circle cx={mx} cy={my} r={17} fill={SITE_COLOR[arms[k]]} stroke="#0c1017" />
                  <text x={mx} y={my} textAnchor="middle" dominantBaseline="central" fill="#10161f" fontWeight={700}>
                    {SITE_LETTER[arms[k]]}
                  </text>
                </g>
              );
            })}
            <circle cx={cx} cy={cy} r={13} fill="#8b98ad" stroke="#0c1017" />
            <text x={cx} y={cy} textAnchor="middle" dominantBaseline="central" fill="#10161f" fontWeight={700}>
              C
            </text>
          </svg>
        </div>
        <Legend items={[{ color: SITE_COLOR.hbond, text: "hydrogen bond: OH meets a partner for hydrogen bonds" }, { color: SITE_COLOR.charge, text: "charge: N⁺ meets a negative group of the pocket" }, { color: SITE_COLOR.greasy, text: "oily: a hydrocarbon group R meets an oily hollow" }, { color: "#4ade80", text: "a contact that holds", dashed: true }]} />
      </div>
      <Say tone={hits === 3 ? "good" : best === 3 ? undefined : "warn"}>
        {tl(cand.about)} {tl(hits === 3 ? "All three contacts hold: the molecule fits." : best === 3 ? "Keep turning: there is a position in which all three hold." : "Turn it as you like: all three contacts never hold at once.")}
      </Say>
      <Readouts>
        <Readout label="Contacts that hold now" value={`${hits} / 3`} tone={hits === 3 ? "good" : "warn"} />
        <Readout label="Best this molecule can do" value={`${best} / 3`} tone={best === 3 ? "good" : "amber"} />
        <Readout label="Group at the top" value={SITE_WORD[arms[0]]} />
        <Readout label="Group at the lower right" value={SITE_WORD[arms[1]]} />
        <Readout label="Group at the lower left" value={SITE_WORD[arms[2]]} />
      </Readouts>
      <Note>{tl("A cartoon, not a real receptor or a real medicine. The molecule is seen from above, with its fourth group pointing up, away from the pocket. Real pockets are three-dimensional and flexible, real contacts differ in strength, and a molecule that fits must still reach the pocket and be safe. The lab only shows why the shape and the handedness of a molecule matter.")}</Note>
    </>
  );
}

/* ================================================================== */
/* 6.4  Molecule portrait workbench                                     */
/* ================================================================== */

const EVERYDAY = ["citric-acid", "vanillin", "menthol", "caffeine", "limonene", "lactic-acid", "glucose", "methyl-salicylate", "glycerol"];

export function PortraitLab() {
  const tl = useTl();
  const { lang } = useLang();
  const nameOf = useNameText();
  const groupText = useGroupText();
  const [source, setSource] = useState<"shelf" | "sketch">("shelf");
  const [id, setId] = useState("vanillin");
  const [sketch, setSketch] = useState<SketchState>(() => emptySketch(parse("CC(O)=O")));
  const shelf = EVERYDAY.filter((x) => LIB_BY_ID[x]);
  const m = source === "shelf" ? lib(id) : sketch.mol;
  const ok = m.atoms.length > 0 && problems(m).length === 0;
  const name = source === "shelf" ? (lang === "de" ? LIB_BY_ID[id].de : LIB_BY_ID[id].en) : ok ? nameOf(m) : "–";
  const comp = ok ? composition(m) : {};
  const mass = ok ? molarMass(m) : 0;
  const groups = ok ? detectGroups(m) : [];
  return (
    <>
      <Controls>
        <Segmented label="Molecule" options={[{ value: "shelf", label: "from the shelf" }, { value: "sketch", label: "draw your own" }]} value={source} onChange={(v) => setSource(v as "shelf" | "sketch")} />
        {source === "shelf" ? <Select label="Everyday molecule" options={shelf.map((x) => ({ value: x, label: (lang === "de" ? LIB_BY_ID[x].de : LIB_BY_ID[x].en).split(" (")[0] }))} value={id} onChange={setId} /> : null}
      </Controls>
      {source === "sketch" ? (
        <Sketcher state={sketch} onChange={setSketch} label="Your molecule for the portrait" />
      ) : (
        <div className="cb-stage">
          <h4>{name}</h4>
          <Mol mol={m} bond={30} highlight={groups.flatMap((g) => g.atoms)} label={`${name}. ${tl("The atoms of its functional groups are marked.")}`} />
        </div>
      )}
      {ok ? (
        <>
          <Readouts>
            <Readout label="Name" value={name} tone="amber" />
            <Readout label="Formula" value={formula(m)} />
            <Readout label="Molar mass" value={`${num(mass, 2)} g/mol`} />
            <Readout label="Functional groups" value={groupText(m)} />
            <Readout label="Rings" value={String(ringCount(m))} />
            <Readout label="Rings plus double bonds" value={String(unsaturation(m))} />
            <Readout label="Carbons with four different neighbours" value={String(stereocentres(m).length)} />
            <Readout label="Groups that can give hydrogen bonds (O–H, N–H)" value={String(groups.filter((g) => g.id === "alcohol" || g.id === "acid" || g.id === "phenol" || g.id === "amine" || g.id === "amide").length)} />
          </Readouts>
          <div className="cb-scroll">
            <table className="cb-table">
              <thead>
                <tr>
                  <th>{tl("Element")}</th>
                  <th>{tl("Atoms")}</th>
                  <th>{tl("Share of the mass")}</th>
                </tr>
              </thead>
              <tbody>
                {Object.keys(comp).sort().map((el) => (
                  <tr key={el}>
                    <td>{el}</td>
                    <td className="n">{comp[el]}</td>
                    <td className="n">{tl(`${num((100 * comp[el] * MASS[el as keyof typeof MASS]) / mass, 1)} %`)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      ) : (
        <Say tone="warn">{tl("Finish the drawing first: every atom needs the right number of bonds.")}</Say>
      )}
      <Note>{tl("The bench reports what follows from the structure alone: formula, mass, groups, rings. It knows nothing about taste, smell, effect or safety. Those you look up in a reliable source and write into your portrait yourself, with the source.")}</Note>
    </>
  );
}
