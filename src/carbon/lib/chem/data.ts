/**
 * Measured properties, as given in the English Wikipedia article of each
 * compound (its `wiki` title in library.ts) or in the article named beside
 * a table. Nothing here is computed by a model: where a lab draws a trend
 * line through these points, it says so.
 *
 * Boiling and melting points are in °C at normal pressure, densities in
 * g/cm³ near room temperature, solubilities in grams per litre of water.
 */

export interface Props {
  /** Boiling point in °C. */
  bp?: number;
  /** Melting point in °C. */
  mp?: number;
  /** Solubility in water in g/L near room temperature, or "miscible". */
  sol?: number | "miscible";
}

/** Keyed by the id of the molecule in library.ts. */
export const PROPS: Record<string, Props> = {
  methane: { bp: -161.5, mp: -182.5 },
  ethane: { bp: -88.6 },
  propane: { bp: -42.1 },
  butane: { bp: -0.5, sol: 0.061 },
  pentane: { bp: 36.1, sol: 0.04 },
  hexane: { bp: 68.7 },
  heptane: { bp: 98.4, mp: -90.5 },
  octane: { bp: 125.6 },
  nonane: { bp: 150.7 },
  decane: { bp: 174.1 },
  isobutane: { bp: -11.8, mp: -159.4 },
  isopentane: { bp: 27.9 },
  neopentane: { bp: 9.5, mp: -16.5 },
  isooctane: { bp: 99.3 },
  ethene: { bp: -103.7, mp: -169.2 },
  propene: { bp: -47.6, mp: -185.2 },
  "but-1-ene": { bp: -6.5, mp: -185.3 },
  "cis-but-2-ene": { bp: 3.7 },
  "trans-but-2-ene": { bp: 0.8 },
  "pent-1-ene": { bp: 30 },
  "hex-1-ene": { bp: 63, mp: -139.8 },
  propyne: { bp: -23.2, mp: -102.7 },
  "but-1-yne": { bp: 8.1, mp: -125.7 },
  cyclohexane: { bp: 80.7, mp: 6.5 },
  cyclohexene: { bp: 83, mp: -103.5 },
  benzene: { bp: 80.1, mp: 5.5 },
  toluene: { bp: 110.6, mp: -95 },
  chloromethane: { bp: -23.8, mp: -97.4 },
  bromomethane: { bp: 4, mp: -93.7 },
  chloroethane: { bp: 12.3, mp: -138.7 },
  "1-chlorobutane": { bp: 78, mp: -123.1, sol: 0.5 },
  methanol: { bp: 64.7, mp: -97.6, sol: "miscible" },
  ethanol: { bp: 78.2, mp: -114.1, sol: "miscible" },
  "propan-1-ol": { bp: 97, sol: "miscible" },
  "propan-2-ol": { bp: 82.6, mp: -89, sol: "miscible" },
  "butan-1-ol": { bp: 117.7, mp: -89.8, sol: 73 },
  "tert-butanol": { bp: 82.4, sol: "miscible" },
  "pentan-1-ol": { bp: 138, sol: 22 },
  "ethylene-glycol": { bp: 197.3, mp: -12.9, sol: "miscible" },
  glycerol: { bp: 290, mp: 17.8, sol: "miscible" },
  "dimethyl-ether": { bp: -24 },
  "diethyl-ether": { bp: 34.6, mp: -116.3, sol: 60.5 },
  phenol: { bp: 181.7, mp: 40.5, sol: 83 },
  methanal: { bp: -19, mp: -92 },
  ethanal: { bp: 20.2, mp: -123.4 },
  propanal: { bp: 48, mp: -81 },
  butanal: { bp: 74.8, mp: -96.9, sol: 76 },
  propanone: { bp: 56.1, mp: -94.9, sol: "miscible" },
  butanone: { bp: 79.6, mp: -86, sol: 275 },
  "methanoic-acid": { bp: 100.8, mp: 8.4, sol: "miscible" },
  "ethanoic-acid": { bp: 118, sol: "miscible" },
};

/** Boiling point of a library molecule, if the table has one. */
export const boilingPoint = (id: string): number | undefined => PROPS[id]?.bp;

/** The straight-chain members of three families, by number of carbon atoms (index 0 is unused). */
export const SERIES: Record<"alkane" | "alkene" | "alkyne" | "alcohol", Array<string | null>> = {
  alkane: [null, "methane", "ethane", "propane", "butane", "pentane", "hexane", "heptane", "octane", "nonane", "decane"],
  alkene: [null, null, "ethene", "propene", "but-1-ene", "pent-1-ene", "hex-1-ene"],
  alkyne: [null, null, "ethyne", "propyne", "but-1-yne"],
  alcohol: [null, "methanol", "ethanol", "propan-1-ol", "butan-1-ol", "pentan-1-ol"],
};

/**
 * Typical bond lengths in picometres ("Bond length" and "Benzene" on
 * Wikipedia). Typical means: the value varies by a few pm from molecule to
 * molecule.
 */
export const BOND_PM = { single: 154, double: 134, triple: 120, benzene: 140 };

/** Pauling electronegativities ("Electronegativity" on Wikipedia). */
export const PAULING: Record<string, number> = { H: 2.2, C: 2.55, N: 3.04, O: 3.44, F: 3.98, S: 2.58, Cl: 3.16, Br: 2.96 };

/**
 * Heat given off when hydrogen is added to all C=C bonds, in kJ/mol
 * ("Resonance (chemistry)" on Wikipedia gives 28.6 kcal/mol for cyclohexene
 * and 49.8 kcal/mol for benzene; rounded here).
 */
export const HYDROGENATION = { cyclohexene: 120, benzene: 208 };

/**
 * How some esters are reported to smell, keyed by "acid id|alcohol id"
 * (from the Wikipedia article of each ester). A smell is a human report,
 * not a measurement.
 */
export const ESTER_SMELL: Record<string, string> = {
  "methanoic-acid|ethanol": "rum",
  "ethanoic-acid|ethanol": "sweet, like nail-varnish remover or pear drops",
  "ethanoic-acid|isoamyl-alcohol": "banana",
  "ethanoic-acid|octan-1-ol": "orange",
  "butanoic-acid|methanol": "apple or pineapple",
  "butanoic-acid|ethanol": "pineapple",
  "butanoic-acid|pentan-1-ol": "apricot or pear",
};

/**
 * Typical positions of infrared absorption bands, in cm⁻¹ (Wikipedia:
 * Infrared spectroscopy correlation table). Ranges, not single values:
 * the exact place depends on the rest of the molecule.
 */
export const IR_BANDS = {
  "O–H of an alcohol": { from: 3200, to: 3550, shape: "broad" },
  "O–H of a carboxylic acid": { from: 2500, to: 3300, shape: "very broad" },
  "C–H": { from: 2850, to: 3000, shape: "sharp" },
  "C=O": { from: 1680, to: 1750, shape: "strong, sharp" },
  "C–O": { from: 1000, to: 1300, shape: "strong" },
} as const;

/** The gas constant in J/(mol·K). */
export const GAS_R = 8.314;

/**
 * The six plastics with their own recycling code. Densities from the
 * Wikipedia article of each plastic; where the article gives a range, the
 * value used for the float-or-sink lab is noted with the range.
 */
export interface Plastic {
  code: number;
  short: string;
  en: string;
  de: string;
  /** g/cm³, the value the lab uses. */
  density: number;
  range: string;
  monomer: string;
  uses: string;
}

export const PLASTICS: Plastic[] = [
  { code: 1, short: "PET", en: "polyethylene terephthalate", de: "Polyethylenterephthalat", density: 1.38, range: "1.37–1.46", monomer: "OC(=O)C1=CC=C(C=C1)C(=O)OCCO", uses: "drinks bottles, polyester fibres" },
  { code: 2, short: "HDPE", en: "high-density polyethylene", de: "Polyethylen hoher Dichte", density: 0.96, range: "≈ 0.96", monomer: "C=C", uses: "milk and shampoo bottles, pipes" },
  { code: 3, short: "PVC", en: "polyvinyl chloride", de: "Polyvinylchlorid", density: 1.4, range: "≈ 1.4", monomer: "ClC=C", uses: "window frames, pipes, cable sheathing" },
  { code: 4, short: "LDPE", en: "low-density polyethylene", de: "Polyethylen niedriger Dichte", density: 0.92, range: "≈ 0.92", monomer: "C=C", uses: "films, carrier bags, squeeze bottles" },
  { code: 5, short: "PP", en: "polypropylene", de: "Polypropylen", density: 0.91, range: "0.90–0.93", monomer: "CC=C", uses: "food tubs, bottle caps, car parts" },
  { code: 6, short: "PS", en: "polystyrene", de: "Polystyrol", density: 1.05, range: "0.96–1.05", monomer: "C=CC1=CC=CC=C1", uses: "yoghurt pots, CD cases; foamed as packaging" },
];

/** Measured boiling points in °C of three longer straight-chain alkanes (their Wikipedia articles). */
export const LONG_ALKANE_BP: Record<number, number> = { 12: 216.3, 16: 286.9, 20: 343.1 };

/**
 * Which refinery product an alkane of a given chain length mostly ends up
 * in (Wikipedia: Petroleum, section on composition). The borders are not
 * sharp, and refineries cut differently.
 */
export const FRACTIONS = [
  { from: 1, to: 4, name: "refinery gases" },
  { from: 5, to: 8, name: "petrol (gasoline)" },
  { from: 9, to: 16, name: "kerosene and diesel" },
  { from: 17, to: 24, name: "fuel oil and lubricating oil" },
  { from: 25, to: 99, name: "wax and bitumen" },
] as const;

/**
 * Fatty acids: chain length, number of C=C double bonds (all cis) and
 * measured melting point in °C (Wikipedia article of each acid).
 */
export const FATTY: Array<{ id: string; carbons: number; doubles: number; mp: number; found: string }> = [
  { id: "lauric-acid", carbons: 12, doubles: 0, mp: 43.8, found: "coconut oil" },
  { id: "palmitic-acid", carbons: 16, doubles: 0, mp: 62.9, found: "palm oil, butter, meat" },
  { id: "stearic-acid", carbons: 18, doubles: 0, mp: 69.3, found: "cocoa butter, tallow" },
  { id: "oleic-acid", carbons: 18, doubles: 1, mp: 13.4, found: "olive oil" },
  { id: "linoleic-acid", carbons: 18, doubles: 2, mp: -5, found: "sunflower oil" },
  { id: "linolenic-acid", carbons: 18, doubles: 3, mp: -11, found: "linseed oil" },
];
