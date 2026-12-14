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
      "How living systems work — ecosystems and energy, populations and their interactions, nutrient cycles, biomes and succession, and natural selection at work, ending with a surveyed patch of your own.",
  },
  {
    id: "advanced",
    name: "Advanced Course",
    tagline:
      "Mechanisms, history and us — genetic drift, Hardy–Weinberg and speciation, reading the tree of life, islands, biodiversity and conservation, ending with a selection experiment of your own.",
  },
];

export function tierIdOf(unit: Unit | undefined): string {
  return unit?.track ?? "core";
}
