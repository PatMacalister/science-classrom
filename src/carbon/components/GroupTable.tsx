"use client";

import { type CSSProperties, type ReactNode } from "react";
import { KIND_ORDER, GROUP_ENTRIES, GROUP_BY_ID, kindVar, type GroupEntry, type GroupKind } from "@/carbon/lib/groups";
import Mol from "@/carbon/components/Mol";
import { useHashTarget, useTargetState } from "@/shared/hashTarget";
import RefSheet from "@/shared/RefSheet";
import { useLang, useT, type UIKey } from "@/carbon/lib/i18n";

export const KIND_KEYS: Record<GroupKind, UIKey> = {
  group: "kindGroup",
  reaction: "kindReaction",
  concept: "kindConcept",
  molecule: "kindMolecule",
};

/** Render a hook: text between *asterisks* becomes bold. */
export function HookText({ text }: { text: string }): ReactNode {
  return (
    <>
      {text.split("*").map((p, i) => (i % 2 === 1 ? <b key={i}>{p}</b> : <span key={i}>{p}</span>))}
    </>
  );
}

function entryStyle(e: GroupEntry): CSSProperties {
  // the tile styles read --aa, the drill/detail styles --cat — serve both
  return { "--aa": kindVar(e.kind), "--cat": kindVar(e.kind) } as CSSProperties;
}

/** The structure of an entry, drawn from its line notation, with what it shows underneath. */
export function EntryStructure({ entry, bond = 26 }: { entry: GroupEntry; bond?: number }) {
  const t = useT();
  const { lang } = useLang();
  const shown = lang === "de" ? entry.shownDe : entry.shown;
  return (
    <div className="cb-struct">
      <Mol smiles={entry.smiles} bond={bond} label={t("refStructure", { name: shown })} />
      <span className="cb-struct-cap">{shown}</span>
    </div>
  );
}

export function GroupDetail({ entry }: { entry: GroupEntry }) {
  const t = useT();
  const { lang } = useLang();
  return (
    <div className="codon-detail" style={entryStyle(entry)}>
      <div className="codon-big">
        <span className="c-triplet">{entry.glyph}</span>
      </div>
      <div className="codon-info">
        <h3>{lang === "de" ? entry.nameDe : entry.name}</h3>
        <div className="codon-facts">
          <span>{t(KIND_KEYS[entry.kind])}</span>
          <span>
            <b>{lang === "de" ? entry.factDe : entry.fact}</b>
          </span>
          <span>
            <i>{t("refSpot")}:</i> {lang === "de" ? entry.spotDe : entry.spot}
          </span>
          <span>
            <i>{t("refDoes")}:</i> {lang === "de" ? entry.doesDe : entry.does}
          </span>
        </div>
        <EntryStructure entry={entry} />
      </div>
      <div className="codon-hook">
        <span className="esel-tag">⬡ {lang === "de" ? "Eselsbrücke" : "Memory hook"}</span>
        <p>
          <HookText text={lang === "de" ? entry.esel : entry.hook} />
        </p>
      </div>
    </div>
  );
}

/** The entry a URL fragment names, or "" — exported for the page, which resets its view for a deep link. */
export function entryId(fragment: string): string {
  return Object.hasOwn(GROUP_BY_ID, fragment) ? fragment : "";
}

/**
 * The reference view: one section per kind (functional groups, reactions,
 * concepts, molecules), each a grid of tiles. Click a tile for its
 * structure, what it is, how to spot it, what it does and its memory hook —
 * the same behaviour as the sibling courses' signature tables.
 */
export default function GroupTable() {
  const t = useT();
  const { lang } = useLang();
  // a deep link (…/groups#<id>, as /search writes them) opens on that entry
  const target = useHashTarget(entryId);
  const [picked, setPicked] = useTargetState<string>(target, target || "alcohol");
  // on a phone the detail opens as a bottom sheet after a tap or a deep link
  const [sheetOpen, setSheetOpen] = useTargetState<boolean>(target, target !== "");
  const entry = GROUP_ENTRIES.find((e) => e.id === picked) ?? GROUP_ENTRIES[0];

  return (
    <div className="codon-wrap">
      {KIND_ORDER.map((kind) => (
        <section key={kind} className="si-section">
          <h3 className="si-kind-head">{t(KIND_KEYS[kind])}</h3>
          <div className="si-grid">
            {GROUP_ENTRIES.filter((e) => e.kind === kind).map((e) => (
              <button
                key={e.id}
                id={e.id}
                type="button"
                className={`codon-tile${picked === e.id ? " selected" : ""}${target === e.id ? " ref-target" : ""}`}
                style={entryStyle(e)}
                onClick={() => {
                  setPicked(e.id);
                  setSheetOpen(true);
                }}
                title={`${e.glyph} ${lang === "de" ? e.nameDe : e.name}`}
              >
                <span className="t-codon">{e.glyph}</span>
                <span className="t-aa">{lang === "de" ? e.nameDe : e.name}</span>
              </button>
            ))}
          </div>
        </section>
      ))}
      <RefSheet open={sheetOpen} onClose={() => setSheetOpen(false)} lang={lang} anchorKey={picked}>
        <GroupDetail entry={entry} />
      </RefSheet>
    </div>
  );
}

/** Searchable list of all entries with every hook visible at once. */
export function GroupList({ query }: { query: string }) {
  const t = useT();
  const { lang } = useLang();
  const q = query.trim().toLowerCase();
  const rows = GROUP_ENTRIES.filter(
    (e) =>
      !q ||
      e.name.toLowerCase().includes(q) ||
      e.nameDe.toLowerCase().includes(q) ||
      e.fact.toLowerCase().includes(q) ||
      e.factDe.toLowerCase().includes(q) ||
      (lang === "de" ? e.spotDe : e.spot).toLowerCase().includes(q) ||
      (lang === "de" ? e.doesDe : e.does).toLowerCase().includes(q) ||
      (lang === "de" ? e.esel : e.hook).toLowerCase().replace(/\*/g, "").includes(q)
  );

  if (rows.length === 0) return <p className="pt-empty">{t("refNoHit", { q: query.trim() })}</p>;

  return (
    <div className="pt-list-wrap">
      <table className="pt-list">
        <thead>
          <tr>
            <th>{t("refColSymbol")}</th>
            <th>{t("colName")}</th>
            <th>{t("refColMeaning")}</th>
            <th>{t("colEsel")}</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((e) => (
            <tr key={e.id} style={entryStyle(e)}>
              <td className="cell-sym">
                <span className="cell-z">{e.glyph}</span>
              </td>
              <td>
                <span className="aa-dot" title={t(KIND_KEYS[e.kind])} />
                {lang === "de" ? e.nameDe : e.name}
              </td>
              <td className="cell-codons">
                {lang === "de" ? e.factDe : e.fact}
                <br />
                <i>{t("refSpot")}:</i> {lang === "de" ? e.spotDe : e.spot}
                <br />
                <i>{t("refDoes")}:</i> {lang === "de" ? e.doesDe : e.does}
              </td>
              <td className="cell-esel">
                <HookText text={lang === "de" ? e.esel : e.hook} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
