/**
 * The course manifest — the single registration point for every course on
 * science.patrickhasse.de. The landing page, the theme system and the sync
 * API all read this list.
 *
 * Adding a new field (physics, biology, math…):
 *   1. Build the course under src/<id>/ (components + lib) and src/app/<id>/
 *      (layout wrapping everything in `.theme-<id>` + pages) — copy the shape
 *      of spark/ or catalyst/.
 *   2. Add a `.theme-<id> { --accent: …; --accent-dim: …; --btn-fg: …; }`
 *      block in globals.css.
 *   3. Append one entry here. Landing card, sync namespace and progress
 *      storage (`<id>-academy-progress-v1`) all follow automatically.
 *
 * Keep this file lightweight: it is imported by the landing page and API
 * routes — never import curriculum modules (they pull in every lesson).
 */

export interface CourseInfo {
  /** URL segment, theme suffix and storage/sync namespace. */
  id: string;
  name: string;
  emoji: string;
  /** Landing-card accent (mirrors the .theme-<id> --accent in globals.css). */
  accent: string;
  /** The scientific field, shown as the card's kicker line. */
  field: { en: string; de: string };
  /** One short line for the landing card; the longer tagline and capstone
   *  are for places with more room. */
  blurb: { en: string; de: string };
  /** Landing-page section this course is listed under (see COURSE_GROUPS). */
  group: string;
  tagline: { en: string; de: string };
  capstone: { en: string; de: string };
  /** Total lessons, shown on the landing card and used for the progress bar.
   *  Update when the curriculum grows (kept here so the landing page doesn't
   *  have to import the whole curriculum bundle). */
  lessonsTotal: number;
  unitsTotal: number;
}

/** Landing-page sections, in display order. A group with no course is not shown. */
export const COURSE_GROUPS: { id: string; label: { en: string; de: string } }[] = [
  { id: "matter", label: { en: "Matter and energy", de: "Materie und Energie" } },
  { id: "life", label: { en: "Life", de: "Leben" } },
  { id: "earth", label: { en: "Earth and sky", de: "Erde und Himmel" } },
  { id: "machines", label: { en: "Machines, code and data", de: "Maschinen, Code und Daten" } },
];

export const COURSES: CourseInfo[] = [
  {
    id: "spark",
    name: "Spark Academy",
    emoji: "⚡",
    accent: "#4cc9f0",
    field: { en: "Electrical Engineering", de: "Elektrotechnik" },
    blurb: {
      en: "Electronics from the electron up: circuits, signals, semiconductors and logic.",
      de: "Elektronik vom Elektron aufwärts: Schaltungen, Signale, Halbleiter und Logik.",
    },
    group: "machines",
    tagline: {
      en: "Electrical engineering from the electron up — circuits, signals, semiconductors, control and computation, with a lab in every lesson.",
      de: "Elektrotechnik vom Elektron aufwärts — Schaltungen, Signale, Halbleiter, Regelung und Computer, mit Labor in jeder Lektion.",
    },
    capstone: {
      en: "Ends in real hardware: a 555 blinker, a PWM dimmer, firmware on a Pico — and an oscilloscope you build yourself.",
      de: "Endet in echter Hardware: 555-Blinker, PWM-Dimmer, Firmware auf dem Pico — und ein selbstgebautes Oszilloskop.",
    },
    lessonsTotal: 57,
    unitsTotal: 21,
  },
  {
    id: "catalyst",
    name: "Catalyst Academy",
    emoji: "⚗️",
    accent: "#2dd4bf",
    field: { en: "Chemistry", de: "Chemie" },
    blurb: {
      en: "Chemistry from the atom up: bonds, reactions, moles, acids and electrochemistry.",
      de: "Chemie vom Atom aufwärts: Bindungen, Reaktionen, Mol, Säuren und Elektrochemie.",
    },
    group: "matter",
    tagline: {
      en: "Chemistry from the atom up — bonds, reactions, moles, acids and electrochemistry, plus a memory hook for each of the 118 elements.",
      de: "Chemie vom Atom aufwärts — Bindungen, Reaktionen, Mol, Säuren und Elektrochemie, plus alle 118 Elemente mit je einer Eselsbrücke.",
    },
    capstone: {
      en: "Ends at your kitchen table: a red-cabbage pH rainbow, a stoichiometric CO₂ balloon — and a lemon battery lighting a real LED.",
      de: "Endet am Küchentisch: Rotkohl-pH-Regenbogen, stöchiometrischer CO₂-Ballon — und eine Zitronenbatterie, die eine echte LED leuchten lässt.",
    },
    lessonsTotal: 25,
    unitsTotal: 7,
  },
  {
    id: "helix",
    name: "Helix Academy",
    emoji: "🧬",
    accent: "#a78bfa",
    field: { en: "Biology", de: "Biologie" },
    blurb: {
      en: "Biology from one cell up: enzymes, DNA, heredity, evolution and ecology.",
      de: "Biologie von der Zelle aufwärts: Enzyme, DNA, Vererbung, Evolution und Ökologie.",
    },
    group: "life",
    tagline: {
      en: "Biology from one cell up — membranes, enzymes, DNA, heredity, evolution and ecology, plus the genetic code with a memory hook for every amino acid.",
      de: "Biologie von einer Zelle aufwärts — Membranen, Enzyme, DNA, Vererbung, Evolution und Ökologie, plus der genetische Code mit einer Eselsbrücke für jede Aminosäure.",
    },
    capstone: {
      en: "Ends in your kitchen: real DNA pulled out of a strawberry on a stick, and a balloon inflated by living yeast to a volume you predicted.",
      de: "Endet in deiner Küche: echte DNA, am Stäbchen aus einer Erdbeere gezogen, und ein Ballon, den lebende Hefe auf ein von dir vorhergesagtes Volumen aufbläst.",
    },
    lessonsTotal: 23,
    unitsTotal: 10,
  },
  {
    id: "vector",
    name: "Vector Academy",
    emoji: "🪐",
    accent: "#38bdf8",
    field: { en: "Physics", de: "Physik" },
    blurb: {
      en: "Physics from the ground up: motion, forces, energy, waves, light and heat.",
      de: "Physik von Grund auf: Bewegung, Kräfte, Energie, Wellen, Licht und Wärme.",
    },
    group: "matter",
    tagline: {
      en: "Physics from the ground up — motion, forces, energy, waves, light and heat to the first quantum cracks, plus every SI unit, prefix and constant with a memory hook.",
      de: "Physik von Grund auf — Bewegung, Kräfte, Energie, Wellen, Licht und Wärme bis zu den ersten Quantenrissen, plus jede SI-Einheit, jedes Präfix und jede Konstante mit Eselsbrücke.",
    },
    capstone: {
      en: "Ends in your backyard: g measured with a string and a stopwatch to within a percent or two, and the speed of sound clapped against a wall.",
      de: "Endet im Hinterhof: g mit Schnur und Stoppuhr auf ein, zwei Prozent genau gemessen, und die Schallgeschwindigkeit an eine Wand geklatscht.",
    },
    lessonsTotal: 18,
    unitsTotal: 7,
  },
  {
    id: "servo",
    name: "Servo Academy",
    emoji: "🤖",
    accent: "#f59e0b",
    field: { en: "Robotics", de: "Robotik" },
    blurb: {
      en: "Robotics from the control loop up: motors, sensors, PID and navigation.",
      de: "Robotik vom Regelkreis aufwärts: Motoren, Sensoren, PID und Navigation.",
    },
    group: "machines",
    tagline: {
      en: "Robotics from the loop up — motors, sensors, PID control, kinematics, navigation and robot learning, plus the whole parts bench with a memory hook for every component.",
      de: "Robotik von der Schleife aufwärts — Motoren, Sensoren, PID-Regelung, Kinematik, Navigation und Robot Learning, plus die ganze Teile-Werkbank mit einer Eselsbrücke für jedes Bauteil.",
    },
    capstone: {
      en: "Ends with two robots that answer to you: a line follower tuned from lurching to lapping, and an arm taught by demonstration to a measured 80% success rate.",
      de: "Endet mit zwei Robotern, die auf dich hören: einem Linienfolger, vom Torkeln zur sauberen Runde gestimmt, und einem Arm, per Vorführung auf gemessene 80% Erfolgsquote angelernt.",
    },
    lessonsTotal: 19,
    unitsTotal: 7,
  },
  {
    id: "strata",
    name: "Strata Academy",
    emoji: "🪨",
    accent: "#a3e635",
    field: { en: "Geology", de: "Geologie" },
    blurb: {
      en: "Geology from deep time up: minerals, rocks, plate tectonics and landscapes.",
      de: "Geologie von der Tiefenzeit aufwärts: Minerale, Gesteine, Plattentektonik und Landschaften.",
    },
    group: "earth",
    tagline: {
      en: "Geology from deep time up — minerals, the rock cycle, plate tectonics, dating, landscapes and geological maps, plus a cabinet of rocks and minerals with a memory hook for each.",
      de: "Geologie von der Tiefenzeit aufwärts — Minerale, Gesteinskreislauf, Plattentektonik, Datierung, Landschaftsformen und geologische Karten, plus eine Gesteins- und Mineraliensammlung mit einer Eselsbrücke für jedes Stück.",
    },
    capstone: {
      en: "Ends outdoors: five rocks from near home tested with a nail, a coin and vinegar, and a real outcrop read in person — strike and dip measured with a phone, its story written down.",
      de: "Endet draußen: fünf Gesteine aus deiner Umgebung, mit Nagel, Münze und Essig getestet, und ein echter Aufschluss vor Ort gelesen — Streichen und Fallen mit dem Handy gemessen, seine Geschichte aufgeschrieben.",
    },
    lessonsTotal: 22,
    unitsTotal: 7,
  },
  {
    id: "orbit",
    name: "Orbit Academy",
    emoji: "🔭",
    accent: "#e879f9",
    field: { en: "Astronomy", de: "Astronomie" },
    blurb: {
      en: "Astronomy from the turning sky up: Moon, planets, stars, galaxies and the Big Bang.",
      de: "Astronomie vom drehenden Himmel aufwärts: Mond, Planeten, Sterne, Galaxien und Urknall.",
    },
    group: "earth",
    tagline: {
      en: "Astronomy from the turning sky up — the Moon and seasons, the Solar System, orbits, telescopes, the lives of stars, galaxies, the Big Bang and other worlds, plus a sky atlas with a memory hook for every object.",
      de: "Astronomie vom drehenden Himmel aufwärts — Mond und Jahreszeiten, das Sonnensystem, Bahnen, Teleskope, Leben der Sterne, Galaxien, der Urknall und andere Welten, plus ein Himmelsatlas mit einer Eselsbrücke für jedes Objekt.",
    },
    capstone: {
      en: "Ends under the real sky: your latitude measured from the pole star or the Southern Cross with a home-made quadrant, and the sidereal day and the Sun's diameter measured by hand — the Sun by projection only.",
      de: "Endet unter dem echten Himmel: deine geografische Breite am Polarstern oder am Kreuz des Südens mit einem selbstgebauten Quadranten gemessen, dazu Sterntag und Sonnendurchmesser von Hand bestimmt — die Sonne nur per Projektion.",
    },
    lessonsTotal: 21,
    unitsTotal: 7,
  },
  {
    id: "nimbus",
    name: "Nimbus Academy",
    emoji: "⛅",
    accent: "#fde047",
    field: { en: "Weather & Climate", de: "Wetter & Klima" },
    blurb: {
      en: "Weather and climate: pressure, clouds, fronts, storms and forecasting.",
      de: "Wetter und Klima: Luftdruck, Wolken, Fronten, Stürme und Vorhersage.",
    },
    group: "earth",
    tagline: {
      en: "Meteorology from the air above your roof up — pressure, humidity and clouds, wind and fronts, thunderstorms and hurricanes, forecasting and the physics of climate, plus a cloud atlas with a memory hook for every cloud and sky sign.",
      de: "Meteorologie von der Luft über deinem Dach aufwärts — Luftdruck, Feuchte und Wolken, Wind und Fronten, Gewitter und Hurrikane, Wettervorhersage und die Physik des Klimas, plus ein Wolkenatlas mit einer Eselsbrücke für jede Wolke und jedes Himmelszeichen.",
    },
    capstone: {
      en: "Ends with your own instruments: a home-made weather station logged twice a day for two weeks, and ten days of your own forecasts scored against reality, persistence and the professionals.",
      de: "Endet mit eigenen Instrumenten: eine selbstgebaute Wetterstation, zwei Wochen lang zweimal täglich abgelesen, und zehn Tage eigener Vorhersagen, bewertet gegen die Wirklichkeit, die Persistenz und die Profis.",
    },
    lessonsTotal: 21,
    unitsTotal: 7,
  },
  {
    id: "biome",
    name: "Biome Academy",
    emoji: "🌿",
    accent: "#4ade80",
    field: { en: "Ecology & Evolution", de: "Ökologie & Evolution" },
    blurb: {
      en: "Ecology and evolution: food webs, populations, biomes, selection and drift.",
      de: "Ökologie und Evolution: Nahrungsnetze, Populationen, Biome, Selektion und Gendrift.",
    },
    group: "life",
    tagline: {
      en: "How living things share a place and change over generations — energy pyramids and food webs, population growth and predator–prey cycles, biomes and succession, selection, drift and the origin of species, plus a field guide with a memory hook for every interaction, pattern and mechanism.",
      de: "Wie Lebewesen einen Ort teilen und sich über Generationen verändern — Energiepyramiden und Nahrungsnetze, Populationswachstum und Räuber-Beute-Zyklen, Biome und Sukzession, Selektion, Gendrift und die Entstehung der Arten, plus ein Feldführer mit einer Eselsbrücke für jede Wechselbeziehung, jedes Muster und jeden Mechanismus.",
    },
    capstone: {
      en: "Ends outdoors and at the kitchen table: a survey of your own patch of ground with sample plots, a diversity index and a food web, and a selection experiment with paper dots on patterned cloth, run against a blindfolded control.",
      de: "Endet draußen und am Küchentisch: eine Bestandsaufnahme deines eigenen Stücks Boden mit Probeflächen, Diversitätsindex und Nahrungsnetz und ein Selektionsexperiment mit Papierpunkten auf gemustertem Stoff, verglichen mit einer Kontrolle mit verbundenen Augen.",
    },
    lessonsTotal: 21,
    unitsTotal: 7,
  },
  {
    id: "kernel",
    name: "Kernel Academy",
    emoji: "💾",
    accent: "#fb7185",
    field: { en: "Computing", de: "Informatik" },
    blurb: {
      en: "Computing from the bit up: algorithms, data structures, the machine and networks.",
      de: "Informatik vom Bit aufwärts: Algorithmen, Datenstrukturen, die Maschine und Netze.",
    },
    group: "machines",
    tagline: {
      en: "Computing from the bit up — binary, text and compression, searching and sorting, the machine under every program, data structures, graphs and dynamic programming, the internet and cryptography, and the limits of what can be computed, plus a toolbox with a memory hook for every structure, algorithm and idea.",
      de: "Informatik vom Bit aufwärts — Binärzahlen, Text und Kompression, Suchen und Sortieren, die Maschine unter jedem Programm, Datenstrukturen, Graphen und dynamische Programmierung, Internet und Kryptografie und die Grenzen des Berechenbaren, plus ein Werkzeugkasten mit einer Eselsbrücke für jede Struktur, jeden Algorithmus und jede Idee.",
    },
    capstone: {
      en: "Ends at the table and at the machine: a sorting race with real playing cards, counted comparison by comparison against the theory, and programs of your own written in the instruction codes of a tiny computer and run cycle by cycle.",
      de: "Endet am Tisch und an der Maschine: ein Sortierrennen mit echten Spielkarten, Vergleich für Vergleich gegen die Theorie gezählt, und eigene Programme in den Befehlscodes eines winzigen Computers, Takt für Takt ausgeführt.",
    },
    lessonsTotal: 21,
    unitsTotal: 7,
  },
  {
    id: "sigma",
    name: "Sigma Academy",
    emoji: "🎲",
    accent: "#f97316",
    field: { en: "Statistics & Probability", de: "Statistik & Wahrscheinlichkeit" },
    blurb: {
      en: "Statistics from the dot plot up: chance, samples, inference and how to judge evidence.",
      de: "Statistik vom Punktdiagramm aufwärts: Zufall, Stichproben, schließende Statistik und das Beurteilen von Belegen.",
    },
    group: "machines",
    tagline: {
      en: "Statistics and probability from the dot plot up — describing data, chance and conditional probability, the normal distribution and sampling, correlation and regression, confidence intervals and hypothesis tests, experiments and Bayesian thinking, with a seeded simulation in every lesson and a formula sheet with a memory hook for every idea.",
      de: "Statistik und Wahrscheinlichkeit vom Punktdiagramm aufwärts — Daten beschreiben, Zufall und bedingte Wahrscheinlichkeit, Normalverteilung und Stichproben, Korrelation und Regression, Konfidenzintervalle und Hypothesentests, Experimente und bayessches Denken, mit einer wiederholbaren Simulation in jeder Lektion und einer Formelsammlung mit einer Eselsbrücke für jede Idee.",
    },
    capstone: {
      en: "Ends with your own numbers: 200 rolls of two dice tallied against the theory at the kitchen table, and a small study of your own, from the question to an honest report with an interval and its limits.",
      de: "Endet mit eigenen Zahlen: 200 Würfe mit zwei Würfeln, am Küchentisch gezählt und mit der Theorie verglichen, und eine eigene kleine Studie, von der Frage bis zum ehrlichen Bericht mit Intervall und Grenzen.",
    },
    lessonsTotal: 21,
    unitsTotal: 7,
  },
  {
    id: "zenith",
    name: "Zenith Academy",
    emoji: "🏛️",
    accent: "#7c93ff",
    field: { en: "Observatory Tour", de: "Sternwarten-Rundgang" },
    blurb: {
      en: "An unofficial walk through the exhibits of Griffith Observatory, each one a working simulation.",
      de: "Ein inoffizieller Rundgang durch die Exponate des Griffith Observatory, jedes als funktionierende Simulation.",
    },
    group: "earth",
    tagline: {
      en: "An unofficial tour of a public observatory, exhibit by exhibit — the Foucault pendulum, camera obscura and Tesla coil, seasons, Moon and tides, the solar telescope, spectra and the diagram of the stars, the refractor and the planetarium, cosmic time, meteorites, particle tracks, planets to scale and a wall of galaxies, each as a simulation you operate, plus a schematic floor plan with a memory hook for every station. Not affiliated with or endorsed by Griffith Observatory.",
      de: "Ein inoffizieller Rundgang durch eine öffentliche Sternwarte, Exponat für Exponat — Foucaultsches Pendel, Camera obscura und Teslaspule, Jahreszeiten, Mond und Gezeiten, Sonnenteleskop, Spektren und das Diagramm der Sterne, Refraktor und Planetarium, kosmische Zeit, Meteorite, Teilchenspuren, Planeten im Maßstab und eine Wand voller Galaxien, jedes als Simulation, die du selbst bedienst, dazu ein schematischer Grundriss mit einer Eselsbrücke für jede Station. Keine Verbindung zum Griffith Observatory und nicht von ihm unterstützt.",
    },
    capstone: {
      en: "Ends outdoors: your own latitude from the shortest shadow of a stick at midday, and a planned night under the real sky with the pole, three constellations and a star count in your notebook.",
      de: "Endet draußen: die eigene Breite aus dem kürzesten Mittagsschatten eines Stabs und eine geplante Nacht unter dem echten Himmel mit Pol, drei Sternbildern und einer Sternzählung im Notizbuch.",
    },
    lessonsTotal: 23,
    unitsTotal: 7,
  },
  {
    id: "kelvin",
    name: "Kelvin Academy",
    emoji: "🔥",
    accent: "#ff6b4a",
    field: { en: "Thermodynamics", de: "Thermodynamik" },
    blurb: {
      en: "Heat, engines and entropy, from bouncing particles to the arrow of time.",
      de: "Wärme, Maschinen und Entropie, von hüpfenden Teilchen bis zum Zeitpfeil.",
    },
    group: "matter",
    tagline: {
      en: "Thermodynamics from the thermometer up — temperature and heat, phase changes, conduction, convection and radiation, the gas laws from bouncing particles, the four laws, heat engines, fridges and heat pumps, entropy as counting, free energy, power plants and phase diagrams, and heat at work in the atmosphere, in living cells and in the universe, with a simulation you operate in every lesson and a reference with a memory hook for every quantity, law, process and machine.",
      de: "Thermodynamik vom Thermometer aufwärts — Temperatur und Wärme, Phasenübergänge, Wärmeleitung, Konvektion und Strahlung, die Gasgesetze aus hüpfenden Teilchen, die vier Hauptsätze, Wärmekraftmaschinen, Kühlschrank und Wärmepumpe, Entropie als Zählen, freie Enthalpie, Kraftwerke und Phasendiagramme und Wärme bei der Arbeit in der Atmosphäre, in lebenden Zellen und im Universum, mit einer Simulation, die man selbst bedient, in jeder Lektion und einem Nachschlagewerk mit einer Eselsbrücke für jede Größe, jedes Gesetz, jeden Prozess und jede Maschine.",
    },
    capstone: {
      en: "Ends with a thermometer in your own kitchen: warm and cold water mixed against a prediction, and a cooling curve or a kettle's efficiency measured over time and written up.",
      de: "Endet mit einem Thermometer in der eigenen Küche: warmes und kaltes Wasser gegen eine Vorhersage gemischt und eine Abkühlkurve oder der Wirkungsgrad eines Wasserkochers über die Zeit gemessen und aufgeschrieben.",
    },
    lessonsTotal: 23,
    unitsTotal: 7,
  },
  {
    id: "carbon",
    name: "Carbon Academy",
    emoji: "💎",
    accent: "#d4dce8",
    field: { en: "Organic Chemistry", de: "Organische Chemie" },
    blurb: {
      en: "Chains, rings and functional groups: the chemistry of everything alive and most things made.",
      de: "Ketten, Ringe und funktionelle Gruppen: die Chemie von allem Lebendigen und dem meisten Gemachten.",
    },
    group: "matter",
    tagline: {
      en: "Organic chemistry from carbon's four bonds up — structural formulas and skeletal drawings, alkanes, alkenes and alkynes, systematic names, isomers, benzene, alcohols, carbonyl compounds, amines and amides, how reactions move electrons, addition, substitution, oxidation and esters, then chirality, structure analysis, mechanisms, polymers and plastics, fuels, sugars, fats, proteins and medicines, with a lab you operate in every lesson and a table of functional groups, reactions, concepts and molecules with a structure and a memory hook for each.",
      de: "Organische Chemie von den vier Bindungen des Kohlenstoffs aufwärts — Strukturformeln und Skelettformeln, Alkane, Alkene und Alkine, systematische Namen, Isomere, Benzol, Alkohole, Carbonylverbindungen, Amine und Amide, wie Reaktionen Elektronen verschieben, Addition, Substitution, Oxidation und Ester, dann Chiralität, Strukturaufklärung, Mechanismen, Polymere und Kunststoffe, Kraftstoffe, Zucker, Fette, Proteine und Arzneistoffe, mit einem Labor, das man selbst bedient, in jeder Lektion und einer Tafel der funktionellen Gruppen, Reaktionen, Konzepte und Moleküle mit Struktur und Eselsbrücke für jeden Eintrag.",
    },
    capstone: {
      en: "Ends at the kitchen table: red-cabbage indicator, oil and water with washing-up liquid, and yeast fed with different sugars, each explained with structures, and a one-page portrait of an everyday molecule from a label.",
      de: "Endet am Küchentisch: Rotkohl-Indikator, Öl und Wasser mit Spülmittel und Hefe mit verschiedenen Zuckern, jeweils mit Strukturen erklärt, dazu das einseitige Porträt eines Alltagsmoleküls von einem Etikett.",
    },
    lessonsTotal: 23,
    unitsTotal: 7,
  },
];

/** Suggested orders through several courses, shown on the landing page. */
export const COURSE_PATHS: {
  id: string;
  title: { en: string; de: string };
  blurb: { en: string; de: string };
  courses: string[];
}[] = [
  {
    id: "maker",
    title: { en: "From forces to robots", de: "Von Kräften zu Robotern" },
    blurb: {
      en: "Physics first, then circuits, then machines that move, then the code inside them.",
      de: "Erst Physik, dann Schaltungen, dann Maschinen, die sich bewegen, dann der Code in ihnen.",
    },
    courses: ["vector", "spark", "servo", "kernel"],
  },
  {
    id: "data",
    title: { en: "From chance to code", de: "Vom Zufall zum Code" },
    blurb: {
      en: "How to reason about data and uncertainty, then how machines store and process it.",
      de: "Erst der Umgang mit Daten und Unsicherheit, dann wie Maschinen sie speichern und verarbeiten.",
    },
    courses: ["sigma", "kernel"],
  },
  {
    id: "living",
    title: { en: "From atoms to ecosystems", de: "Von Atomen zu Ökosystemen" },
    blurb: {
      en: "The chemistry life runs on, then the carbon compounds it is built from, then the cell, then whole populations and how they change.",
      de: "Die Chemie, auf der Leben beruht, dann die Kohlenstoffverbindungen, aus denen es gebaut ist, dann die Zelle, dann ganze Populationen und ihr Wandel.",
    },
    courses: ["catalyst", "carbon", "helix", "biome"],
  },
  {
    id: "planet",
    title: { en: "The ground, the air, the sky", de: "Boden, Luft und Himmel" },
    blurb: {
      en: "The rock under your feet, the weather above it, everything beyond, and a tour of an observatory to tie it together.",
      de: "Das Gestein unter deinen Füßen, das Wetter darüber, alles dahinter und zum Abschluss ein Rundgang durch eine Sternwarte.",
    },
    courses: ["strata", "nimbus", "orbit", "zenith"],
  },
  {
    id: "energy",
    title: { en: "From motion to weather", de: "Von der Bewegung zum Wetter" },
    blurb: {
      en: "Mechanics first, then heat and what limits every engine, then the atmosphere as a heat engine.",
      de: "Erst Mechanik, dann Wärme und die Grenze jeder Maschine, dann die Atmosphäre als Wärmekraftmaschine.",
    },
    courses: ["vector", "kelvin", "nimbus"],
  },
];

export function getCourse(id: string): CourseInfo | undefined {
  return COURSES.find((c) => c.id === id);
}

export function isCourseId(id: string): boolean {
  return COURSES.some((c) => c.id === id);
}
