/**
 * Exact-match EN→DE dictionary for Carbon's interactive labs (control labels,
 * readouts, in-lab buttons, table headings, the sentences a lab says about
 * its state and the descriptions a screen reader hears) — the same mechanism
 * the other courses use.
 *
 * Labs write their strings in English and show them through tl() (or the
 * useTl() hook). Keys must match the source strings character-exactly.
 * Dynamic strings (template literals with numbers) are not in the
 * dictionary; they pass through deNum(), which rewrites their numbers in
 * German notation: "0.25" becomes "0,25" and "12,500" becomes "12.500".
 * Labs therefore never write a comma-separated list of numbers; locants in
 * names ("2,2,4-trimethylpentane") have single digits and are left alone.
 */

export const LAB_DE: Record<string, string> = {
  /* ---- shared ---- */
  on: "an",
  off: "aus",
  yes: "ja",
  no: "nein",
  "↺ Reset": "↺ Zurücksetzen",
  /* ---- labs ---- */
  /* ---- shared pieces and unit 0 ---- */
  "C=C double bond": "C=C-Doppelbindung",
  "C≡C triple bond": "C≡C-Dreifachbindung",
  "benzene ring": "Benzolring",
  "halogen on carbon": "Halogen am Kohlenstoff",
  "alcohol": "Alkohol",
  "phenol": "Phenol",
  "ether": "Ether",
  "aldehyde": "Aldehyd",
  "ketone": "Keton",
  "carboxylic acid": "Carbonsäure",
  "carboxylate ion": "Carboxylat-Ion",
  "ester": "Ester",
  "amide": "Amid",
  "amine": "Amin",
  "ammonium ion": "Ammonium-Ion",
  "nitrile": "Nitril",
  "thiol": "Thiol",
  "sulfide": "Sulfid",
  "none: a plain hydrocarbon chain": "keine: ein reines Kohlenwasserstoffgerüst",
  "outside what this namer covers": "außerhalb dessen, was dieser Namensgeber abdeckt",
  "carbon": "Kohlenstoff",
  "nitrogen": "Stickstoff",
  "oxygen": "Sauerstoff",
  "sulfur": "Schwefel",
  "fluorine": "Fluor",
  "chlorine": "Chlor",
  "bromine": "Brom",
  "hydrogen": "Wasserstoff",
  "First atom placed. Its free bonds are filled with hydrogen.": "Erstes Atom gesetzt. Seine freien Bindungen werden mit Wasserstoff aufgefüllt.",
  "That is the largest molecule this sketcher takes.": "Größer darf ein Molekül in diesem Zeichner nicht werden.",
  "Pick the atom the new one should be attached to.": "Wähle das Atom aus, an das das neue gehängt werden soll.",
  "No free bond there: every bond of that atom is in use.": "Dort ist keine Bindung frei: Alle Bindungen dieses Atoms sind vergeben.",
  "Atom attached. One hydrogen made way for it.": "Atom angehängt. Ein Wasserstoff hat ihm Platz gemacht.",
  "Pick the atom to change.": "Wähle das Atom aus, das geändert werden soll.",
  "That element makes fewer bonds than this atom already has.": "Dieses Element geht weniger Bindungen ein, als das Atom schon hat.",
  "Element changed. The hydrogens were recounted.": "Element geändert. Die Wasserstoffe wurden neu gezählt.",
  "Pick two atoms first: tap one, then the other.": "Wähle zuerst zwei Atome aus: eines antippen, dann das andere.",
  "That is the bond already there.": "Diese Bindung besteht schon.",
  "Not enough free bonds: one of the two atoms would exceed its valence.": "Nicht genug freie Bindungen: Eines der beiden Atome würde seine Wertigkeit überschreiten.",
  "Bond changed. The hydrogens were recounted.": "Bindung geändert. Die Wasserstoffe wurden neu gezählt.",
  "Ring closed. Each of the two atoms gave up one hydrogen.": "Ring geschlossen. Jedes der beiden Atome hat einen Wasserstoff abgegeben.",
  "Pick the atom to remove.": "Wähle das Atom aus, das entfernt werden soll.",
  "Removing that atom would split the molecule in two. Remove from an end.": "Ohne dieses Atom zerfiele das Molekül in zwei Teile. Entferne vom Ende her.",
  "Atom removed.": "Atom entfernt.",
  "Last step undone.": "Letzter Schritt rückgängig gemacht.",
  "The molecule you are drawing. Tap an atom to pick it.": "Das Molekül, das du zeichnest. Tippe ein Atom an, um es auszuwählen.",
  "Empty. Start with a carbon: press C.": "Leer. Beginne mit einem Kohlenstoff: Drück C.",
  "Attach to the picked atom": "An das gewählte Atom anhängen",
  "Change the picked atom to": "Das gewählte Atom ändern zu",
  "Bond between two picked atoms": "Bindung zwischen zwei gewählten Atomen",
  "single": "einfach",
  "double": "doppelt",
  "triple": "dreifach",
  "Tools": "Werkzeuge",
  "change element": "Element ändern",
  "show every atom": "alle Atome zeigen",
  "remove atom": "Atom entfernen",
  "undo": "rückgängig",
  "Cleared.": "Geleert.",
  "clear": "leeren",
  "tetrahedral": "tetraedrisch",
  "flat (trigonal)": "eben (trigonal)",
  "straight (linear)": "gerade (linear)",
  "Ball-and-stick model of": "Kugel-Stab-Modell von",
  "Drag sideways or use the arrow keys to turn it.": "Zieh seitwärts oder benutze die Pfeiltasten, um es zu drehen.",
  "Molecule": "Molekül",
  "Turn": "Drehen",
  "Tilt": "Kippen",
  "Letters on the atoms": "Buchstaben auf den Atomen",
  "Formula": "Formel",
  "Carbon": "Kohlenstoff",
  "neighbours": "Nachbarn",
  "Carbon–carbon distance in this model": "C–C-Abstand in diesem Modell",
  "single bond": "Einfachbindung",
  "double bond": "Doppelbindung",
  "triple bond": "Dreifachbindung",
  "no carbon–carbon bond": "keine C–C-Bindung",
  "Simplified: the model is assembled from ideal angles (109.5°, 120°, 180°) and typical bond lengths. Real molecules deviate by a few degrees and a few picometres, and they vibrate and rotate about their single bonds all the time.": "Vereinfacht: Das Modell ist aus idealen Winkeln (109,5°, 120°, 180°) und typischen Bindungslängen zusammengesetzt. Echte Moleküle weichen um einige Grad und einige Pikometer ab, und sie schwingen und drehen sich ständig um ihre Einfachbindungen.",
  "Full structural formula: every atom, every bond": "Ausführliche Strukturformel: jedes Atom, jede Bindung",
  "Full structural formula of": "Ausführliche Strukturformel von",
  "Skeletal formula: tap a corner or an end": "Skelettformel: Tippe eine Ecke oder ein Ende an",
  "Skeletal formula of": "Skelettformel von",
  "Tap an atom to count its hydrogens.": "Tippe ein Atom an, um seine Wasserstoffe zu zählen.",
  "Condensed formula": "Halbstrukturformel",
  "not used for rings": "bei Ringen nicht üblich",
  "Tap an atom in the skeletal formula. The lab counts the lines that meet there and works out the hydrogens nobody drew.": "Tippe ein Atom in der Skelettformel an. Das Labor zählt die Striche, die sich dort treffen, und ermittelt die Wasserstoffe, die niemand gezeichnet hat.",
  "lines (a double line counts twice)": "Striche (ein Doppelstrich zählt doppelt)",
  "hydrogens that the skeletal formula leaves out": "Wasserstoffe, die die Skelettformel weglässt",
  "atoms other than carbon are always written out, together with their hydrogens": "Atome außer Kohlenstoff werden immer ausgeschrieben, samt ihren Wasserstoffen",
  "Molecular formula": "Summenformel",
  "Carbon atoms (corners and ends)": "Kohlenstoffatome (Ecken und Enden)",
  "Hydrogens in total": "Wasserstoffe insgesamt",
  "Hydrogens the skeletal formula hides": "Wasserstoffe, die die Skelettformel verbirgt",
  "Molar mass": "Molare Masse",
  "Hydrogens filled in for you": "Für dich ergänzte Wasserstoffe",
  "Rings plus double bonds": "Ringe plus Doppelbindungen",
  "Systematic name": "Systematischer Name",
  "Functional groups found": "Gefundene funktionelle Gruppen",
  "The sketcher draws the molecule afresh after every step, so the picture may turn or flip. The molecule is the same: only which atom is bonded to which counts. Bond angles and lengths in the drawing are schematic.": "Der Zeichner zeichnet das Molekül nach jedem Schritt neu, das Bild kann sich also drehen oder spiegeln. Das Molekül bleibt dasselbe: Es zählt nur, welches Atom mit welchem verbunden ist. Winkel und Längen in der Zeichnung sind schematisch.",
  "Family": "Familie",
  "alkane: single bonds only": "Alkan: nur Einfachbindungen",
  "alkene: one C=C": "Alken: ein C=C",
  "alkyne: one C≡C": "Alkin: ein C≡C",
  "Carbon atoms in the chain": "Kohlenstoffatome in der Kette",
  "Name": "Name",
  "Hydrogens per carbon": "Wasserstoffe pro Kohlenstoff",
  "Boiling point (measured)": "Siedepunkt (gemessen)",
  "not in this table": "nicht in dieser Tabelle",
  "At 20 °C it is": "Bei 20 °C ist es",
  "a gas": "ein Gas",
  "a liquid": "eine Flüssigkeit",
  "Measured boiling points of the straight-chain alkanes, alk-1-enes and alk-1-ynes against the number of carbon atoms, with a line at room temperature": "Gemessene Siedepunkte der unverzweigten Alkane, Alk-1-ene und Alk-1-ine über der Zahl der Kohlenstoffatome, mit einer Linie bei Raumtemperatur",
  "carbon atoms": "Kohlenstoffatome",
  "boiling point in °C": "Siedepunkt in °C",
  "alkanes": "Alkane",
  "alk-1-enes": "Alk-1-ene",
  "alk-1-ynes": "Alk-1-ine",
  "room temperature, 20 °C": "Raumtemperatur, 20 °C",
  "Every point is a measured boiling point at normal pressure. Ethyne is missing because it turns from solid to gas without melting at normal pressure. No curve is drawn: the trend is yours to see.": "Jeder Punkt ist ein gemessener Siedepunkt bei Normaldruck. Ethin fehlt, weil es bei Normaldruck vom Feststoff direkt zum Gas wird, ohne zu schmelzen. Es ist keine Kurve eingezeichnet: Den Trend siehst du selbst.",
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
