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
      "The planet from the ground up — deep time, minerals, the rock cycle and a restless crust, ending with a rock hunt of your own.",
  },
  {
    id: "advanced",
    name: "Advanced Course",
    tagline:
      "Reading the record and the landscape — dating, fossils, rivers, ice, groundwater, folds and faults, ending at a real outcrop.",
  },
];

export function tierIdOf(unit: Unit | undefined): string {
  return unit?.track ?? "core";
}
