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
 * Nimbus Academy's interface dictionary. Same shape as the other courses:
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
  atlasLink: "☁️ Cloud atlas",
  searchTitle: "Search all lessons",
  /* home */
  heroTitlePre: "Learn meteorology",
  heroTitleZap: "by reading the sky",
  heroLead: "A hands-on course that starts with the weather outside your window and ends with storms, forecasts and the climate of a whole planet: every lesson pairs readable theory with an interactive lab you can heat, lift, spin, push and run forward in time — then a short quiz locks it in. Halfway through, you build your own weather station and keep a fortnight's log; at the end you forecast tomorrow yourself and score your forecasts against the professionals.",
  statLessons: "lessons",
  statUnits: "units",
  statBuilds: "weeks of observing",
  statClouds: "entries in the cloud atlas",
  statCompleted: "completed",
  startLearning: "Start learning →",
  continueLearning: "Continue →",
  reviewDeck: "🃏 Review deck",
  reviewDue: "({n} due)",
  certificate: "🎓 Certificate",
  atlasButton: "☁️ The Cloud Atlas",
  unitWord: "UNIT",
  specIntro: "Parallel branches — take them in any order.",
  capstoneHead: "🎯 It ends at your own weather station",
  capstoneBody: "The core course closes with a home-made weather station: a rain gauge, a jar barometer and a wind vane, a thermometer sited in the shade, and fourteen days of twice-daily readings in which you catch the pressure falling before the weather turns. The advanced course ends with a forecast challenge: ten days of predicting tomorrow's maximum temperature and rain from your own observations, scored honestly against what happened, against \"same as today\" and against the official forecast. No special kit — a bottle, a jar, a balloon, a thermometer and a notebook do the work.",
  progressSaved: "Progress is saved in this browser.",
  resetProgress: "Reset progress",
  resetConfirm: "Really reset all progress?",
  doneBadge: "✓ done",
  /* tiers */
  tierCore: "Core Course",
  tierCoreTag: "The weather outside your window — air and sunlight, water and clouds, wind, and the highs, lows and fronts that carry it all, ending with a weather station of your own.",
  tierAdvanced: "Advanced Course",
  tierAdvancedTag: "Storms, forecasts and climate — stability, thunderstorms and hurricanes, how forecasts are made and scored, and the energy balance of a warming planet, ending with forecasts of your own.",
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
  checklistHead: "Observing checklist — {done} / {total}",
  checklistDoneHead: "🎉 Log complete! You measured the real weather.",
  checklistDoneBody: "From a page of theory to numbers you took yourself, in the open air, day after day — this task is complete. Keep the log: those readings are real observations, made the way weather observers made them for two centuries before satellites.",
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
  syncBadFile: "That file isn't a Nimbus Academy progress backup.",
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
  certAwaitsBody: "It unlocks when both hands-on tasks are done — a fortnight logged at your own weather station and ten days of your own forecasts scored, not just quizzes on a screen.",
  certSub: "Nimbus Academy · Certificate of Completion",
  certTitle: "Meteorology, from the Weather Outside to the Climate of a Planet",
  certNamePlaceholder: "Your name, as it should appear",
  certBody: "has completed the curriculum ({done} of {total} lessons, from air pressure, humidity and clouds through wind, fronts and weather maps to thunderstorms, tropical cyclones, forecast models and the physics of climate change) and proved it the only way that counts:",
  certBuild1: "🌡️ the Weather Station (rain gauge, barometer and wind vane built, fourteen days of observations logged)",
  certBuild2: "📈 the Forecast Challenge (ten days of own forecasts, scored against reality, persistence and the official forecast)",
  certEvery: "Both done with home-made instruments and honest numbers, and never out in a thunderstorm.",
  certCompleted: "completed {date} · verify: the weather log",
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
  /* cloud atlas page */
  atlasChip: "CLOUD ATLAS",
  atlasTitle: "The Cloud Atlas",
  atlasLead: "Weather is read from a short list of things you meet again and again: the ten cloud families and a few striking forms, what falls out of them, the rings and bows that sunlight paints in drops and ice, and the systems that move it all around. Each entry carries one fact worth keeping, what it tells you about the weather to come where that is real, and a memory hook — because telling a halo-making veil from a rain-bringing sheet at a glance is exactly the kind of knowledge that fades.",
  atlasGridView: "Reference",
  atlasListView: "List",
  atlasDrillView: "Drill",
  atlasSearch: "Search: name, fact or hook…",
  atlasNoHit: "Nothing matches “{q}”.",
  kindCloud: "clouds",
  kindPrecipitation: "precipitation & deposits",
  kindOptics: "sky optics",
  kindSystem: "weather systems",
  atlasColSymbol: "Mark",
  atlasColMeaning: "Worth knowing",
  drillClouds: "Clouds",
  drillWeather: "Weather & sky",
  drillEverything: "Everything",
  drillPoolSize: "{n} in this set",
  drillWhichFact: "What is it known for?",
  drillWhichEntry: "Which one: {fact}?",
  drillRight: "✓ Correct.",
  drillWrong: "✗ Not quite — it is {answer}.",
  drillNext: "Next card →",
  drillStart: "Start the drill →",
  drillStartBody: "Pick a set above, then start. Clouds, precipitation, sky optics and weather systems with their key facts in both directions, four options a card — and the memory hook revealed with every answer.",
  drillFoot:
    "Anything you miss joins the review deck and comes back on the spaced-repetition schedule, like a missed quiz question.",
  colName: "Name",
  colEsel: "Memory hook",
  /* footer */
  footer: "Nimbus Academy — an interactive path from the weather outside your window to the climate of the whole planet, with every number checked against the real atmosphere. Progress is saved locally in your browser.",
};

const DE: Record<keyof typeof EN, string> = {
  complete: "{done} / {total} abgeschlossen",
  lessonsWord: "Lektionen",
  atlasLink: "☁️ Wolkenatlas",
  searchTitle: "Alle Lektionen durchsuchen",
  heroTitlePre: "Meteorologie lernen —",
  heroTitleZap: "indem du den Himmel liest",
  heroLead: "Ein praxisnaher Kurs, der mit dem Wetter vor deinem Fenster beginnt und mit Gewittern, Vorhersagen und dem Klima eines ganzen Planeten endet: Jede Lektion verbindet lesbare Theorie mit einem interaktiven Labor zum Heizen, Anheben, Drehen, Schieben und Vorspulen — ein kurzes Quiz sichert das Gelernte. Auf halbem Weg baust du deine eigene Wetterstation und führst zwei Wochen lang Buch; am Ende sagst du das Wetter von morgen selbst vorher und misst deine Vorhersagen an denen der Profis.",
  statLessons: "Lektionen",
  statUnits: "Einheiten",
  statBuilds: "Wochen Beobachtung",
  statClouds: "Einträge im Wolkenatlas",
  statCompleted: "abgeschlossen",
  startLearning: "Jetzt loslegen →",
  continueLearning: "Weiter →",
  reviewDeck: "🃏 Wiederholung",
  reviewDue: "({n} fällig)",
  certificate: "🎓 Zertifikat",
  atlasButton: "☁️ Der Wolkenatlas",
  unitWord: "EINHEIT",
  specIntro: "Parallele Zweige — in beliebiger Reihenfolge.",
  capstoneHead: "🎯 Am Ende steht deine eigene Wetterstation",
  capstoneBody: "Der Grundkurs endet mit einer selbstgebauten Wetterstation: Regenmesser, Glasbarometer und Windfahne, ein Thermometer im Schatten und vierzehn Tage mit zwei Ablesungen täglich, in denen du den Luftdruck fallen siehst, bevor das Wetter umschlägt. Der Aufbaukurs endet mit einer Vorhersage-Challenge: zehn Tage lang Höchsttemperatur und Regen für morgen aus eigenen Beobachtungen vorhersagen und ehrlich bewerten — gegen das, was eintrat, gegen „wie heute“ und gegen die amtliche Vorhersage. Keine Spezialausrüstung — Flasche, Glas, Luftballon, Thermometer und ein Notizbuch erledigen die Arbeit.",
  progressSaved: "Der Fortschritt wird in diesem Browser gespeichert.",
  resetProgress: "Fortschritt zurücksetzen",
  resetConfirm: "Wirklich den gesamten Fortschritt löschen?",
  doneBadge: "✓ fertig",
  tierCore: "Grundkurs",
  tierCoreTag: "Das Wetter vor deinem Fenster — Luft und Sonnenlicht, Wasser und Wolken, Wind und die Hochs, Tiefs und Fronten, die alles transportieren, am Ende eine eigene Wetterstation.",
  tierAdvanced: "Aufbaukurs",
  tierAdvancedTag: "Unwetter, Vorhersagen und Klima — Stabilität, Gewitter und Hurrikane, wie Vorhersagen entstehen und bewertet werden und die Energiebilanz eines sich erwärmenden Planeten, am Ende eigene Vorhersagen.",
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
  checklistHead: "Beobachtungs-Checkliste — {done} / {total}",
  checklistDoneHead: "🎉 Protokoll komplett! Du hast das echte Wetter gemessen.",
  checklistDoneBody: "Von einer Seite Theorie zu Zahlen, die du selbst draußen genommen hast, Tag für Tag — diese Aufgabe ist geschafft. Heb das Protokoll auf: Diese Ablesungen sind echte Beobachtungen, gemacht wie bei den Wetterbeobachtern der zwei Jahrhunderte vor den Satelliten.",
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
  syncBadFile: "Diese Datei ist kein Nimbus-Academy-Fortschritts-Backup.",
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
  certAwaitsBody: "Es wird freigeschaltet, wenn beide Praxisaufgaben geschafft sind — zwei Wochen an deiner eigenen Wetterstation protokolliert und zehn Tage eigener Vorhersagen bewertet, nicht nur Quiz auf dem Bildschirm.",
  certSub: "Nimbus Academy · Abschlusszertifikat",
  certTitle: "Meteorologie, vom Wetter vor der Tür bis zum Klima eines Planeten",
  certNamePlaceholder: "Dein Name, wie er erscheinen soll",
  certBody: "hat den Lehrplan abgeschlossen ({done} von {total} Lektionen, von Luftdruck, Feuchte und Wolken über Wind, Fronten und Wetterkarten bis zu Gewittern, tropischen Wirbelstürmen, Vorhersagemodellen und der Physik des Klimawandels) und es auf die einzige Art bewiesen, die zählt:",
  certBuild1: "🌡️ die Wetterstation (Regenmesser, Barometer und Windfahne gebaut, vierzehn Tage Beobachtungen protokolliert)",
  certBuild2: "📈 die Vorhersage-Challenge (zehn Tage eigener Vorhersagen, bewertet gegen die Wirklichkeit, die Persistenz und die amtliche Vorhersage)",
  certEvery: "Beides mit selbstgebauten Instrumenten und ehrlichen Zahlen erledigt — und nie draußen im Gewitter.",
  certCompleted: "abgeschlossen am {date} · Nachweis: das Wetterprotokoll",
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
  atlasChip: "WOLKENATLAS",
  atlasTitle: "Der Wolkenatlas",
  atlasLead: "Wetter liest man an einer kurzen Liste von Dingen ab, denen man immer wieder begegnet: den zehn Wolkengattungen und einigen auffälligen Formen, dem, was aus ihnen fällt, den Ringen und Bögen, die das Sonnenlicht in Tropfen und Eis malt, und den Systemen, die alles bewegen. Jeder Eintrag trägt eine Tatsache, die sich zu merken lohnt, dazu, was er über das kommende Wetter verrät, wo das wirklich gilt, und eine Eselsbrücke — denn einen Halo-Schleier auf einen Blick von einer Regenschicht zu unterscheiden, ist genau die Sorte Wissen, die verblasst.",
  atlasGridView: "Nachschlagen",
  atlasListView: "Liste",
  atlasDrillView: "Üben",
  atlasSearch: "Suche: Name, Tatsache oder Eselsbrücke…",
  atlasNoHit: "Nichts passt zu „{q}“.",
  kindCloud: "Wolken",
  kindPrecipitation: "Niederschlag & Ablagerungen",
  kindOptics: "Himmelsoptik",
  kindSystem: "Wettersysteme",
  atlasColSymbol: "Zeichen",
  atlasColMeaning: "Wissenswert",
  drillClouds: "Wolken",
  drillWeather: "Wetter & Himmel",
  drillEverything: "Alles",
  drillPoolSize: "{n} in dieser Auswahl",
  drillWhichFact: "Wofür ist es bekannt?",
  drillWhichEntry: "Welches ist es: {fact}?",
  drillRight: "✓ Richtig.",
  drillWrong: "✗ Nicht ganz — es ist {answer}.",
  drillNext: "Nächste Karte →",
  drillStart: "Übung starten →",
  drillStartBody: "Wähle oben eine Auswahl und leg los. Wolken, Niederschläge, Himmelsoptik und Wettersysteme mit ihren wichtigsten Tatsachen in beide Richtungen, vier Optionen pro Karte — und zu jeder Antwort die Eselsbrücke dazu.",
  drillFoot:
    "Was du verfehlst, wandert in den Wiederholungsstapel und kommt nach Spaced-Repetition-Plan zurück — wie eine verfehlte Quizfrage.",
  colName: "Name",
  colEsel: "Eselsbrücke",
  footer: "Nimbus Academy — ein interaktiver Weg vom Wetter vor deinem Fenster bis zum Klima des ganzen Planeten, jede Zahl an der echten Atmosphäre geprüft. Der Fortschritt wird lokal in deinem Browser gespeichert.",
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
