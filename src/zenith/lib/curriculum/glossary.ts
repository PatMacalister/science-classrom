/**
 * Symbol glossary for formula tooltips.
 *
 * `annotateFormulas` scans every `.formula` block (excluding its `.note`) and
 * wraps recognised symbols in a <span class="fvar" data-tip="…"> that CSS turns
 * into a hover tooltip. One dictionary covers every equation in the course.
 * Tips must not contain double quotes (they land in an HTML attribute).
 */

import type { Lang } from "@/zenith/lib/i18n";

interface GlossEntry {
  variants: string[];
  tip: string;
  de: string;
}

const ENTRIES: GlossEntry[] = [
  // --- multi-character first, so they match before single letters ---
  { variants: ["V₁"], tip: "the voltage on the primary capacitor", de: "die Spannung am Primärkondensator" },
  { variants: ["V₂"], tip: "the peak voltage on the secondary", de: "die Spitzenspannung im Sekundärkreis" },
  { variants: ["C₁"], tip: "the capacitance of the primary capacitor", de: "die Kapazität des Primärkondensators" },
  { variants: ["C₂"], tip: "the small capacitance of the ball on top of the secondary coil", de: "die kleine Kapazität der Kugel auf der Sekundärspule" },
  // --- single letters ---
  { variants: ["λ"], tip: "the wavelength of the light", de: "die Wellenlänge des Lichts" },
  { variants: ["D"], tip: "the diameter of the aperture, in millimetres", de: "der Durchmesser der Öffnung, in Millimetern" },
  { variants: ["f"], tip: "the frequency: swings per second", de: "die Frequenz: Schwingungen pro Sekunde" },
  { variants: ["C"], tip: "the capacitance", de: "die Kapazität" },
  { variants: ["E"], tip: "the energy of motion, in joules", de: "die Bewegungsenergie, in Joule" },
  { variants: ["m"], tip: "the mass, in kilograms", de: "die Masse, in Kilogramm" },
  { variants: ["v"], tip: "the speed, in metres per second", de: "die Geschwindigkeit, in Metern pro Sekunde" },
  { variants: ["R"], tip: "the radius of the star, Sun = 1", de: "der Radius des Sterns, Sonne = 1" },
  { variants: ["T"], tip: "the surface temperature, Sun = 1", de: "die Oberflächentemperatur, Sonne = 1" },
];

const esc = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

let compiled: { regex: RegExp; lookup: Map<string, GlossEntry> } | null = null;

function compile() {
  if (compiled) return compiled;
  const lookup = new Map<string, GlossEntry>();
  const multi: string[] = [];
  const single: string[] = [];
  for (const entry of ENTRIES) {
    for (const v of entry.variants) {
      lookup.set(v, entry);
      if (v.length === 1) single.push(v);
      else multi.push(v);
    }
  }
  multi.sort((a, b) => b.length - a.length);
  const parts = [
    ...multi.map(esc),
    ...single.map((c) => `(?<![\\w<&/₀-₉⁰-⁹])${esc(c)}(?![\\w>₀-₉⁰-⁹])`),
  ];
  compiled = { regex: new RegExp(parts.join("|"), "g"), lookup };
  return compiled;
}

const UNWRAP = /<span class="fvar" data-tip="[^"]*">([\s\S]*?)<\/span>/g;

/**
 * Wrap known symbols in every `.formula` under `root` with tooltip spans in the
 * given language. Formulas annotated in another language are unwrapped and
 * redone; same-language formulas are skipped.
 */
export function annotateFormulas(root: ParentNode, lang: Lang = "en") {
  const { regex, lookup } = compile();
  root.querySelectorAll<HTMLElement>(".formula").forEach((el) => {
    if (el.dataset.gloss === lang) return;
    if (el.dataset.gloss) {
      el.innerHTML = el.innerHTML.replace(UNWRAP, "$1");
    }
    el.dataset.gloss = lang;
    const html = el.innerHTML;
    const noteAt = html.indexOf('<span class="note"');
    const head = noteAt === -1 ? html : html.slice(0, noteAt);
    const tail = noteAt === -1 ? "" : html.slice(noteAt);
    el.innerHTML =
      head.replace(regex, (m) => {
        const entry = lookup.get(m);
        if (!entry) return m;
        const tip = lang === "de" ? entry.de : entry.tip;
        return `<span class="fvar" data-tip="${tip}">${m}</span>`;
      }) + tail;
  });
}
