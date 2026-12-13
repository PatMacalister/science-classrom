/**
 * Exact-match EN→DE dictionary for the interactive labs (canvas labels, meter
 * titles, control labels, in-lab buttons) — the same mechanism Spark uses.
 *
 * The canvas code is not React, so it can't read the language context;
 * instead the LanguageProvider calls setLabDictionary() on every language
 * switch, and the drawing primitives translate through tl(). Keys must match
 * the source strings character-exactly; dynamic strings (template literals
 * with numbers) fall through untranslated by design — they are mostly
 * numbers and chemical formulas anyway.
 */

export const LAB_DE: Record<string, string> = {
  /* ---- unit 0: atom builder ---- */
  "Protons (Z)": "Protonen (Z)",
  "Neutrons": "Neutronen",
  "Electrons": "Elektronen",
  "element (from protons)": "Element (aus Protonen)",
  "mass number A": "Massenzahl A",
  "net charge": "Nettoladung",
  "neutral atom": "neutrales Atom",
  "most common isotope": "häufigstes Isotop",
  "protons +, neutrons gray,": "Protonen +, Neutronen grau,",
  "electrons cyan": "Elektronen türkis",
  /* ---- unit 0: shell filler ---- */
  "Element": "Element",
  "Electrons placed": "Gesetzte Elektronen",
  "electron configuration": "Elektronenkonfiguration",
  "outer (valence) electrons": "Außen-(Valenz-)Elektronen",
  "verdict": "Urteil",
  "full shell — noble & lazy": "volle Schale — edel & träge",
  "shares instead": "teilt stattdessen",
  /* ---- unit 1: ionic ---- */
  "Pair": "Paar",
  "Reaction": "Reaktion",
  "Transfer one electron →": "Ein Elektron übertragen →",
  "Reset": "Zurücksetzen",
  "opposite charges attract": "ungleiche Ladungen ziehen sich an",
  "electrons transferred": "übertragene Elektronen",
  "result": "Ergebnis",
  "still neutral atoms": "noch neutrale Atome",
  "NaCl — table salt": "NaCl — Kochsalz",
  "MgO — magnesia": "MgO — Magnesia",
  "both outer shells are now full — the ions lock into a crystal lattice":
    "beide Außenschalen sind jetzt voll — die Ionen rasten ins Kristallgitter ein",
  /* ---- unit 1: covalent ---- */
  "Molecule": "Molekül",
  "shared pairs": "bindende Paare",
  "octet check": "Oktett-Check",
  "every atom satisfied ✓": "alle Atome zufrieden ✓",
  "someone is short!": "jemand geht leer aus!",
  "one shared pair — each H 'sees' 2 electrons": "ein gemeinsames Paar — jedes H ‚sieht' 2 Elektronen",
  "a double bond: two shared pairs": "eine Doppelbindung: zwei gemeinsame Paare",
  "a triple bond — one of nature's toughest": "eine Dreifachbindung — eine der stärksten der Natur",
  "bent, not straight — the lone pairs push the H atoms down": "gewinkelt, nicht gerade — die freien Paare drücken die H-Atome weg",
  "two double bonds, perfectly linear": "zwei Doppelbindungen, perfekt linear",
  "carbon's four hands — the root of all organic chemistry": "Kohlenstoffs vier Hände — die Wurzel aller organischen Chemie",
  "cyan = shared pairs · violet = lone electrons": "türkis = bindende Paare · violett = freie Elektronen",
  /* ---- unit 1: bond classifier ---- */
  "Atom A": "Atom A",
  "Atom B": "Atom B",
  "a shared 'sea' of electrons drifts between the metal cations": "ein gemeinsames Elektronen-‚Meer' treibt zwischen den Metall-Kationen",
  "electronegativities": "Elektronegativitäten",
  "bond type": "Bindungstyp",
  "metallic": "metallisch",
  "ionic": "ionisch",
  "polar covalent": "polar kovalent",
  "nonpolar covalent": "unpolar kovalent",
  "shared — but not fairly: the cloud sags toward the stronger atom": "geteilt — aber nicht fair: die Wolke hängt zum stärkeren Atom",
  "an even tug-of-war: the cloud stays centred": "ein ausgeglichenes Tauziehen: die Wolke bleibt mittig",
  "rips the electron away:": "reißt das Elektron weg:",
  "Δχ (electronegativity difference)": "Δχ (Elektronegativitätsdifferenz)",
  /* ---- element names used in dropdowns (composed labels translate these parts) ---- */
  "Hydrogen": "Wasserstoff",
  "Carbon": "Kohlenstoff",
  "Oxygen": "Sauerstoff",
  "Fluorine": "Fluor",
  "Sodium": "Natrium",
  "Magnesium": "Magnesium",
  "Aluminium": "Aluminium",
  "Sulfur": "Schwefel",
  "Chlorine": "Chlor",
  "Potassium": "Kalium",
  "Calcium": "Calcium",
  "Zinc": "Zink",
  "Copper": "Kupfer",
  "Nickel": "Nickel",
  "Silver": "Silber",
  "Bromine": "Brom",
  "Iodine": "Iod",
  /* ---- unit 2: balancing ---- */
  "left": "links",
  "right": "rechts",
  "⚖ balanced — every atom accounted for. Lavoisier approves.": "⚖ ausgeglichen — jedes Atom verbucht. Lavoisier nickt.",
  "not balanced:": "nicht ausgeglichen:",
  /* ---- unit 2: mole ---- */
  "Substance": "Substanz",
  "Mass on the scale": "Masse auf der Waage",
  "Table salt": "Kochsalz",
  "Glucose": "Glucose",
  "Carbon dioxide": "Kohlendioxid",
  "mass  ÷ molar mass  =  moles": "Masse ÷ molare Masse = Stoffmenge",
  "moles × Avogadro = particles": "Mol × Avogadro = Teilchen",
  "particles": "Teilchen",
  "molar mass M": "molare Masse M",
  "amount n": "Stoffmenge n",
  "18 g of water ≈ one big gulp": "18 g Wasser ≈ ein großer Schluck",
  "58 g of salt ≈ a small shaker": "58 g Salz ≈ ein kleiner Streuer",
  "180 g of glucose ≈ a full cup": "180 g Glucose ≈ eine volle Tasse",
  "44 g of CO₂ ≈ a party balloon's worth": "44 g CO₂ ≈ ein Partyballon voll",
  "56 g of iron ≈ a hefty bolt": "56 g Eisen ≈ eine kräftige Schraube",
  /* ---- unit 2: limiting reagent ---- */
  "Hydrogen H₂": "Wasserstoff H₂",
  "Oxygen O₂": "Sauerstoff O₂",
  "limiting reagent": "limitierendes Edukt",
  "water produced": "erzeugtes Wasser",
  "left over": "übrig",
  "perfect ratio": "perfektes Verhältnis",
  "nothing — clean plate": "nichts — leerer Teller",
  "start": "Start",
  "end": "Ende",
  /* ---- unit 3: states ---- */
  "Temperature": "Temperatur",
  "Water": "Wasser",
  "Nitrogen": "Stickstoff",
  "Iron": "Eisen",
  "state": "Zustand",
  "SOLID": "FEST",
  "LIQUID": "FLÜSSIG",
  "GAS": "GAS",
  "particle behaviour": "Teilchenverhalten",
  "vibrating in a lattice": "zittert im Gitter",
  "sliding, still touching": "gleitet, bleibt in Kontakt",
  "flying free": "fliegt frei",
  /* ---- unit 3: gas laws ---- */
  "Amount n": "Stoffmenge n",
  "Temperature T": "Temperatur T",
  "Volume V (piston)": "Volumen V (Kolben)",
  "particles shown": "gezeigte Teilchen",
  "≈ 101 kPa = 1 atm": "≈ 101 kPa = 1 atm",
  "watch the wall-drumming: pressure IS the sum of particle impacts": "beachte das Wandtrommeln: Druck IST die Summe der Teilchenstöße",
  /* ---- unit 3: dissolving ---- */
  "Solute": "Gelöster Stoff",
  "Table salt (NaCl)": "Kochsalz (NaCl)",
  "Saltpetre (KNO₃)": "Salpeter (KNO₃)",
  "Amount added": "Zugegebene Menge",
  "Water temperature": "Wassertemperatur",
  "100 mL water": "100 mL Wasser",
  "undissolved crystals": "ungelöste Kristalle",
  "dissolved": "gelöst",
  "on the bottom": "am Boden",
  "solution is": "Lösung ist",
  "SATURATED": "GESÄTTIGT",
  "unsaturated": "ungesättigt",
  "temperature →": "Temperatur →",
  "solubility (g / 100 mL)": "Löslichkeit (g / 100 mL)",
  /* ---- unit 4: pH ---- */
  "Dilute with water": "Mit Wasser verdünnen",
  "undiluted": "unverdünnt",
  "Gastric acid": "Magensäure",
  "Lemon juice": "Zitronensaft",
  "Cola": "Cola",
  "Vinegar": "Essig",
  "Coffee": "Kaffee",
  "Milk": "Milch",
  "Pure water": "Reines Wasser",
  "Blood": "Blut",
  "Baking-soda water": "Natronwasser",
  "Soap water": "Seifenwasser",
  "Ammonia cleaner": "Salmiakreiniger",
  "Drain cleaner": "Rohrreiniger",
  "acidic ←": "sauer ←",
  "neutral": "neutral",
  "→ basic": "→ basisch",
  "every pH step = ×10 in H⁺ concentration": "jede pH-Stufe = ×10 bei der H⁺-Konzentration",
  "exactly neutral": "exakt neutral",
  "pH": "pH",
  "character": "Charakter",
  "acid": "Säure",
  "base": "Base",
  /* ---- unit 4: titration ---- */
  "Open the burette": "Bürette öffnen",
  "0.1 M NaOH": "0,1 M NaOH",
  "25 mL 0.1 M HCl + phenolphthalein": "25 mL 0,1 M HCl + Phenolphthalein",
  "equivalence: 25 mL": "Äquivalenz: 25 mL",
  "mL NaOH added →": "mL NaOH zugegeben →",
  "pH now": "pH jetzt",
  "NaOH added": "NaOH zugegeben",
  "indicator": "Indikator",
  "PINK — endpoint passed": "PINK — Endpunkt überschritten",
  "colorless": "farblos",
  /* ---- unit 4: cabbage ---- */
  "pH of your own mix": "pH deiner eigenen Mischung",
  "seven kitchen liquids + red-cabbage juice": "sieben Küchenflüssigkeiten + Rotkohlsaft",
  "lemon juice": "Zitronensaft",
  "vinegar": "Essig",
  "sparkling water": "Sprudelwasser",
  "tap water": "Leitungswasser",
  "baking soda": "Natron",
  "soap water": "Seifenwasser",
  "washing soda": "Waschsoda",
  "your own mix:": "deine eigene Mischung:",
  "red = acid · purple = neutral · green/yellow = base": "rot = Säure · lila = neutral · grün/gelb = Base",
  /* ---- unit 5: energy landscape ---- */
  "ΔH (products − reactants)": "ΔH (Produkte − Edukte)",
  "Activation energy Ea": "Aktivierungsenergie Ea",
  "Catalyst": "Katalysator",
  "none": "keiner",
  "add catalyst": "Katalysator zugeben",
  "Collision energy": "Stoßenergie",
  "Attempt": "Versuch",
  "Launch the collision →": "Stoß auslösen →",
  "reactants": "Edukte",
  "products": "Produkte",
  "without catalyst": "ohne Katalysator",
  "reaction type": "Reaktionstyp",
  "exothermic (releases)": "exotherm (setzt frei)",
  "endothermic (absorbs)": "endotherm (nimmt auf)",
  "thermoneutral": "thermoneutral",
  "hill to climb": "zu erklimmender Hügel",
  "last attempt": "letzter Versuch",
  "made it — products!": "geschafft — Produkte!",
  "rolled back — no reaction": "zurückgerollt — keine Reaktion",
  "…rolling…": "…rollt…",
  /* ---- unit 5: rates ---- */
  "Concentration (pairs)": "Konzentration (Paare)",
  "reaction rate": "Reaktionsgeschwindigkeit",
  "A = red · B = cyan": "A = rot · B = türkis",
  "AB product = green": "Produkt AB = grün",
  "slow collisions bounce,": "langsame Stöße prallen ab,",
  "fast ones react": "schnelle reagieren",
  /* ---- unit 5: equilibrium ---- */
  "Stress the system": "System stören",
  "+ add 20 A": "+ 20 A zugeben",
  "+ add 20 B": "+ 20 B zugeben",
  "− remove 20 B": "− 20 B entnehmen",
  "A ⇌ B  (forward exothermic)": "A ⇌ B  (Hinreaktion exotherm)",
  "≈ at equilibrium (Q ≈ K)": "≈ im Gleichgewicht (Q ≈ K)",
  "shifting → (making more B)": "verschiebt sich → (mehr B entsteht)",
  "shifting ← (making more A)": "verschiebt sich ← (mehr A entsteht)",
  "individual particles never stop": "einzelne Teilchen ruhen nie",
  "disturb the system": "stör das System",
  "use the buttons below": "nutze die Knöpfe unten",
  "watch it fight back": "sieh zu, wie es sich wehrt",
  "Le Chatelier in action": "Le Chatelier in Aktion",
  /* ---- unit 6: redox ---- */
  "Experiment": "Experiment",
  "Zn strip in CuSO₄": "Zn-Streifen in CuSO₄",
  "Cu strip in ZnSO₄": "Cu-Streifen in ZnSO₄",
  "Time": "Zeit",
  "run": "läuft",
  "pause": "Pause",
  "Fresh beaker": "Frisches Becherglas",
  "CuSO₄ solution (blue = Cu²⁺)": "CuSO₄-Lösung (blau = Cu²⁺)",
  "ZnSO₄ solution (colorless)": "ZnSO₄-Lösung (farblos)",
  "Zn strip": "Zn-Streifen",
  "Cu strip": "Cu-Streifen",
  "Cu deposit": "Cu-Überzug",
  "Zn dissolving as Zn²⁺ →": "Zn löst sich als Zn²⁺ →",
  "Zn is oxidized (loses 2 e⁻)": "Zn wird oxidiert (verliert 2 e⁻)",
  "Cu²⁺ is reduced (gains 2 e⁻)": "Cu²⁺ wird reduziert (gewinnt 2 e⁻)",
  "zinc is the LESS noble metal:": "Zink ist das UNEDLERE Metall:",
  "it gives electrons away first": "es gibt seine Elektronen zuerst her",
  "Cu + Zn²⁺ → no reaction": "Cu + Zn²⁺ → keine Reaktion",
  "copper is MORE noble than zinc —": "Kupfer ist EDLER als Zink —",
  "it will not hand electrons to Zn²⁺": "es reicht Zn²⁺ keine Elektronen",
  "redox has a one-way hierarchy:": "Redox hat eine Einbahn-Hierarchie:",
  "the activity series": "die Spannungsreihe",
  /* ---- unit 6: galvanic ---- */
  "Anode metal (−)": "Anodenmetall (−)",
  "Cathode metal (+)": "Kathodenmetall (+)",
  "salt bridge": "Salzbrücke",
  "cell voltage E°(cell)": "Zellspannung E°(Zelle)",
  "negative voltage — swap the electrodes: electrons only flow downhill":
    "negative Spannung — tausche die Elektroden: Elektronen fließen nur bergab",
  "same metal twice — no difference, no push": "zweimal dasselbe Metall — kein Unterschied, kein Antrieb",
  "electrons take the wire — chemistry become current": "die Elektronen nehmen den Draht — Chemie wird zu Strom",
  /* ---- unit 6: electrolysis ---- */
  "Voltage": "Spannung",
  "Tubes": "Röhrchen",
  "Empty the tubes": "Röhrchen leeren",
  "water + a pinch of salt (to conduct)": "Wasser + eine Prise Salz (zur Leitfähigkeit)",
  "cathode −": "Kathode −",
  "anode +": "Anode +",
  "power supply": "Netzteil",
  "splitting water!": "Wasser wird gespalten!",
  "gas ratio H₂ : O₂": "Gasverhältnis H₂ : O₂",
  "why 2 : 1?": "warum 2 : 1?",
  "H₂O has 2 H per O": "H₂O hat 2 H pro O",
  /* ---- unit 6: lemon battery ---- */
  "Lemons in series": "Zitronen in Reihe",
  "total voltage": "Gesamtspannung",
  "current": "Strom",
  "glowing nicely!": "leuchtet ordentlich!",
  "a dim but honest glow": "ein schwaches, aber ehrliches Glimmen",
  "red LED (needs ≈ 1.9 V)": "rote LED (braucht ≈ 1,9 V)",
  "each lemon ≈ 0.9 V but with huge internal resistance — series stacking adds voltage, not muscle":
    "jede Zitrone ≈ 0,9 V, aber mit riesigem Innenwiderstand — Reihenschaltung addiert Spannung, nicht Muskeln",

  /* ---- canvas descriptions for screen readers (SimCanvas aria-label) ---- */
  "Arrow keys move the pointer, Enter grabs and releases": "Pfeiltasten bewegen den Zeiger, Enter greift und lässt los",
  "Interactive simulation": "Interaktive Simulation",
  "An atom with a nucleus of protons and neutrons and electrons on shells, beside a panel naming the element, mass number and charge set by the sliders":
    "Ein Atom mit einem Kern aus Protonen und Neutronen und Elektronen auf Schalen, daneben ein Feld mit Element, Massenzahl und Ladung, die du mit den Reglern festlegst",
  "An atom whose electron shells fill as you place electrons, with a bar for each shell showing how full it is":
    "Ein Atom, dessen Elektronenschalen sich füllen, während du Elektronen setzt, mit einem Balken pro Schale für ihren Füllstand",
  "The first twenty elements as a small periodic table, each cell shaded by the chosen property, with a colour scale and the value of the element under the pointer":
    "Die ersten zwanzig Elemente als kleines Periodensystem, jedes Feld nach der gewählten Eigenschaft eingefärbt, mit Farbskala und dem Wert des Elements unter dem Zeiger",
  "A metal atom and a nonmetal atom side by side; electrons jump from one to the other and the resulting ions attract":
    "Ein Metallatom und ein Nichtmetallatom nebeneinander; Elektronen springen vom einen zum anderen, und die entstandenen Ionen ziehen sich an",
  "The chosen molecule as atoms joined by shared electron pairs, with lone electrons and a count of the electrons each atom sees":
    "Das gewählte Molekül als Atome, verbunden durch bindende Elektronenpaare, mit nichtbindenden Elektronen und der Zahl der Elektronen, die jedes Atom sieht",
  "Two chosen atoms sharing an electron cloud pulled toward the more electronegative one, or a metal lattice in an electron sea, with a gauge of the electronegativity difference":
    "Zwei gewählte Atome mit gemeinsamer Elektronenwolke, die zum elektronegativeren Atom gezogen wird, oder ein Metallgitter im Elektronenmeer, dazu eine Anzeige der Elektronegativitätsdifferenz",
  "The chosen molecule drawn with its central atom, bonds and lone pairs in their VSEPR geometry, with a net dipole arrow when it is polar":
    "Das gewählte Molekül mit Zentralatom, Bindungen und freien Elektronenpaaren in seiner Geometrie nach VSEPR, mit einem Pfeil für den Gesamtdipol, wenn es polar ist",
  "Molecules of the chosen substance in a box, clinging together as a liquid or flying apart as a gas, beside a thermometer with the boiling point marked":
    "Moleküle des gewählten Stoffs in einem Kasten, die als Flüssigkeit aneinander haften oder als Gas auseinanderfliegen, daneben ein Thermometer mit markiertem Siedepunkt",
  "A chemical equation with your coefficients and one balance beam per element comparing atom counts on the left and right sides":
    "Eine Reaktionsgleichung mit deinen Koeffizienten und einer Balkenwaage pro Element, die die Atomzahlen links und rechts vergleicht",
  "A beaker filled with the chosen substance beside a calculation converting its mass into moles and number of particles":
    "Ein Becherglas mit der gewählten Substanz neben einer Rechnung, die ihre Masse in Stoffmenge und Teilchenzahl umrechnet",
  "Bar charts of hydrogen, oxygen and water before and after the reaction, showing which reactant runs out first":
    "Balkendiagramme für Wasserstoff, Sauerstoff und Wasser vor und nach der Reaktion, die zeigen, welches Edukt zuerst aufgebraucht ist",
  "A card showing a chemical equation to classify among five reaction patterns, with feedback once you answer and a running score":
    "Eine Karte mit einer Reaktionsgleichung, die du einem von fünf Reaktionsmustern zuordnest, mit Rückmeldung nach deiner Antwort und laufendem Punktestand",
  "A two-pan balance holding a reaction vessel against a reference weight; it tips as gas escapes or joins an open vessel and stays level when sealed":
    "Eine Balkenwaage mit einem Reaktionsgefäß und einem Referenzgewicht; sie neigt sich, wenn Gas aus einem offenen Gefäß entweicht oder hinzukommt, und bleibt bei verschlossenem Gefäß waagerecht",
  "Particles in a box that vibrate in a lattice, slide as a liquid or fly free as a gas as the thermometer passes the melting and boiling points":
    "Teilchen in einem Kasten, die im Gitter schwingen, als Flüssigkeit gleiten oder als Gas frei fliegen, sobald das Thermometer Schmelz- und Siedepunkt überschreitet",
  "Gas particles bouncing in a cylinder closed by a movable piston, with a pressure gauge that responds to amount, temperature and volume":
    "Gasteilchen, die in einem Zylinder mit beweglichem Kolben umherfliegen und abprallen, mit einem Manometer, das auf Stoffmenge, Temperatur und Volumen reagiert",
  "A beaker of water with dissolved solute and undissolved crystals on the bottom, beside solubility curves against temperature with your added amount marked":
    "Ein Becherglas mit Wasser, gelöstem Stoff und ungelösten Kristallen am Boden, daneben Löslichkeitskurven über der Temperatur mit deiner zugegebenen Menge als Markierung",
  "A beaker of the chosen liquid coloured by its pH and a pH scale from 0 to 14 with a pointer that moves toward neutral as you dilute":
    "Ein Becherglas mit der gewählten Flüssigkeit, gefärbt nach ihrem pH-Wert, und eine pH-Skala von 0 bis 14 mit einem Zeiger, der beim Verdünnen in Richtung neutral wandert",
  "A burette of sodium hydroxide dripping into a flask of hydrochloric acid with indicator, beside the titration curve of pH against volume added":
    "Eine Bürette mit Natronlauge, die in einen Kolben mit Salzsäure und Indikator tropft, daneben die Titrationskurve des pH-Werts über dem zugegebenen Volumen",
  "Seven beakers of kitchen liquids coloured by red-cabbage indicator, plus your own mix whose colour follows the pH you set on a colour scale":
    "Sieben Bechergläser mit Küchenflüssigkeiten, gefärbt durch Rotkohl-Indikator, dazu deine eigene Mischung, deren Farbe dem eingestellten pH-Wert auf einer Farbskala folgt",
  "An energy diagram from reactants over an activation-energy hill to products, with a ball that rolls over the hill or back depending on the collision energy":
    "Ein Energiediagramm von den Edukten über den Hügel der Aktivierungsenergie zu den Produkten, mit einer Kugel, die je nach Stoßenergie über den Hügel rollt oder zurückrollt",
  "Particles of A and B colliding in a box and forming product AB, beside a reaction-rate meter that responds to temperature, concentration and catalyst":
    "Teilchen A und B, die in einem Kasten zusammenstoßen und das Produkt AB bilden, daneben eine Anzeige der Reaktionsgeschwindigkeit, die auf Temperatur, Konzentration und Katalysator reagiert",
  "Particles switching between A and B in a box, beside bars of their amounts and the values of Q and K as you disturb the equilibrium":
    "Teilchen, die in einem Kasten zwischen A und B wechseln, daneben Balken ihrer Mengen und die Werte von Q und K, während du das Gleichgewicht störst",
  "A metal strip standing in a beaker of metal salt solution with drifting ions, beside a panel stating whether and how the redox reaction runs":
    "Ein Metallstreifen in einem Becherglas mit Metallsalzlösung und treibenden Ionen, daneben ein Feld, das angibt, ob und wie die Redoxreaktion abläuft",
  "A galvanic cell of two half-cells with metal electrodes, a salt bridge and a wire with a bulb; electrons flow and the cell voltage changes with the chosen metals":
    "Eine galvanische Zelle aus zwei Halbzellen mit Metallelektroden, Salzbrücke und einem Draht mit Lämpchen; Elektronen fließen, und die Zellspannung ändert sich mit den gewählten Metallen",
  "Water electrolysis with two electrodes under inverted test tubes collecting hydrogen and oxygen, driven by a power supply whose voltage you set":
    "Wasserelektrolyse mit zwei Elektroden unter umgedrehten Reagenzgläsern, die Wasserstoff und Sauerstoff auffangen, angetrieben von einem Netzteil, dessen Spannung du einstellst",
  "Lemons with zinc and copper electrodes wired in series to a red LED that lights up once enough lemons are connected":
    "Zitronen mit Zink- und Kupferelektroden, in Reihe an eine rote LED geschaltet, die leuchtet, sobald genug Zitronen verbunden sind",

  /* ---- strings found untranslated by the German lab scan ---- */
  "{n}+ ion (cation)": "{n}+-Ion (Kation)",
  "{n}− ion (anion)": "{n}−-Ion (Anion)",
  "isotope": "Isotop",
  "shell": "Schale",
  "wants to LOSE {n}": "will {n} ABGEBEN",
  "wants to GAIN {n}": "will {n} AUFNEHMEN",
  "sees": "sieht",
  "bond angle": "Bindungswinkel",
  "bonding": "bindende",
  "lone": "freie",
  "balanced — but every coefficient is divisible by {n}. Find the smallest set!": "ausgeglichen — aber jeder Koeffizient ist durch {n} teilbar. Finde den kleinsten Satz!",
  "reaction {i} of {n}": "Reaktion {i} von {n}",
  "it is": "richtig wäre:",
  "you said": "du sagtest",
  "fuel + O₂ → CO₂ + H₂O": "Brennstoff + O₂ → CO₂ + H₂O",
  "{gas} escapes": "{gas} entweicht",
  "{gas} joins from the air": "{gas} kommt aus der Luft hinzu",
  "melts": "schmilzt",
  "boils": "siedet",
  "you added {n} g": "du hast {n} g zugegeben",
  "diluted": "verdünnt",
  "more H⁺ than pure water": "mehr H⁺ als reines Wasser",
  "less H⁺ than pure water": "weniger H⁺ als reines Wasser",
  "(catalyzed)": "(katalysiert)",
  "energy threshold: LOWERED": "Energieschwelle: GESENKT",
  "energy threshold: full": "Energieschwelle: voll",
  "blue fading:": "Blau verblasst:",
  "reacted": "umgesetzt",
  "(anode −)": "(Anode −)",
  "(cathode +)": "(Kathode +)",
  "below {v} V: nothing happens": "unter {v} V: nichts passiert",
  "dark — {n} lemons give only {v} V": "dunkel — {n} Zitronen liefern nur {v} V",
  "dark — {n} lemon gives only {v} V": "dunkel — {n} Zitrone liefert nur {v} V",
};

let active: Record<string, string> | null = null;

/** Install (or clear) the dictionary consulted by tl(). */
/* ---- unit 1.4: shape & polarity ---- */
export const LAB_DE_SHAPES: Record<string, string> = {
  Molecule: "Molekül",
  "Lone pairs": "Freie Paare",
  Show: "Zeigen",
  Hide: "Ausblenden",
  Geometry: "Geometrie",
  "Bond angle": "Bindungswinkel",
  Overall: "Insgesamt",
  "electron groups": "Elektronengruppen",
  shape: "Form",
  polar: "polar",
  nonpolar: "unpolar",
  Methane: "Methan",
  Ammonia: "Ammoniak",
  Water: "Wasser",
  "Carbon dioxide": "Kohlenstoffdioxid",
  "Boron trifluoride": "Bortrifluorid",
  tetrahedral: "tetraedrisch",
  "trigonal pyramidal": "trigonal-pyramidal",
  bent: "gewinkelt",
  linear: "linear",
  "trigonal planar": "trigonal-planar",
  "net dipole": "Gesamtdipol",
  "pulls cancel - no net dipole": "die Züge heben sich auf — kein Gesamtdipol",
  "polar molecule": "polares Molekül",
  "nonpolar molecule": "unpolares Molekül",
  "Four identical bonds pointing to the corners of a tetrahedron - every pull cancels.":
    "Vier identische Bindungen zu den Ecken eines Tetraeders — jeder Zug hebt sich auf.",
  "The lone pair pushes the three bonds down into a pyramid - the pulls no longer cancel.":
    "Das freie Paar drückt die drei Bindungen zu einer Pyramide herunter — die Züge heben sich nicht mehr auf.",
  "Two lone pairs squeeze the bonds into a V. The dipoles add instead of cancelling - this is why water is water.":
    "Zwei freie Paare quetschen die Bindungen zu einem V. Die Dipole addieren sich, statt sich aufzuheben — deshalb ist Wasser Wasser.",
  "Both C=O bonds are strongly polar - but they point exactly opposite, so the molecule as a whole is not.":
    "Beide C=O-Bindungen sind stark polar — sie zeigen aber exakt entgegengesetzt, das Molekül als Ganzes also nicht.",
  "Three polar bonds at 120 degrees - perfectly balanced, so no net dipole despite fluorine's greed.":
    "Drei polare Bindungen bei 120 Grad — perfekt ausgeglichen, also kein Gesamtdipol trotz Fluors Gier.",
};

/* ---- unit 1.5: intermolecular forces ---- */
export const LAB_DE_IMF: Record<string, string> = {
  Substance: "Stoff",
  Temperature: "Temperatur",
  State: "Zustand",
  "Molar mass": "Molare Masse",
  "Boiling point": "Siedepunkt",
  "Held by": "Gehalten von",
  state: "Zustand",
  "boils at": "siedet bei",
  gas: "Gas",
  liquid: "flüssig",
  "gas - molecules fly free": "Gas — die Moleküle fliegen frei",
  "liquid - molecules cling": "flüssig — die Moleküle klammern",
  "boiling point": "Siedepunkt",
  "strongest force": "stärkste Kraft",
  "London dispersion only": "nur London-Dispersion",
  "dipole-dipole": "Dipol-Dipol",
  "hydrogen bonding (N-H)": "Wasserstoffbrücken (N-H)",
  "hydrogen bonding (O-H)": "Wasserstoffbrücken (O-H)",
  "Hydrogen sulfide": "Schwefelwasserstoff",
  "Nonpolar. Only fleeting, accidental dipoles hold it together.":
    "Unpolar. Nur flüchtige, zufällige Dipole halten es zusammen.",
  "Bent and polar, but sulfur is too big and mild for hydrogen bonds.":
    "Gewinkelt und polar, aber Schwefel ist zu groß und zu mild für Wasserstoffbrücken.",
  "One lone pair, three H - real hydrogen bonds, but only one acceptor.":
    "Ein freies Paar, drei H — echte Wasserstoffbrücken, aber nur ein Akzeptor.",
  "Two lone pairs and two H: every molecule can hold four neighbours.":
    "Zwei freie Paare und zwei H: Jedes Molekül kann vier Nachbarn halten.",
};

/* ---- unit 2.4: reaction sorter ---- */
export const LAB_DE_RXTYPES: Record<string, string> = {
  "Classify it": "Ordne zu",
  Next: "Weiter",
  "Next reaction →": "Nächste Reaktion →",
  Score: "Punkte",
  Card: "Karte",
  "This one": "Diese hier",
  correct: "richtig",
  missed: "verfehlt",
  Synthesis: "Synthese",
  Decomposition: "Analyse",
  "Single replacement": "Einfache Substitution",
  "Double replacement": "Doppelte Substitution",
  Combustion: "Verbrennung",
  "which pattern is this?": "welches Muster ist das?",
  "the five patterns": "die fünf Muster",
  "Two elements combine into one compound. Nothing comes apart.":
    "Zwei Elemente verbinden sich zu einer Verbindung. Nichts zerfällt.",
  "One compound splits into two elements - electrolysis does exactly this.":
    "Eine Verbindung zerfällt in zwei Elemente — genau das macht die Elektrolyse.",
  "Zinc kicks copper out of its compound and takes its place. One element swaps in, one drops out.":
    "Zink wirft Kupfer aus seiner Verbindung und nimmt dessen Platz ein. Ein Element rückt nach, eines fällt heraus.",
  "Both compounds swap partners. AgCl is insoluble, so it precipitates out and drives the reaction.":
    "Beide Verbindungen tauschen Partner. AgCl ist unlöslich, fällt aus und treibt damit die Reaktion.",
  "A hydrocarbon plus oxygen giving carbon dioxide and water - the signature of burning.":
    "Ein Kohlenwasserstoff plus Sauerstoff ergibt Kohlenstoffdioxid und Wasser — die Signatur des Brennens.",
  "Heating limestone splits it into quicklime and carbon dioxide. One in, two out.":
    "Kalkstein erhitzt zerfällt zu gebranntem Kalk und Kohlenstoffdioxid. Einer rein, zwei raus.",
  "Iron displaces hydrogen from the acid, and the hydrogen bubbles off as a gas.":
    "Eisen verdrängt Wasserstoff aus der Säure, und der Wasserstoff perlt als Gas ab.",
  "Two elements, one product. The Haber process that feeds about half the planet.":
    "Zwei Elemente, ein Produkt. Das Haber-Bosch-Verfahren, das etwa den halben Planeten ernährt.",
  "Acid and base swap partners to give a salt and water - neutralisation is a double replacement.":
    "Säure und Base tauschen Partner zu Salz und Wasser — Neutralisation ist eine doppelte Substitution.",
  "Octane burning in an engine. Hydrocarbon + O2 gives CO2 + H2O, every time.":
    "Oktan verbrennt im Motor. Kohlenwasserstoff + O₂ ergibt CO₂ + H₂O, jedes Mal.",
};

/* ---- unit 0.3b: periodic trends ---- */
export const LAB_DE_TRENDS: Record<string, string> = {
  Property: "Eigenschaft",
  "Atomic radius": "Atomradius",
  Electronegativity: "Elektronegativität",
  "Ionization energy": "Ionisierungsenergie",
  "First ionization energy": "Erste Ionisierungsenergie",
  Showing: "Angezeigt",
  Smallest: "Kleinster Wert",
  Largest: "Größter Wert",
  scale: "Skala",
  "across a period": "quer durch eine Periode",
  "down a group": "eine Gruppe hinunter",
  "grey = no accepted value": "grau = kein anerkannter Wert",
  "no accepted value": "kein anerkannter Wert",
  "Selected element": "Ausgewähltes Element",
  "pick an element in the table": "Element in der Tabelle auswählen",
  "shrinks left to right (more pull, same shell), grows down a group (a whole new shell)":
    "schrumpft von links nach rechts (mehr Zug, gleiche Schale), wächst nach unten (eine ganz neue Schale)",
  "grows left to right, shrinks down a group - fluorine is the greediest atom there is":
    "wächst von links nach rechts, schrumpft nach unten — Fluor ist das gierigste Atom überhaupt",
  "grows left to right, shrinks down a group - the price of stealing one electron":
    "wächst von links nach rechts, schrumpft nach unten — der Preis, ein Elektron zu stehlen",
};

/* ---- unit 2.1b: Lavoisier's balance ---- */
export const LAB_DE_CONSERVATION: Record<string, string> = {
  Vessel: "Gefäß",
  "Open beaker": "Offenes Becherglas",
  "Sealed jar": "Verschlossenes Glas",
  "Run the reaction": "Reaktion ablaufen lassen",
  "Start mass": "Startmasse",
  "Mass now": "Masse jetzt",
  Change: "Änderung",
  Atoms: "Atome",
  "always conserved": "immer erhalten",
  "reaction progress": "Reaktionsfortschritt",
  vessel: "Gefäß",
  sealed: "verschlossen",
  open: "offen",
  "open to the air": "offen zur Luft",
  reference: "Referenz",
  unchanged: "unverändert",
  "mass on the balance": "Masse auf der Waage",
  "closed system": "geschlossenes System",
  "open system": "offenes System",
  "Baking soda + vinegar": "Natron + Essig",
  "Burning magnesium": "Magnesium verbrennt",
  "Iron rusting": "Eisen rostet",
  "Every atom stays inside. The balance cannot move - mass is conserved, exactly.":
    "Jedes Atom bleibt drin. Die Waage kann sich nicht bewegen — die Masse bleibt exakt erhalten.",
  "Atoms leave as gas. Mass seems to vanish; it is only walking out of the jar.":
    "Atome entweichen als Gas. Die Masse scheint zu verschwinden; sie spaziert nur aus dem Glas.",
  "Atoms arrive from the air. Mass seems to appear; it was in the atmosphere all along.":
    "Atome kommen aus der Luft dazu. Die Masse scheint zu entstehen; sie war die ganze Zeit in der Atmosphäre.",
};

Object.assign(
  LAB_DE,
  LAB_DE_SHAPES,
  LAB_DE_IMF,
  LAB_DE_RXTYPES,
  LAB_DE_TRENDS,
  LAB_DE_CONSERVATION
);

export function setLabDictionary(dict: Record<string, string> | null) {
  active = dict;
}

/** Translate a lab string via the active dictionary; unknown strings pass through. */
export function tl(s: string): string {
  return active?.[s] ?? s;
}
