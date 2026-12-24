import type { Lesson, Unit } from "../types";

/**
 * German titles, subtitles and blurbs for every unit and lesson. The full
 * lesson bodies live in de/unitN.tsx and are merged by ../localize.tsx; this
 * metadata is what the home page, lesson navigation, review deck and
 * certificate show in German.
 */

export const unitMetaDe: Record<string, Partial<Unit>> = {
  u0: {
    title: "Temperatur und Wärme",
    blurb:
      "Zwei Wörter, die der Alltag vermischt und die Physik streng trennt. Finde heraus, was ein Thermometer wirklich anzeigt, warum eine Wanne lauwarmes Wasser mehr innere Energie enthält als ein glühender Nagel und wohin die Energie geht, während Eis schmilzt und das Thermometer sich nicht rührt.",
  },
  u1: {
    title: "Wärme unterwegs",
    blurb:
      "Wärme hat drei Wege: von Teilchen zu Teilchen weitergereicht, von einem strömenden Fluid mitgetragen oder als Strahlung durch den leeren Raum geschickt. Baue eine Wand Schicht für Schicht und lies ihren U-Wert ab, heize ein Fluid von unten, bis es sich zu drehen beginnt, und finde heraus, warum eine Thermoskanne verspiegelt ist.",
  },
  u2: {
    title: "Gase",
    blurb:
      "Ein Gas ist die einfachste Materie, die es gibt: Teilchen, die fliegen, zusammenstoßen und einander sonst nicht beachten. Allein aus diesem Bild folgen die Gasgesetze, die Bedeutung der Temperatur, die Verteilung der Molekülgeschwindigkeiten und der erste Hauptsatz der Thermodynamik, den du Schritt für Schritt durch ein p-V-Diagramm führst.",
  },
  u3: {
    title: "Motoren und Kühlschränke",
    blurb:
      "Eine Wärmekraftmaschine nimmt Wärme auf, macht einen Teil davon zu Arbeit und muss den Rest abgeben. Lass den Kreisprozess eines Benzinmotors im p-V-Diagramm laufen, finde die Grenze, die keine Maschine schlägt, und ihren Grund, dreh die Maschine zum Kühlschrank um und schließe den Grundkurs mit einem Thermometer in der eigenen Küche ab.",
  },
  u4: {
    title: "Entropie",
    blurb:
      "Der zweite Hauptsatz bekommt seine Zahl. Zähle die Anordnungen von Teilchen in einem Kasten und sieh, in welche Richtung ein Film laufen kann; trag Wärmeströme in eine Bilanz aus ΔS = Q/T ein; und entscheide mit der freien Enthalpie, welche Vorgänge von selbst ablaufen.",
  },
  u5: {
    title: "Echte Maschinen und echte Materie",
    blurb:
      "Der größte Teil des Stroms der Welt kommt immer noch aus kochendem Wasser. Folge dem Dampf im T-s-Diagramm durch ein Kraftwerk, lies die Phasendiagramme von Wasser und Kohlendioxid vom Tripelpunkt bis zum kritischen Punkt und vergleiche die Prozesse von Otto, Diesel, Brayton, Stirling und Carnot zwischen denselben zwei Temperaturen.",
  },
  u6: {
    title: "Thermodynamik im Großen",
    blurb:
      "Dieselben vier Hauptsätze treiben Gewitter, lebende Zellen und das Universum. Hebe ein Paket feuchter Luft, bis es zur Wolke wird, stelle die Wärmebilanz des eigenen Körpers auf, miss die Temperatur des ältesten Lichts und eines Schwarzen Lochs und schließe mit einer Messung zu Hause ab.",
  },
};

export const lessonMetaDe: Record<string, Partial<Lesson>> = {
  temperature: {
    title: "Temperatur: Was ein Thermometer misst",
    subtitle:
      "Thermisches Gleichgewicht und der nullte Hauptsatz, die Skalen von Celsius, Fahrenheit und Kelvin und wie eine Gerade durch ein paar Gasdrücke auf den absoluten Nullpunkt zeigt.",
  },
  "heat-and-specific-heat": {
    title: "Wärme und Wärmekapazität",
    subtitle:
      "Wärme als Energie im Übergang, Q = m·c·ΔT, warum Wasser sich so langsam erwärmt, wie man eine Mischtemperatur vorhersagt und wie Joule aus fallenden Gewichten warmes Wasser machte.",
  },
  "phase-changes": {
    title: "Phasenübergänge und Umwandlungswärme",
    subtitle:
      "Warum das Thermometer stillsteht, während Eis schmilzt und Wasser siedet, wie viel Energie die Plateaus schlucken, warum Verdunsten kühlt und wie der Druck den Siedepunkt verschiebt.",
  },
  conduction: {
    title: "Wärmeleitung",
    subtitle:
      "Das Fouriersche Gesetz, Leiter und Dämmstoffe, warum sich Metall bei gleicher Temperatur kälter anfühlt als Holz und was der U-Wert einer Wand oder eines Fensters sagt.",
  },
  convection: {
    title: "Konvektion",
    subtitle:
      "Wärme, die ein strömendes Fluid mitträgt: Auftrieb, Konvektionszellen, der Seewind, warum Heizkörper ihre Wärme vor allem nicht abstrahlen und warum ein Deckel so viel Energie spart.",
  },
  radiation: {
    title: "Strahlung",
    subtitle:
      "Jeder Körper leuchtet: das Stefan-Boltzmann-Gesetz, das Wiensche Verschiebungsgesetz, schwarze und blanke Oberflächen, wie eine Thermoskanne alle drei Transportwege versperrt und die Energiebilanz der Erde in einer Zeile.",
  },
  "gas-laws": {
    title: "Die Gasgesetze",
    subtitle:
      "Druck als Hagel von Stößen, die Gesetze von Boyle, Charles und Gay-Lussac, ihre Vereinigung in p·V = n·R·T und wo echte Gase davon abweichen.",
  },
  "kinetic-theory": {
    title: "Kinetische Gastheorie",
    subtitle:
      "Temperatur als mittlere Bewegungsenergie, die Maxwell-Boltzmann-Verteilung der Geschwindigkeiten, die Gleichverteilung und warum Moleküle, die so schnell fliegen wie eine Gewehrkugel, Minuten brauchen, um einen Geruch durchs Zimmer zu tragen.",
  },
  "first-law": {
    title: "Der erste Hauptsatz",
    subtitle:
      "Innere Energie, die Arbeit p·ΔV, ΔU = Q − W mit seiner Vorzeichenregel, die vier Grundprozesse im p-V-Diagramm und warum eine Fahrradpumpe heiß wird.",
  },
  "heat-engines": {
    title: "Wärmekraftmaschinen",
    subtitle:
      "Wärme hinein, Arbeit heraus, Wärme abgegeben: was Wirkungsgrad bedeutet, wie mit der Dampfmaschine alles begann und die Prozesse von Otto und Diesel in Grundzügen.",
  },
  "carnot-and-the-second-law": {
    title: "Carnot und der zweite Hauptsatz",
    subtitle:
      "Warum keine Maschine ihre ganze Wärme in Arbeit verwandelt, Carnots Grenze 1 − Tk/Th, die Fassungen von Clausius und Kelvin und die zwei Arten des Perpetuum mobile.",
  },
  "fridges-and-heat-pumps": {
    title: "Kühlschränke und Wärmepumpen",
    subtitle:
      "Eine rückwärts laufende Maschine: die Leistungszahl, warum eine Wärmepumpe mehr Wärme liefert, als sie Strom verbraucht, und warum ein offener Kühlschrank die Küche wärmt.",
  },
  "kitchen-calorimetry": {
    title: "Projekt: Kalorimetrie in der Küche",
    subtitle:
      "Der Abschluss des Grundkurses: Mische warmes und kaltes Wasser in einem Becher, sag die Temperatur mit Q = m·c·ΔT vorher, bevor du sie misst, und spüre die Wärme auf, die verloren ging.",
  },
  "entropy-as-counting": {
    title: "Entropie als Zählen",
    subtitle:
      "Mikrozustände und Makrozustände, Boltzmanns S = k·ln W, warum der zweite Hauptsatz überwältigende Wahrscheinlichkeit ist statt Gewissheit und was diese Entropie mit der aus der Informationstheorie zu tun hat.",
  },
  "entropy-and-heat": {
    title: "Entropie und Wärme",
    subtitle:
      "Clausius’ ΔS = Q/T, die Entropiebilanz eines Wärmestroms, warum jeder echte Vorgang Entropie erzeugt und wie viel Arbeit das kostet.",
  },
  "free-energy": {
    title: "Freie Enthalpie",
    subtitle:
      "Enthalpie, Gibbs’ ΔG = ΔH − T·ΔS und das Tauziehen zwischen Energie und Entropie, das entscheidet, welche Reaktionen und Phasenübergänge von selbst ablaufen.",
  },
  "steam-and-power-plants": {
    title: "Dampf und Kraftwerke",
    subtitle:
      "Der Rankine-Prozess: Kessel, Turbine, Kondensator und Pumpe; warum Kraftwerke hohen Druck, überhitzten Dampf und einen kalten Fluss wollen; Kühltürme und Kraft-Wärme-Kopplung.",
  },
  "real-gases-and-phase-diagrams": {
    title: "Reale Gase und Phasendiagramme",
    subtitle:
      "Van der Waals’ zwei Korrekturen, die p-T-Karte eines Stoffs, der Tripelpunkt und der kritische Punkt, warum Eis auf seiner eigenen Schmelze schwimmt und Trockeneis nie nass wird.",
  },
  "stirling-and-other-cycles": {
    title: "Stirling und andere Kreisprozesse",
    subtitle:
      "Otto, Diesel, Brayton, Stirling und Carnot zwischen denselben zwei Temperaturen: was die Formen im T-S-Diagramm über den Wirkungsgrad sagen und warum der beste Prozess auf dem Papier nicht der in deinem Auto ist.",
  },
  "the-atmosphere-as-an-engine": {
    title: "Die Atmosphäre als Maschine",
    subtitle:
      "Aufsteigende Luft dehnt sich aus und kühlt ab; kondensierendes Wasser zahlt Umwandlungswärme zurück. Von der Trockenadiabate zum Gewitter und zum Hurrikan als Wärmekraftmaschine zwischen warmem Meer und kaltem oberem Rand der Troposphäre.",
  },
  "life-and-energy": {
    title: "Leben und Energie",
    subtitle:
      "Lebewesen als offene Systeme: Ordnung, erkauft mit Entropie, die nach außen geht, die 100 Watt des Körpers und seine Wärmebilanz, warum große Tiere langsam leben und warum Nahrungsketten kurz sind.",
  },
  "heat-death-and-black-holes": {
    title: "Wärmetod und Schwarze Löcher",
    subtitle:
      "Der dritte Hauptsatz und der absolute Nullpunkt, das 2,725-K-Leuchten des frühen Universums, warum der Kosmos mit niedriger Entropie begann, Schwarze Löcher mit einer Temperatur und der lange Weg ins Gleichgewicht.",
  },
  "home-heat-study": {
    title: "Projekt: Eine Wärmestudie zu Hause",
    subtitle:
      "Der Abschluss des Aufbaukurses: Nimm die Abkühlkurve einer Tasse warmen Wassers auf, passe Newtons Abkühlungsgesetz an und vergleiche sie mit derselben Tasse mit Deckel, einer eingewickelten oder einer anderen Tasse.",
  },
};
