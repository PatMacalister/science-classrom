/**
 * The Engine Room — Kelvin Academy's signature reference, the counterpart to
 * Catalyst's periodic table, Helix's genetic code and Vector's SI table.
 *
 * Thermodynamics runs on a compact kit: a few quantities, a handful of laws,
 * the standard processes a gas can be put through and the machines built
 * from them. Each entry says what the thing is, gives its formula in plain
 * notation with units, says when to reach for it and carries a memory hook
 * (`*stars*` mark the load-bearing words).
 *
 * Every entry has a unique `id`; the review deck keys drill cards as
 * `th:<id>`.
 */

export type FormulaKind = "quantity" | "law" | "process" | "machine";

export interface FormulaEntry {
  /** Unique across the dataset — used in review-deck keys and as the URL fragment. */
  id: string;
  /** Tile face: a short mark or symbol. */
  glyph: string;
  /** German tile face, where it differs. */
  glyphDe?: string;
  name: string;
  nameDe: string;
  /** What it is, in one clause. */
  fact: string;
  factDe: string;
  /** The formula in plain notation. */
  formula: string;
  /** German formula, where words in it differ. */
  formulaDe?: string;
  /** When to use it. */
  use: string;
  useDe: string;
  kind: FormulaKind;
  /** English memory hook; `*stars*` mark the emphasised words. */
  hook: string;
  /** German Eselsbrücke, same convention. */
  esel: string;
}

export const FORMULA_ENTRIES: FormulaEntry[] = [
  /* @@ENTRIES@@ */
];

export const FORMULA_BY_ID: Record<string, FormulaEntry> = Object.fromEntries(FORMULA_ENTRIES.map((e) => [e.id, e]));

export const KIND_ORDER: FormulaKind[] = ["quantity", "law", "process", "machine"];

export const KIND_VAR: Record<FormulaKind, string> = {
  quantity: "--kv-quantity",
  law: "--kv-law",
  process: "--kv-process",
  machine: "--kv-machine",
};

export function kindVar(kind: FormulaKind): string {
  return `var(${KIND_VAR[kind]})`;
}

/** The tile face in the reader's language. */
export function glyphOf(e: FormulaEntry, lang: "en" | "de"): string {
  return lang === "de" ? (e.glyphDe ?? e.glyph) : e.glyph;
}

/** The formula in the reader's language. */
export function formulaOf(e: FormulaEntry, lang: "en" | "de"): string {
  return lang === "de" ? (e.formulaDe ?? e.formula) : e.formula;
}
