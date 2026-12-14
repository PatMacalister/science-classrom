"use client";

import { type CSSProperties, type ReactNode } from "react";
import {
  KIND_ORDER,
  GUIDE_ENTRIES,
  GUIDE_BY_ID,
  glyphOf,
  kindVar,
  type GuideEntry,
  type GuideKind,
} from "@/biome/lib/fieldGuide";
import { useHashTarget, useTargetState } from "@/shared/hashTarget";
import RefSheet from "@/shared/RefSheet";
import { useLang, useT, type UIKey } from "@/biome/lib/i18n";

export const KIND_KEYS: Record<GuideKind, UIKey> = {
  interaction: "kindInteraction",
  population: "kindPopulation",
  biome: "kindBiome",
  evolution: "kindEvolution",
};

/** Render a hook: text between *asterisks* becomes bold. */
export function HookText({ text }: { text: string }): ReactNode {
  return (
    <>
      {text.split("*").map((p, i) => (i % 2 === 1 ? <b key={i}>{p}</b> : <span key={i}>{p}</span>))}
    </>
  );
}

function entryStyle(e: GuideEntry): CSSProperties {
  // the tile styles read --aa, the drill/detail styles --cat — serve both
  return { "--aa": kindVar(e.kind), "--cat": kindVar(e.kind) } as CSSProperties;
}

export function GuideDetail({ entry }: { entry: GuideEntry }) {
  const t = useT();
  const { lang } = useLang();
  return (
    <div className="codon-detail" style={entryStyle(entry)}>
      <div className="codon-big">
        <span className="c-triplet">{glyphOf(entry, lang)}</span>
      </div>
      <div className="codon-info">
        <h3>{lang === "de" ? entry.nameDe : entry.name}</h3>
        <div className="codon-facts">
          <span>{t(KIND_KEYS[entry.kind])}</span>
          <span>
            <b>{lang === "de" ? entry.factDe : entry.fact}</b>
          </span>
          {entry.example ? <span>🔎 {lang === "de" ? entry.exampleDe : entry.example}</span> : null}
        </div>
      </div>
      <div className="codon-hook">
        <span className="esel-tag">🌿 {lang === "de" ? "Eselsbrücke" : "Memory hook"}</span>
        <p>
          <HookText text={lang === "de" ? entry.esel : entry.hook} />
        </p>
      </div>
    </div>
  );
}

/** The entry a URL fragment names, or "" — exported for the page, which resets its view for a deep link. */
export function entryId(fragment: string): string {
  return Object.hasOwn(GUIDE_BY_ID, fragment) ? fragment : "";
}

/**
 * The reference view: one section per kind (interactions, population terms,
 * biomes, evolution terms), each a grid of tiles. Click a tile for its key
 * fact, an example and its memory hook — the same interaction as the sibling
 * courses' signature tables.
 */
export default function FieldGuideTable() {
  const t = useT();
  const { lang } = useLang();
  // a deep link (…/field-guide#<id>, as /search writes them) opens on that entry
  const target = useHashTarget(entryId);
  const [picked, setPicked] = useTargetState<string>(target, target || "keystone-species");
  // on a phone the detail opens as a bottom sheet after a tap or a deep link
  const [sheetOpen, setSheetOpen] = useTargetState<boolean>(target, target !== "");
  const entry = GUIDE_ENTRIES.find((e) => e.id === picked) ?? GUIDE_ENTRIES[0];

  return (
    <div className="codon-wrap">
      {KIND_ORDER.map((kind) => (
        <section key={kind} className="si-section">
          <h3 className="si-kind-head">{t(KIND_KEYS[kind])}</h3>
          <div className="si-grid">
            {GUIDE_ENTRIES.filter((e) => e.kind === kind).map((e) => (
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
                title={`${glyphOf(e, lang)} ${lang === "de" ? e.nameDe : e.name}`}
              >
                <span className="t-codon">{glyphOf(e, lang)}</span>
                <span className="t-aa">{lang === "de" ? e.nameDe : e.name}</span>
              </button>
            ))}
          </div>
        </section>
      ))}
      <RefSheet open={sheetOpen} onClose={() => setSheetOpen(false)} lang={lang} anchorKey={picked}>
        <GuideDetail entry={entry} />
      </RefSheet>
    </div>
  );
}

/** Searchable list of all entries with every hook visible at once. */
export function FieldGuideList({ query }: { query: string }) {
  const t = useT();
  const { lang } = useLang();
  const q = query.trim().toLowerCase();
  const rows = GUIDE_ENTRIES.filter(
    (e) =>
      !q ||
      e.name.toLowerCase().includes(q) ||
      e.nameDe.toLowerCase().includes(q) ||
      e.fact.toLowerCase().includes(q) ||
      e.factDe.toLowerCase().includes(q) ||
      (lang === "de" ? e.exampleDe : e.example ?? "")?.toLowerCase().includes(q) ||
      (lang === "de" ? e.esel : e.hook).toLowerCase().replace(/\*/g, "").includes(q)
  );

  if (rows.length === 0) return <p className="pt-empty">{t("guideNoHit", { q: query.trim() })}</p>;

  return (
    <div className="pt-list-wrap">
      <table className="pt-list">
        <thead>
          <tr>
            <th>{t("guideColSymbol")}</th>
            <th>{t("colName")}</th>
            <th>{t("guideColMeaning")}</th>
            <th>{t("colEsel")}</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((e) => (
            <tr key={e.id} style={entryStyle(e)}>
              <td className="cell-sym">
                <span className="cell-z">{glyphOf(e, lang)}</span>
              </td>
              <td>
                <span className="aa-dot" title={t(KIND_KEYS[e.kind])} />
                {lang === "de" ? e.nameDe : e.name}
              </td>
              <td className="cell-codons">
                {lang === "de" ? e.factDe : e.fact}
                {e.example ? <><br />🔎 {lang === "de" ? e.exampleDe : e.example}</> : null}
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
