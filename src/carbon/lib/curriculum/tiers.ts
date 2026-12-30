import type { Unit } from "./types";

/**
 * Presentation metadata for the course tiers. Units map to a tier via their
 * `track` field (no track = core). The home page renders one collapsible
 * block per tier, in this order. Display strings live in i18n.tsx; these are
 * the English fallback.
 */
export interface TierInfo {
  id: string;
  name: string;
  tagline: string;
}

export const TIERS: TierInfo[] = [
  {
    id: "core",
    name: "Core Course",
    tagline:
      "Reading molecules — why carbon makes four bonds, full, condensed and skeletal formulas, alkanes, alkenes and alkynes, systematic names, isomers, rings and benzene, alcohols and ethers, the carbonyl family, amines and amides, how reactions move electrons, addition and substitution, oxidation and esters, ending with three experiments in your own kitchen.",
  },
  {
    id: "advanced",
    name: "Advanced Course",
    tagline:
      "Handedness, analysis and big molecules — mirror-image molecules, how a structure is found from spectra, reaction mechanisms and energy profiles, polymers, plastics and what becomes of them, fuels and petrochemistry, sugars and fats, amino acids and proteins, medicines and how they fit their targets, ending with a portrait of a molecule of your choice.",
  },
];

export function tierIdOf(unit: Unit | undefined): string {
  return unit?.track ?? "core";
}
