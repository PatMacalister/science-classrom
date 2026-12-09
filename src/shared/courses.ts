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
  tagline: { en: string; de: string };
  capstone: { en: string; de: string };
  /** Total lessons, shown on the landing card and used for the progress bar.
   *  Update when the curriculum grows (kept here so the landing page doesn't
   *  have to import the whole curriculum bundle). */
  lessonsTotal: number;
  unitsTotal: number;
  /**
   * Hidden courses stay built and reachable by direct URL (progress and sync
   * keep working), but are left off the landing page and out of search, and
   * their pages ask search engines not to index them. Remove the flag to
   * publish the course again.
   */
  hidden?: boolean;
}

export const COURSES: CourseInfo[] = [
  {
    id: "spark",
    name: "Spark Academy",
    emoji: "⚡",
    accent: "#4cc9f0",
    field: { en: "Electrical Engineering", de: "Elektrotechnik" },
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
    id: "saga",
    hidden: true,
    name: "Saga Academy",
    emoji: "🪶",
    accent: "#fb7185",
    field: { en: "Storytelling & Novel Writing", de: "Erzählen & Romanschreiben" },
    tagline: {
      en: "How stories work — want and obstacle, cause, character, tension and structure — then a whole branch on writing a novel, plus a toolbox of thirty story devices with a memory hook for each.",
      de: "Wie Geschichten funktionieren — Wunsch und Hindernis, Ursache, Figur, Spannung und Struktur — dann ein ganzer Zweig übers Romanschreiben, plus ein Werkzeugkasten mit dreißig Erzählmitteln und einer Eselsbrücke für jedes.",
    },
    capstone: {
      en: "Ends twice: with a story you tell aloud to a real listener, and with your own novel started — premise, outline, cast, a first chapter and a thirty-day plan.",
      de: "Endet zweimal: mit einer Geschichte, die du einem echten Zuhörer laut erzählst, und mit deinem eigenen begonnenen Roman — Prämisse, Gliederung, Figuren, ein erstes Kapitel und ein Dreißig-Tage-Plan.",
    },
    lessonsTotal: 21,
    unitsTotal: 7,
  },
  {
    id: "strata",
    name: "Strata Academy",
    emoji: "🪨",
    accent: "#a3e635",
    field: { en: "Geology", de: "Geologie" },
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
];

/** The courses visitors are shown: everything not flagged `hidden`. */
export const VISIBLE_COURSES: CourseInfo[] = COURSES.filter((c) => !c.hidden);

export function getCourse(id: string): CourseInfo | undefined {
  return COURSES.find((c) => c.id === id);
}

export function isCourseId(id: string): boolean {
  return COURSES.some((c) => c.id === id);
}
