/**
 * The Floor Plan — Zenith Academy's signature reference, the counterpart to
 * Catalyst's periodic table, Orbit's sky atlas and Sigma's formula sheet.
 *
 * One entry per exhibit ("station") that our sources name. Each says what
 * the real exhibit is (only what an encyclopedia article states), what idea
 * it shows, which lesson simulates it, and carries a memory hook (`*stars*`
 * mark the load-bearing words).
 *
 * `x` and `y` place the station on our schematic (340 × 440 units per
 * level). The schematic is not to scale and the positions inside a room are
 * our own arrangement, not a survey of the building.
 *
 * Every entry has a unique `id`; the review deck keys drill cards as
 * `zn:<id>`.
 */

export type Level = "upper" | "lower";

export type Area = "grounds" | "rotunda" | "eye" | "sky" | "domes" | "connection" | "edge" | "depths";

export interface Station {
  /** Unique across the dataset — used in review-deck keys and as the URL fragment. */
  id: string;
  /** Number shown on the plan, in walking order. */
  num: number;
  level: Level;
  area: Area;
  x: number;
  y: number;
  name: string;
  nameDe: string;
  /** What the real exhibit is, as far as a fetched source says. */
  fact: string;
  factDe: string;
  /** The idea it shows — this is the drill's "which exhibit shows …?". */
  use: string;
  useDe: string;
  /** English memory hook; `*stars*` mark the emphasised words. */
  hook: string;
  /** German Eselsbrücke, same convention. */
  esel: string;
  /** Slug of the lesson whose lab simulates the exhibit. */
  lesson: string;
}

export const STATIONS: Station[] = [
  /* ---- grounds ---- */
  { id: "astronomers-monument", num: 1, level: "upper", area: "grounds", x: 170, y: 386,
    name: "Astronomers Monument and armillary sphere", nameDe: "Astronomen-Denkmal und Armillarsphäre",
    fact: "a concrete monument of 1934 on the front lawn to six astronomers, from Hipparchus to Herschel, with an armillary sphere on top",
    factDe: "ein Betondenkmal von 1934 auf dem Rasen vor dem Haus für sechs Astronomen, von Hipparch bis Herschel, mit einer Armillarsphäre auf der Spitze",
    use: "the great circles of the sky as rings: horizon, meridian, celestial equator and ecliptic, and the pole as high as your latitude",
    useDe: "die Großkreise des Himmels als Ringe: Horizont, Meridian, Himmelsäquator und Ekliptik, und den Pol so hoch wie die eigene Breite",
    hook: "Six men carry the sky on their shoulders, and the sky is made of *rings*. The ring that matters first: the pole stands *as high as your latitude*.",
    esel: "Sechs Männer tragen den Himmel auf den Schultern, und der Himmel besteht aus *Ringen*. Der wichtigste zuerst: Der Pol steht *so hoch wie deine Breite*.",
    lesson: "the-building-on-the-hill" },
  { id: "pavement-solar-system", num: 2, level: "upper", area: "grounds", x: 262, y: 356,
    name: "Solar System model in the pavement", nameDe: "Modell des Sonnensystems im Gehweg",
    fact: "a scale model set into the pavement in front of the building at 1 : 105 billion: the Sun 1.3 cm across, the Earth 1.42 m from it, Pluto 56 m",
    factDe: "ein maßstäbliches Modell im Gehweg vor dem Gebäude, 1\u00a0:\u00a0105\u00a0Milliarden: die Sonne 1,3\u00a0cm groß, die Erde 1,42\u00a0m von ihr entfernt, Pluto 56\u00a0m",
    use: "the distances between the planets to one scale, and how empty the Solar System is",
    useDe: "die Abstände zwischen den Planeten in einem Maßstab und wie leer das Sonnensystem ist",
    hook: "A Sun the size of a *marble*, and you still need *fifty-six metres* of pavement to reach Pluto.",
    esel: "Eine Sonne so groß wie eine *Murmel*, und trotzdem braucht man *sechsundfünfzig Meter* Gehweg bis zum Pluto.",
    lesson: "planets-to-scale" },

  /* ---- rotunda ---- */
  { id: "foucault-pendulum", num: 3, level: "upper", area: "rotunda", x: 170, y: 254,
    name: "Foucault pendulum", nameDe: "Foucaultsches Pendel",
    fact: "a pendulum in the central rotunda, the first exhibit visitors met when the building opened in 1935",
    factDe: "ein Pendel in der zentralen Rotunde, das erste Exponat, dem die Besucher bei der Eröffnung 1935 begegneten",
    use: "that the Earth rotates: the swing keeps its direction while the floor turns beneath it, by 360° × sin(latitude) per sidereal day",
    useDe: "dass sich die Erde dreht: Die Schwingung behält ihre Richtung, während sich der Boden darunter dreht, um 360° × sin(Breite) pro Sterntag",
    hook: "The pendulum is *stubborn*, the building is not. It is not the swing that turns: *you* do, with the floor under your feet.",
    esel: "Das Pendel ist *stur*, das Gebäude nicht. Nicht die Schwingung dreht sich, sondern *du*, mit dem Boden unter deinen Füßen.",
    lesson: "foucault-pendulum" },
  { id: "rotunda-murals", num: 4, level: "upper", area: "rotunda", x: 170, y: 206,
    name: "Rotunda murals", nameDe: "Wandbilder der Rotunde",
    fact: "murals by Hugo Ballin on the ceiling and upper walls of the central rotunda, since restored",
    factDe: "Wandbilder von Hugo Ballin an Decke und oberen Wänden der zentralen Rotunde, inzwischen restauriert",
    use: "the oldest sky knowledge: constellations, the planets and the zodiac, the band of sky the Sun passes through in a year",
    useDe: "das älteste Himmelswissen: Sternbilder, Planeten und den Tierkreis, das Band am Himmel, das die Sonne in einem Jahr durchläuft",
    hook: "Look up for the stories, then do the sums: *twelve* signs, *thirteen* constellations, and *one sign of slip* in two thousand years.",
    esel: "Schau nach oben für die Geschichten, dann rechne nach: *zwölf* Zeichen, *dreizehn* Sternbilder und *ein Zeichen Versatz* in zweitausend Jahren.",
    lesson: "the-rotunda-ceiling" },

  /* ---- Hall of the Eye (east wing) ---- */
  { id: "camera-obscura", num: 5, level: "upper", area: "eye", x: 250, y: 284,
    name: "Camera obscura", nameDe: "Camera obscura",
    fact: "a hands-on exhibit in the Hall of the Eye that uses mirrors and lenses to focus light onto a flat surface",
    factDe: "ein Mitmach-Exponat in der „Hall of the Eye“, das mit Spiegeln und Linsen Licht auf eine ebene Fläche bündelt",
    use: "how an opening alone makes a picture, upside down, and why a smaller hole is sharper but dimmer",
    useDe: "wie eine Öffnung allein ein Bild erzeugt, kopfüber, und warum ein kleineres Loch schärfer, aber dunkler abbildet",
    hook: "Rays *cross in the hole*: sky at the bottom, ground at the top. Small hole *sharp and dim*, big hole *bright and blurred*.",
    esel: "Die Strahlen *kreuzen sich im Loch*: Himmel unten, Boden oben. Kleines Loch *scharf und dunkel*, großes Loch *hell und verwaschen*.",
    lesson: "camera-obscura" },
  { id: "telescope-tools", num: 6, level: "upper", area: "eye", x: 302, y: 284,
    name: "Telescopes and the tools of astronomy", nameDe: "Fernrohre und die Werkzeuge der Astronomie",
    fact: "the theme of the Wilder Hall of the Eye in the east wing: astronomical tools such as telescopes and how they developed so that people could see further",
    factDe: "das Thema der „Wilder Hall of the Eye“ im Ostflügel: astronomische Werkzeuge wie Fernrohre und ihre Entwicklung, damit Menschen weiter sehen konnten",
    use: "that a telescope is a larger pupil: aperture decides how faint and how fine you see, magnification matters least",
    useDe: "dass ein Fernrohr eine größere Pupille ist: Die Öffnung entscheidet, wie schwach und wie fein man sieht, die Vergrößerung am wenigsten",
    hook: "Ask a telescope for its *aperture*, never for its power. Light goes with the *square* of the width; detail with the width itself.",
    esel: "Frag ein Fernrohr nach seiner *Öffnung*, nie nach der Vergrößerung. Das Licht wächst mit dem *Quadrat* der Breite, die Feinheit mit der Breite selbst.",
    lesson: "telescopes" },
  { id: "tesla-coil", num: 7, level: "upper", area: "eye", x: 250, y: 236,
    name: "Tesla coil", nameDe: "Teslaspule",
    fact: "a large Tesla coil, one of a pair built in 1910 by Earle Ovington and donated in 1937",
    factDe: "eine große Teslaspule, eine von zweien, die Earle Ovington 1910 baute und die 1937 gestiftet wurden",
    use: "resonance: two circuits tuned to the same frequency pass energy across until the voltage is high enough for air to conduct",
    useDe: "Resonanz: Zwei Kreise mit derselben Frequenz reichen Energie weiter, bis die Spannung so hoch ist, dass die Luft leitet",
    hook: "Push a swing *in step* and it flies. Same energy, *tiny capacitor*, huge voltage. Watch it in a museum; *never build one*.",
    esel: "Schubs eine Schaukel *im Takt* an, und sie fliegt. Dieselbe Energie, *winziger Kondensator*, riesige Spannung. Im Museum ansehen, *nie nachbauen*.",
    lesson: "tesla-coil" },

  /* ---- Hall of the Sky (west wing) ---- */
  { id: "day-night-seasons", num: 8, level: "upper", area: "sky", x: 90, y: 284,
    name: "Alcoves: day and night, paths of Sun and stars, seasons", nameDe: "Nischen: Tag und Nacht, Bahnen von Sonne und Sternen, Jahreszeiten",
    fact: "alcoves in the Ahmanson Hall of the Sky in the west wing on day and night, the paths of the Sun and stars, and the seasons",
    factDe: "Nischen in der „Ahmanson Hall of the Sky“ im Westflügel zu Tag und Nacht, den Bahnen von Sonne und Sternen und den Jahreszeiten",
    use: "why the Sun's daily path and the length of the day change through the year: the tilt of the Earth's axis",
    useDe: "warum sich die Tagesbahn der Sonne und die Tageslänge im Lauf des Jahres ändern: die Neigung der Erdachse",
    hook: "Seasons are *tilt, not distance*. Noon height = *90 minus latitude, plus declination*.",
    esel: "Jahreszeiten sind *Neigung, nicht Abstand*. Mittagshöhe = *90 minus Breite, plus Deklination*.",
    lesson: "sky-paths-and-seasons" },
  { id: "moon-phases-eclipses", num: 9, level: "upper", area: "sky", x: 38, y: 284,
    name: "Alcoves: Moon phases and eclipses", nameDe: "Nischen: Mondphasen und Finsternisse",
    fact: "alcoves in the Hall of the Sky on the phases of the Moon and on eclipses",
    factDe: "Nischen in der „Hall of the Sky“ zu den Phasen des Mondes und zu Finsternissen",
    use: "that phases are our changing view of the Moon's sunlit half, and that a five-degree tilt of its orbit prevents an eclipse every month",
    useDe: "dass Phasen unser wechselnder Blick auf die beleuchtete Mondhälfte sind und dass fünf Grad Bahnneigung eine Finsternis in jedem Monat verhindern",
    hook: "Phases are *viewpoint*, not shadow. Eclipses need the Moon *at a node*: new for the Sun, full for the Moon.",
    esel: "Phasen sind *Blickwinkel*, nicht Schatten. Finsternisse brauchen den Mond *am Knoten*: Neumond für die Sonne, Vollmond für den Mond.",
    lesson: "moon-phases-and-eclipses" },
  { id: "tides", num: 10, level: "upper", area: "sky", x: 38, y: 236,
    name: "Alcove: tides", nameDe: "Nische: Gezeiten",
    fact: "an alcove in the Hall of the Sky on the tides",
    factDe: "eine Nische in der „Hall of the Sky“ zu den Gezeiten",
    use: "why the sea rises twice a day and highest at New and Full Moon: the Moon stretches the oceans into two bulges, and the Sun adds its share",
    useDe: "warum das Meer zweimal am Tag steigt und bei Neu- und Vollmond am höchsten: Der Mond dehnt die Ozeane zu zwei Flutbergen, und die Sonne trägt ihren Teil bei",
    hook: "*Two bulges*, one towards the Moon and one away. Sun and Moon *in line*: spring tide. At *right angles*: neap tide.",
    esel: "*Zwei Flutberge*, einer zum Mond hin und einer von ihm weg. Sonne und Mond *in einer Linie*: Springtide. Im *rechten Winkel*: Nipptide.",
    lesson: "tides" },
  { id: "solar-telescope", num: 11, level: "upper", area: "sky", x: 38, y: 186,
    name: "Solar telescope and coelostat", nameDe: "Sonnenteleskop und Zölostat",
    fact: "a large solar telescope in the Hall of the Sky, fed by a triple-beam coelostat in the west dome",
    factDe: "ein großes Sonnenteleskop in der „Hall of the Sky“, gespeist von einem Dreistrahl-Zölostaten in der Westkuppel",
    use: "how moving mirrors hold the Sun's light still for a fixed telescope, and what the Sun's projected face shows",
    useDe: "wie bewegliche Spiegel das Sonnenlicht für ein festes Teleskop stillhalten und was das projizierte Gesicht der Sonne zeigt",
    hook: "The mirror turns at *half* the sky's speed, because a reflected beam swings *twice* as far. And *never look at the Sun*: project it.",
    esel: "Der Spiegel dreht sich *halb* so schnell wie der Himmel, weil ein gespiegelter Strahl *doppelt* so weit schwenkt. Und *nie in die Sonne schauen*: projizieren.",
    lesson: "the-solar-telescope" },
  { id: "periodic-table", num: 12, level: "upper", area: "sky", x: 90, y: 186,
    name: "Periodic table of the elements", nameDe: "Periodensystem der Elemente",
    fact: "a periodic table of the elements among the exhibits of the Hall of the Sky",
    factDe: "ein Periodensystem der Elemente unter den Exponaten der „Hall of the Sky“",
    use: "that the stars are made of the same elements as the Earth, read from the dark lines in their spectra",
    useDe: "dass die Sterne aus denselben Elementen bestehen wie die Erde, abgelesen an den dunklen Linien in ihren Spektren",
    hook: "Every element signs the light with *its own lines*. Helium was read in the *Sun* before anyone held it on Earth.",
    esel: "Jedes Element unterschreibt das Licht mit *seinen eigenen Linien*. Helium wurde im Licht der *Sonne* gelesen, bevor es jemand auf der Erde in Händen hielt.",
    lesson: "elements-and-spectra" },
  { id: "hr-diagram", num: 13, level: "upper", area: "sky", x: 90, y: 236,
    name: "Hertzsprung–Russell diagram", nameDe: "Hertzsprung-Russell-Diagramm",
    fact: "a Hertzsprung–Russell diagram among the exhibits of the Hall of the Sky",
    factDe: "ein Hertzsprung-Russell-Diagramm unter den Exponaten der „Hall of the Sky“",
    use: "how stars sort by surface temperature and luminosity into main sequence, giants and white dwarfs",
    useDe: "wie sich Sterne nach Oberflächentemperatur und Leuchtkraft in Hauptreihe, Riesen und Weiße Zwerge ordnen",
    hook: "*Hot is left*, bright is up. Cool and bright means *huge*; hot and faint means *tiny*. Mass picks the place on the band.",
    esel: "*Heiß ist links*, hell ist oben. Kühl und hell heißt *riesig*; heiß und schwach heißt *winzig*. Die Masse bestimmt den Platz auf dem Band.",
    lesson: "the-hr-diagram" },

  /* ---- domes ---- */
  { id: "zeiss-refractor", num: 14, level: "upper", area: "domes", x: 302, y: 186,
    name: "Zeiss refracting telescope", nameDe: "Zeiss-Refraktor",
    fact: "a 12-inch (305 mm) Zeiss refracting telescope in the east dome, used for free public viewing on clear evenings; several million people have looked through it",
    factDe: "ein Linsenfernrohr von Zeiss mit 12 Zoll (305\u00a0mm) Öffnung in der Ostkuppel, an klaren Abenden kostenlos für Besucher; mehrere Millionen Menschen haben hindurchgeschaut",
    use: "how an equatorial mount with a clock drive follows the stars, and how eyepiece and air limit what you see",
    useDe: "wie eine parallaktische Montierung mit Nachführung den Sternen folgt und wie Okular und Luft begrenzen, was man sieht",
    hook: "One axis *aims at the pole*, one motor *undoes the Earth*. After that the limit is the *air*, not the glass.",
    esel: "Eine Achse *zielt auf den Pol*, ein Motor *hebt die Erddrehung auf*. Danach setzt die *Luft* die Grenze, nicht das Glas.",
    lesson: "the-zeiss-refractor" },
  { id: "planetarium", num: 15, level: "upper", area: "domes", x: 170, y: 92,
    name: "Samuel Oschin Planetarium", nameDe: "Samuel-Oschin-Planetarium",
    fact: "the planetarium under the large central dome, the third in the United States when it opened in 1935; its star projector has been a Zeiss Mark IX Universarium since 2006",
    factDe: "das Planetarium unter der großen mittleren Kuppel, bei der Eröffnung 1935 das dritte in den Vereinigten Staaten; sein Sternprojektor ist seit 2006 ein Zeiss Mark IX Universarium",
    use: "the whole sky for any place, hour and century: daily turning, the height of the pole, and precession",
    useDe: "den ganzen Himmel für jeden Ort, jede Stunde und jedes Jahrhundert: tägliche Drehung, Polhöhe und Präzession",
    hook: "Stars rise *four minutes earlier* each night. The pole star is a *temporary job*: Thuban had it, Polaris has it, Vega is next.",
    esel: "Sterne gehen jede Nacht *vier Minuten früher* auf. Polstern ist ein *Posten auf Zeit*: Thuban hatte ihn, der Polarstern hat ihn, die Wega ist die Nächste.",
    lesson: "the-planetarium" },

  /* ---- Cosmic Connection ---- */
  { id: "cosmic-connection", num: 16, level: "lower", area: "connection", x: 44, y: 170,
    name: "Cosmic Connection", nameDe: "Cosmic Connection",
    fact: "a hallway about 150 feet (46 m) long between the main building and the underground halls that shows the history of the universe with hundreds of pieces of astronomy-themed jewellery",
    factDe: "ein etwa 150 Fuß (46\u00a0m) langer Gang zwischen Hauptgebäude und unterirdischen Hallen, der die Geschichte des Universums mit Hunderten astronomischer Schmuckstücke zeigt",
    use: "how long 13.8 billion years are: on an even scale, all of human history fits into the last hair's breadth",
    useDe: "wie lang 13,8 Milliarden Jahre sind: In einem gleichmäßigen Maßstab passt die ganze Menschheitsgeschichte in die letzte Haaresbreite",
    hook: "*Three hundred million years a metre*. Sun and Earth at *two thirds*, dinosaurs gone a *hand span* from the end, us in the last *millimetre*.",
    esel: "*Dreihundert Millionen Jahre pro Meter*. Sonne und Erde nach *zwei Dritteln*, die Dinosaurier weg eine *Handspanne* vor dem Ende, wir im letzten *Millimeter*.",
    lesson: "cosmic-timeline" },

  /* ---- Edge of Space mezzanine ---- */
  { id: "meteorites", num: 17, level: "lower", area: "edge", x: 124, y: 78,
    name: "Meteorites and asteroid impact simulator", nameDe: "Meteorite und Einschlagsimulator",
    fact: "meteorite displays and an asteroid impact simulator on the Edge of Space Mezzanine, which overlooks the Depths of Space hall",
    factDe: "ausgestellte Meteorite und ein Simulator für Asteroideneinschläge auf der Empore „Edge of Space“, die die Halle „Depths of Space“ überblickt",
    use: "what falls from space and why its speed matters more than its size: energy grows with the square of the speed",
    useDe: "was aus dem All fällt und warum es mehr auf das Tempo ankommt als auf die Größe: Die Energie wächst mit dem Quadrat der Geschwindigkeit",
    hook: "Meteor*oid* in space, meteor in the air, meteor*ite* on the ground. *Twice the speed, four times the bang.*",
    esel: "Meteor*oid* im All, Meteor in der Luft, Meteor*it* am Boden. *Doppeltes Tempo, vierfacher Knall.*",
    lesson: "meteorites-and-impacts" },
  { id: "cloud-spark-chambers", num: 18, level: "lower", area: "edge", x: 200, y: 78,
    name: "Cloud chamber and spark chamber", nameDe: "Nebelkammer und Funkenkammer",
    fact: "a cloud chamber and a spark chamber on the Edge of Space Mezzanine",
    factDe: "eine Nebelkammer und eine Funkenkammer auf der Empore „Edge of Space“",
    use: "the tracks of charged particles from cosmic rays and natural radioactivity, which pass through us all the time",
    useDe: "die Spuren geladener Teilchen aus kosmischer Strahlung und natürlicher Radioaktivität, die ständig durch uns hindurchgehen",
    hook: "Alpha: *short and fat*. Beta: *thin and crooked*. Muon: *thin, long and dead straight*, and it came from the sky.",
    esel: "Alpha: *kurz und dick*. Beta: *dünn und krumm*. Myon: *dünn, lang und schnurgerade*, und es kam vom Himmel.",
    lesson: "cloud-and-spark-chambers" },
  { id: "moon-globe", num: 19, level: "lower", area: "edge", x: 276, y: 78,
    name: "Globe of the Moon", nameDe: "Mondglobus",
    fact: "a large globe of the Moon on the Edge of Space Mezzanine",
    factDe: "ein großer Globus des Mondes auf der Empore „Edge of Space“",
    use: "the Moon from all sides: why it shows us one face, what the dark plains are, and what the far side looks like",
    useDe: "den Mond von allen Seiten: warum er uns ein Gesicht zeigt, was die dunklen Ebenen sind und wie die Rückseite aussieht",
    hook: "One *turn per orbit* keeps one face to us. There is a *far* side, not a dark one, and by nodding the Moon shows us *59 %*.",
    esel: "Eine *Drehung pro Umlauf* hält uns ein Gesicht zugewandt. Es gibt eine *Rück*seite, keine dunkle, und durch sein Nicken zeigt uns der Mond *59\u00a0%*.",
    lesson: "the-moon-globe" },

  /* ---- Depths of Space ---- */
  { id: "planet-models", num: 20, level: "lower", area: "depths", x: 150, y: 214,
    name: "Scale models of the planets", nameDe: "Maßstäbliche Planetenmodelle",
    fact: "scale models of the planets, Pluto included, in the Gunther Depths of Space Hall, sized against a Sun as wide as the Leonard Nimoy Event Horizon Theater, with facts and weight scales below each",
    factDe: "maßstäbliche Modelle der Planeten samt Pluto in der Halle „Gunther Depths of Space“, gemessen an einer Sonne, die so breit ist wie das „Leonard Nimoy Event Horizon Theater“, mit Angaben und einer Waage unter jedem",
    use: "the sizes of the planets to one scale, and what you would weigh on each of them",
    useDe: "die Größen der Planeten in einem Maßstab und was man auf jedem von ihnen wiegen würde",
    hook: "*A hundred and nine* Earths across the Sun. Mass travels with you; *weight* stays behind and waits on each world.",
    esel: "*Hundertneun* Erden quer über die Sonne. Die Masse reist mit dir; das *Gewicht* bleibt zurück und wartet auf jeder Welt.",
    lesson: "planets-to-scale" },
  { id: "big-picture", num: 21, level: "lower", area: "depths", x: 170, y: 388,
    name: "The Big Picture", nameDe: "The Big Picture",
    fact: "a photograph about 150 feet wide and 20 feet high on the north wall, showing part of the Virgo Cluster at 0.1° of sky per foot, taken on eleven nights with the 48-inch Samuel Oschin telescope on Palomar Mountain",
    factDe: "ein Foto von etwa 150 Fuß Breite und 20 Fuß Höhe an der Nordwand, das einen Teil des Virgo-Haufens mit 0,1° Himmel pro Fuß zeigt, aufgenommen in elf Nächten mit dem 48-Zoll-Samuel-Oschin-Teleskop auf dem Palomar Mountain",
    use: "how many galaxies hide in a small patch of sky, and how a deep picture is read: points are stars, smudges are galaxies",
    useDe: "wie viele Galaxien sich in einem kleinen Stück Himmel verbergen und wie man ein tiefes Bild liest: Punkte sind Sterne, Fleckchen sind Galaxien",
    hook: "A whole wall, and it is only *fifteen degrees by two*. *Points* are stars next door; *smudges* are galaxies of billions.",
    esel: "Eine ganze Wand, und es sind nur *fünfzehn Grad mal zwei*. *Punkte* sind Sterne von nebenan; *Fleckchen* sind Galaxien aus Milliarden.",
    lesson: "the-big-picture" },
  { id: "einstein-statue", num: 22, level: "lower", area: "depths", x: 108, y: 318,
    name: "Einstein on the bench", nameDe: "Einstein auf der Bank",
    fact: "a bronze statue of Albert Einstein on a bench in the Depths of Space, holding a finger about a foot in front of his eyes to show how much sky The Big Picture covers",
    factDe: "eine Bronzestatue von Albert Einstein auf einer Bank in der Halle „Depths of Space“, der einen Finger etwa einen Fuß vor die Augen hält, um zu zeigen, wie viel Himmel „The Big Picture“ abdeckt",
    use: "that sizes in the sky are angles: a finger held up covers a degree or two, and the Full Moon only half a degree",
    useDe: "dass Größen am Himmel Winkel sind: Ein hochgehaltener Finger verdeckt ein bis zwei Grad, der Vollmond nur ein halbes",
    hook: "Angle = *57 times size over distance*. A finger at arm's length is *one degree*; a fist is *ten*.",
    esel: "Winkel = *57 mal Größe durch Entfernung*. Ein Finger am ausgestreckten Arm ist *ein Grad*; eine Faust sind *zehn*.",
    lesson: "the-big-picture" },
  { id: "seismographs", num: 23, level: "lower", area: "depths", x: 246, y: 296,
    name: "Seismographs", nameDe: "Seismografen",
    fact: "seismograph drums in a small room beneath the model of the Earth, next to a large Earth globe: one records the room's own motion caused by visitors, the others instruments on the bedrock",
    factDe: "Seismografentrommeln in einem kleinen Raum unter dem Erdmodell, neben einem großen Erdglobus: Eine zeichnet die von den Besuchern verursachte Bewegung des Raums auf, die anderen das, was Geräte auf dem Felsuntergrund messen",
    use: "how a suspended mass records the shaking of the ground, and how the gap between P and S waves gives the distance of an earthquake",
    useDe: "wie eine aufgehängte Masse das Schwanken des Bodens aufzeichnet und wie der Abstand zwischen P- und S-Wellen die Entfernung eines Erdbebens liefert",
    hook: "The mass *stays*, the world moves. *P* is for *prompt*, *S* for *slower and stronger*: seconds between them × *8* ≈ kilometres.",
    esel: "Die Masse *bleibt*, die Welt bewegt sich. *P* kommt *prompt*, *S* kommt *später und stärker*: Sekunden dazwischen × *8* ≈ Kilometer.",
    lesson: "the-ground-beneath" },
  { id: "old-zeiss-projector", num: 24, level: "lower", area: "depths", x: 294, y: 296,
    name: "The older Zeiss projector", nameDe: "Der ältere Zeiss-Projektor",
    fact: "an older Zeiss planetarium projector on show in the small room beneath the model of the Earth; a Zeiss Mark IV served in the planetarium from 1964 to 2006",
    factDe: "ein älterer Zeiss-Planetariumsprojektor, ausgestellt im kleinen Raum unter dem Erdmodell; ein Zeiss Mark IV tat von 1964 bis 2006 im Planetarium Dienst",
    use: "how a machine reproduces the sky: balls of lenses that turn about three axes for the day, the latitude and precession",
    useDe: "wie eine Maschine den Himmel nachbildet: Kugeln voller Linsen, die sich um drei Achsen drehen, für den Tag, die Breite und die Präzession",
    hook: "*Three turns* make a sky: one for the *day*, one for your *latitude*, one for *twenty-six thousand years*.",
    esel: "*Drei Drehungen* ergeben einen Himmel: eine für den *Tag*, eine für deine *Breite*, eine für *sechsundzwanzigtausend Jahre*.",
    lesson: "the-planetarium" },
];

export const STATION_BY_ID: Record<string, Station> = Object.fromEntries(STATIONS.map((s) => [s.id, s]));

export const LEVELS: Level[] = ["upper", "lower"];

export const AREA_ORDER: Area[] = ["grounds", "rotunda", "eye", "sky", "domes", "connection", "edge", "depths"];

export const AREA_VAR: Record<Area, string> = {
  grounds: "--zn-grounds",
  rotunda: "--zn-rotunda",
  eye: "--zn-eye",
  sky: "--zn-sky",
  domes: "--zn-domes",
  connection: "--zn-connection",
  edge: "--zn-edge",
  depths: "--zn-depths",
};

export function areaVar(area: Area): string {
  return `var(${AREA_VAR[area]})`;
}

/** Size of the schematic, in its own units (both levels). */
export const PLAN_W = 340;
export const PLAN_H = 440;
