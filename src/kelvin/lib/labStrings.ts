/**
 * Exact-match EN→DE dictionary for Kelvin's interactive labs (canvas labels,
 * control labels, readouts, in-lab buttons and the descriptions a screen
 * reader hears) — the same mechanism the other courses use.
 *
 * The canvas is not React, so it cannot read the language context; instead the
 * LanguageProvider calls setLabDictionary() on every switch and the drawing
 * primitives translate through tl(). Keys must match the source strings
 * character-exactly. Dynamic strings (template literals with numbers) are not
 * in the dictionary; they pass through deNum(), which rewrites their numbers
 * in German notation: "0.25" becomes "0,25" and "12,500" becomes "12.500".
 * Labs therefore never write a comma-separated list of numbers.
 */

export const LAB_DE: Record<string, string> = {
  /* ---- shared ---- */
  "Arrow keys move the pointer, Enter grabs and releases": "Pfeiltasten bewegen den Zeiger, Enter greift und lässt los",
  "Interactive simulation": "Interaktive Simulation",
  on: "an",
  off: "aus",
  yes: "ja",
  no: "nein",
  "↺ Reset": "↺ Zurücksetzen",
  /* @@UNITS@@ */
};

let active: Record<string, string> | null = null;

export function setLabDictionary(dict: Record<string, string> | null) {
  active = dict;
}

/** Numbers of a string in German notation: decimal comma, grouping point, and no line break between a number and its per cent sign. */
export function deNum(s: string): string {
  return s
    .replace(/\d{1,3}(?:,\d{3})+(?:\.\d+)?|\d+\.\d+/g, (m) => m.replace(/[.,]/g, (c) => (c === "." ? "," : ".")))
    .replace(/(\d) %/g, "$1\u00a0%");
}

/** Translate a lab string via the active dictionary; unknown strings keep their words and get German numbers. */
export function tl(s: string): string {
  if (!active) return s;
  return active[s] ?? deNum(s);
}
