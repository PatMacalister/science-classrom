import type { Lesson, Unit } from "../types";

/**
 * German titles, subtitles and blurbs for every unit and lesson. The full
 * lesson bodies live in de/unitN.tsx and are merged by ../localize.tsx; this
 * metadata is what the home page, lesson navigation, review deck and
 * certificate show in German.
 */

export const unitMetaDe: Record<string, Partial<Unit>> = {
  u0: {
    title: "Ankunft und Rotunde",
    blurb:
      "Der Rundgang beginnt auf dem Rasen vor dem Haus, unter einem Denkmal für sechs Astronomen, und führt durch die Tür in die zentrale Rotunde: zu einem Pendel, das die Drehung der Erde zeigt, und einer bemalten Decke, die zum Tierkreis führt. Drei Simulationen: eine Armillarsphäre, das Pendel und der Weg der Sonne durch die Sternbilder.",
  },
  u1: {
    title: "Hall of the Eye",
    blurb:
      "Im Ostflügel, der „Hall of the Eye“ (Halle des Auges), geht es um die Werkzeuge des Sehens und ihre Entwicklung, mit denen Menschen immer weiter in den Weltraum blicken konnten. Ein dunkler Raum, der die Landschaft auf einen Tisch malt, das Fernrohr in seinen zwei Bauarten und eine Maschine von 1910, die Funken wirft.",
  },
  u2: {
    title: "Hall of the Sky: die Zyklen",
    blurb:
      "Im Westflügel, der „Hall of the Sky“ (Halle des Himmels), geht es um das, was jeder am Himmel sehen kann, vor allem um Sonne und Mond. Seine Nischen nehmen sich die Zyklen einzeln vor: Tag und Nacht, die Bahnen von Sonne und Sternen, die Jahreszeiten, die Mondphasen, die Gezeiten und die Finsternisse.",
  },
  u3: {
    title: "Hall of the Sky: Sonne und Sterne",
    blurb:
      "Die andere Hälfte der „Hall of the Sky“ (Halle des Himmels) im Westflügel: ein Sonnenteleskop, das von beweglichen Spiegeln gespeist wird, das Periodensystem und das Diagramm, das die Sterne ordnet. Am Ende steht ein eigenes Projekt: ein Stab und sein Schatten.",
  },
  u4: {
    title: "Die Kuppeln",
    blurb:
      "Drei Kuppeln krönen das Gebäude. Unter der östlichen steht ein Linsenfernrohr, durch das Besucher schauen dürfen; unter der großen mittleren wirft ein Projektor den ganzen Himmel an die Decke.",
  },
  u5: {
    title: "Cosmic Connection und Edge of Space",
    blurb:
      "Ein langer Gang, die „Cosmic Connection“ (kosmische Verbindung), führt hinunter in den neueren, unterirdischen Teil des Hauses und erzählt unterwegs die Geschichte des Universums. Die Empore „Edge of Space“ (Rand des Weltraums) über der großen Halle behandelt unsere nähere Umgebung: Steine aus dem All, Teilchen aus dem All und den Mond.",
  },
  u6: {
    title: "Depths of Space",
    blurb:
      "Die unterste Ebene des Hauses, „Depths of Space“ (Tiefen des Weltraums), ist seine größte Halle. Modelle der Planeten reihen sich durch die Halle, ein einziges Foto voller Galaxien bedeckt die Nordwand, und ein kleiner Raum horcht in den Boden. Der Rundgang endet mit dem Plan für eine Nacht unter dem echten Himmel.",
  },
};

export const lessonMetaDe: Record<string, Partial<Lesson>> = {
  /* ---- unit 0 ---- */
  "the-building-on-the-hill": {
    title: "Das Haus auf dem Hügel",
    subtitle:
      "Warum über Los Angeles eine Sternwarte für alle steht, das Astronomen-Denkmal auf ihrem Rasen und die Armillarsphäre auf seiner Spitze: ein Modell des Himmels, das du selbst drehen kannst.",
  },
  "foucault-pendulum": {
    title: "Das Foucaultsche Pendel",
    subtitle:
      "Eine schwere Kugel an einem langen Draht schwingt so weiter, wie sie begonnen hat, während sich die Erde unter ihr dreht. Wie schnell sich der Boden dreht, hängt von der Breite ab, und das lässt sich ausrechnen.",
  },
  "the-rotunda-ceiling": {
    title: "Die Decke der Rotunde und der Tierkreis",
    subtitle:
      "Gemalte Himmel tragen das älteste Himmelswissen: Sternbilder, die Namen der Planeten und den Tierkreis. Finde heraus, in welchem Sternbild die Sonne an deinem Geburtstag wirklich steht und warum das nicht dein Sternzeichen ist.",
  },
  /* ---- unit 1 ---- */
  "camera-obscura": {
    title: "Die Camera obscura",
    subtitle:
      "Ein dunkler Raum mit einer kleinen Öffnung zeichnet die Außenwelt kopfüber auf die Wand gegenüber. Warum ein kleineres Loch schärfer und dunkler abbildet, wo das endet und was eine Linse ändert.",
  },
  telescopes: {
    title: "Vom Auge zum Fernrohr",
    subtitle:
      "Ein Fernrohr ist eine größere Pupille. Die Öffnung entscheidet, wie schwach und wie fein man sehen kann; die Vergrößerung ist die Zahl, auf die es am wenigsten ankommt.",
  },
  "tesla-coil": {
    title: "Die Teslaspule",
    subtitle:
      "Zwei Schwingkreise, auf denselben Ton gestimmt, reichen Energie vom einen zum anderen weiter, bis eine Metallkugel Hunderttausende Volt erreicht und die Luft nachgibt.",
  },
  /* ---- unit 2 ---- */
  "sky-paths-and-seasons": {
    title: "Tag, Nacht und Jahreszeiten",
    subtitle:
      "Die Erde dreht sich einmal am Tag und ist um 23,4° geneigt. Aus diesen zwei Tatsachen folgen die Bahnen von Sonne und Sternen über jedem Horizont, die Länge des Tages und die Mittagshöhe der Sonne.",
  },
  "moon-phases-and-eclipses": {
    title: "Mondphasen und Finsternisse",
    subtitle:
      "Der Mond ist immer zur Hälfte beleuchtet. Was wir von dieser Hälfte sehen, hängt davon ab, wo er auf seiner Bahn steht, und eine Neigung von fünf Grad entscheidet, warum nicht jeden Monat eine Finsternis stattfindet.",
  },
  tides: {
    title: "Gezeiten",
    subtitle:
      "Der Mond zieht die Ozeane zu zwei Flutbergen auseinander, die Sonne fügt ein kleineres Paar hinzu, und die Erde dreht sich darunter hindurch. Warum es am Tag zweimal Hochwasser gibt und warum es bei Neu- und Vollmond am höchsten steigt.",
  },
  /* ---- unit 3 ---- */
  "the-solar-telescope": {
    title: "Das Sonnenteleskop",
    subtitle:
      "Ein Teleskop, das stillsteht, während die Sonne wandert: Planspiegel unter der Westkuppel folgen der Sonne und schicken ihr Licht hinunter in die Halle. Warum sich der Spiegel nur halb so schnell dreht und was das Gesicht der Sonne zeigt.",
  },
  "elements-and-spectra": {
    title: "Elemente und Sternenlicht",
    subtitle:
      "Ein Periodensystem steht in einer Halle über den Himmel, weil die Sterne aus denselben Elementen bestehen. Das wissen wir aus den dunklen Linien in ihren Regenbögen: Jedes Element hinterlässt sein eigenes Muster.",
  },
  "the-hr-diagram": {
    title: "Das Diagramm der Sterne",
    subtitle:
      "Trägt man auf, wie hell Sterne wirklich sind und wie heiß ihre Oberflächen, dann ordnen sie sich in wenige Gruppen. Das Hertzsprung-Russell-Diagramm zeigt, was ein Stern ist, und seine Masse entscheidet, wo er steht.",
  },
  "sun-shadow-project": {
    title: "Projekt: Deine Breite aus einem Schatten",
    subtitle:
      "Der erste Teil des Rundgangs endet draußen, mit einem Stab, einem Maßband und der Sonne. Aus dem kürzesten Schatten des Tages findest du die Mittagshöhe der Sonne und daraus deinen Ort auf der Erde.",
  },
  /* ---- unit 4 ---- */
  "the-zeiss-refractor": {
    title: "Das Fernrohr in der Ostkuppel",
    subtitle:
      "Eine Linse von 305\u00a0mm Durchmesser auf einer Montierung, die den Sternen folgt. Was eine geneigte Achse und eine Nachführung leisten, was Vergrößerung bringt und kostet und warum in den meisten Nächten die Luft die Grenze setzt.",
  },
  "the-planetarium": {
    title: "Das Planetarium",
    subtitle:
      "Eine Maschine in der Mitte eines runden Raums wirft die Sterne an die Kuppel, für jeden Ort, jede Stunde und jedes Jahrhundert. Was sie nachbilden muss und was der Himmel in 26.000 Jahren tut.",
  },
  /* ---- unit 5 ---- */
  "cosmic-timeline": {
    title: "Der Gang der Zeit",
    subtitle:
      "13,8 Milliarden Jahre, ausgelegt auf einem Gang von etwa 46 Metern. In einem ehrlichen Maßstab passt fast alles, was wir Geschichte nennen, in die letzte Haaresbreite, und genau darum geht es.",
  },
  "meteorites-and-impacts": {
    title: "Steine aus dem All",
    subtitle:
      "Meteorite sind die einzigen Stücke anderer Welten, die die meisten von uns aus der Nähe sehen können. Was sie sind, wie schnell sie ankommen und warum ein Brocken von der Größe eines Hauses ein kilometergroßes Loch reißen kann.",
  },
  "cloud-and-spark-chambers": {
    title: "Nebel- und Funkenkammer",
    subtitle:
      "Jede Sekunde fliegen Teilchen aus dem All durch dich hindurch. Zwei Geräte machen ihre Bahnen sichtbar: das eine als Nebelspuren, das andere als Reihen von Funken.",
  },
  "the-moon-globe": {
    title: "Der Mondglobus",
    subtitle:
      "Ein Globus zeigt, was am Himmel noch niemand von der Erde aus gesehen hat: den Mond von allen Seiten. Warum wir immer dieselbe Seite sehen, was die dunklen Flecken sind und warum wir trotzdem mehr als die Hälfte davon sehen.",
  },
  /* ---- unit 6 ---- */
  "planets-to-scale": {
    title: "Planeten im Maßstab",
    subtitle:
      "Schrumpft man die Sonne auf die Größe eines Zimmers, werden die Planeten zu Bällen, die man tragen kann, aber sie gehören Kilometer voneinander entfernt. Größen, Abstände und was eine Personenwaage auf jeder dieser Welten anzeigen würde.",
  },
  "the-big-picture": {
    title: "Das große Bild",
    subtitle:
      "Eine Wand, ein Foto und darin mehr Galaxien, als man mit bloßem Auge zählen kann, aus einem Stück Himmel, das ein Finger verdeckt. Was ein Winkel am Himmel ist und was eine lange Belichtung hervorholt.",
  },
  "the-ground-beneath": {
    title: "Der Boden unter uns",
    subtitle:
      "In einem kleinen Raum unter dem Erdmodell schreiben Stifte auf, wie sich der Boden bewegt. Wie eine aufgehängte Masse messen kann, wie alles um sie herum schwankt, und wie zwei Arten von Wellen die Entfernung eines Erdbebens verraten.",
  },
  "observing-night": {
    title: "Projekt: Eine eigene Nacht",
    subtitle:
      "Der Rundgang endet dort, wo Astronomie beginnt: draußen, nach Einbruch der Dunkelheit. Plane einen Abend mit dem Fahrplan von Sonne und Mond und finde dann mit eigenen Augen, was dir das Haus gezeigt hat.",
  },
};
