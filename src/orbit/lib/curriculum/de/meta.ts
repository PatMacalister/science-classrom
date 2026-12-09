import type { Lesson, Unit } from "../types";

/**
 * German titles, subtitles and blurbs for every unit and lesson. The full
 * lesson bodies live in de/unitN.tsx and are merged by ../localize.tsx; this
 * metadata is what the home page, lesson navigation, review deck and
 * certificate show in German.
 */

export const unitMetaDe: Record<string, Partial<Unit>> = {
  u0: {
    title: "Der Himmel über uns",
    blurb:
      "Vor Teleskopen, vor der Physik gibt es den Himmel selbst: eine Kuppel, die sich einmal am Tag dreht, eine Sonne, die mit den Jahreszeiten steigt und sinkt, und einen Mond, der jede Nacht seine Gestalt ändert. Lerne, alle drei allein aus der Geometrie zu lesen.",
  },
  u1: {
    title: "Das Sonnensystem",
    blurb:
      "Ein Stern, acht Planeten und ein Schwarm Überbleibsel. Bring zuerst den Maßstab in Ordnung — Größen und Abstände weigern sich, auf eine Seite zu passen —, dann sieh, warum felsige Welten nahe der Sonne kreisen, Riesen weiter draußen, und warum Kometen vom kalten Rand kommen.",
  },
  u2: {
    title: "Schwerkraft und Umlaufbahnen",
    blurb:
      "Warum sich die Planeten so bewegen, wie sie es tun. Kepler las drei Regeln aus jahrelangen Messungen heraus; Newton zeigte, dass alle drei aus einer einzigen Kraft folgen. Unterwegs stellt sich heraus: Eine Umlaufbahn ist nichts anderes als Fallen und Danebenfallen.",
  },
  u3: {
    title: "Licht und Teleskope",
    blurb:
      "Fast alles, was wir über das Universum wissen, kommt als Licht bei uns an. Lerne, aus dem Spektrum eines Sterns seine Temperatur, seine Zutaten und seine Bewegung abzulesen, finde heraus, was ein Teleskop wirklich leistet — und dann geh hinaus und benutze deine eigenen Augen.",
  },
  u4: {
    title: "Sterne",
    blurb:
      "Wie weit ist ein Stern entfernt, wie hell ist er wirklich, und wie lange wird er leuchten? Miss Entfernungen mit der Parallaxe, ordne Sterne im Hertzsprung-Russell-Diagramm und folge einem Stern von seiner ersten Fusion bis zu seinem endgültigen Kollaps.",
  },
  u5: {
    title: "Galaxien und Kosmos",
    blurb:
      "Tritt einen Schritt zurück, von einzelnen Sternen zu der Insel aus 200 Milliarden, auf der wir leben, und dann zu den Milliarden Inseln jenseits davon. Wiege unsere Galaxis und finde sie schwerer als ihre Sterne, miss die Ausdehnung des Raums und dreh die Uhr des Universums bis zu seinen ersten Sekunden zurück.",
  },
  u6: {
    title: "Andere Welten",
    blurb:
      "Vor dreißig Jahren kannten wir keinen einzigen Planeten um einen anderen sonnenähnlichen Stern; heute kennen wir Tausende. Lerne, wie man einen Planeten in Billionen Kilometern Entfernung findet und wiegt, was nötig ist, damit flüssiges Wasser auf ihm überdauert — und miss zum Schluss selbst den Himmel aus.",
  },
  /* @units */
};

export const lessonMetaDe: Record<string, Partial<Lesson>> = {
  /* ---- unit 0 ---- */
  "celestial-sphere": {
    title: "Die Himmelskugel: Ein Himmel, der sich dreht",
    subtitle:
      "Jeder Stern geht auf, zieht über den Himmel und geht unter — außer denen, die um einen einzigen festen Punkt kreisen. Wo dieser Punkt steht, verrät dir, wo auf der Erde du stehst.",
  },
  seasons: {
    title: "Die Jahreszeiten: Es ist die Neigung, nicht der Abstand",
    subtitle:
      "Anfang Januar steht die Erde der Sonne am nächsten — mitten im Nordwinter. Die Jahreszeiten kommen von einer Schräglage von 23,4°, durch die die Sonne hoch steigt und lange verweilt oder tief streift und sich beeilt.",
  },
  "moon-phases-and-eclipses": {
    title: "Mondphasen und Finsternisse",
    subtitle:
      "Eine Hälfte des Mondes ist immer beleuchtet; die Phasen zeigen nur, wie viel davon dir zugewandt ist. Und wenn der Mond jeden Monat zwischen Erde und Sonne vorbeizieht — warum gibt es dann nicht jeden Monat eine Finsternis?",
  },
  /* ---- unit 1 ---- */
  "solar-system-scale": {
    title: "Der Maßstab des Sonnensystems",
    subtitle:
      "Wäre die Sonne ein Fußball, dann wäre die Erde ein Pfefferkorn in 24 Metern Entfernung und Neptun eine Erbse fast einen Kilometer weit weg. Jedes Bild des Sonnensystems, das du je gesehen hast, belügt dich darüber.",
  },
  planets: {
    title: "Gesteinswelten und Riesen: Wie die Planeten entstanden",
    subtitle:
      "Vier kleine, dichte Planeten innen, vier riesige, leichte außen. Die Zweiteilung ist kein Zufall — gezogen hat sie eine Temperaturgrenze in der jungen Scheibe: die Linie, an der Wasser gefriert.",
  },
  "small-bodies": {
    title: "Asteroiden, Kometen und Sternschnuppen",
    subtitle:
      "Die Reste des Planetenbaus: Geröll, das nie ein Planet wurde, Schneebälle vom kalten Rand, die Schweife bekommen, wenn sie zur Sonne fallen, und der Staub, den sie verlieren und der über unseren Himmel zischt.",
  },
  /* ---- unit 2 ---- */
  "keplers-laws": {
    title: "Keplers Gesetze: Form und Takt der Umlaufbahnen",
    subtitle:
      "Planeten bewegen sich auf Ellipsen, werden nahe der Sonne schneller und fern von ihr langsamer, und ihre Jahre wachsen in einem strengen Verhältnis zu ihrem Abstand. Drei Regeln, gefunden in einem Berg von Zahlen über den Mars.",
  },
  "gravity-and-orbits": {
    title: "Newtons Kanonenkugel: Um die Welt fallen",
    subtitle:
      "Schieß eine Kugel schnell genug seitwärts, und der Boden krümmt sich unter ihr so schnell weg, wie sie fällt. Mehr ist eine Umlaufbahn nicht — und darum schweben Astronauten, obwohl die Schwerkraft sie fast so fest hält wie dich.",
  },
  /* ---- unit 3 ---- */
  starlight: {
    title: "Sternenlicht lesen: Farbe, Linien und Bewegung",
    subtitle:
      "Du wirst nie einen Stern berühren, und doch kannst du erfahren, wie heiß er ist, woraus er besteht und wie schnell er sich auf dich zu oder von dir weg bewegt. All das steht in seinem Licht.",
  },
  telescopes: {
    title: "Teleskope: Größe zählt, Vergrößerung am wenigsten",
    subtitle:
      "Ein Teleskop erledigt drei Aufgaben: Es sammelt Licht, es schärft Details, und es vergrößert. Die ersten beiden hängen nur von der Breite seiner Hauptlinse oder seines Hauptspiegels ab. Die dritte, die Zahl auf billigen Kartons, zählt am wenigsten.",
  },
  "first-night-out": {
    title: "Abschlussprojekt: Deine erste Nacht draußen",
    subtitle:
      "Setz den Grundkurs unter einem echten Himmel ein. Finde den Himmelspol, miss deine geografische Breite mit einem selbst gebauten Quadranten, lerne fünf Sternbilder, erwische einen Planeten und verfolge den Mond eine Woche lang.",
  },
  /* ---- unit 4 ---- */
  "distance-and-brightness": {
    title: "Parallaxe und Größenklasse: Wie weit, wie hell",
    subtitle:
      "Halt einen Finger hoch und blinzle abwechselnd links und rechts: Er springt vor dem Hintergrund. Die Erdbahn macht dasselbe mit nahen Sternen — und kennst du erst die Entfernung eines Sterns, weißt du, wie hell er wirklich ist.",
  },
  "hr-diagram": {
    title: "Das Hertzsprung-Russell-Diagramm",
    subtitle:
      "Trägt man Sterne nach Temperatur und wahrer Helligkeit auf, verteilen sie sich nicht zufällig: Die meisten liegen auf einem Band, einige sammeln sich in zwei weiteren Gruppen. Das Muster ist der Schlüssel zum Leben der Sterne.",
  },
  "stellar-lives": {
    title: "Wie Sterne leben: Gleichgewicht und Brennstoff",
    subtitle:
      "Ein Stern ist ein Ringkampf zwischen der Schwerkraft, die nach innen drückt, und heißem Gas, das nach außen drängt, im Gleichgewicht gehalten durch die Fusion im Kern. Je schwerer der Stern, desto härter der Kampf — und desto früher geht ihm der Brennstoff aus.",
  },
  "stellar-deaths": {
    title: "Wie Sterne sterben: Weiße Zwerge, Neutronensterne, Schwarze Löcher",
    subtitle:
      "Das Ende eines Sterns entscheidet seine Masse. Sonnenähnliche Sterne blasen eine leuchtende Hülle ab und hinterlassen eine heiße Glut; schwere Sterne stürzen in Sekundenbruchteilen zusammen und explodieren und hinterlassen etwas weit Seltsameres.",
  },
  /* ---- unit 5 ---- */
  "milky-way": {
    title: "Die Milchstraße und ihre fehlende Masse",
    subtitle:
      "Das blasse Band an einem dunklen Himmel ist unsere eigene Galaxis, von innen und von der Kante gesehen. Miss, wie schnell ihre Sterne kreisen, und du findest weit mehr Masse, als sie alle zusammen liefern könnten.",
  },
  "expanding-universe": {
    title: "Rotverschiebung und das expandierende Universum",
    subtitle:
      "Fast jede Galaxie entfernt sich von uns, und je weiter weg sie ist, desto schneller. Das liegt nicht daran, dass wir irgendwo im Zentrum stünden. Es liegt daran, dass sich der Raum selbst dehnt.",
  },
  "big-bang": {
    title: "Der Urknall: Beweise und Zeitleiste",
    subtitle:
      "Das Universum war einst heiß, dicht und fast gleichförmig, und es dehnt sich und kühlt seit 13,8 Milliarden Jahren ab. Drei unabhängige Beweise sagen das — und die ersten Minuten hallen bis heute nach.",
  },
  /* ---- unit 6 ---- */
  exoplanets: {
    title: "Exoplaneten finden: Schatten und Taumeln",
    subtitle:
      "Ein Planet neben seinem Stern ist wie ein Glühwürmchen neben einem Suchscheinwerfer, von einem anderen Kontinent aus gesehen. Darum sehen Astronomen den Planeten selten selbst. Sie beobachten, wie der Stern dunkler wird oder schwankt.",
  },
  "habitable-zones": {
    title: "Habitable Zonen: Wo Wasser flüssig sein kann",
    subtitle:
      "Leben, wie wir es kennen, braucht flüssiges Wasser, und ein Planet hält flüssiges Wasser nur, wenn er seinem Stern weder zu nah noch zu fern ist. Doch der richtige Abstand ist der Anfang der Fragen, nicht ihr Ende.",
  },
  "measure-the-sky": {
    title: "Abschlussprojekt: Miss den Himmel selbst",
    subtitle:
      "Zwei klassische Messungen mit selbst gebauten Werkzeugen: wie lange die Erde wirklich für eine Drehung braucht, gestoppt an einem Stern, und wie groß die Sonne ist, aus ihrem Bild durch ein Loch. Dann vergleiche deine Zahlen mit den anerkannten Werten.",
  },
  /* @lessons */
};
