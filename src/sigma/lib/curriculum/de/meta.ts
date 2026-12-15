import type { Lesson, Unit } from "../types";

/**
 * German titles, subtitles and blurbs for every unit and lesson. The full
 * lesson bodies live in de/unitN.tsx and are merged by ../localize.tsx; this
 * metadata is what the home page, lesson navigation, review deck and
 * certificate show in German.
 */

export const unitMetaDe: Record<string, Partial<Unit>> = {
  u0: {
    title: "Daten beschreiben",
    blurb:
      "Vor jeder Formel kommt ein Bild. Mach aus einer Zahlenliste Punkte und Säulen, finde ihre Mitte und ihre Streuung mit Kennzahlen, die zur Form passen, und lerne die Handvoll zeichnerischer Tricks kennen, mit denen ehrliche Zahlen eine unehrliche Geschichte erzählen.",
  },
  u1: {
    title: "Zufall",
    blurb:
      "Wahrscheinlichkeit ist die Rechenkunst für das, was auf lange Sicht geschieht. Wirf zehntausendmal eine Münze, finde heraus, warum ein positiver Test noch keine Diagnose ist, wechsle die Tür, wenn der Moderator es anbietet, und rechne aus, was ein Glücksspiel wert ist, bevor du dafür zahlst.",
  },
  u2: {
    title: "Von der Stichprobe zur Welt",
    blurb:
      "Die ganze Grundgesamtheit sieht man nie, nur eine Stichprobe. Lerne die Glockenkurve und die Regel von 68, 95 und 99,7 kennen, finde heraus, was eine Stichprobe vertrauenswürdig macht und was sie verdirbt, und sieh zu, wie Mittelwerte von fast allem dieselbe Form annehmen.",
  },
  u3: {
    title: "Zwei Merkmale",
    blurb:
      "Werden an denselben Fällen zwei Dinge gemessen, lautet die Frage, wie sie zusammenhängen. Lies Streudiagramme, lerne, was der Korrelationskoeffizient sieht und was nicht, lege eine Gerade nach der Methode der kleinsten Quadrate und schließe den Grundkurs mit zwei Würfeln und einer Strichliste ab.",
  },
  u4: {
    title: "Schließende Statistik",
    blurb:
      "Wie man aus einer Stichprobe etwas über die Welt sagt und wie sicher man sein darf. Baue Konfidenzintervalle und finde heraus, was die 95\u00a0% wirklich versprechen, prüfe eine Behauptung durch Mischen von Etiketten und lerne, warum zwanzig Tests auf nichts meistens etwas finden.",
  },
  u5: {
    title: "Vergleichen und Erklären",
    blurb:
      "Die meisten Fragen vergleichen: vorher und nachher, behandelt und unbehandelt, eine Gruppe und eine andere. Schätze einen Unterschied, indem du aus deinen eigenen Daten neu ziehst, prüfe, ob zwei Merkmale zusammenhängen, und sieh, warum nur ein Münzwurf eine Ursache von dem trennen kann, was sie bloß begleitet.",
  },
  u6: {
    title: "Belege beurteilen",
    blurb:
      "Statistik als Denkgewohnheit. Passe eine Überzeugung Schritt für Schritt an, während die Belege eintreffen, nimm fünf Schlagzeilen auseinander, um die Zahlen dahinter zu finden, und führe dann eine eigene kleine Studie durch, von der Frage bis zum ehrlichen Bericht.",
  },
};

export const lessonMetaDe: Record<string, Partial<Lesson>> = {
  /* ---- unit 0 ---- */
  "data-and-distributions": {
    title: "Daten und Verteilungen",
    subtitle:
      "Arten von Merkmalen, Punktdiagramme und Histogramme, die Wörter für die Form einer Verteilung und warum die Klassenbreite die Geschichte verändern kann.",
  },
  "centre-and-spread": {
    title: "Mitte und Streuung",
    subtitle:
      "Mittelwert, Median und Modus; Spannweite, Quartilsabstand und Standardabweichung; was ein Ausreißer mit jedem davon anstellt und welches Paar man angibt.",
  },
  "honest-graphs": {
    title: "Ehrliche Diagramme",
    subtitle:
      "Boxplots zum Vergleichen von Gruppen und die üblichen Wege, auf denen ein Diagramm täuscht: abgeschnittene Achsen, gestreckte Formen, ausgesuchte Ausschnitte und Bilder, die in zwei Richtungen wachsen.",
  },
  /* ---- unit 1 ---- */
  probability: {
    title: "Wahrscheinlichkeit",
    subtitle:
      "Ergebnisse und Ereignisse, der Trefferanteil auf lange Sicht, die Regeln für „nicht“, „oder“ und „und“ und warum eine Münze kein Gedächtnis hat.",
  },
  "conditional-probability": {
    title: "Bedingte Wahrscheinlichkeit",
    subtitle:
      "Wie sich eine Wahrscheinlichkeit ändert, wenn man etwas erfährt, warum ein positiver Test keine Diagnose ist und warum man die Tür wechseln sollte.",
  },
  "random-variables": {
    title: "Zufallsgrößen und Erwartungswert",
    subtitle:
      "Zahlen, die vom Zufall abhängen, ihr Durchschnitt auf lange Sicht, die Binomialverteilung zum Zählen von Erfolgen und was ein Spiel wert ist.",
  },
  /* ---- unit 2 ---- */
  "normal-distribution": {
    title: "Die Normalverteilung",
    subtitle:
      "Die Glockenkurve, ihre zwei Kenngrößen, z-Werte, die 68-95-99,7-Regel und die Erinnerung, dass sie ein Modell ist, zu dem manche Daten passen und andere nicht.",
  },
  sampling: {
    title: "Stichproben und Verzerrung",
    subtitle:
      "Grundgesamtheit und Stichprobe, warum zufällige Auswahl funktioniert, der Unterschied zwischen Streuung und Verzerrung und warum eine riesige verzerrte Stichprobe schlechter ist als eine kleine faire.",
  },
  "central-limit-theorem": {
    title: "Der Zentrale Grenzwertsatz",
    subtitle:
      "Die Verteilung der Stichprobenmittel, der Standardfehler σ/√n, warum Mittelwerte glockenförmig sind, auch wenn die Daten es nicht sind, und wo der Satz endet.",
  },
  /* ---- unit 3 ---- */
  correlation: {
    title: "Streudiagramme und Korrelation",
    subtitle:
      "Zwei Messwerte je Fall, die Punktwolke, der Koeffizient r von −1 bis 1 und vier Bilder mit demselben r, die sonst nichts gemeinsam haben.",
  },
  regression: {
    title: "Die Regressionsgerade",
    subtitle:
      "Eine Gerade nach der Methode der kleinsten Quadrate, Steigung und Achsenabschnitt lesen, Residuen und r², die Gefahr der Extrapolation und die Regression zur Mitte.",
  },
  "kitchen-table-chance": {
    title: "Abschluss: Zufall am Küchentisch",
    subtitle:
      "Zwei Würfel, 200 Würfe und eine Strichliste: eine Verteilung vorhersagen, eigene Daten sammeln und beides ehrlich vergleichen.",
  },
  /* ---- unit 4 ---- */
  "confidence-intervals": {
    title: "Konfidenzintervalle",
    subtitle:
      "Eine Schätzung mit ihrer Fehlerspanne, der t-Faktor für kleine Stichproben und die genaue Bedeutung von „95\u00a0% Konfidenz“, die nicht die ist, die die meisten annehmen.",
  },
  "hypothesis-tests": {
    title: "Hypothesentests und der p-Wert",
    subtitle:
      "Nimm an, es sei nichts los, frage, wie überraschend die Daten dann wären, und lerne genau, was ein p-Wert ist, was er nicht ist und woher die 0,05 kommt.",
  },
  "power-and-pitfalls": {
    title: "Fehler, Teststärke und Fallstricke",
    subtitle:
      "Die zwei Arten, auf die ein Test irren kann, wie man mit Stichprobenumfang Teststärke kauft, warum viele Tests auf nichts doch etwas finden und warum signifikant nicht dasselbe ist wie wichtig.",
  },
  /* ---- unit 5 ---- */
  "comparing-groups": {
    title: "Zwei Gruppen vergleichen",
    subtitle:
      "Die Differenz zweier Mittelwerte mit ihrem Intervall, verbundene und unabhängige Stichproben, Effektstärke und der Bootstrap: Schließen durch erneutes Ziehen aus den eigenen Daten.",
  },
  "categorical-data": {
    title: "Kategoriale Daten und Chi-Quadrat",
    subtitle:
      "Kreuztabellen, erwartete Häufigkeiten bei „kein Zusammenhang“, die Chi-Quadrat-Prüfgröße und der Unterschied zwischen relativem und absolutem Risiko.",
  },
  "experiments-and-causation": {
    title: "Experimente und Kausalität",
    subtitle:
      "Störvariablen, das Simpson-Paradoxon und warum die Zuteilung per Münzwurf das stärkste Werkzeug der Statistik ist, um Ursachen zu finden.",
  },
  /* ---- unit 6 ---- */
  "bayesian-thinking": {
    title: "Bayessches Denken",
    subtitle:
      "Der Satz von Bayes als Rezept, aus Belegen zu lernen: Prior, Likelihood und Posterior, Glaubwürdigkeitsintervalle und worin sich die bayessche und die klassische Sicht unterscheiden.",
  },
  "reading-statistics": {
    title: "Statistik im Alltag lesen",
    subtitle:
      "Ein Werkzeugkasten aus Fragen für Zahlen in den Nachrichten: verglichen womit, von wie vielen, wer wurde gezählt, wie sicher, und was könnte es sonst erklären.",
  },
  "own-study": {
    title: "Abschluss: Eine eigene Studie",
    subtitle:
      "Von der Frage zum ehrlichen Bericht: eine kleine Studie planen, mindestens dreißig Beobachtungen sammeln, sie beschreiben, das Ergebnis mit einem Intervall versehen und seine Schwächen benennen.",
  },
};
