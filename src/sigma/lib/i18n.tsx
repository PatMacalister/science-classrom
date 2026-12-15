"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";

/*
 * Sigma Academy's interface dictionary. Same shape as the other courses:
 * `useLang()` for the language (shared across the whole site under one key),
 * `useT()` for lookups. Lesson bodies are localized separately in
 * curriculum/de/*. Placeholders use {name} and are filled by fmt().
 */

export type Lang = "en" | "de";

const LANG_KEY = "science-lang";

const EN = {
  /* topbar */
  complete: "{done} / {total} complete",
  lessonsWord: "lessons",
  refLink: "📐 Formulas",
  searchTitle: "Search all lessons",
  /* home */
  heroTitlePre: "Learn statistics",
  heroTitleZap: "by running the experiment",
  heroLead: "A hands-on course in statistics and probability: how to describe data honestly, how chance behaves, what a sample can say about the whole, and how to weigh evidence. Every lesson pairs readable theory with a simulation you run yourself: flip ten thousand seeded coins, drag a point and watch the mean chase it while the median stays put, draw a hundred confidence intervals and count how many miss, shuffle labels to build a null distribution. The labs draw real random samples from a generator you can replay; nothing is a canned animation, and every data set is invented and labelled as such.",
  statLessons: "lessons",
  statUnits: "units",
  statBuilds: "hands-on projects",
  statRefs: "entries on the formula sheet",
  statCompleted: "completed",
  startLearning: "Start learning →",
  continueLearning: "Continue →",
  reviewDeck: "🃏 Review deck",
  reviewDue: "({n} due)",
  certificate: "🎓 Certificate",
  refButton: "📐 The Formula Sheet",
  unitWord: "UNIT",
  specIntro: "Parallel branches — take them in any order.",
  capstoneHead: "🎯 It ends with data you collect yourself",
  capstoneBody: "The core course closes at the kitchen table: 200 real rolls of two dice, tallied in blocks of 20, the running proportions set against theory, and a written account of what the law of large numbers did and did not do. The advanced course closes with a small study of your own: one question about your surroundings, the measure and the sample fixed before you collect, at least 30 observations, a plot, a centre, a spread, a 95 % interval and a plain statement of what the data cannot tell you.",
  progressSaved: "Progress is saved in this browser.",
  resetProgress: "Reset progress",
  resetConfirm: "Really reset all progress?",
  doneBadge: "✓ done",
  /* tiers */
  tierCore: "Core Course",
  tierCoreTag: "Data and chance — plots, centre and spread, honest and dishonest graphs, probability, conditional probability and expected value, the normal distribution, sampling and the central limit theorem, correlation and regression, ending with 200 dice rolls at your own table.",
  tierAdvanced: "Advanced Course",
  tierAdvancedTag: "Inference — confidence intervals, hypothesis tests and what a p-value is not, power and p-hacking, comparing groups, tables of counts, experiments and causation, Bayesian updating and reading the numbers in the news, ending with a small study of your own.",
  badgeAdvanced: "ADVANCED",
  badgeExpert: "EXPERT",
  badgeMaster: "MASTER",
  badgeSpecialization: "SPECIALIZATION",
  /* lesson page */
  allLessons: "← All lessons",
  lessonWord: "LESSON",
  lessonPosition: "lesson {i} of {n} in this unit",
  buildsOn: "Builds on:",
  seeAlso: "Same idea, other course:",
  labWord: "Lab",
  previous: "← Previous",
  next: "Next →",
  courseComplete: "Course complete",
  branchComplete: "Branch complete",
  backToOverview: "Back to overview",
  chooseNextSpec: "Choose your next branch",
  notTranslated:
    "🇩🇪 This lesson's full text hasn't been translated yet — the theory below is in English. Titles, quizzes and the interface are already localized.",
  lessonNotFound: "Lesson not found",
  lessonNotFoundBody: "That lesson doesn't exist (yet).",
  backToCurriculum: "Back to the curriculum",
  /* quiz */
  quizHead: "Check your understanding",
  quizPassedBanner: "✓ Already passed with {score} / {total}. Retake it any time.",
  quizCheck: "Check answers",
  quizAnswerAll: "Answer all questions…",
  quizTryAgain: "Try again",
  quizPassed: "Passed — {score} / {total} correct. Lesson complete! 🎉",
  quizFailed: "{score} / {total} correct. You need {need} to pass — review the theory and try again.",
  quizCorrect: "✓ Correct. ",
  quizWrongIs: "✗ The answer is “{answer}”. ",
  /* problems */
  probHead: "Work it by hand — {solved} / {total}",
  probIntro: "No multiple choice here: compute the value and type it. Thousands separators, decimal commas and suffixes like 4.6k or 2.5e9 are understood; answers within ±{tol}% count.",
  probPlaceholder: "answer in {unit}",
  probPlaceholderNoUnit: "answer",
  probCheck: "Check",
  probHint: "Hint",
  probHideHint: "Hide hint",
  probWrong: "✗ Not quite — check your working and try again.",
  probReveal: "✗ Not quite — the answer is {answer}. {explain}",
  /* checklist */
  checklistHead: "Project checklist — {done} / {total}",
  checklistDoneHead: "🎉 Project complete! The data are yours.",
  checklistDoneBody: "From a page of theory to numbers you collected by hand — this task is complete. Keep the tally sheet: data with the method written down are real data, and the gap between what theory predicted and what you counted is the most interesting line on the page.",
  /* sync panel */
  syncHead: "Progress & backup",
  syncBrowserOnly: "this browser only",
  syncSyncing: "syncing…",
  syncSynced: "synced ✓",
  syncError: "sync error — working offline",
  syncCodeLabel: "Sync code",
  syncCopy: "Copy",
  syncQr: "QR code",
  syncQrHide: "Hide QR",
  syncQrHint: "Scan with another device: the course opens and links itself automatically.",
  syncUnlink: "Unlink this device",
  syncAcross: "Sync across devices",
  syncEnable: "Enable sync",
  syncEnterCode: "…or enter a code from another device",
  syncLink: "Link",
  syncBackupFile: "Backup file",
  syncExport: "⬇ Export",
  syncImport: "⬆ Import",
  syncEnabled: "Sync is on. Your code is shown below — enter it on any other device to link it.",
  syncFailed: "Could not reach the sync server. Progress stays safe in this browser.",
  syncLinked: "Linked! Progress from both devices has been merged.",
  syncLinkFailed: "Linking failed.",
  syncImported: "Backup imported — merged with what was already here.",
  syncBadFile: "That file isn't a Sigma Academy progress backup.",
  syncCopied: "Code copied to the clipboard.",
  syncCopyFailed: "Couldn't copy automatically — select the code and copy it by hand.",
  syncFootnote:
    "Progress lives in this browser; sync keeps a server copy reachable only by your code, and exports are plain files you own. Imports and links always merge — nothing is overwritten.",
  /* review */
  reviewTitle: "Review",
  reviewChip: "REVIEW DECK",
  reviewCard: "card {i} of {n} · from",
  reviewEmptyHead: "Nothing to review",
  reviewEmptyBody:
    "Miss a quiz question anywhere in the course and it lands here, on a spaced-repetition schedule, until you've beaten it three times.",
  reviewClearedHead: "Deck cleared 🎉",
  reviewClearedBody:
    "{right} right, {wrong} wrong this session. Missed ones return in 10 minutes; beaten ones move out a day or more.",
  reviewBackToCourse: "Back to the course",
  reviewBeaten: "✓ Beaten — it moves a box further out. ",
  reviewMissed: "✗ Back to the start of the ladder. ",
  reviewNext: "Next card →",
  reviewFinish: "Finish session",
  /* certificate */
  certChip: "CERTIFICATE",
  certAwaitsHead: "The certificate awaits",
  certAwaitsBody: "It unlocks when both hands-on projects are done — 200 dice rolls tallied and compared with theory, and a small study of your own with a plot, an interval and its limits written down, not just quizzes on a screen.",
  certSub: "Sigma Academy · Certificate of Completion",
  certTitle: "Statistics and Probability, from a Dot Plot to a Posterior",
  certNamePlaceholder: "Your name, as it should appear",
  certBody: "has completed the curriculum ({done} of {total} lessons, from plots, centre and spread through probability, the normal distribution, sampling, the central limit theorem, correlation and regression to confidence intervals, hypothesis tests, power, group comparisons, tables of counts, experiments and Bayesian updating) and carried out both projects:",
  certBuild1: "🎲 Kitchen-Table Chance (200 real rolls of two dice tallied in blocks of 20, running proportions and the distribution of sums compared with theory)",
  certBuild2: "📋 Your Own Study (a question, a measure and a sample fixed in advance, at least 30 observations, a plot, a centre, a spread, a 95 % interval and the limits of the data stated)",
  certEvery: "Both done with honest tallies and a written method.",
  certCompleted: "completed {date} · verify: the tally sheet",
  certPrint: "🖨 Print / save as PDF",
  certChangeName: "Change name",
  certTypeName: "Type your name above, then print.",
  /* exam & stats */
  examChip: "FINAL EXAM",
  examTitle: "Final Exam",
  examLink: "📝 Final exam",
  examLead:
    "{n} questions drawn from the whole course, one at a time, no feedback until the end. {pct}% passes. Whatever you miss lands in the review deck.",
  examBestLine: "Best so far: {score} / {total} · attempts: {n}",
  examStart: "Start the exam →",
  examQuestionOf: "Question {i} of {n}",
  examNextQ: "Lock it in →",
  examFinishBtn: "Finish the exam",
  examPassed: "Passed — {score} / {total} ({pct}%)",
  examFailed: "Not passed — {score} / {total} ({pct}%). The bar is {pct2}%.",
  examPerfect: "A perfect run — nothing left to review.",
  examMissedHead: "What you missed",
  examMissedNote: "These {n} questions just joined the review deck.",
  examYour: "Your answer: {a}",
  examCorrect: "Correct: {a}",
  examRetake: "Take it again →",
  examToReview: "To the review deck →",
  statsChip: "STATS",
  statsLink: "📊 Stats",
  statsTitle: "Your Progress",
  statsLead:
    "The whole course at a glance — lessons, quiz results, the review deck's health and your exam record.",
  statsOverall: "{done} of {total} lessons complete",
  statsByUnit: "By unit",
  statsQuizAvg: "Ø quiz {pct}%",
  statsDeckHead: "Review deck",
  statsDeckEmpty: "Nothing in the deck — miss a question anywhere and it lands here.",
  statsDeckActive: "in rotation",
  statsDeckDue: "due right now",
  statsDeckDone: "graduated",
  statsDeckDrill: "drill cards among them",
  statsExamHead: "Final exam",
  statsExamNone: "Not attempted yet.",
  statsExamBest: "Best: {score} / {total} ({pct}%)",
  statsExamAttempts: "attempts: {n}",
  statsExamPassedBadge: "PASSED",
  /* formula sheet page */
  refChip: "FORMULA SHEET",
  refTitle: "The Formula Sheet",
  refLead: "Statistics runs on a compact kit: a few ways to summarise data, the rules of probability, a handful of distributions and the tools of inference. Each entry says what the thing is, gives its formula in plain notation and when to use it, and carries a memory hook, because “is it divided by n or by n − 1?” is exactly the kind of fact that fades without one. Click a tile for the details, or switch to the drill.",
  refGridView: "Reference",
  refListView: "List",
  refDrillView: "Drill",
  refSearch: "Search: name, formula or hook…",
  refNoHit: "Nothing matches “{q}”.",
  kindDescribe: "describing data",
  kindProbability: "probability",
  kindDistribution: "distributions",
  kindInference: "inference",
  refColSymbol: "Mark",
  refColMeaning: "What it is, formula, when to use it",
  drillData: "Data & probability",
  drillInference: "Distributions & inference",
  drillEverything: "Everything",
  drillPoolSize: "{n} in this set",
  drillWhichFact: "What is it?",
  drillWhichEntry: "Which one: {fact}?",
  drillRight: "✓ Correct.",
  drillWrong: "✗ Not quite — it is {answer}.",
  drillNext: "Next card →",
  drillStart: "Start the drill →",
  drillStartBody: "Pick a set above, then start. Summaries, probability rules, distributions and inference tools with their key facts in both directions, four options a card — and the memory hook revealed with every answer.",
  drillFoot:
    "Anything you miss joins the review deck and comes back on the spaced-repetition schedule, like a missed quiz question.",
  colName: "Name",
  colEsel: "Memory hook",
  /* footer */
  footer: "Sigma Academy — an interactive path from a dot plot to a posterior, with every simulation drawn from a seeded generator you can replay and every simplification stated. All data sets are invented unless you collected them. Progress is saved locally in your browser.",
};

const DE: Record<keyof typeof EN, string> = {
  complete: "{done} / {total} abgeschlossen",
  lessonsWord: "Lektionen",
  refLink: "📐 Formeln",
  searchTitle: "Alle Lektionen durchsuchen",
  heroTitlePre: "Lerne Statistik,",
  heroTitleZap: "indem du den Versuch selbst machst",
  heroLead: "Ein praxisnaher Kurs zu Statistik und Wahrscheinlichkeit: wie man Daten ehrlich beschreibt, wie sich der Zufall verhält, was eine Stichprobe über das Ganze sagen kann und wie man Belege abwägt. Jede Lektion verbindet lesbare Theorie mit einer Simulation, die du selbst laufen lässt: Wirf zehntausend Münzen, zieh an einem Punkt und sieh, wie der Mittelwert hinterherläuft und der Median stehen bleibt, zeichne hundert Konfidenzintervalle und zähle, wie viele danebenliegen, mische Etiketten und baue so eine Nullverteilung. Die Labore ziehen echte Zufallsstichproben aus einem Generator, dessen Läufe sich wiederholen lassen; nichts ist eine vorgefertigte Animation, und jeder Datensatz ist erfunden und so gekennzeichnet.",
  statLessons: "Lektionen",
  statUnits: "Einheiten",
  statBuilds: "Praxisprojekte",
  statRefs: "Einträge in der Formelsammlung",
  statCompleted: "abgeschlossen",
  startLearning: "Jetzt loslegen →",
  continueLearning: "Weiter →",
  reviewDeck: "🃏 Wiederholung",
  reviewDue: "({n} fällig)",
  certificate: "🎓 Zertifikat",
  refButton: "📐 Die Formelsammlung",
  unitWord: "EINHEIT",
  specIntro: "Parallele Zweige — in beliebiger Reihenfolge.",
  capstoneHead: "🎯 Am Ende stehen Daten, die du selbst erhebst",
  capstoneBody: "Der Grundkurs endet am Küchentisch: 200 echte Würfe mit zwei Würfeln, in Blöcken zu 20 als Strichliste geführt, die laufenden Anteile neben die Theorie gestellt und ein schriftlicher Bericht, was das Gesetz der großen Zahlen getan hat und was nicht. Der Aufbaukurs endet mit einer kleinen eigenen Untersuchung: eine Frage zu deiner Umgebung, Messgröße und Stichprobe vor dem Erheben festgelegt, mindestens 30 Beobachtungen, ein Diagramm, ein Lagemaß, ein Streuungsmaß, ein 95-%-Intervall und eine klare Aussage, was die Daten nicht verraten.",
  progressSaved: "Der Fortschritt wird in diesem Browser gespeichert.",
  resetProgress: "Fortschritt zurücksetzen",
  resetConfirm: "Wirklich den gesamten Fortschritt löschen?",
  doneBadge: "✓ fertig",
  tierCore: "Grundkurs",
  tierCoreTag: "Daten und Zufall — Diagramme, Lage und Streuung, ehrliche und unehrliche Grafiken, Wahrscheinlichkeit, bedingte Wahrscheinlichkeit und Erwartungswert, Normalverteilung, Stichproben und der Zentrale Grenzwertsatz, Korrelation und Regression, am Ende 200 Würfe am eigenen Tisch.",
  tierAdvanced: "Aufbaukurs",
  tierAdvancedTag: "Schließende Statistik — Konfidenzintervalle, Hypothesentests und was ein p-Wert nicht ist, Teststärke und p-Hacking, Gruppenvergleiche, Kreuztabellen, Experimente und Kausalität, Bayes'sches Lernen und Zahlen in den Nachrichten, am Ende eine kleine eigene Untersuchung.",
  badgeAdvanced: "AUFBAU",
  badgeExpert: "EXPERTE",
  badgeMaster: "MEISTER",
  badgeSpecialization: "SPEZIALISIERUNG",
  allLessons: "← Alle Lektionen",
  lessonWord: "LEKTION",
  lessonPosition: "Lektion {i} von {n} in dieser Einheit",
  buildsOn: "Aufbauend auf:",
  seeAlso: "Dieselbe Idee, anderer Kurs:",
  labWord: "Labor",
  previous: "← Zurück",
  next: "Weiter →",
  courseComplete: "Kurs abgeschlossen",
  branchComplete: "Zweig abgeschlossen",
  backToOverview: "Zurück zur Übersicht",
  chooseNextSpec: "Wähle deinen nächsten Zweig",
  notTranslated:
    "🇩🇪 Der volle Text dieser Lektion ist noch nicht übersetzt — die Theorie unten ist auf Englisch. Titel, Quiz und Oberfläche sind bereits lokalisiert.",
  lessonNotFound: "Lektion nicht gefunden",
  lessonNotFoundBody: "Diese Lektion existiert (noch) nicht.",
  backToCurriculum: "Zurück zum Lehrplan",
  quizHead: "Teste dein Verständnis",
  quizPassedBanner: "✓ Bereits bestanden mit {score} / {total}. Du kannst jederzeit wiederholen.",
  quizCheck: "Antworten prüfen",
  quizAnswerAll: "Beantworte alle Fragen…",
  quizTryAgain: "Nochmal versuchen",
  quizPassed: "Bestanden — {score} / {total} richtig. Lektion abgeschlossen! 🎉",
  quizFailed: "{score} / {total} richtig. Du brauchst {need} zum Bestehen — wiederhole die Theorie und versuch es nochmal.",
  quizCorrect: "✓ Richtig. ",
  quizWrongIs: "✗ Die Antwort ist „{answer}“. ",
  probHead: "Rechne von Hand — {solved} / {total}",
  probIntro: "Kein Multiple-Choice: Berechne den Wert und tippe ihn ein. Tausendertrennzeichen, Dezimalkomma und Suffixe wie 4.6k oder 2.5e9 werden verstanden; Antworten innerhalb von ±{tol}\u00a0% zählen.",
  probPlaceholder: "Antwort in {unit}",
  probPlaceholderNoUnit: "Antwort",
  probCheck: "Prüfen",
  probHint: "Tipp",
  probHideHint: "Tipp ausblenden",
  probWrong: "✗ Nicht ganz — prüfe deinen Rechenweg und versuch es nochmal.",
  probReveal: "✗ Nicht ganz — die Antwort ist {answer}. {explain}",
  checklistHead: "Projekt-Checkliste — {done} / {total}",
  checklistDoneHead: "🎉 Projekt komplett! Die Daten gehören dir.",
  checklistDoneBody: "Von einer Seite Theorie zu Zahlen, die du von Hand erhoben hast — diese Aufgabe ist geschafft. Heb die Strichliste auf: Daten mit aufgeschriebener Methode sind echte Daten, und der Abstand zwischen der Vorhersage der Theorie und deiner Zählung ist die spannendste Zeile auf dem Blatt.",
  syncHead: "Fortschritt & Backup",
  syncBrowserOnly: "nur dieser Browser",
  syncSyncing: "synchronisiere…",
  syncSynced: "synchronisiert ✓",
  syncError: "Sync-Fehler — arbeite offline",
  syncCodeLabel: "Sync-Code",
  syncCopy: "Kopieren",
  syncQr: "QR-Code",
  syncQrHide: "QR ausblenden",
  syncQrHint: "Mit einem anderen Gerät scannen: Der Kurs öffnet sich und verbindet sich automatisch.",
  syncUnlink: "Gerät trennen",
  syncAcross: "Geräteübergreifend synchronisieren",
  syncEnable: "Sync aktivieren",
  syncEnterCode: "…oder Code von einem anderen Gerät eingeben",
  syncLink: "Verbinden",
  syncBackupFile: "Backup-Datei",
  syncExport: "⬇ Exportieren",
  syncImport: "⬆ Importieren",
  syncEnabled: "Sync ist aktiv. Dein Code steht unten — gib ihn auf jedem anderen Gerät ein, um es zu verbinden.",
  syncFailed: "Sync-Server nicht erreichbar. Der Fortschritt bleibt sicher in diesem Browser.",
  syncLinked: "Verbunden! Der Fortschritt beider Geräte wurde zusammengeführt.",
  syncLinkFailed: "Verbinden fehlgeschlagen.",
  syncImported: "Backup importiert — mit dem vorhandenen Stand zusammengeführt.",
  syncBadFile: "Diese Datei ist kein Sigma-Academy-Fortschritts-Backup.",
  syncCopied: "Code in die Zwischenablage kopiert.",
  syncCopyFailed: "Automatisches Kopieren fehlgeschlagen — markiere den Code und kopiere ihn von Hand.",
  syncFootnote:
    "Der Fortschritt lebt in diesem Browser; Sync hält eine Server-Kopie, die nur über deinen Code erreichbar ist, und Exporte sind einfache Dateien, die dir gehören. Importe und Verbindungen führen immer zusammen — nichts wird überschrieben.",
  reviewTitle: "Wiederholung",
  reviewChip: "WIEDERHOLUNGSSTAPEL",
  reviewCard: "Karte {i} von {n} · aus",
  reviewEmptyHead: "Nichts zu wiederholen",
  reviewEmptyBody:
    "Verfehlst du irgendwo im Kurs eine Quizfrage, landet sie hier — nach Spaced-Repetition-Plan, bis du sie dreimal richtig beantwortet hast.",
  reviewClearedHead: "Stapel geleert 🎉",
  reviewClearedBody:
    "{right} richtig, {wrong} falsch in dieser Runde. Verfehlte kommen in 10 Minuten zurück; richtig beantwortete rücken einen Tag oder mehr nach hinten.",
  reviewBackToCourse: "Zurück zum Kurs",
  reviewBeaten: "✓ Geschafft — die Karte rückt eine Box weiter. ",
  reviewMissed: "✗ Zurück an den Anfang der Leiter. ",
  reviewNext: "Nächste Karte →",
  reviewFinish: "Runde beenden",
  certChip: "ZERTIFIKAT",
  certAwaitsHead: "Das Zertifikat wartet",
  certAwaitsBody: "Es wird freigeschaltet, wenn beide Praxisprojekte geschafft sind — 200 Würfe gezählt und mit der Theorie verglichen und eine kleine eigene Untersuchung mit Diagramm, Intervall und aufgeschriebenen Grenzen, nicht nur Quiz auf dem Bildschirm.",
  certSub: "Sigma Academy · Abschlusszertifikat",
  certTitle: "Statistik und Wahrscheinlichkeit, vom Punktdiagramm bis zur Posterior-Verteilung",
  certNamePlaceholder: "Dein Name, wie er erscheinen soll",
  certBody: "hat den Lehrplan abgeschlossen ({done} von {total} Lektionen, von Diagrammen, Lage und Streuung über Wahrscheinlichkeit, Normalverteilung, Stichproben, den Zentralen Grenzwertsatz, Korrelation und Regression bis zu Konfidenzintervallen, Hypothesentests, Teststärke, Gruppenvergleichen, Kreuztabellen, Experimenten und Bayes'schem Lernen) und beide Projekte durchgeführt:",
  certBuild1: "🎲 Zufall am Küchentisch (200 echte Würfe mit zwei Würfeln in Blöcken zu 20 gezählt, laufende Anteile und die Verteilung der Augensummen mit der Theorie verglichen)",
  certBuild2: "📋 Die eigene Untersuchung (Frage, Messgröße und Stichprobe vorab festgelegt, mindestens 30 Beobachtungen, ein Diagramm, Lage, Streuung, ein 95-%-Intervall und die Grenzen der Daten benannt)",
  certEvery: "Beides mit ehrlichen Strichlisten und aufgeschriebener Methode erledigt.",
  certCompleted: "abgeschlossen am {date} · Nachweis: die Strichliste",
  certPrint: "🖨 Drucken / als PDF speichern",
  certChangeName: "Namen ändern",
  certTypeName: "Gib oben deinen Namen ein, dann drucken.",
  examChip: "ABSCHLUSSPRÜFUNG",
  examTitle: "Abschlussprüfung",
  examLink: "📝 Abschlussprüfung",
  examLead:
    "{n} Fragen aus dem ganzen Kurs, eine nach der anderen, ohne Rückmeldung bis zum Schluss. Ab {pct}\u00a0% ist bestanden. Was du verfehlst, landet im Wiederholungsstapel.",
  examBestLine: "Bisher am besten: {score} / {total} · Versuche: {n}",
  examStart: "Prüfung starten →",
  examQuestionOf: "Frage {i} von {n}",
  examNextQ: "Festlegen →",
  examFinishBtn: "Prüfung abschließen",
  examPassed: "Bestanden — {score} / {total} ({pct}\u00a0%)",
  examFailed: "Nicht bestanden — {score} / {total} ({pct}\u00a0%). Die Hürde liegt bei {pct2}\u00a0%.",
  examPerfect: "Ein fehlerfreier Durchgang — nichts zu wiederholen.",
  examMissedHead: "Was du verfehlt hast",
  examMissedNote: "Diese {n} Fragen sind soeben in den Wiederholungsstapel gewandert.",
  examYour: "Deine Antwort: {a}",
  examCorrect: "Richtig: {a}",
  examRetake: "Noch einmal antreten →",
  examToReview: "Zum Wiederholungsstapel →",
  statsChip: "STATISTIK",
  statsLink: "📊 Statistik",
  statsTitle: "Dein Fortschritt",
  statsLead:
    "Der ganze Kurs auf einen Blick — Lektionen, Quizergebnisse, der Zustand des Wiederholungsstapels und deine Prüfungsbilanz.",
  statsOverall: "{done} von {total} Lektionen abgeschlossen",
  statsByUnit: "Nach Einheit",
  statsQuizAvg: "Ø Quiz {pct}\u00a0%",
  statsDeckHead: "Wiederholungsstapel",
  statsDeckEmpty: "Nichts im Stapel — verfehle irgendwo eine Frage, und sie landet hier.",
  statsDeckActive: "in Rotation",
  statsDeckDue: "jetzt fällig",
  statsDeckDone: "gemeistert",
  statsDeckDrill: "davon Übungskarten",
  statsExamHead: "Abschlussprüfung",
  statsExamNone: "Noch nicht versucht.",
  statsExamBest: "Bestleistung: {score} / {total} ({pct}\u00a0%)",
  statsExamAttempts: "Versuche: {n}",
  statsExamPassedBadge: "BESTANDEN",
  refChip: "FORMELSAMMLUNG",
  refTitle: "Die Formelsammlung",
  refLead: "Die Statistik kommt mit einem überschaubaren Werkzeugsatz aus: ein paar Arten, Daten zusammenzufassen, die Regeln der Wahrscheinlichkeit, eine Handvoll Verteilungen und die Werkzeuge der schließenden Statistik. Jeder Eintrag sagt, was die Sache ist, nennt die Formel in einfacher Schreibweise und wann man sie braucht, und bringt eine Eselsbrücke mit, denn „teilt man durch n oder durch n − 1?“ ist genau die Art von Wissen, die ohne Eselsbrücke verblasst. Klick eine Kachel für die Einzelheiten an oder wechsle zur Übung.",
  refGridView: "Nachschlagen",
  refListView: "Liste",
  refDrillView: "Üben",
  refSearch: "Suche: Name, Formel oder Eselsbrücke…",
  refNoHit: "Nichts passt zu „{q}“.",
  kindDescribe: "Daten beschreiben",
  kindProbability: "Wahrscheinlichkeit",
  kindDistribution: "Verteilungen",
  kindInference: "Schließende Statistik",
  refColSymbol: "Zeichen",
  refColMeaning: "Was es ist, Formel, wann man es braucht",
  drillData: "Daten & Wahrscheinlichkeit",
  drillInference: "Verteilungen & Schließen",
  drillEverything: "Alles",
  drillPoolSize: "{n} in dieser Auswahl",
  drillWhichFact: "Was ist das?",
  drillWhichEntry: "Welches ist es: {fact}?",
  drillRight: "✓ Richtig.",
  drillWrong: "✗ Nicht ganz — es ist {answer}.",
  drillNext: "Nächste Karte →",
  drillStart: "Übung starten →",
  drillStartBody: "Wähle oben eine Auswahl und leg los. Kennzahlen, Wahrscheinlichkeitsregeln, Verteilungen und Werkzeuge des Schließens mit ihren wichtigsten Tatsachen in beide Richtungen, vier Optionen pro Karte — und zu jeder Antwort die Eselsbrücke dazu.",
  drillFoot:
    "Was du verfehlst, wandert in den Wiederholungsstapel und kommt nach Spaced-Repetition-Plan zurück — wie eine verfehlte Quizfrage.",
  colName: "Name",
  colEsel: "Eselsbrücke",
  footer: "Sigma Academy — ein interaktiver Weg vom Punktdiagramm bis zur Posterior-Verteilung; jede Simulation stammt aus einem Zufallsgenerator mit Startwert, dessen Läufe sich wiederholen lassen, und jede Vereinfachung wird benannt. Alle Datensätze sind erfunden, sofern du sie nicht selbst erhoben hast. Der Fortschritt wird lokal in deinem Browser gespeichert.",
};

export type UIKey = keyof typeof EN;

const DICTS: Record<Lang, Record<UIKey, string>> = { en: EN, de: DE };

/** Fill {name} placeholders. */
export function fmt(template: string, vars: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (_, k) => (k in vars ? String(vars[k]) : `{${k}}`));
}

interface LangStore {
  lang: Lang;
  setLang(l: Lang): void;
}

const LangContext = createContext<LangStore>({ lang: "en", setLang: () => {} });

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("en");
  const loadedRef = useRef(false);

  useEffect(() => {
    if (loadedRef.current) return;
    loadedRef.current = true;
    try {
      const stored = localStorage.getItem(LANG_KEY);
      // eslint-disable-next-line react-hooks/set-state-in-effect -- one-time hydration from localStorage
      if (stored === "de" || stored === "en") setLangState(stored);
    } catch {}
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
    void import("./labStrings").then(({ setLabDictionary, LAB_DE }) =>
      setLabDictionary(lang === "de" ? LAB_DE : null)
    );
  }, [lang]);

  const setLang = useCallback((l: Lang) => {
    setLangState(l);
    try {
      localStorage.setItem(LANG_KEY, l);
    } catch {}
  }, []);

  return <LangContext.Provider value={{ lang, setLang }}>{children}</LangContext.Provider>;
}

export function useLang(): LangStore {
  return useContext(LangContext);
}

/** UI-string lookup for the current language. */
export function useT(): (key: UIKey, vars?: Record<string, string | number>) => string {
  const { lang } = useLang();
  return useCallback(
    (key: UIKey, vars?: Record<string, string | number>) => {
      const s = DICTS[lang][key] ?? EN[key];
      return vars ? fmt(s, vars) : s;
    },
    [lang]
  );
}
