"use client";

import { useState, type CSSProperties, type ReactNode } from "react";
import { KIND_ORDER, DEVICE_ENTRIES, kindVar, type DeviceEntry, type DeviceKind } from "@/saga/lib/devices";
import { useLang, useT, type UIKey } from "@/saga/lib/i18n";

export const KIND_KEYS: Record<DeviceKind, UIKey> = {
  structure: "devKindStructure",
  character: "devKindCharacter",
  tension: "devKindTension",
  meaning: "devKindMeaning",
  style: "devKindStyle",
};

/** Render a hook: text between *asterisks* becomes bold. */
export function HookText({ text }: { text: string }): ReactNode {
  return (
    <>
      {text.split("*").map((p, i) => (i % 2 === 1 ? <b key={i}>{p}</b> : <span key={i}>{p}</span>))}
    </>
  );
}

function entryStyle(e: DeviceEntry): CSSProperties {
  // the tile styles read --aa, the drill/detail styles --cat — serve both
  return { "--aa": kindVar(e.kind), "--cat": kindVar(e.kind) } as CSSProperties;
}

export function DeviceDetail({ entry }: { entry: DeviceEntry }) {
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
            <b>{lang === "de" ? entry.useDe : entry.use}</b>
          </span>
        </div>
      </div>
      <div className="codon-hook">
        <span className="esel-tag">🪶 {lang === "de" ? "Eselsbrücke" : "Memory hook"}</span>
        <p>
          <HookText text={lang === "de" ? entry.esel : entry.hook} />
        </p>
      </div>
    </div>
  );
}

/**
 * The reference view: one section per kind (structure, character, tension,
 * meaning, style), each a grid of tiles. Click a tile for what the device
 * does and its memory hook — the same interaction as the sibling courses'
 * signature tables.
 */
export default function DevicesTable() {
  const t = useT();
  const { lang } = useLang();
  const [picked, setPicked] = useState<string>("chekhovs-gun");
  const entry = DEVICE_ENTRIES.find((e) => e.id === picked) ?? DEVICE_ENTRIES[0];

  return (
    <div className="codon-wrap">
      {KIND_ORDER.map((kind) => (
        <section key={kind} className="si-section">
          <h3 className="si-kind-head">{t(KIND_KEYS[kind])}</h3>
          <div className="si-grid">
            {DEVICE_ENTRIES.filter((e) => e.kind === kind).map((e) => (
              <button
                key={e.id}
                type="button"
                className={`codon-tile${picked === e.id ? " selected" : ""}`}
                style={entryStyle(e)}
                onClick={() => setPicked(e.id)}
                title={`${e.glyph} ${lang === "de" ? e.nameDe : e.name}`}
              >
                <span className="t-codon">{e.glyph}</span>
                <span className="t-aa">{lang === "de" ? e.nameDe : e.name}</span>
              </button>
            ))}
          </div>
        </section>
      ))}
      <DeviceDetail entry={entry} />
    </div>
  );
}

/** Searchable list of all entries with every hook visible at once. */
export function DevicesList({ query }: { query: string }) {
  const t = useT();
  const { lang } = useLang();
  const q = query.trim().toLowerCase();
  const rows = DEVICE_ENTRIES.filter(
    (e) =>
      !q ||
      e.name.toLowerCase().includes(q) ||
      e.nameDe.toLowerCase().includes(q) ||
      e.use.toLowerCase().includes(q) ||
      e.useDe.toLowerCase().includes(q) ||
      (lang === "de" ? e.esel : e.hook).toLowerCase().replace(/\*/g, "").includes(q)
  );

  if (rows.length === 0) return <p className="pt-empty">{t("tbNoHit", { q: query.trim() })}</p>;

  return (
    <div style={{ overflowX: "auto" }}>
      <table className="pt-list">
        <thead>
          <tr>
            <th>{t("tbColGlyph")}</th>
            <th>{t("colName")}</th>
            <th>{t("tbColUse")}</th>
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
              <td className="cell-codons">{lang === "de" ? e.useDe : e.use}</td>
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
