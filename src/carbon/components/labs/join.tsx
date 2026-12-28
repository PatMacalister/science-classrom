"use client";

import { useState } from "react";
import { Controls, Readout, Readouts, Select, T, useTl } from "@/carbon/components/controls";
import { useLang } from "@/carbon/lib/i18n";
import Mol from "@/carbon/components/Mol";
import { Note, Say, num } from "./kit";
import { composition, formula, molarMass, type Mol as Molecule } from "@/carbon/lib/chem/mol";
import { detectGroups } from "@/carbon/lib/chem/detect";
import { condense } from "@/carbon/lib/chem/build";
import { LIB_BY_ID, lib } from "@/carbon/lib/chem/library";
import { ESTER_SMELL } from "@/carbon/lib/chem/data";

/**
 * Joining a carboxylic acid with an alcohol (ester) or an amine (amide):
 * the same graph edit, used in two lessons. The product is not looked up:
 * the engine removes the OH of the acid and one H of the partner and bonds
 * the two pieces, and the atom table shows that nothing went missing.
 */

interface Part {
  id: string;
  /** How the piece is named inside the product, English and German. */
  en: string;
  de: string;
}

const ACIDS: Part[] = [
  { id: "methanoic-acid", en: "methano", de: "methan" },
  { id: "ethanoic-acid", en: "ethano", de: "ethan" },
  { id: "propanoic-acid", en: "propano", de: "propan" },
  { id: "butanoic-acid", en: "butano", de: "butan" },
  { id: "benzoic-acid", en: "benzo", de: "benzo" },
];

const ALCOHOLS: Part[] = [
  { id: "methanol", en: "methyl", de: "Methyl" },
  { id: "ethanol", en: "ethyl", de: "Ethyl" },
  { id: "propan-1-ol", en: "propyl", de: "Propyl" },
  { id: "pentan-1-ol", en: "pentyl", de: "Pentyl" },
  { id: "isoamyl-alcohol", en: "3-methylbutyl", de: "3-Methylbutyl" },
  { id: "octan-1-ol", en: "octyl", de: "Octyl" },
];

const AMINES: Part[] = [
  { id: "methylamine", en: "methyl", de: "Methyl" },
  { id: "ethylamine", en: "ethyl", de: "Ethyl" },
  { id: "propylamine", en: "propyl", de: "Propyl" },
  { id: "aniline", en: "phenyl", de: "Phenyl" },
];

function productName(kind: "ester" | "amide", acid: Part, partner: Part, lang: string): string {
  if (kind === "ester") return lang === "de" ? `${partner.de}${acid.de}oat` : `${partner.en} ${acid.en}ate`;
  const stem = acid.id === "benzoic-acid" ? "benz" : acid.de;
  return lang === "de" ? `N-${partner.de}${stem}amid` : `N-${partner.en}${stem}amide`;
}

const ELEMENTS = ["C", "H", "N", "O"];

function JoinLab({ kind }: { kind: "ester" | "amide" }) {
  const tl = useTl();
  const { lang } = useLang();
  const partners = kind === "ester" ? ALCOHOLS : AMINES;
  const [acidId, setAcidId] = useState("ethanoic-acid");
  const [partnerId, setPartnerId] = useState(kind === "ester" ? "ethanol" : "methylamine");
  const acid = ACIDS.find((a) => a.id === acidId) ?? ACIDS[1];
  const partner = partners.find((a) => a.id === partnerId) ?? partners[0];
  const a = lib(acid.id);
  const p = lib(partner.id);
  const joined = condense(a, p, kind);
  const libName = (id: string) => (lang === "de" ? LIB_BY_ID[id].de : LIB_BY_ID[id].en);
  if (!joined) return null;
  const leaving = detectGroups(a).find((g) => g.id === "acid")?.atoms[2];
  const giving = detectGroups(p).find((g) => (kind === "ester" ? g.id === "alcohol" || g.id === "phenol" : g.id === "amine"));
  const givingAtom = giving ? (kind === "ester" ? giving.atoms[1] : giving.atoms[0]) : undefined;
  const water: Record<string, number> = { H: 2, O: 1 };
  const cols: Array<Record<string, number>> = [composition(a), composition(p), composition(joined.product), water];
  const name = productName(kind, acid, partner, lang);
  const smell = ESTER_SMELL[`${acid.id}|${partner.id}`];
  const count = (m: Molecule) => m.atoms.length + (composition(m).H ?? 0);
  return (
    <>
      <Controls>
        <Select label="Carboxylic acid" options={ACIDS.map((x) => ({ value: x.id, label: libName(x.id) }))} value={acid.id} onChange={setAcidId} />
        <Select label={kind === "ester" ? "Alcohol" : "Amine"} options={partners.map((x) => ({ value: x.id, label: libName(x.id) }))} value={partner.id} onChange={setPartnerId} />
      </Controls>
      <div className="cb-pair">
        <div className="cb-stage">
          <h4>{libName(acid.id)}: {tl("its OH leaves")}</h4>
          <Mol mol={a} bond={32} highlight={leaving === undefined ? [] : [leaving]} label={`${libName(acid.id)}. ${tl("The OH group of the acid is marked.")}`} />
        </div>
        <div className="cb-stage">
          <h4>{libName(partner.id)}: {tl(kind === "ester" ? "its O gives up an H" : "its N gives up an H")}</h4>
          <Mol mol={p} bond={32} highlight={givingAtom === undefined ? [] : [givingAtom]} label={`${libName(partner.id)}. ${tl("The atom that gives up a hydrogen is marked.")}`} />
        </div>
      </div>
      <div className="cb-stage">
        <h4>{name} + H₂O: {tl(kind === "ester" ? "the new ester link is marked" : "the new amide link is marked")}</h4>
        <Mol mol={joined.product} bond={32} highlight={joined.link} label={`${name}. ${tl("The atoms of the new link are marked.")}`} />
      </div>
      <div className="cb-scroll">
        <table className="cb-table">
          <thead>
            <tr>
              <th><T s="Atoms" /></th>
              <th><T s="acid" /></th>
              <th>{tl(kind === "ester" ? "alcohol" : "amine")}</th>
              <th>{tl(kind)}</th>
              <th><T s="water" /></th>
              <th><T s="in = out?" /></th>
            </tr>
          </thead>
          <tbody>
            {ELEMENTS.filter((el) => cols.some((c) => c[el])).map((el) => {
              const v = cols.map((c) => c[el] ?? 0);
              return (
                <tr key={el}>
                  <td>{el}</td>
                  {v.map((x, k) => (
                    <td className="n" key={k}>{x}</td>
                  ))}
                  <td className="n">
                    {v[0] + v[1]} = {v[2] + v[3]} {v[0] + v[1] === v[2] + v[3] ? "✓" : "✗"}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <Say tone="good">
        {tl("One molecule of water leaves for every link that forms. Atoms in the two starting molecules")}: {count(a) + count(p)}. {tl("Atoms in product plus water")}: {count(joined.product) + 3}.
      </Say>
      <Readouts>
        <Readout label="Product" value={name} tone="amber" />
        <Readout label="Formula of the product" value={formula(joined.product)} />
        <Readout label="Molar mass of the product" value={`${num(molarMass(joined.product), 2)} g/mol`} />
        <Readout label="Molar masses: acid + partner − water" value={`${num(molarMass(a), 2)} + ${num(molarMass(p), 2)} − 18.02`} />
        {kind === "ester" ? <Readout label="Reported smell" value={smell ?? "not in this table"} /> : null}
      </Readouts>
      <Note>
        {tl(
          kind === "ester"
            ? "The lab shows what is joined to what, not how fast or how far. In a real flask this reaction is slow, needs an acid as catalyst and stops at an equilibrium with a good deal of acid and alcohol left over. Smells are reports from the literature, not measurements: never smell a laboratory chemical to find out."
            : "The lab shows what is joined to what, not how it is done. Simply mixing an acid and an amine gives a salt, because the acid hands its H⁺ to the amine. The amide forms only on strong heating or by way of more reactive relatives of the acid. Living cells use enzymes and an activated form of the acid.",
        )}
      </Note>
    </>
  );
}

export function EsterLab() {
  return <JoinLab kind="ester" />;
}

export function AmideLab() {
  return <JoinLab kind="amide" />;
}
