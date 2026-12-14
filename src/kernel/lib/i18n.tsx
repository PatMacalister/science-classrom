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
 * Kernel Academy's interface dictionary. Same shape as the other courses:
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
  toolLink: "🧰 Toolbox",
  searchTitle: "Search all lessons",
  /* home */
  heroTitlePre: "Learn how computers work",
  heroTitleZap: "by stepping through them",
  heroLead: "A hands-on course in computing fundamentals: how information becomes bits, how algorithms and data structures work, how a program really runs on a machine and how networks carry data. Every lesson pairs readable theory with a lab you step through one operation at a time — toggle the bits of a byte, watch five sorting algorithms count their comparisons, run a program on a tiny machine with visible memory, send packets over a lossy link. The labs run the real algorithms; nothing is a canned animation.",
  statLessons: "lessons",
  statUnits: "units",
  statBuilds: "hands-on projects",
  statTools: "entries in the toolbox",
  statCompleted: "completed",
  startLearning: "Start learning →",
  continueLearning: "Continue →",
  reviewDeck: "🃏 Review deck",
  reviewDue: "({n} due)",
  certificate: "🎓 Certificate",
  toolButton: "🧰 The Toolbox",
  unitWord: "UNIT",
  specIntro: "Parallel branches — take them in any order.",
  capstoneHead: "🎯 It ends at the kitchen table and at the machine",
  capstoneBody: "The core course closes with a card-sort race: a shuffled deck of 8, 16 and 32 playing cards sorted by hand with three methods, every comparison counted and timed, the growth charted and set against the predictions. The advanced course closes with programs of your own for the course's tiny machine: traced on paper with a register table first, then run in the lab and compared, with one bug you hit explained.",
  progressSaved: "Progress is saved in this browser.",
  resetProgress: "Reset progress",
  resetConfirm: "Really reset all progress?",
  doneBadge: "✓ done",
  /* tiers */
  tierCore: "Core Course",
  tierCoreTag: "Information, algorithms and the machine — bits, text and compression, searching and sorting, how a program runs, the call stack and growth rates, arrays, lists and hash tables, ending with a card-sort race at your own table.",
  tierAdvanced: "Advanced Course",
  tierAdvancedTag: "Structures, networks and limits — trees, graph search and dynamic programming, packets, the web and cryptography, concurrency and what computers cannot do quickly or at all, ending with your own program for the tiny machine.",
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
  checklistDoneHead: "🎉 Project complete! You did the counting yourself.",
  checklistDoneBody: "From a page of theory to numbers you produced by hand — this task is complete. Keep the notes: a tally with the method written down is real data, and the gap between what you predicted and what you measured is the most interesting line on the page.",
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
  syncBadFile: "That file isn't a Kernel Academy progress backup.",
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
  certAwaitsBody: "It unlocks when both hands-on projects are done — a deck of cards sorted and counted by hand, and a program of your own traced on paper and run on the tiny machine, not just quizzes on a screen.",
  certSub: "Kernel Academy · Certificate of Completion",
  certTitle: "Computing Fundamentals, from a Single Bit to the Limits of Computation",
  certNamePlaceholder: "Your name, as it should appear",
  certBody: "has completed the curriculum ({done} of {total} lessons, from bits, text and compression through searching, sorting, the machine, the call stack and growth rates to trees, graph search, dynamic programming, networks, cryptography, concurrency and the limits of computing) and carried out both projects:",
  certBuild1: "🃏 the Card-Sort Race (8, 16 and 32 cards sorted by hand with three methods, comparisons counted and timed, growth charted against the predictions)",
  certBuild2: "💾 the Machine Program (programs for the tiny machine traced on paper with a register table, then run and compared, with one bug explained)",
  certEvery: "Both done with honest counts and a written method.",
  certCompleted: "completed {date} · verify: the notebook",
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
  /* toolbox page */
  toolChip: "TOOLBOX",
  toolTitle: "The Toolbox",
  toolLead: "Computing runs on a compact kit: a few ways of arranging data, a handful of classic algorithms, the parts of a machine and the pieces of a network. Each entry says what the thing is and what it costs, in big-O notation where that applies, and carries a memory hook, because “which one is first in, first out?” is exactly the kind of fact that fades without one. Click a tile for the details, or switch to the drill.",
  toolGridView: "Reference",
  toolListView: "List",
  toolDrillView: "Drill",
  toolSearch: "Search: name, fact or hook…",
  toolNoHit: "Nothing matches “{q}”.",
  kindStructure: "data structures",
  kindAlgorithm: "algorithms",
  kindMachine: "the machine",
  kindNetwork: "networks & secrets",
  toolColSymbol: "Mark",
  toolColMeaning: "What it is and what it costs",
  drillCode: "Data & algorithms",
  drillSystems: "Machine & networks",
  drillEverything: "Everything",
  drillPoolSize: "{n} in this set",
  drillWhichFact: "What is it?",
  drillWhichEntry: "Which one: {fact}?",
  drillRight: "✓ Correct.",
  drillWrong: "✗ Not quite — it is {answer}.",
  drillNext: "Next card →",
  drillStart: "Start the drill →",
  drillStartBody: "Pick a set above, then start. Data structures, algorithms, machine parts and network terms with their key facts in both directions, four options a card — and the memory hook revealed with every answer.",
  drillFoot:
    "Anything you miss joins the review deck and comes back on the spaced-repetition schedule, like a missed quiz question.",
  colName: "Name",
  colEsel: "Memory hook",
  /* footer */
  footer: "Kernel Academy — an interactive path from a single bit to the limits of computation, with every algorithm run for real and every simplification stated. Progress is saved locally in your browser.",
};

const DE: Record<keyof typeof EN, string> = {
  complete: "{done} / {total} abgeschlossen",
  lessonsWord: "Lektionen",
  toolLink: "🧰 Werkzeugkasten",
  searchTitle: "Alle Lektionen durchsuchen",
  heroTitlePre: "Lerne, wie Computer arbeiten,",
  heroTitleZap: "Schritt für Schritt",
  heroLead: "Ein praxisnaher Kurs zu den Grundlagen der Informatik: wie aus Information Bits werden, wie Algorithmen und Datenstrukturen funktionieren, wie ein Programm tatsächlich auf einer Maschine läuft und wie Netze Daten transportieren. Jede Lektion verbindet lesbare Theorie mit einem Labor, das du Operation für Operation durchgehst — schalte die Bits eines Bytes um, sieh fünf Sortierverfahren beim Zählen ihrer Vergleiche zu, lass ein Programm auf einer kleinen Maschine mit sichtbarem Speicher laufen, schicke Pakete über eine verlustbehaftete Leitung. In den Laboren laufen die echten Algorithmen; nichts ist eine vorgefertigte Animation.",
  statLessons: "Lektionen",
  statUnits: "Einheiten",
  statBuilds: "Praxisprojekte",
  statTools: "Einträge im Werkzeugkasten",
  statCompleted: "abgeschlossen",
  startLearning: "Jetzt loslegen →",
  continueLearning: "Weiter →",
  reviewDeck: "🃏 Wiederholung",
  reviewDue: "({n} fällig)",
  certificate: "🎓 Zertifikat",
  toolButton: "🧰 Der Werkzeugkasten",
  unitWord: "EINHEIT",
  specIntro: "Parallele Zweige — in beliebiger Reihenfolge.",
  capstoneHead: "🎯 Am Ende geht es an den Küchentisch und an die Maschine",
  capstoneBody: "Der Grundkurs endet mit einem Kartensortier-Rennen: ein gemischter Stapel aus 8, 16 und 32 Spielkarten, von Hand mit drei Verfahren sortiert, jeder Vergleich gezählt und die Zeit gestoppt, das Wachstum als Diagramm gezeichnet und mit den Vorhersagen verglichen. Der Aufbaukurs endet mit eigenen Programmen für die kleine Maschine des Kurses: erst auf Papier mit einer Registertabelle durchgespielt, dann im Labor ausgeführt und verglichen, dazu ein Fehler, auf den du gestoßen bist, erklärt.",
  progressSaved: "Der Fortschritt wird in diesem Browser gespeichert.",
  resetProgress: "Fortschritt zurücksetzen",
  resetConfirm: "Wirklich den gesamten Fortschritt löschen?",
  doneBadge: "✓ fertig",
  tierCore: "Grundkurs",
  tierCoreTag: "Information, Algorithmen und die Maschine — Bits, Text und Kompression, Suchen und Sortieren, wie ein Programm läuft, der Aufrufstapel und Wachstumsraten, Arrays, Listen und Hashtabellen, am Ende ein Kartensortier-Rennen am eigenen Tisch.",
  tierAdvanced: "Aufbaukurs",
  tierAdvancedTag: "Strukturen, Netze und Grenzen — Bäume, Suche in Graphen und dynamische Programmierung, Pakete, das Web und Kryptografie, Nebenläufigkeit und was Computer nicht schnell oder gar nicht können, am Ende ein eigenes Programm für die kleine Maschine.",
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
  checklistDoneHead: "🎉 Projekt komplett! Du hast selbst gezählt.",
  checklistDoneBody: "Von einer Seite Theorie zu Zahlen, die du von Hand erzeugt hast — diese Aufgabe ist geschafft. Heb die Notizen auf: Eine Strichliste mit aufgeschriebener Methode sind echte Daten, und der Abstand zwischen Vorhersage und Messung ist die spannendste Zeile auf dem Blatt.",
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
  syncBadFile: "Diese Datei ist kein Kernel-Academy-Fortschritts-Backup.",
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
  certAwaitsBody: "Es wird freigeschaltet, wenn beide Praxisprojekte geschafft sind — ein Kartenstapel von Hand sortiert und ausgezählt und ein eigenes Programm auf Papier durchgespielt und auf der kleinen Maschine ausgeführt, nicht nur Quiz auf dem Bildschirm.",
  certSub: "Kernel Academy · Abschlusszertifikat",
  certTitle: "Grundlagen der Informatik, vom einzelnen Bit bis zu den Grenzen des Berechenbaren",
  certNamePlaceholder: "Dein Name, wie er erscheinen soll",
  certBody: "hat den Lehrplan abgeschlossen ({done} von {total} Lektionen, von Bits, Text und Kompression über Suchen, Sortieren, die Maschine, den Aufrufstapel und Wachstumsraten bis zu Bäumen, Suche in Graphen, dynamischer Programmierung, Netzen, Kryptografie, Nebenläufigkeit und den Grenzen des Berechenbaren) und beide Projekte durchgeführt:",
  certBuild1: "🃏 das Kartensortier-Rennen (8, 16 und 32 Karten von Hand mit drei Verfahren sortiert, Vergleiche gezählt und Zeit gestoppt, das Wachstum gegen die Vorhersagen aufgetragen)",
  certBuild2: "💾 das Maschinenprogramm (Programme für die kleine Maschine auf Papier mit einer Registertabelle durchgespielt, dann ausgeführt und verglichen, dazu ein Fehler erklärt)",
  certEvery: "Beides mit ehrlichen Zählungen und aufgeschriebener Methode erledigt.",
  certCompleted: "abgeschlossen am {date} · Nachweis: das Notizbuch",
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
  toolChip: "WERKZEUGKASTEN",
  toolTitle: "Der Werkzeugkasten",
  toolLead: "Die Informatik kommt mit einem überschaubaren Werkzeugsatz aus: ein paar Arten, Daten anzuordnen, eine Handvoll klassischer Algorithmen, die Teile einer Maschine und die Bausteine eines Netzes. Jeder Eintrag sagt, was die Sache ist und was sie kostet, in O-Notation, wo das passt, und bringt eine Eselsbrücke mit, denn „welche war noch mal zuerst hinein, zuerst heraus?“ ist genau die Art von Wissen, die ohne Eselsbrücke verblasst. Klick eine Kachel für die Einzelheiten an oder wechsle zur Übung.",
  toolGridView: "Nachschlagen",
  toolListView: "Liste",
  toolDrillView: "Üben",
  toolSearch: "Suche: Name, Tatsache oder Eselsbrücke…",
  toolNoHit: "Nichts passt zu „{q}“.",
  kindStructure: "Datenstrukturen",
  kindAlgorithm: "Algorithmen",
  kindMachine: "Die Maschine",
  kindNetwork: "Netze & Geheimnisse",
  toolColSymbol: "Zeichen",
  toolColMeaning: "Was es ist und was es kostet",
  drillCode: "Daten & Algorithmen",
  drillSystems: "Maschine & Netze",
  drillEverything: "Alles",
  drillPoolSize: "{n} in dieser Auswahl",
  drillWhichFact: "Was ist das?",
  drillWhichEntry: "Welches ist es: {fact}?",
  drillRight: "✓ Richtig.",
  drillWrong: "✗ Nicht ganz — es ist {answer}.",
  drillNext: "Nächste Karte →",
  drillStart: "Übung starten →",
  drillStartBody: "Wähle oben eine Auswahl und leg los. Datenstrukturen, Algorithmen, Maschinenteile und Netzbegriffe mit ihren wichtigsten Tatsachen in beide Richtungen, vier Optionen pro Karte — und zu jeder Antwort die Eselsbrücke dazu.",
  drillFoot:
    "Was du verfehlst, wandert in den Wiederholungsstapel und kommt nach Spaced-Repetition-Plan zurück — wie eine verfehlte Quizfrage.",
  colName: "Name",
  colEsel: "Eselsbrücke",
  footer: "Kernel Academy — ein interaktiver Weg vom einzelnen Bit bis zu den Grenzen des Berechenbaren; jeder Algorithmus läuft wirklich, und jede Vereinfachung wird benannt. Der Fortschritt wird lokal in deinem Browser gespeichert.",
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
