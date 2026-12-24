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
      "Heat you can feel — temperature and the zeroth law, specific and latent heat, conduction, convection and radiation, the gas laws from bouncing particles, the first law on a p–V diagram, heat engines, Carnot's limit, fridges and heat pumps, ending with a calorimetry experiment in your own kitchen.",
  },
  {
    id: "advanced",
    name: "Advanced Course",
    tagline:
      "Entropy and beyond — microstates and the arrow of time, entropy and heat flow, free energy, steam power plants, real gases and phase diagrams, Stirling, Diesel and jet-engine cycles, the atmosphere as an engine, living things and the heat death of the universe, ending with a thermal measurement of your own.",
  },
];

export function tierIdOf(unit: Unit | undefined): string {
  return unit?.track ?? "core";
}
