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
 * Saga Academy's interface dictionary. Same shape as the other courses:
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
  toolboxLink: "🧰 Story Toolbox",
  searchTitle: "Search all lessons",
  /* home */
  heroTitlePre: "Learn to tell stories",
  heroTitleZap: "people lean into",
  heroLead:
    "A hands-on course in how stories work — and then how a novel works. Every lesson pairs readable craft theory with an interactive lab where you bend a tension curve, rewire cause and effect or move a viewpoint camera, then a short quiz locks it in. The core ends with a story you tell aloud to a real listener; the novel branch ends with your first chapter written and a plan to finish the book.",
  statLessons: "lessons",
  statUnits: "units",
  statBuilds: "stories to tell & begin",
  statDevices: "devices in the toolbox",
  statCompleted: "completed",
  startLearning: "Start learning →",
  continueLearning: "Continue →",
  reviewDeck: "🃏 Review deck",
  reviewDue: "({n} due)",
  certificate: "🎓 Certificate",
  toolboxButton: "🧰 Story Toolbox",
  unitWord: "UNIT",
  specIntro: "Parallel branches — take them in any order.",
  capstoneHead: "🎯 It ends with a story told and a novel begun",
  capstoneBody:
    "The core course closes at a real table: you write a story of about 500 words, tell it aloud to a listener in under five minutes, watch where they lean in and where they drift, and revise once. The novel branch closes at a desk: a one-sentence premise, a one-page outline, a cast sheet, a first chapter of about 2,000 words, a thirty-day drafting plan — and one honest reader's reaction.",
  progressSaved: "Progress is saved in this browser.",
  resetProgress: "Reset progress",
  resetConfirm: "Really reset all progress?",
  doneBadge: "✓ done",
  /* tiers */
  tierCore: "Storytelling",
  tierCoreTag: "How any story works — want and obstacle, cause and effect, character, tension and structure — ending with a story you tell aloud to a real listener.",
  tierAdvanced: "Novel Writing",
  tierAdvancedTag: "From a story to a book — premise, viewpoint, cast, outline, the long middle and the discipline of drafting and revising, ending with your first chapter written.",
  badgeAdvanced: "NOVEL",
  badgeExpert: "EXPERT",
  badgeMaster: "MASTER",
  badgeSpecialization: "BRANCH",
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
  probHead: "Work it out by hand — {solved} / {total}",
  probIntro:
    "No multiple choice here: work out the number and type it. 80,000, 80.000 and 80k all mean eighty thousand; answers within ±{tol}% count.",
  probPlaceholder: "answer in {unit}",
  probPlaceholderNoUnit: "answer",
  probCheck: "Check",
  probHint: "Hint",
  probHideHint: "Hide hint",
  probWrong: "✗ Not quite — check your working and try again.",
  probReveal: "✗ Not quite — the answer is {answer}. {explain}",
  /* checklist */
  checklistHead: "Your checklist — {done} / {total}",
  checklistDoneHead: "🎉 Written, shared, revised. That is the whole craft in miniature.",
  checklistDoneBody:
    "You did the thing the theory is for: put your work in front of a real person and learned from their face. Keep the draft and your notes — everything you write next starts from what this one taught you.",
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
  syncBadFile: "That file isn't a Saga Academy progress backup.",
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
  certAwaitsBody:
    "It unlocks when both capstones are done — a story told aloud to a real listener, and a novel begun on the page — not just quizzes on a screen.",
  certSub: "Saga Academy · Certificate of Completion",
  certTitle: "Storytelling & Novel Writing",
  certNamePlaceholder: "Your name, as it should appear",
  certBody:
    "has completed the curriculum ({done} of {total} lessons, from want, obstacle and causality through character, tension and structure to viewpoint, outlining, drafting and revision) and proved it the only way that counts:",
  certBuild1: "🎙 a Story Told (about 500 words, told aloud to a real listener, watched, and revised once)",
  certBuild2: "📖 a Novel Begun (premise, outline, cast, a first chapter of about 2,000 words and a thirty-day plan)",
  certEvery: "Both put in front of a real reader, and revised on what their faces said.",
  certCompleted: "completed {date} · verify: the draft, the outline and the listener's notes",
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
  /* story toolbox page */
  tbChip: "STORY TOOLBOX",
  tbTitle: "The Story Toolbox",
  tbLead:
    "Storytellers have been reaching for the same few dozen tools for three thousand years: ways to arrange time, kinds of character, engines of suspense, carriers of meaning and turns of the sentence. Each one here carries a memory hook — because recognising a red herring while you read is easy, and remembering to plant one while you write is not.",
  tbGridView: "Reference",
  tbListView: "List",
  tbDrillView: "Drill",
  tbSearch: "Search: device, use or hook…",
  tbNoHit: "Nothing matches “{q}”.",
  devKindStructure: "structure & time",
  devKindCharacter: "character",
  devKindTension: "tension & suspense",
  devKindMeaning: "meaning",
  devKindStyle: "style & voice",
  tbColGlyph: "Device",
  tbColUse: "What it does",
  drillPlot: "Plot & suspense",
  drillPage: "Character & page",
  drillEverything: "Everything",
  drillPoolSize: "{n} in this set",
  drillWhichUse: "What does this device do?",
  drillWhichDevice: "Which device {use}?",
  drillRight: "✓ Correct.",
  drillWrong: "✗ Not quite — it is {answer}.",
  drillNext: "Next card →",
  drillStart: "Start the drill →",
  drillStartBody:
    "Pick a set above, then start. Devices and what they do, in both directions, four options a card — and the memory hook revealed with every answer.",
  drillFoot:
    "Anything you miss joins the review deck and comes back on the spaced-repetition schedule, like a missed quiz question.",
  colName: "Name",
  colEsel: "Memory hook",
  /* daily practice */
  practiceLink: "✍️ Daily Practice",
  practiceButton: "✍️ Daily Practice",
  prChip: "DAILY PRACTICE",
  prTitle: "Daily Practice",
  prLead:
    "Short writing exercises made to be repeated, five to fifteen minutes each. Do one a day and writing turns into a habit. Every exercise has a pool of prompts, and today's prompt changes tomorrow.",
  prPaperNote:
    "Writing on paper or in your own editor counts just as much. The box below is only a convenience: its text stays in this browser and is never sent anywhere, not even with device sync.",
  prStreak: "Current streak",
  prLongest: "Longest streak",
  prSessions: "Sessions",
  prDay: "day",
  prDays: "days",
  prNudgeStart: "One short exercise today starts a streak.",
  prNudgeKeep: "Your {n}-day streak is waiting for today's exercise.",
  prNudgeDone: "Done for today — {n}-day streak. See you tomorrow.",
  prMissedNote: "Missed a day? The streak simply starts again — every session still counts in your total.",
  prCalendar: "The last twelve weeks",
  prCalendarAria: "{day}: {n} exercises",
  prLess: "none",
  prMore: "more",
  prSkillWarmup: "Warm-ups",
  prSkillCharacter: "Character & voice",
  prSkillStructure: "Structure & cause",
  prSkillScene: "Scene & detail",
  prSkillNovel: "The novel",
  prMinutes: "{n} min",
  prSuggested: "suggested for today",
  prDoneTodayTag: "✓ today",
  prTodaysPrompt: "Today's prompt",
  prAnother: "↻ Different prompt",
  prTimerStart: "▶ Start {n}-minute timer",
  prTimerPause: "⏸ Pause",
  prTimerResume: "▶ Resume",
  prTimerReset: "↺ Reset",
  prTimeUp: "Time's up — finish your sentence, then stop.",
  prScratch: "Scratch pad (optional, stays in this browser)",
  prWords: "{n} words",
  prDone: "✓ Done for today",
  prDoneAlready: "✓ Done today — nice work",
  prReinforces: "Reinforces",
  prPractiseThis: "✍️ Practise this:",
  prAllExercises: "All exercises",
  prExerciseCount: "{n} exercises",
  /* footer */
  footer:
    "Saga Academy — an interactive path from the smallest story that works to the first chapter of a novel, with a lab in every lesson. Progress is saved locally in your browser.",
};

const DE: Record<keyof typeof EN, string> = {
  complete: "{done} / {total} abgeschlossen",
  lessonsWord: "Lektionen",
  toolboxLink: "🧰 Erzähl-Werkzeugkasten",
  searchTitle: "Alle Lektionen durchsuchen",
  heroTitlePre: "Lerne, Geschichten zu erzählen,",
  heroTitleZap: "bei denen man sich vorbeugt",
  heroLead:
    "Ein praxisnaher Kurs darüber, wie Geschichten funktionieren — und danach, wie ein Roman funktioniert. Jede Lektion verbindet gut lesbare Handwerkstheorie mit einem interaktiven Labor, in dem du eine Spannungskurve biegst, Ursache und Wirkung neu verdrahtest oder eine Erzählkamera verschiebst; ein kurzes Quiz sichert das Gelernte. Der Grundkurs endet mit einer Geschichte, die du einem echten Menschen laut erzählst; der Roman-Zweig mit deinem ersten Kapitel auf dem Papier und einem Plan, das Buch fertigzuschreiben.",
  statLessons: "Lektionen",
  statUnits: "Einheiten",
  statBuilds: "Geschichten zum Erzählen & Beginnen",
  statDevices: "Werkzeuge im Kasten",
  statCompleted: "abgeschlossen",
  startLearning: "Jetzt loslegen →",
  continueLearning: "Weiter →",
  reviewDeck: "🃏 Wiederholung",
  reviewDue: "({n} fällig)",
  certificate: "🎓 Zertifikat",
  toolboxButton: "🧰 Erzähl-Werkzeugkasten",
  unitWord: "EINHEIT",
  specIntro: "Parallele Zweige — in beliebiger Reihenfolge.",
  capstoneHead: "🎯 Am Ende steht eine erzählte Geschichte und ein begonnener Roman",
  capstoneBody:
    "Der Grundkurs endet an einem echten Tisch: Du schreibst eine Geschichte von etwa 500 Wörtern, erzählst sie in unter fünf Minuten einem Zuhörer, beobachtest, wo er sich vorbeugt und wo er abdriftet, und überarbeitest einmal. Der Roman-Zweig endet am Schreibtisch: eine Prämisse in einem Satz, ein einseitiger Plot-Entwurf, ein Figurenblatt, ein erstes Kapitel von etwa 2.000 Wörtern, ein Dreißig-Tage-Schreibplan — und die ehrliche Reaktion eines Lesers.",
  progressSaved: "Der Fortschritt wird in diesem Browser gespeichert.",
  resetProgress: "Fortschritt zurücksetzen",
  resetConfirm: "Wirklich den gesamten Fortschritt löschen?",
  doneBadge: "✓ fertig",
  tierCore: "Erzählen",
  tierCoreTag: "Wie jede Geschichte funktioniert — Wunsch und Hindernis, Ursache und Wirkung, Figur, Spannung und Aufbau — und am Ende eine Geschichte, die du einem echten Menschen laut erzählst.",
  tierAdvanced: "Romanschreiben",
  tierAdvancedTag: "Von der Geschichte zum Buch — Prämisse, Perspektive, Figurenensemble, Plot-Entwurf, die lange Mitte und die Disziplin des Schreibens und Überarbeitens, bis dein erstes Kapitel steht.",
  badgeAdvanced: "ROMAN",
  badgeExpert: "EXPERTE",
  badgeMaster: "MEISTER",
  badgeSpecialization: "ZWEIG",
  allLessons: "← Alle Lektionen",
  lessonWord: "LEKTION",
  lessonPosition: "Lektion {i} von {n} in dieser Einheit",
  buildsOn: "Baut auf:",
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
  quizFailed: "{score} / {total} richtig. Du brauchst {need} zum Bestehen — lies die Theorie noch einmal und versuch es erneut.",
  quizCorrect: "✓ Richtig. ",
  quizWrongIs: "✗ Die Antwort ist „{answer}“. ",
  probHead: "Rechne selbst — {solved} / {total}",
  probIntro:
    "Kein Multiple-Choice: Rechne die Zahl aus und tippe sie ein. 80.000, 80,000 und 80k bedeuten alle achtzigtausend; Antworten innerhalb von ±{tol}% zählen.",
  probPlaceholder: "Antwort in {unit}",
  probPlaceholderNoUnit: "Antwort",
  probCheck: "Prüfen",
  probHint: "Tipp",
  probHideHint: "Tipp ausblenden",
  probWrong: "✗ Nicht ganz — prüfe deinen Rechenweg und versuch es nochmal.",
  probReveal: "✗ Nicht ganz — die Antwort ist {answer}. {explain}",
  checklistHead: "Deine Checkliste — {done} / {total}",
  checklistDoneHead: "🎉 Geschrieben, geteilt, überarbeitet. Das ist das ganze Handwerk im Kleinen.",
  checklistDoneBody:
    "Du hast getan, wofür die Theorie da ist: deine Arbeit vor einen echten Menschen gestellt und aus seinem Gesicht gelernt. Heb den Entwurf und deine Notizen auf — alles, was du als Nächstes schreibst, beginnt bei dem, was dieses Projekt dir beigebracht hat.",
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
  syncAcross: "Über Geräte synchronisieren",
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
  syncBadFile: "Diese Datei ist kein Saga-Academy-Fortschritts-Backup.",
  syncCopied: "Code in die Zwischenablage kopiert.",
  syncCopyFailed: "Automatisches Kopieren fehlgeschlagen — markiere den Code und kopiere ihn von Hand.",
  syncFootnote:
    "Der Fortschritt lebt in diesem Browser; Sync hält eine Server-Kopie, die nur über deinen Code erreichbar ist, und Exporte sind einfache Dateien, die dir gehören. Importe und Verbindungen führen immer zusammen — nichts wird überschrieben.",
  reviewTitle: "Wiederholung",
  reviewChip: "WIEDERHOLUNGSSTAPEL",
  reviewCard: "Karte {i} von {n} · aus",
  reviewEmptyHead: "Nichts zu wiederholen",
  reviewEmptyBody:
    "Verfehlst du irgendwo im Kurs eine Quizfrage, landet sie hier — nach Spaced-Repetition-Plan, bis du sie dreimal geschlagen hast.",
  reviewClearedHead: "Stapel geleert 🎉",
  reviewClearedBody:
    "{right} richtig, {wrong} falsch in dieser Runde. Verfehlte kommen in 10 Minuten zurück; geschlagene rücken einen Tag oder mehr nach hinten.",
  reviewBackToCourse: "Zurück zum Kurs",
  reviewBeaten: "✓ Geschlagen — die Karte rückt eine Box weiter. ",
  reviewMissed: "✗ Zurück an den Anfang der Leiter. ",
  reviewNext: "Nächste Karte →",
  reviewFinish: "Runde beenden",
  certChip: "ZERTIFIKAT",
  certAwaitsHead: "Das Zertifikat wartet",
  certAwaitsBody:
    "Es wird freigeschaltet, wenn beide Abschlussprojekte geschafft sind — eine Geschichte, einem echten Zuhörer laut erzählt, und ein Roman, auf dem Papier begonnen — nicht nur Quiz auf dem Bildschirm.",
  certSub: "Saga Academy · Abschlusszertifikat",
  certTitle: "Erzählen & Romanschreiben",
  certNamePlaceholder: "Dein Name, wie er erscheinen soll",
  certBody:
    "hat den Lehrplan abgeschlossen ({done} von {total} Lektionen, von Wunsch, Hindernis und Kausalität über Figur, Spannung und Aufbau bis zu Perspektive, Plot-Entwurf, Rohfassung und Überarbeitung) und es auf die einzige Art bewiesen, die zählt:",
  certBuild1: "🎙 eine erzählte Geschichte (rund 500 Wörter, einem echten Zuhörer laut erzählt, beobachtet und einmal überarbeitet)",
  certBuild2: "📖 ein begonnener Roman (Prämisse, Plot-Entwurf, Figurenblatt, ein erstes Kapitel von rund 2.000 Wörtern und ein Dreißig-Tage-Plan)",
  certEvery: "Beides einem echten Leser vorgelegt und nach dem überarbeitet, was sein Gesicht verriet.",
  certCompleted: "abgeschlossen am {date} · Nachweis: der Entwurf, der Plot-Entwurf und die Notizen zum Zuhörer",
  certPrint: "🖨 Drucken / als PDF speichern",
  certChangeName: "Namen ändern",
  certTypeName: "Gib oben deinen Namen ein, dann drucken.",
  examChip: "ABSCHLUSSPRÜFUNG",
  examTitle: "Abschlussprüfung",
  examLink: "📝 Abschlussprüfung",
  examLead:
    "{n} Fragen aus dem ganzen Kurs, eine nach der anderen, ohne Rückmeldung bis zum Schluss. {pct}% bestehen. Was du verfehlst, landet im Wiederholungsstapel.",
  examBestLine: "Bisher am besten: {score} / {total} · Versuche: {n}",
  examStart: "Prüfung starten →",
  examQuestionOf: "Frage {i} von {n}",
  examNextQ: "Festlegen →",
  examFinishBtn: "Prüfung abschließen",
  examPassed: "Bestanden — {score} / {total} ({pct}%)",
  examFailed: "Nicht bestanden — {score} / {total} ({pct}%). Die Hürde liegt bei {pct2}%.",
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
  statsQuizAvg: "Ø Quiz {pct}%",
  statsDeckHead: "Wiederholungsstapel",
  statsDeckEmpty: "Nichts im Stapel — verfehle irgendwo eine Frage, und sie landet hier.",
  statsDeckActive: "in Rotation",
  statsDeckDue: "jetzt fällig",
  statsDeckDone: "gemeistert",
  statsDeckDrill: "davon Übungskarten",
  statsExamHead: "Abschlussprüfung",
  statsExamNone: "Noch nicht versucht.",
  statsExamBest: "Bestleistung: {score} / {total} ({pct}%)",
  statsExamAttempts: "Versuche: {n}",
  statsExamPassedBadge: "BESTANDEN",
  tbChip: "ERZÄHL-WERKZEUGKASTEN",
  tbTitle: "Der Erzähl-Werkzeugkasten",
  tbLead:
    "Seit dreitausend Jahren greifen Erzähler zu denselben paar Dutzend Werkzeugen: Arten, die Zeit zu ordnen, Sorten von Figuren, Motoren der Spannung, Träger von Bedeutung und Wendungen des Satzes. Jedes trägt hier eine Eselsbrücke — denn eine falsche Fährte beim Lesen zu erkennen ist leicht, beim Schreiben daran zu denken, eine zu legen, nicht.",
  tbGridView: "Nachschlagen",
  tbListView: "Liste",
  tbDrillView: "Üben",
  tbSearch: "Suche: Werkzeug, Wirkung oder Eselsbrücke…",
  tbNoHit: "Nichts passt zu „{q}“.",
  devKindStructure: "Aufbau & Zeit",
  devKindCharacter: "Figuren",
  devKindTension: "Spannung",
  devKindMeaning: "Bedeutung",
  devKindStyle: "Stil & Stimme",
  tbColGlyph: "Werkzeug",
  tbColUse: "Was es bewirkt",
  drillPlot: "Plot & Spannung",
  drillPage: "Figur & Seite",
  drillEverything: "Alles",
  drillPoolSize: "{n} in dieser Auswahl",
  drillWhichUse: "Was bewirkt dieses Werkzeug?",
  drillWhichDevice: "Welches Werkzeug {use}?",
  drillRight: "✓ Richtig.",
  drillWrong: "✗ Nicht ganz — es ist {answer}.",
  drillNext: "Nächste Karte →",
  drillStart: "Übung starten →",
  drillStartBody:
    "Wähle oben eine Auswahl und leg los. Werkzeuge und ihre Wirkung in beide Richtungen, vier Optionen pro Karte — und zu jeder Antwort die Eselsbrücke dazu.",
  drillFoot:
    "Was du verfehlst, wandert in den Wiederholungsstapel und kommt nach Spaced-Repetition-Plan zurück — wie eine verfehlte Quizfrage.",
  colName: "Name",
  colEsel: "Eselsbrücke",
  practiceLink: "✍️ Tägliche Übung",
  practiceButton: "✍️ Tägliche Übung",
  prChip: "TÄGLICHE ÜBUNG",
  prTitle: "Tägliche Übung",
  prLead:
    "Kurze Schreibübungen zum Wiederholen, je fünf bis fünfzehn Minuten. Mach jeden Tag eine, und Schreiben wird zur Gewohnheit. Jede Übung hat einen Vorrat an Impulsen, und der heutige Impuls wechselt morgen.",
  prPaperNote:
    "Auf Papier oder im eigenen Editor zu schreiben zählt genauso. Das Feld unten ist nur eine Hilfe: Sein Text bleibt in diesem Browser und wird nirgendwohin geschickt, auch nicht beim Geräte-Sync.",
  prStreak: "Aktuelle Serie",
  prLongest: "Längste Serie",
  prSessions: "Einheiten",
  prDay: "Tag",
  prDays: "Tage",
  prNudgeStart: "Eine kurze Übung heute startet eine Serie.",
  prNudgeKeep: "Deine Serie ({d}) wartet auf die heutige Übung.",
  prNudgeDone: "Für heute erledigt — Serie: {d}. Bis morgen.",
  prMissedNote: "Einen Tag verpasst? Die Serie beginnt einfach neu — jede Einheit zählt trotzdem in deiner Summe.",
  prCalendar: "Die letzten zwölf Wochen",
  prCalendarAria: "{day}: {n} Übungen",
  prLess: "keine",
  prMore: "mehr",
  prSkillWarmup: "Aufwärmen",
  prSkillCharacter: "Figur & Stimme",
  prSkillStructure: "Aufbau & Ursache",
  prSkillScene: "Szene & Detail",
  prSkillNovel: "Der Roman",
  prMinutes: "{n} Min.",
  prSuggested: "Vorschlag für heute",
  prDoneTodayTag: "✓ heute",
  prTodaysPrompt: "Impuls des Tages",
  prAnother: "↻ Anderer Impuls",
  prTimerStart: "▶ {n}-Minuten-Timer starten",
  prTimerPause: "⏸ Pause",
  prTimerResume: "▶ Weiter",
  prTimerReset: "↺ Zurücksetzen",
  prTimeUp: "Die Zeit ist um — schreib den Satz zu Ende, dann hör auf.",
  prScratch: "Notizfeld (optional, bleibt in diesem Browser)",
  prWords: "{n} Wörter",
  prDone: "✓ Für heute erledigt",
  prDoneAlready: "✓ Heute erledigt — gut gemacht",
  prReinforces: "Vertieft",
  prPractiseThis: "✍️ Dazu üben:",
  prAllExercises: "Alle Übungen",
  prExerciseCount: "{n} Übungen",
  footer:
    "Saga Academy — ein interaktiver Weg von der kleinsten Geschichte, die funktioniert, bis zum ersten Kapitel eines Romans, mit einem Labor in jeder Lektion. Der Fortschritt wird lokal in deinem Browser gespeichert.",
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
