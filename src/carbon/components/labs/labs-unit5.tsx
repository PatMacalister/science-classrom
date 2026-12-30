"use client";

import { useState } from "react";
import { Controls, Readout, Readouts, Segmented, Select, Slider, PickSlider, subs, useTl } from "@/carbon/components/controls";
import { useLang } from "@/carbon/lib/i18n";
import Mol, { useWidth } from "@/carbon/components/Mol";
import { Chart, Legend, Note, Say, num, signed } from "./kit";
import { formula, molarMass, parse } from "@/carbon/lib/chem/mol";
import { addPolymer, condensationPolymer } from "@/carbon/lib/chem/build";
import { FRACTIONS, LONG_ALKANE_BP, PLASTICS, PROPS, SERIES } from "@/carbon/lib/chem/data";

/* ================================================================== */
/* 5.1  Chain grower                                                    */
/* ================================================================== */

const MONOMERS = [
  { smiles: "C=C", name: "ethene", polymer: "polyethylene (PE)" },
  { smiles: "CC=C", name: "propene", polymer: "polypropylene (PP)" },
  { smiles: "ClC=C", name: "chloroethene (vinyl chloride)", polymer: "polyvinyl chloride (PVC)" },
  { smiles: "FC(F)=C(F)F", name: "tetrafluoroethene", polymer: "polytetrafluoroethylene (PTFE)" },
  { smiles: "C=CC1=CC=CC=C1", name: "styrene", polymer: "polystyrene (PS)" },
];

const PAIRS = [
  { id: "pet", kind: "ester" as const, acid: "OC(=O)C1=CC=C(C=C1)C(O)=O", partner: "OCCO", acidName: "benzene-1,4-dicarboxylic acid", partnerName: "ethane-1,2-diol", polymer: "a polyester: PET" },
  { id: "nylon", kind: "amide" as const, acid: "OC(=O)CCCCC(O)=O", partner: "NCCCCCCN", acidName: "hexanedioic acid", partnerName: "hexane-1,6-diamine", polymer: "a polyamide: nylon 6,6" },
];

const big = (v: number) => Math.round(v).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");

export function ChainLab() {
  const tl = useTl();
  const [view, setView] = useState<"addition" | "condensation">("addition");
  const [mono, setMono] = useState("C=C");
  const [n, setN] = useState(4);
  const [pairId, setPairId] = useState("pet");
  const [pairs, setPairs] = useState(1);
  const m = parse(mono);
  const info = MONOMERS.find((x) => x.smiles === mono) ?? MONOMERS[0];
  const chain = addPolymer(m, n);
  const pair = PAIRS.find((x) => x.id === pairId) ?? PAIRS[0];
  const acid = parse(pair.acid);
  const partner = parse(pair.partner);
  const cond = condensationPolymer(acid, partner, pair.kind, pairs);
  const len = m.atoms.length;
  return (
    <>
      <Controls>
        <Segmented label="How the chain grows" options={[{ value: "addition", label: "addition: double bonds open" }, { value: "condensation", label: "condensation: water leaves" }]} value={view} onChange={(v) => setView(v as "addition" | "condensation")} />
        {view === "addition" ? (
          <>
            <Select label="Monomer" options={MONOMERS.map((x) => ({ value: x.smiles, label: x.name }))} value={mono} onChange={setMono} />
            <Slider label="Monomers joined" min={1} max={8} step={1} value={n} onChange={setN} />
          </>
        ) : (
          <>
            <Segmented label="Pair of monomers" options={PAIRS.map((x) => ({ value: x.id, label: x.polymer }))} value={pairId} onChange={setPairId} />
            <Slider label="Pairs joined" min={1} max={3} step={1} value={pairs} onChange={setPairs} />
          </>
        )}
      </Controls>
      {view === "addition" && chain ? (
        <>
          <div className="cb-pair">
            <div className="cb-stage">
              <h4>{tl("Monomer")}: {tl(info.name)}</h4>
              <Mol mol={m} bond={34} label={tl(info.name)} />
            </div>
            <div className="cb-stage">
              <h4>{tl("Chain of")} {n}: {tl(info.polymer)}</h4>
              <Mol mol={chain} bond={26} highlight={n >= 2 ? Array.from({ length: len }, (_, k) => len + k) : []} label={`${tl("A chain made of")} ${n} ${tl("monomers of")} ${tl(info.name)}. ${tl("One repeating unit is marked.")}`} />
            </div>
          </div>
          <Readouts>
            <Readout label="Formula of the monomer" value={formula(m)} />
            <Readout label="Formula of this chain (ends capped with H)" value={formula(chain)} tone="amber" />
            <Readout label="C=C double bonds left" value="0" />
            <Readout label="Molar mass of one repeating unit" value={`${num(molarMass(m), 2)} g/mol`} />
            <Readout label="Molar mass of a real chain of 10,000 units" value={`${big(molarMass(m) * 10000)} g/mol`} />
            <Readout label="Other products" value="none" tone="good" />
          </Readouts>
          <Say>{tl("Every monomer opens its double bond and uses the two freed bonds to hold on to its neighbours. Nothing is split off: the chain contains every atom of the monomers.")}</Say>
        </>
      ) : null}
      {view === "condensation" && cond ? (
        <>
          <div className="cb-pair">
            <div className="cb-stage">
              <h4>{tl(pair.acidName)}</h4>
              <Mol mol={acid} bond={26} label={`${tl(pair.acidName)}: ${tl("a molecule with an acid group at each end")}`} />
            </div>
            <div className="cb-stage">
              <h4>{tl(pair.partnerName)}</h4>
              <Mol mol={partner} bond={26} label={`${tl(pair.partnerName)}: ${tl(pair.kind === "ester" ? "a molecule with an OH group at each end" : "a molecule with an NH₂ group at each end")}`} />
            </div>
          </div>
          <div className="cb-stage">
            <h4>{tl("Chain from")} {pairs} {tl(pairs === 1 ? "pair" : "pairs")}: {tl(pair.polymer)}</h4>
            <Mol mol={cond.chain} bond={24} label={`${tl("A chain built from")} ${pairs} ${tl(pairs === 1 ? "pair" : "pairs")}: ${tl(pair.polymer)}`} />
          </div>
          <Readouts>
            <Readout label={pair.kind === "ester" ? "Ester links formed" : "Amide links formed"} value={String(cond.water)} tone="amber" />
            <Readout label="Water molecules set free" value={String(cond.water)} />
            <Readout label="Formula of this chain" value={formula(cond.chain)} />
            <Readout label="Mass check" value={`${pairs} · (${num(molarMass(acid), 1)} + ${num(molarMass(partner), 1)}) − ${cond.water} · 18.0 = ${num(molarMass(cond.chain), 1)} g/mol`} />
            <Readout label="Ends still free to react" value="2" />
          </Readouts>
          <Say>{tl("Each monomer has a reactive group at both ends. Every link that forms sets one water molecule free, and both ends of the chain can still react: the chain keeps growing.")}</Say>
        </>
      ) : null}
      <Note>{tl("Simplified: real chains have thousands of units, are of unequal length, and their ends carry fragments of whatever started and stopped the growth. Here every chain is short and its ends are capped with H, or left as the unreacted groups.")}</Note>
    </>
  );
}

/* ================================================================== */
/* 5.2  Float or sink                                                   */
/* ================================================================== */

const LIQUIDS: Array<{ label: string; density: number }> = [
  { label: "alcohol–water bath (sorting plant only)", density: 0.94 },
  { label: "water", density: 1.0 },
  { label: "salt water", density: 1.1 },
  { label: "saturated salt water", density: 1.2 },
];

export function FloatSinkLab() {
  const tl = useTl();
  const { lang } = useLang();
  const [ref, width] = useWidth<HTMLDivElement>();
  const [density, setDensity] = useState(1.0);
  const [code, setCode] = useState(1);
  const w = width || 320;
  const h = 230;
  const surface = 46;
  const floor = h - 16;
  const fw = Math.min(58, (w - 24) / 6 - 6);
  const floating = PLASTICS.filter((p) => p.density < density);
  const sinking = PLASTICS.filter((p) => p.density >= density);
  const one = PLASTICS.find((p) => p.code === code) ?? PLASTICS[0];
  const near = LIQUIDS.find((l) => Math.abs(l.density - density) < 0.005);
  const row = (list: typeof PLASTICS, y: number) =>
    list.map((p, k) => {
      const x = 12 + (w - 24) * ((k + 0.5) / Math.max(list.length, 1)) - fw / 2;
      return (
        <g key={p.code}>
          <rect x={x} y={y} width={fw} height={38} rx={6} fill={p.code === code ? "var(--accent)" : "#33415a"} stroke="#0c1017" />
          <text x={x + fw / 2} y={y + 13} textAnchor="middle" dominantBaseline="central" fill={p.code === code ? "#10161f" : "#e8edf5"} fontWeight={700}>
            {p.code}
          </text>
          <text x={x + fw / 2} y={y + 28} textAnchor="middle" dominantBaseline="central" fill={p.code === code ? "#10161f" : "#e8edf5"} fontSize={p.short.length > 3 ? 11.5 : 12.5}>
            {p.short}
          </text>
        </g>
      );
    });
  return (
    <>
      <div className="cb-stage">
        <div className="cb-chartbox" ref={ref}>
          <svg className="cb-chart" role="img" aria-label={tl("A tank of liquid with flakes of six plastics. Flakes less dense than the liquid float at the top, the others lie on the bottom.")} width={w} height={h} viewBox={`0 0 ${w} ${h}`} fontFamily="'Segoe UI', system-ui, sans-serif" fontSize={12.5}>
            <rect x={6} y={surface} width={w - 12} height={floor - surface + 10} fill="#16314a" stroke="var(--line)" />
            <line x1={6} x2={w - 6} y1={surface} y2={surface} stroke="#4cc9f0" strokeWidth={2} />
            <text x={10} y={14} fill="var(--text)" dominantBaseline="central">
              {tl("liquid")}: {tl(num(density, 2))} g/cm³
            </text>
            {row(floating, surface - 14)}
            {row(sinking, floor - 34)}
          </svg>
        </div>
      </div>
      <Controls>
        <Slider label="Density of the liquid" min={0.86} max={1.46} step={0.01} value={density} onChange={setDensity} fmt={(v) => `${num(v, 2)} g/cm³`} />
        <Segmented label="Set to" options={LIQUIDS.map((l) => ({ value: String(l.density), label: l.label }))} value={near ? String(near.density) : ""} onChange={(v) => setDensity(Number(v))} />
        <Segmented label="Look at one plastic" options={PLASTICS.map((p) => ({ value: String(p.code), label: `${p.code} ${p.short}` }))} value={String(code)} onChange={(v) => setCode(Number(v))} />
      </Controls>
      <Readouts>
        <Readout label="Floating" value={floating.length ? floating.map((p) => p.short).join(" · ") : "none"} />
        <Readout label="On the bottom" value={sinking.length ? sinking.map((p) => p.short).join(" · ") : "none"} />
        <Readout label={`${one.code} ${one.short}`} value={lang === "de" ? one.de : one.en} tone="amber" />
        <Readout label="Its density used here" value={`${num(one.density, 2)} g/cm³`} />
        <Readout label="Range given for it" value={`${one.range} g/cm³`} />
        <Readout label="Typical uses" value={one.uses} />
      </Readouts>
      <div className="cb-stage">
        <h4>{tl(one.code === 1 ? "Its repeating unit, with free ends" : "Its monomer")}</h4>
        <Mol smiles={one.monomer} bond={28} label={`${tl(one.code === 1 ? "Repeating unit of" : "Monomer of")} ${one.short}`} />
      </div>
      <Note>{tl("Simplified: each plastic is given one density. Real products vary with additives, fillers and air: foamed polystyrene floats on anything. Sorting plants therefore combine float-and-sink tanks with infrared sensors that recognise each plastic by its spectrum. The alcohol–water bath is a setting used in sorting plants and laboratories. Alcohol is flammable: do not use spirits or any solvent for this at home. Water and salt water are enough to separate the two groups.")}</Note>
    </>
  );
}

/* ================================================================== */
/* 5.3  The refinery column and the fuel balance                        */
/* ================================================================== */

const CHAIN_LENGTHS = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 12, 16, 20];
const alkaneBp = (n: number): number => (n <= 10 ? (PROPS[SERIES.alkane[n] as string]?.bp ?? 0) : LONG_ALKANE_BP[n]);

/** Short names of the shaded bands, written on the chart. */
const BAND_LABEL = ["gases", "petrol", "kerosene, diesel", "heavy oils"];

export function RefineryLab() {
  const tl = useTl();
  const [view, setView] = useState<"column" | "burn">("column");
  const [idx, setIdx] = useState(7);
  const n = CHAIN_LENGTHS[idx];
  const bp = alkaneBp(n);
  const fraction = FRACTIONS.find((f) => n >= f.from && n <= f.to) ?? FRACTIONS[0];
  const M = n * 12.011 + (2 * n + 2) * 1.008;
  const o2 = (3 * n + 1) / 2;
  const co2PerKg = (n * 44.009) / M;
  const waterPerKg = ((n + 1) * 18.015) / M;
  const o2PerKg = (o2 * 31.998) / M;
  const state = bp < 20 ? "a gas" : n >= 17 ? "a solid" : "a liquid";
  const half = (v: number) => (Number.isInteger(v) ? String(v) : `${num(v, 1)}`);
  return (
    <>
      <Controls>
        <Segmented label="View" options={[{ value: "column", label: "where it leaves the column" }, { value: "burn", label: "what burning it gives" }]} value={view} onChange={(v) => setView(v as "column" | "burn")} />
        <PickSlider label="Carbon atoms in the alkane" values={CHAIN_LENGTHS} index={idx} onChange={setIdx} fmt={(v) => String(v)} />
      </Controls>
      {view === "column" ? (
        <>
          <div className="cb-stage">
            <Chart
              label="Measured boiling points of straight-chain alkanes against the number of carbon atoms, with the refinery product each chain length mostly ends up in"
              x={{ min: 0, max: 21, ticks: [1, 4, 8, 12, 16, 20], title: "carbon atoms" }}
              y={{ min: -200, max: 400, ticks: [-200, -100, 0, 100, 200, 300, 400], title: "boiling point in °C", fmt: (v) => signed(v) }}
              height={290}
            >
              {(p) => (
                <>
                  {FRACTIONS.slice(0, 4).map((f, k) => (
                    <rect key={f.name} x={p.px(f.from - 0.5)} y={p.top} width={p.px(Math.min(f.to, 20.5) + 0.5) - p.px(f.from - 0.5)} height={p.bottom - p.top} fill={k % 2 ? "#ffffff10" : "#ffffff05"} />
                  ))}
                  {FRACTIONS.slice(0, 4).map((f, k) => {
                    // each band is named on the chart, where the points leave room: at the top on the left, at the bottom on the right
                    const text = tl(BAND_LABEL[k]);
                    const x0 = p.px(f.from - 0.5);
                    const x1 = p.px(Math.min(f.to, 20.5) + 0.5);
                    const cx = (x0 + x1) / 2;
                    const upright = text.length * 6.8 + 8 > x1 - x0;
                    const high = k < 2;
                    const y = high ? p.top + (upright ? 6 : 11) : p.bottom - (upright ? 6 : 11);
                    return (
                      <text key={`n${k}`} x={cx} y={y} fontSize={12} fill="var(--text)" textAnchor={upright ? (high ? "end" : "start") : "middle"} dominantBaseline="central" transform={upright ? `rotate(-90 ${cx} ${y})` : undefined}>
                        {text}
                      </text>
                    );
                  })}
                  {CHAIN_LENGTHS.map((c) => (
                    <circle key={c} cx={p.px(c)} cy={p.py(alkaneBp(c))} r={c === n ? 7 : 4.5} fill={c === n ? "var(--accent)" : "var(--muted)"} stroke="#0c1017" />
                  ))}
                  <line x1={p.left} x2={p.right} y1={p.py(20)} y2={p.py(20)} stroke="#4cc9f0" strokeDasharray="4 4" />
                </>
              )}
            </Chart>
            <Legend items={[{ color: "var(--accent)", text: "the chosen alkane" }, { color: "var(--muted)", text: "other alkanes (measured)" }, { color: "#4cc9f0", text: "room temperature", dashed: true }]} />
          </div>
          <Readouts>
            <Readout label="Formula" value={`C${n === 1 ? "" : sub(n)}H${sub(2 * n + 2)}`} tone="amber" />
            <Readout label="Boiling point (measured)" value={`${signed(bp, 1)} °C`} />
            <Readout label="At room temperature it is" value={state} />
            <Readout label="Mostly ends up in" value={fraction.name} tone="good" />
          </Readouts>
          <Say>{tl("In the column, crude oil vapour rises and cools. Each substance turns liquid at the height where the temperature has fallen to its boiling point: long chains low down where it is hot, short chains near the top.")}</Say>
        </>
      ) : (
        <>
          <div className="cb-stage">
            <h4>{tl("Complete combustion")}</h4>
            <p className="cb-eq">
              {subs(`C${n === 1 ? "" : sub(n)}H${sub(2 * n + 2)} + ${tl(half(o2))} O₂ → ${n} CO₂ + ${n + 1} H₂O`)}
            </p>
          </div>
          <Readouts>
            <Readout label="Molar mass of the alkane" value={`${num(M, 1)} g/mol`} />
            <Readout label="Oxygen needed per kilogram of fuel" value={`${num(o2PerKg, 2)} kg`} />
            <Readout label="Carbon dioxide formed per kilogram of fuel" value={`${num(co2PerKg, 2)} kg`} tone="amber" />
            <Readout label="Water formed per kilogram of fuel" value={`${num(waterPerKg, 2)} kg`} />
            <Readout label="Mass check: fuel + oxygen = products" value={`1 + ${num(o2PerKg, 2)} = ${num(co2PerKg + waterPerKg, 2)} kg`} />
            <Readout label="Share of carbon in the fuel by mass" value={`${num((100 * n * 12.011) / M, 1)} %`} />
          </Readouts>
          <Say>{tl("A kilogram of fuel gives about three kilograms of carbon dioxide, because every carbon atom leaves with two oxygen atoms taken from the air.")}</Say>
        </>
      )}
      <Note>{tl("The boiling points are measured values for the straight-chain alkanes. Which product a chain length ends up in is a rough guide: crude oil is a mixture of thousands of compounds, the cuts overlap, and every refinery sets them differently. The balance assumes complete combustion. A real engine also gives some carbon monoxide, soot and nitrogen oxides.")}</Note>
    </>
  );
}

const SUBS = "₀₁₂₃₄₅₆₇₈₉";
function sub(n: number): string {
  return String(n).split("").map((d) => SUBS[Number(d)]).join("");
}
