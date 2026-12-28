/**
 * The molecule library: every named compound the course draws, as data.
 *
 * `formula` and `mass` are literature values typed in by hand (the formula
 * from the compound's Wikipedia article, the molar mass as commonly
 * tabulated). They are NOT used by the labs: the labs compute formula and
 * molar mass from the structure. A test script compares the two for every
 * entry, so a wrong structure or a wrong number shows up as a mismatch.
 */

import { parse, type Mol } from "./mol";

export interface LibEntry {
  id: string;
  /** The structure in line notation. */
  smiles: string;
  en: string;
  de: string;
  /** Literature formula, Hill order, plain digits. */
  formula: string;
  /** Literature molar mass in g/mol. */
  mass: number;
  /** Title of the English Wikipedia article the entry was checked against. */
  wiki: string;
}

export const LIBRARY: LibEntry[] = [
  { id: "methane", smiles: "C", en: "methane", de: "Methan", formula: "CH4", mass: 16.043, wiki: "Methane" },
  { id: "ethane", smiles: "CC", en: "ethane", de: "Ethan", formula: "C2H6", mass: 30.07, wiki: "Ethane" },
  { id: "propane", smiles: "CCC", en: "propane", de: "Propan", formula: "C3H8", mass: 44.097, wiki: "Propane" },
  { id: "butane", smiles: "CCCC", en: "butane", de: "Butan", formula: "C4H10", mass: 58.124, wiki: "Butane" },
  { id: "isobutane", smiles: "CC(C)C", en: "isobutane (2-methylpropane)", de: "Isobutan (2-Methylpropan)", formula: "C4H10", mass: 58.124, wiki: "Isobutane" },
  { id: "pentane", smiles: "CCCCC", en: "pentane", de: "Pentan", formula: "C5H12", mass: 72.151, wiki: "Pentane" },
  { id: "isopentane", smiles: "CC(C)CC", en: "isopentane (2-methylbutane)", de: "Isopentan (2-Methylbutan)", formula: "C5H12", mass: 72.151, wiki: "Isopentane" },
  { id: "neopentane", smiles: "CC(C)(C)C", en: "neopentane (2,2-dimethylpropane)", de: "Neopentan (2,2-Dimethylpropan)", formula: "C5H12", mass: 72.151, wiki: "Neopentane" },
  { id: "hexane", smiles: "CCCCCC", en: "hexane", de: "Hexan", formula: "C6H14", mass: 86.178, wiki: "Hexane" },
  { id: "heptane", smiles: "CCCCCCC", en: "heptane", de: "Heptan", formula: "C7H16", mass: 100.205, wiki: "Heptane" },
  { id: "octane", smiles: "CCCCCCCC", en: "octane", de: "Octan", formula: "C8H18", mass: 114.232, wiki: "Octane" },
  { id: "nonane", smiles: "CCCCCCCCC", en: "nonane", de: "Nonan", formula: "C9H20", mass: 128.259, wiki: "Nonane" },
  { id: "decane", smiles: "CCCCCCCCCC", en: "decane", de: "Decan", formula: "C10H22", mass: 142.286, wiki: "Decane" },
  { id: "isooctane", smiles: "CC(C)CC(C)(C)C", en: "isooctane (2,2,4-trimethylpentane)", de: "Isooctan (2,2,4-Trimethylpentan)", formula: "C8H18", mass: 114.232, wiki: "2,2,4-Trimethylpentane" },
  { id: "ethene", smiles: "C=C", en: "ethene (ethylene)", de: "Ethen (Ethylen)", formula: "C2H4", mass: 28.054, wiki: "Ethylene" },
  { id: "propene", smiles: "CC=C", en: "propene (propylene)", de: "Propen (Propylen)", formula: "C3H6", mass: 42.081, wiki: "Propylene" },
  { id: "but-1-ene", smiles: "C=CCC", en: "but-1-ene", de: "But-1-en", formula: "C4H8", mass: 56.108, wiki: "1-Butene" },
  { id: "cis-but-2-ene", smiles: "C/C=C\\C", en: "cis-but-2-ene", de: "cis-But-2-en", formula: "C4H8", mass: 56.108, wiki: "2-Butene" },
  { id: "trans-but-2-ene", smiles: "C/C=C/C", en: "trans-but-2-ene", de: "trans-But-2-en", formula: "C4H8", mass: 56.108, wiki: "2-Butene" },
  { id: "pent-1-ene", smiles: "C=CCCC", en: "pent-1-ene", de: "Pent-1-en", formula: "C5H10", mass: 70.135, wiki: "1-Pentene" },
  { id: "hex-1-ene", smiles: "C=CCCCC", en: "hex-1-ene", de: "Hex-1-en", formula: "C6H12", mass: 84.162, wiki: "1-Hexene" },
  { id: "ethyne", smiles: "C#C", en: "ethyne (acetylene)", de: "Ethin (Acetylen)", formula: "C2H2", mass: 26.038, wiki: "Acetylene" },
  { id: "propyne", smiles: "CC#C", en: "propyne", de: "Propin", formula: "C3H4", mass: 40.065, wiki: "Propyne" },
  { id: "but-1-yne", smiles: "C#CCC", en: "but-1-yne", de: "But-1-in", formula: "C4H6", mass: 54.092, wiki: "1-Butyne" },
  { id: "cyclohexane", smiles: "C1CCCCC1", en: "cyclohexane", de: "Cyclohexan", formula: "C6H12", mass: 84.162, wiki: "Cyclohexane" },
  { id: "cyclohexene", smiles: "C1CCC=CC1", en: "cyclohexene", de: "Cyclohexen", formula: "C6H10", mass: 82.146, wiki: "Cyclohexene" },
  { id: "benzene", smiles: "C1=CC=CC=C1", en: "benzene", de: "Benzol", formula: "C6H6", mass: 78.114, wiki: "Benzene" },
  { id: "toluene", smiles: "CC1=CC=CC=C1", en: "toluene (methylbenzene)", de: "Toluol (Methylbenzol)", formula: "C7H8", mass: 92.141, wiki: "Toluene" },
  { id: "styrene", smiles: "C=CC1=CC=CC=C1", en: "styrene (phenylethene)", de: "Styrol (Phenylethen)", formula: "C8H8", mass: 104.152, wiki: "Styrene" },
  { id: "naphthalene", smiles: "C1=CC=C2C=CC=CC2=C1", en: "naphthalene", de: "Naphthalin", formula: "C10H8", mass: 128.174, wiki: "Naphthalene" },
  { id: "chloromethane", smiles: "CCl", en: "chloromethane", de: "Chlormethan", formula: "CH3Cl", mass: 50.49, wiki: "Chloromethane" },
  { id: "bromomethane", smiles: "CBr", en: "bromomethane", de: "Brommethan", formula: "CH3Br", mass: 94.94, wiki: "Bromomethane" },
  { id: "chloroethane", smiles: "CCCl", en: "chloroethane", de: "Chlorethan", formula: "C2H5Cl", mass: 64.51, wiki: "Chloroethane" },
  { id: "1-chloropropane", smiles: "CCCCl", en: "1-chloropropane", de: "1-Chlorpropan", formula: "C3H7Cl", mass: 78.54, wiki: "1-Chloropropane" },
  { id: "1-chlorobutane", smiles: "CCCCCl", en: "1-chlorobutane", de: "1-Chlorbutan", formula: "C4H9Cl", mass: 92.57, wiki: "1-Chlorobutane" },
  { id: "vinyl-chloride", smiles: "C=CCl", en: "chloroethene (vinyl chloride)", de: "Chlorethen (Vinylchlorid)", formula: "C2H3Cl", mass: 62.5, wiki: "Vinyl_chloride" },
  { id: "tetrafluoroethene", smiles: "FC(F)=C(F)F", en: "tetrafluoroethene", de: "Tetrafluorethen", formula: "C2F4", mass: 100.02, wiki: "Tetrafluoroethylene" },
  { id: "methanol", smiles: "CO", en: "methanol", de: "Methanol", formula: "CH4O", mass: 32.04, wiki: "Methanol" },
  { id: "ethanol", smiles: "CCO", en: "ethanol", de: "Ethanol", formula: "C2H6O", mass: 46.069, wiki: "Ethanol" },
  { id: "propan-1-ol", smiles: "CCCO", en: "propan-1-ol", de: "Propan-1-ol", formula: "C3H8O", mass: 60.096, wiki: "1-Propanol" },
  { id: "propan-2-ol", smiles: "CC(O)C", en: "propan-2-ol (isopropyl alcohol)", de: "Propan-2-ol (Isopropanol)", formula: "C3H8O", mass: 60.096, wiki: "Isopropyl_alcohol" },
  { id: "butan-1-ol", smiles: "CCCCO", en: "butan-1-ol", de: "Butan-1-ol", formula: "C4H10O", mass: 74.123, wiki: "1-Butanol" },
  { id: "tert-butanol", smiles: "CC(C)(C)O", en: "2-methylpropan-2-ol (tert-butyl alcohol)", de: "2-Methylpropan-2-ol (tert-Butanol)", formula: "C4H10O", mass: 74.123, wiki: "Tert-Butyl_alcohol" },
  { id: "pentan-1-ol", smiles: "CCCCCO", en: "pentan-1-ol", de: "Pentan-1-ol", formula: "C5H12O", mass: 88.15, wiki: "1-Pentanol" },
  { id: "isoamyl-alcohol", smiles: "CC(C)CCO", en: "3-methylbutan-1-ol (isoamyl alcohol)", de: "3-Methylbutan-1-ol (Isoamylalkohol)", formula: "C5H12O", mass: 88.15, wiki: "Isoamyl_alcohol" },
  { id: "octan-1-ol", smiles: "CCCCCCCCO", en: "octan-1-ol", de: "Octan-1-ol", formula: "C8H18O", mass: 130.231, wiki: "1-Octanol" },
  { id: "ethylene-glycol", smiles: "OCCO", en: "ethane-1,2-diol (ethylene glycol)", de: "Ethan-1,2-diol (Ethylenglykol)", formula: "C2H6O2", mass: 62.068, wiki: "Ethylene_glycol" },
  { id: "glycerol", smiles: "OCC(O)CO", en: "glycerol (propane-1,2,3-triol)", de: "Glycerin (Propan-1,2,3-triol)", formula: "C3H8O3", mass: 92.094, wiki: "Glycerol" },
  { id: "dimethyl-ether", smiles: "COC", en: "dimethyl ether (methoxymethane)", de: "Dimethylether (Methoxymethan)", formula: "C2H6O", mass: 46.069, wiki: "Dimethyl_ether" },
  { id: "ethyl-methyl-ether", smiles: "CCOC", en: "ethyl methyl ether (methoxyethane)", de: "Ethylmethylether (Methoxyethan)", formula: "C3H8O", mass: 60.096, wiki: "Methoxyethane" },
  { id: "diethyl-ether", smiles: "CCOCC", en: "diethyl ether (ethoxyethane)", de: "Diethylether (Ethoxyethan)", formula: "C4H10O", mass: 74.123, wiki: "Diethyl_ether" },
  { id: "phenol", smiles: "OC1=CC=CC=C1", en: "phenol", de: "Phenol", formula: "C6H6O", mass: 94.113, wiki: "Phenol" },
  { id: "methanal", smiles: "C=O", en: "methanal (formaldehyde)", de: "Methanal (Formaldehyd)", formula: "CH2O", mass: 30.026, wiki: "Formaldehyde" },
  { id: "ethanal", smiles: "CC=O", en: "ethanal (acetaldehyde)", de: "Ethanal (Acetaldehyd)", formula: "C2H4O", mass: 44.053, wiki: "Acetaldehyde" },
  { id: "propanal", smiles: "CCC=O", en: "propanal", de: "Propanal", formula: "C3H6O", mass: 58.08, wiki: "Propionaldehyde" },
  { id: "butanal", smiles: "CCCC=O", en: "butanal", de: "Butanal", formula: "C4H8O", mass: 72.107, wiki: "Butyraldehyde" },
  { id: "propanone", smiles: "CC(=O)C", en: "propanone (acetone)", de: "Propanon (Aceton)", formula: "C3H6O", mass: 58.08, wiki: "Acetone" },
  { id: "butanone", smiles: "CCC(=O)C", en: "butanone", de: "Butanon", formula: "C4H8O", mass: 72.107, wiki: "Butanone" },
  { id: "methanoic-acid", smiles: "OC=O", en: "methanoic acid (formic acid)", de: "Methansäure (Ameisensäure)", formula: "CH2O2", mass: 46.025, wiki: "Formic_acid" },
  { id: "ethanoic-acid", smiles: "CC(O)=O", en: "ethanoic acid (acetic acid)", de: "Ethansäure (Essigsäure)", formula: "C2H4O2", mass: 60.052, wiki: "Acetic_acid" },
  { id: "propanoic-acid", smiles: "CCC(O)=O", en: "propanoic acid (propionic acid)", de: "Propansäure (Propionsäure)", formula: "C3H6O2", mass: 74.079, wiki: "Propionic_acid" },
  { id: "butanoic-acid", smiles: "CCCC(O)=O", en: "butanoic acid (butyric acid)", de: "Butansäure (Buttersäure)", formula: "C4H8O2", mass: 88.106, wiki: "Butyric_acid" },
  { id: "benzoic-acid", smiles: "OC(=O)C1=CC=CC=C1", en: "benzoic acid", de: "Benzoesäure", formula: "C7H6O2", mass: 122.123, wiki: "Benzoic_acid" },
  { id: "salicylic-acid", smiles: "OC(=O)C1=CC=CC=C1O", en: "salicylic acid (2-hydroxybenzoic acid)", de: "Salicylsäure (2-Hydroxybenzoesäure)", formula: "C7H6O3", mass: 138.122, wiki: "Salicylic_acid" },
  { id: "lactic-acid", smiles: "CC(O)C(O)=O", en: "lactic acid (2-hydroxypropanoic acid)", de: "Milchsäure (2-Hydroxypropansäure)", formula: "C3H6O3", mass: 90.078, wiki: "Lactic_acid" },
  { id: "citric-acid", smiles: "OC(=O)CC(O)(CC(O)=O)C(O)=O", en: "citric acid", de: "Citronensäure", formula: "C6H8O7", mass: 192.123, wiki: "Citric_acid" },
  { id: "ethyl-ethanoate", smiles: "CC(=O)OCC", en: "ethyl ethanoate (ethyl acetate)", de: "Ethylethanoat (Essigsäureethylester)", formula: "C4H8O2", mass: 88.106, wiki: "Ethyl_acetate" },
  { id: "methyl-butanoate", smiles: "CCCC(=O)OC", en: "methyl butanoate", de: "Methylbutanoat (Buttersäuremethylester)", formula: "C5H10O2", mass: 102.133, wiki: "Methyl_butyrate" },
  { id: "ethyl-butanoate", smiles: "CCCC(=O)OCC", en: "ethyl butanoate", de: "Ethylbutanoat (Buttersäureethylester)", formula: "C6H12O2", mass: 116.16, wiki: "Ethyl_butyrate" },
  { id: "isoamyl-acetate", smiles: "CC(=O)OCCC(C)C", en: "3-methylbutyl ethanoate (isoamyl acetate)", de: "3-Methylbutylethanoat (Isoamylacetat)", formula: "C7H14O2", mass: 130.187, wiki: "Isoamyl_acetate" },
  { id: "methyl-salicylate", smiles: "COC(=O)C1=CC=CC=C1O", en: "methyl salicylate", de: "Methylsalicylat (Salicylsäuremethylester)", formula: "C8H8O3", mass: 152.149, wiki: "Methyl_salicylate" },
  { id: "methylamine", smiles: "CN", en: "methanamine (methylamine)", de: "Methanamin (Methylamin)", formula: "CH5N", mass: 31.058, wiki: "Methylamine" },
  { id: "ethylamine", smiles: "CCN", en: "ethanamine (ethylamine)", de: "Ethanamin (Ethylamin)", formula: "C2H7N", mass: 45.085, wiki: "Ethylamine" },
  { id: "propylamine", smiles: "CCCN", en: "propan-1-amine (propylamine)", de: "Propan-1-amin (Propylamin)", formula: "C3H9N", mass: 59.112, wiki: "Propylamine" },
  { id: "butylamine", smiles: "CCCCN", en: "butan-1-amine (butylamine)", de: "Butan-1-amin (Butylamin)", formula: "C4H11N", mass: 73.139, wiki: "N-Butylamine" },
  { id: "trimethylamine", smiles: "CN(C)C", en: "trimethylamine", de: "Trimethylamin", formula: "C3H9N", mass: 59.112, wiki: "Trimethylamine" },
  { id: "aniline", smiles: "NC1=CC=CC=C1", en: "aniline (phenylamine)", de: "Anilin (Phenylamin)", formula: "C6H7N", mass: 93.129, wiki: "Aniline" },
  { id: "acetamide", smiles: "CC(N)=O", en: "ethanamide (acetamide)", de: "Ethanamid (Acetamid)", formula: "C2H5NO", mass: 59.068, wiki: "Acetamide" },
  { id: "urea", smiles: "NC(N)=O", en: "urea", de: "Harnstoff", formula: "CH4N2O", mass: 60.056, wiki: "Urea" },
  { id: "ethanethiol", smiles: "CCS", en: "ethanethiol", de: "Ethanthiol", formula: "C2H6S", mass: 62.13, wiki: "Ethanethiol" },
  { id: "acetonitrile", smiles: "CC#N", en: "ethanenitrile (acetonitrile)", de: "Ethannitril (Acetonitril)", formula: "C2H3N", mass: 41.053, wiki: "Acetonitrile" },
  { id: "glycine", smiles: "NCC(O)=O", en: "glycine", de: "Glycin", formula: "C2H5NO2", mass: 75.067, wiki: "Glycine" },
  { id: "alanine", smiles: "CC(N)C(O)=O", en: "alanine", de: "Alanin", formula: "C3H7NO2", mass: 89.094, wiki: "Alanine" },
  { id: "serine", smiles: "OCC(N)C(O)=O", en: "serine", de: "Serin", formula: "C3H7NO3", mass: 105.093, wiki: "Serine" },
  { id: "cysteine", smiles: "SCC(N)C(O)=O", en: "cysteine", de: "Cystein", formula: "C3H7NO2S", mass: 121.15, wiki: "Cysteine" },
  { id: "valine", smiles: "CC(C)C(N)C(O)=O", en: "valine", de: "Valin", formula: "C5H11NO2", mass: 117.148, wiki: "Valine" },
  { id: "phenylalanine", smiles: "NC(CC1=CC=CC=C1)C(O)=O", en: "phenylalanine", de: "Phenylalanin", formula: "C9H11NO2", mass: 165.192, wiki: "Phenylalanine" },
  { id: "aspartic-acid", smiles: "OC(=O)CC(N)C(O)=O", en: "aspartic acid", de: "Asparaginsäure", formula: "C4H7NO4", mass: 133.103, wiki: "Aspartic_acid" },
  { id: "lysine", smiles: "NCCCCC(N)C(O)=O", en: "lysine", de: "Lysin", formula: "C6H14N2O2", mass: 146.19, wiki: "Lysine" },
  { id: "glucose-chain", smiles: "OCC(O)C(O)C(O)C(O)C=O", en: "glucose (open-chain form)", de: "Glucose (offenkettige Form)", formula: "C6H12O6", mass: 180.156, wiki: "Glucose" },
  { id: "glucose", smiles: "OCC1OC(O)C(O)C(O)C1O", en: "glucose (ring form)", de: "Glucose (Ringform)", formula: "C6H12O6", mass: 180.156, wiki: "Glucose" },
  { id: "fructose", smiles: "OCC(O)C(O)C(O)C(=O)CO", en: "fructose (open-chain form)", de: "Fructose (offenkettige Form)", formula: "C6H12O6", mass: 180.156, wiki: "Fructose" },
  { id: "lauric-acid", smiles: "CCCCCCCCCCCC(O)=O", en: "lauric acid (dodecanoic acid)", de: "Laurinsäure (Dodecansäure)", formula: "C12H24O2", mass: 200.322, wiki: "Lauric_acid" },
  { id: "palmitic-acid", smiles: "CCCCCCCCCCCCCCCC(O)=O", en: "palmitic acid (hexadecanoic acid)", de: "Palmitinsäure (Hexadecansäure)", formula: "C16H32O2", mass: 256.43, wiki: "Palmitic_acid" },
  { id: "stearic-acid", smiles: "CCCCCCCCCCCCCCCCCC(O)=O", en: "stearic acid (octadecanoic acid)", de: "Stearinsäure (Octadecansäure)", formula: "C18H36O2", mass: 284.484, wiki: "Stearic_acid" },
  { id: "oleic-acid", smiles: "CCCCCCCC/C=C\\CCCCCCCC(O)=O", en: "oleic acid", de: "Ölsäure", formula: "C18H34O2", mass: 282.468, wiki: "Oleic_acid" },
  { id: "linoleic-acid", smiles: "CCCCC/C=C\\C/C=C\\CCCCCCCC(O)=O", en: "linoleic acid", de: "Linolsäure", formula: "C18H32O2", mass: 280.452, wiki: "Linoleic_acid" },
  { id: "linolenic-acid", smiles: "CC/C=C\\C/C=C\\C/C=C\\CCCCCCCC(O)=O", en: "α-linolenic acid", de: "α-Linolensäure", formula: "C18H30O2", mass: 278.436, wiki: "Alpha-Linolenic_acid" },
  { id: "tributyrin", smiles: "CCCC(=O)OCC(OC(=O)CCC)COC(=O)CCC", en: "tributyrin (a small fat)", de: "Tributyrin (ein kleines Fett)", formula: "C15H26O6", mass: 302.367, wiki: "Tributyrin" },
  { id: "aspirin", smiles: "CC(=O)OC1=CC=CC=C1C(O)=O", en: "aspirin (acetylsalicylic acid)", de: "Aspirin (Acetylsalicylsäure)", formula: "C9H8O4", mass: 180.159, wiki: "Aspirin" },
  { id: "paracetamol", smiles: "CC(=O)NC1=CC=C(O)C=C1", en: "paracetamol", de: "Paracetamol", formula: "C8H9NO2", mass: 151.165, wiki: "Paracetamol" },
  { id: "ibuprofen", smiles: "CC(C)CC1=CC=C(C=C1)C(C)C(O)=O", en: "ibuprofen", de: "Ibuprofen", formula: "C13H18O2", mass: 206.285, wiki: "Ibuprofen" },
  { id: "caffeine", smiles: "CN1C=NC2=C1C(=O)N(C)C(=O)N2C", en: "caffeine", de: "Koffein", formula: "C8H10N4O2", mass: 194.194, wiki: "Caffeine" },
  { id: "carvone", smiles: "CC(=C)C1CC=C(C)C(=O)C1", en: "carvone", de: "Carvon", formula: "C10H14O", mass: 150.221, wiki: "Carvone" },
  { id: "limonene", smiles: "CC(=C)C1CCC(C)=CC1", en: "limonene", de: "Limonen", formula: "C10H16", mass: 136.238, wiki: "Limonene" },
  { id: "menthol", smiles: "CC(C)C1CCC(C)CC1O", en: "menthol", de: "Menthol", formula: "C10H20O", mass: 156.269, wiki: "Menthol" },
  { id: "vanillin", smiles: "COC1=CC(C=O)=CC=C1O", en: "vanillin", de: "Vanillin", formula: "C8H8O3", mass: 152.149, wiki: "Vanillin" },
  { id: "adenine", smiles: "NC1=NC=NC2=C1N=CN2", en: "adenine", de: "Adenin", formula: "C5H5N5", mass: 135.13, wiki: "Adenine" },
  { id: "thymine", smiles: "CC1=CNC(=O)NC1=O", en: "thymine", de: "Thymin", formula: "C5H6N2O2", mass: 126.115, wiki: "Thymine" },
  { id: "cytosine", smiles: "NC1=NC(=O)NC=C1", en: "cytosine", de: "Cytosin", formula: "C4H5N3O", mass: 111.1, wiki: "Cytosine" },
  { id: "guanine", smiles: "NC1=NC2=C(N=CN2)C(=O)N1", en: "guanine", de: "Guanin", formula: "C5H5N5O", mass: 151.13, wiki: "Guanine" },
  { id: "uracil", smiles: "O=C1C=CNC(=O)N1", en: "uracil", de: "Uracil", formula: "C4H4N2O2", mass: 112.087, wiki: "Uracil" },
  { id: "terephthalic-acid", smiles: "OC(=O)C1=CC=C(C=C1)C(O)=O", en: "terephthalic acid (benzene-1,4-dicarboxylic acid)", de: "Terephthalsäure (Benzol-1,4-dicarbonsäure)", formula: "C8H6O4", mass: 166.132, wiki: "Terephthalic_acid" },
  { id: "adipic-acid", smiles: "OC(=O)CCCCC(O)=O", en: "adipic acid (hexanedioic acid)", de: "Adipinsäure (Hexandisäure)", formula: "C6H10O4", mass: 146.142, wiki: "Adipic_acid" },
  { id: "hexamethylenediamine", smiles: "NCCCCCCN", en: "hexane-1,6-diamine", de: "Hexan-1,6-diamin", formula: "C6H16N2", mass: 116.208, wiki: "Hexamethylenediamine" },
  { id: "thalidomide", smiles: "O=C1CCC(N2C(=O)C3=CC=CC=C3C2=O)C(=O)N1", en: "thalidomide", de: "Thalidomid", formula: "C13H10N2O4", mass: 258.233, wiki: "Thalidomide" },
];

export const LIB_BY_ID: Record<string, LibEntry> = Object.fromEntries(LIBRARY.map((e) => [e.id, e]));

const parsed = new Map<string, Mol>();

/** The graph of a library molecule (parsed once). */
export function lib(id: string): Mol {
  let m = parsed.get(id);
  if (!m) {
    const e = LIB_BY_ID[id];
    if (!e) throw new Error(`no library molecule "${id}"`);
    m = parse(e.smiles);
    parsed.set(id, m);
  }
  return m;
}

/** A structure given in line notation (parsed once per string). */
export function mol(smiles: string): Mol {
  let m = parsed.get(`~${smiles}`);
  if (!m) {
    m = parse(smiles);
    parsed.set(`~${smiles}`, m);
  }
  return m;
}
