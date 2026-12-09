import type { Lesson, Unit } from "../types";

/**
 * German titles, subtitles and blurbs for every unit and lesson. The full
 * lesson bodies live in de/unitN.tsx and are merged by ../localize.tsx; this
 * metadata is what the home page, lesson navigation, review deck and
 * certificate show in German.
 */

export const unitMetaDe: Record<string, Partial<Unit>> = {
  u0: {
    title: "Die Atmosphäre",
    blurb:
      "Wetter spielt sich in einer dünnen Lufthaut ab, die von der Schwerkraft am Planeten gehalten und vom Sonnenlicht umgerührt wird. Wiege diese Luft, klettere durch ihre Stockwerke und folge dem Sonnenschein, der alles andere in diesem Kurs antreibt.",
  },
  u1: {
    title: "Wasser in der Luft",
    blurb:
      "Unsichtbarer Wasserdampf wird zu Wolken, Wolken werden zu Regen, Schnee und Hagel. Lerne, wie viel Wasser Luft tragen kann, warum gehobene Luft ihr Wasser zeigt und wie das Temperaturprofil unter einer Wolke entscheidet, was am Boden ankommt.",
  },
  u2: {
    title: "Wind",
    blurb:
      "Luft strömt vom hohen zum tiefen Druck, doch auf einem sich drehenden Planeten nie geradewegs. Vom Seewind am Strand über die Coriolis-Ablenkung bis zu den großen Windgürteln, die Wärme vom Äquator zu den Polen tragen.",
  },
  u3: {
    title: "Wettersysteme",
    blurb:
      "Luftmassen, die Fronten, an denen sie aufeinandertreffen, und die Hochs und Tiefs, die beide umherschieben — das Wetter, das jede Woche über Europa zieht. Lerne, eine Wetterkarte zu lesen, und bau dann deine eigene Wetterstation.",
  },
  u4: {
    title: "Unwetter",
    blurb:
      "Wann aus einer harmlosen Quellwolke ein Gewitter wird, wie Blitz, Hagel und Tornado entstehen und was einen tropischen Wirbelsturm antreibt. Alles beginnt mit einer einzigen Frage: Steigt ein angestoßenes Luftpaket weiter oder sinkt es zurück?",
  },
  u5: {
    title: "Wettervorhersage",
    blurb:
      "Vom Wetterballon bis zum Supercomputer: wie die Atmosphäre beobachtet, auf einem Rechengitter vorwärtsgerechnet und als Wahrscheinlichkeit vorhergesagt wird — und wie man ehrlich misst, ob eine Vorhersage etwas taugt.",
  },
  u6: {
    title: "Klima",
    blurb:
      "Klima ist das Wetter, das man über Jahrzehnte erwartet. Die Energiebilanz des Planeten, Klimazonen und Ozeanströmungen und die gemessene Erwärmung der letzten anderthalb Jahrhunderte — dann zum Abschluss die eigene Vorhersage-Challenge.",
  },
  /* @units */
};

export const lessonMetaDe: Record<string, Partial<Lesson>> = {
  /* ---- unit 0 ---- */
  "air-and-pressure": {
    title: "Luft und Luftdruck: Das Gewicht über dir",
    subtitle:
      "Auf jedem Quadratzentimeter deiner Haut lastet etwa ein Kilogramm Luft. Woher dieses Gewicht kommt, warum es sich alle fünfeinhalb Kilometer nach oben halbiert und wie ein Barometer es abliest.",
  },
  "sunlight-and-heat": {
    title: "Sonnenlicht und Wärme: Der Motor",
    subtitle:
      "Die Sonne liefert die Energie; Geometrie und Boden entscheiden, wo sie landet. Warum die Tropen heiß und die Pole kalt sind und warum ein Parkplatz glüht, während der See daneben kühl bleibt.",
  },
  /* ---- unit 1 ---- */
  humidity: {
    title: "Luftfeuchtigkeit und Taupunkt",
    subtitle:
      "Luft trägt unsichtbares Wasser, und wie viel sie tragen kann, verdoppelt sich etwa alle 10 °C. Relative Feuchte, der Taupunkt und warum eine kalte Flasche an einem Sommertag beschlägt.",
  },
  clouds: {
    title: "Wie Wolken entstehen",
    subtitle:
      "Hebe Luft an, und sie kühlt ab; kühlt sie genug ab, wird ihr Wasser sichtbar. Sag die Höhe einer Wolkenbasis mit einem Thermometer und etwas Rechnen voraus und lerne zu benennen, was du siehst.",
  },
  precipitation: {
    title: "Regen, Schnee, Eiskörner und Hagel",
    subtitle:
      "Ein Wolkentröpfchen ist viel zu klein, um zu fallen. Wie aus Millionen davon ein einziger Regentropfen wird und wie die Temperatur unter der Wolke entscheidet, was bei dir ankommt.",
  },
  /* ---- unit 2 ---- */
  "why-wind-blows": {
    title: "Warum der Wind weht",
    subtitle:
      "Luft strömt vom hohen zum tiefen Druck, und der Sonnenschein erzeugt den Unterschied immer wieder neu. Seewind, Landwind und die Isobaren auf der Wetterkarte.",
  },
  coriolis: {
    title: "Der Coriolis-Effekt: Wind auf einem drehenden Planeten",
    subtitle:
      "Auf der rotierenden Erde wird bewegte Luft abgelenkt — im Norden nach rechts, im Süden nach links. Darum drehen sich Stürme, und darum weht der Wind entlang der Isobaren statt quer zu ihnen.",
  },
  "global-circulation": {
    title: "Die globale Zirkulation",
    subtitle:
      "Drei große Zellen auf jeder Halbkugel tragen Wärme vom Äquator zu den Polen. Wo sie aneinandergrenzen, liegen die Passate, die Westwinde, die Wüsten, die Regengürtel und die Strahlströme.",
  },
  /* ---- unit 3 ---- */
  "air-masses-and-fronts": {
    title: "Luftmassen und Fronten",
    subtitle:
      "Luft nimmt den Charakter des Landes oder Meeres an, über dem sie liegt. Wo zwei solche Luftmassen aufeinandertreffen, bildet sich eine Front — und jede Art von Front bringt ihre eigene Folge von Wolken, Regen und Wind.",
  },
  "highs-and-lows": {
    title: "Hochs, Tiefs und die Wetterkarte",
    subtitle:
      "Das Leben eines Tiefs der mittleren Breiten, vom Knick in einer Front bis zum wirbelnden Sturm, und wie man Wind, Wetter und das Morgen aus den Isobaren einer Bodenwetterkarte liest.",
  },
  "weather-station": {
    title: "Abschlussprojekt: Deine eigene Wetterstation",
    subtitle:
      "Bau einen Regenmesser, ein Barometer und eine Windfahne, stell ein Thermometer richtig auf und führe zwei Wochen lang zweimal täglich Protokoll — bis du den Luftdruck fallen siehst, bevor das Wetter umschlägt.",
  },
  /* ---- unit 4 ---- */
  stability: {
    title: "Stabilität: Steigt die Luft weiter?",
    subtitle:
      "Ob ein angestoßenes Luftpaket zurücksinkt oder davonsteigt, hängt davon ab, wie schnell die Temperatur ringsum mit der Höhe fällt. Dieser eine Vergleich entscheidet zwischen einem flachen grauen Tag und einem turmhohen Gewitter.",
  },
  thunderstorms: {
    title: "Gewitter, Blitze und Tornados",
    subtitle:
      "Feuchte, Labilität und ein Auslöser bauen ein Gewitter; die Windscherung entscheidet, ob es sich in einer Stunde ausregnet oder zur rotierenden Superzelle wird. Dazu die Physik des Blitzes und wie man sich vor ihm schützt.",
  },
  "tropical-cyclones": {
    title: "Tropische Wirbelstürme",
    subtitle:
      "Hurrikane, Taifune und Zyklone sind eine Sorte Sturm: eine Wärmekraftmaschine, gespeist von warmem Meerwasser, vom Coriolis-Effekt in Drehung versetzt und von Scherung oder Land zerrissen.",
  },
  /* ---- unit 5 ---- */
  "observing-the-weather": {
    title: "Die Atmosphäre beobachten",
    subtitle:
      "Tausende Stationen, Ballone, Radare und Satelliten vermessen die Atmosphäre Stunde für Stunde. Was jedes Instrument wirklich misst und wie ein Radar aus Echos Regen und Wind macht.",
  },
  "forecast-models": {
    title: "Vorhersagemodelle und Chaos",
    subtitle:
      "Heutige Vorhersagen werden gerechnet: die Atmosphäre auf einem Gitter, von den Gesetzen der Physik vorwärtsgeschoben. Warum winzige Fehler wachsen, bis sie die Vorhersage überschwemmen, und wie Ensembles daraus Wahrscheinlichkeiten machen.",
  },
  "reading-forecasts": {
    title: "Vorhersagen lesen und bewerten",
    subtitle:
      "Was eine Regenwahrscheinlichkeit von 60 % wirklich verspricht, wie Vorhersagen zur Rechenschaft gezogen werden und warum „wie heute“ die Messlatte ist, die jede Vorhersage überspringen muss.",
  },
  /* ---- unit 6 ---- */
  "energy-balance": {
    title: "Die Energiebilanz der Erde und der Treibhauseffekt",
    subtitle:
      "Die Temperatur eines Planeten pendelt sich dort ein, wo das geschluckte Sonnenlicht der ins All abgegebenen Infrarotstrahlung entspricht. Die Albedo bestimmt das Erste, Treibhausgase drosseln das Zweite.",
  },
  "climate-zones-and-oceans": {
    title: "Klimazonen und Ozeane",
    subtitle:
      "Breite, Meer, Gebirge und vorherrschende Winde entscheiden, ob ein Ort das ganze Jahr milden Niesel bekommt oder glühende Sommer und eisige Winter. Die Ozeane tragen Wärme um den Globus — und schwappen manchmal, wie bei El Niño.",
  },
  "climate-change": {
    title: "Klimawandel: Belege, Ursache und Projektionen",
    subtitle:
      "Der CO₂-Gehalt der Luft ist seit 1850 um die Hälfte gestiegen, und der Planet hat sich um gut 1,2 °C erwärmt. Wie das gemessen wird, woher wir die Ursache kennen, was Rückkopplungen bewirken und was Projektionen sagen können und was nicht.",
  },
  "forecast-challenge": {
    title: "Abschlussprojekt: Die Vorhersage-Challenge",
    subtitle:
      "Zehn Tage lang das Wetter von morgen aus eigenen Beobachtungen vorhersagen, bevor du irgendeine andere Vorhersage ansiehst — dann eine ehrliche Bewertung gegen das, was eintrat, gegen „wie heute“ und gegen die Profis.",
  },
};
