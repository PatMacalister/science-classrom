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
      "Data and chance — plots, centre and spread, honest and dishonest graphs, probability, conditional probability and expected value, the normal distribution, sampling and the central limit theorem, correlation and regression, ending with 200 dice rolls at your own table.",
  },
  {
    id: "advanced",
    name: "Advanced Course",
    tagline:
      "Inference — confidence intervals, hypothesis tests and what a p-value is not, power and p-hacking, comparing groups, tables of counts, experiments and causation, Bayesian updating and reading the numbers in the news, ending with a small study of your own.",
  },
];

export function tierIdOf(unit: Unit | undefined): string {
  return unit?.track ?? "core";
}
