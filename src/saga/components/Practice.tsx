"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { EXERCISES, EXERCISE_BY_ID, SKILL_ORDER, type Exercise, type SkillId } from "@/saga/lib/exercises";
import {
  PRACTICE_DRAFT_KEY,
  calendarWeeks,
  dailyExerciseIndex,
  dailyPromptIndex,
  localDay,
  practiceKey,
  readLog,
  streaks,
} from "@/saga/lib/practice";
import { getLesson, lessonNumber } from "@/saga/lib/curriculum/registry";
import { localizeLesson } from "@/saga/lib/curriculum/localize";
import { useLang, useT, type UIKey } from "@/saga/lib/i18n";
import { useProgress } from "@/shared/progress";

const SKILL_KEYS: Record<SkillId, UIKey> = {
  warmup: "prSkillWarmup",
  character: "prSkillCharacter",
  structure: "prSkillStructure",
  scene: "prSkillScene",
  novel: "prSkillNovel",
};

const WEEKS_SHOWN = 12;

function loadDrafts(): Record<string, string> {
  try {
    const raw = localStorage.getItem(PRACTICE_DRAFT_KEY);
    const parsed = raw ? JSON.parse(raw) : {};
    return parsed && typeof parsed === "object" ? (parsed as Record<string, string>) : {};
  } catch {
    return {};
  }
}

function saveDraft(id: string, text: string) {
  try {
    const all = loadDrafts();
    if (text) all[id] = text;
    else delete all[id];
    localStorage.setItem(PRACTICE_DRAFT_KEY, JSON.stringify(all));
  } catch {
    /* storage unavailable — the scratch pad just won't survive a reload */
  }
}

const countWords = (s: string) => (s.trim() ? s.trim().split(/\s+/).length : 0);

/* ------------------------------------------------------------------ */
/* Streak summary — used on the practice page and on the course home. */
/* ------------------------------------------------------------------ */

export function StreakNudge({ today, compact = false }: { today: string; compact?: boolean }) {
  const progress = useProgress();
  const t = useT();
  const s = streaks(readLog(progress.state.checks), today);
  const d = `${s.current} ${t(s.current === 1 ? "prDay" : "prDays")}`;
  const text = s.doneToday
    ? t("prNudgeDone", { n: s.current, d })
    : s.current > 0
      ? t("prNudgeKeep", { n: s.current, d })
      : t("prNudgeStart");
  return (
    <p className={`pr-nudge${s.doneToday ? " done" : ""}${compact ? " compact" : ""}`}>
      <span className="pr-flame" aria-hidden="true">
        {s.doneToday ? "🪶" : "✍️"}
      </span>{" "}
      {text}{" "}
      {compact && !s.doneToday ? <Link href="/saga/practice">{t("practiceLink")} →</Link> : null}
    </p>
  );
}

/* ------------------------------------------------------------------ */
/* The page body. Rendered only once progress is loaded (client-side), */
/* so reading the clock and localStorage here cannot cause a hydration */
/* mismatch.                                                          */
/* ------------------------------------------------------------------ */

export default function PracticeBody() {
  const progress = useProgress();
  const { lang } = useLang();
  const t = useT();
  // the learner's local day, read once when the page opens and refreshed on
  // every "done" click (a page left open past midnight rolls over then)
  const [today, setToday] = useState(() => localDay(new Date()));
  const [selected, setSelected] = useState<string>(() => {
    const fromHash = typeof window !== "undefined" ? window.location.hash.slice(1) : "";
    if (EXERCISE_BY_ID[fromHash]) return fromHash;
    return EXERCISES[dailyExerciseIndex(localDay(new Date()), EXERCISES.length)].id;
  });
  const suggested = EXERCISES[dailyExerciseIndex(today, EXERCISES.length)].id;

  const log = readLog(progress.state.checks);
  const s = streaks(log, today);
  const weeks = calendarWeeks(today, WEEKS_SHOWN);
  const doneToday = new Set(log.byDay.get(today) ?? []);
  const dayWord = (n: number) => `${n} ${t(n === 1 ? "prDay" : "prDays")}`;

  const pick = (id: string) => {
    setSelected(id);
    history.replaceState(null, "", `#${id}`);
    document.getElementById("pr-exercise")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const markDone = (id: string) => {
    const now = localDay(new Date());
    setToday(now);
    progress.setCheck(practiceKey(id, now), true);
  };

  return (
    <>
      <section className="pr-stats" aria-label={t("prTitle")}>
        <div className="pr-stat">
          <div className="pr-stat-label">{t("prStreak")}</div>
          <div className="pr-stat-val" data-testid="pr-streak">{dayWord(s.current)}</div>
        </div>
        <div className="pr-stat">
          <div className="pr-stat-label">{t("prLongest")}</div>
          <div className="pr-stat-val">{dayWord(s.longest)}</div>
        </div>
        <div className="pr-stat">
          <div className="pr-stat-label">{t("prSessions")}</div>
          <div className="pr-stat-val" data-testid="pr-sessions">{log.sessions}</div>
        </div>
        <div className="pr-cal-wrap">
          <div className="pr-stat-label">{t("prCalendar")}</div>
          <div className="pr-cal" role="img" aria-label={t("prCalendar")}>
            {weeks.map((col) => (
              <div className="pr-cal-col" key={col[0]}>
                {col.map((day) => {
                  const n = log.byDay.get(day)?.length ?? 0;
                  const future = day > today;
                  const level = future ? "future" : n === 0 ? "l0" : n === 1 ? "l1" : n === 2 ? "l2" : "l3";
                  return (
                    <span
                      key={day}
                      className={`pr-cell ${level}${day === today ? " today" : ""}`}
                      title={future ? undefined : t("prCalendarAria", { day, n })}
                    />
                  );
                })}
              </div>
            ))}
          </div>
          <div className="pr-cal-legend">
            {t("prLess")} <span className="pr-cell l0" /> <span className="pr-cell l1" /> <span className="pr-cell l2" />{" "}
            <span className="pr-cell l3" /> {t("prMore")}
          </div>
        </div>
      </section>

      <StreakNudge today={today} />
      <p className="pr-note">{t("prMissedNote")}</p>

      <ExerciseCard
        key={selected}
        exercise={EXERCISE_BY_ID[selected]}
        today={today}
        doneToday={doneToday.has(selected)}
        onDone={() => markDone(selected)}
      />

      <h2 className="pr-list-head">
        {t("prAllExercises")} <span className="pr-count">{t("prExerciseCount", { n: EXERCISES.length })}</span>
      </h2>
      {SKILL_ORDER.map((skill) => (
        <section key={skill} className="pr-skill">
          <h3 className="si-kind-head">{t(SKILL_KEYS[skill])}</h3>
          <div className="pr-grid">
            {EXERCISES.filter((e) => e.skill === skill).map((e) => (
              <button
                type="button"
                key={e.id}
                className={`pr-tile${selected === e.id ? " selected" : ""}${doneToday.has(e.id) ? " done" : ""}`}
                onClick={() => pick(e.id)}
                aria-pressed={selected === e.id}
              >
                <span className="pr-glyph" aria-hidden="true">
                  {e.glyph}
                </span>
                <span className="pr-tile-title">{lang === "de" ? e.titleDe : e.title}</span>
                <span className="pr-tile-meta">
                  {t("prMinutes", { n: e.minutes })}
                  {doneToday.has(e.id) ? ` · ${t("prDoneTodayTag")}` : e.id === suggested ? ` · ${t("prSuggested")}` : ""}
                </span>
              </button>
            ))}
          </div>
        </section>
      ))}
    </>
  );
}

/* ------------------------------------------------------------------ */

function ExerciseCard({
  exercise: e,
  today,
  doneToday,
  onDone,
}: {
  exercise: Exercise;
  today: string;
  doneToday: boolean;
  onDone: () => void;
}) {
  const { lang } = useLang();
  const t = useT();
  const [shift, setShift] = useState(0);
  const [text, setText] = useState(() => loadDrafts()[e.id] ?? "");
  const total = e.minutes * 60;
  const [remaining, setRemaining] = useState(total);
  const [running, setRunning] = useState(false);
  const active = running && remaining > 0;

  useEffect(() => {
    if (!active) return;
    const id = setInterval(() => setRemaining((r) => Math.max(0, r - 1)), 1000);
    return () => clearInterval(id);
  }, [active]);

  const prompts = lang === "de" ? e.promptsDe : e.prompts;
  const prompt = prompts[dailyPromptIndex(e.id, today, prompts.length, shift)];
  const lesson = e.lesson ? getLesson(e.lesson) : undefined;
  const mm = Math.floor(remaining / 60);
  const ss = String(remaining % 60).padStart(2, "0");
  const started = remaining < total;

  return (
    <section className="pr-card" id="pr-exercise" aria-labelledby="pr-ex-title">
      <div className="pr-card-head">
        <span className="pr-glyph big" aria-hidden="true">
          {e.glyph}
        </span>
        <div>
          <h2 id="pr-ex-title">{lang === "de" ? e.titleDe : e.title}</h2>
          <div className="pr-tile-meta">
            {t(SKILL_KEYS[e.skill])} · {t("prMinutes", { n: e.minutes })}
            {lesson ? (
              <>
                {" · "}
                {t("prReinforces")}{" "}
                <Link href={`/saga/lesson/${lesson.slug}`}>
                  {lessonNumber(lesson)} {localizeLesson(lesson, lang).title}
                </Link>
              </>
            ) : null}
          </div>
        </div>
      </div>
      <p>{lang === "de" ? e.instructionsDe : e.instructions}</p>

      <div className="pr-prompt">
        <div className="pr-stat-label">{t("prTodaysPrompt")}</div>
        <p className="pr-prompt-text" aria-live="polite" data-testid="pr-prompt">
          {prompt}
        </p>
        <button type="button" className="btn secondary small" onClick={() => setShift((n) => (n + 1) % prompts.length)}>
          {t("prAnother")}
        </button>
      </div>

      <div className="pr-timer">
        <span className={`pr-clock${remaining === 0 ? " up" : ""}`} role="timer" aria-live="off">
          {mm}:{ss}
        </span>
        {!running || remaining === 0 ? (
          remaining > 0 ? (
            <button type="button" className="btn secondary small" onClick={() => setRunning(true)}>
              {started ? t("prTimerResume") : t("prTimerStart", { n: e.minutes })}
            </button>
          ) : null
        ) : (
          <button type="button" className="btn secondary small" onClick={() => setRunning(false)}>
            {t("prTimerPause")}
          </button>
        )}
        {started ? (
          <button
            type="button"
            className="btn secondary small"
            onClick={() => {
              setRunning(false);
              setRemaining(total);
            }}
          >
            {t("prTimerReset")}
          </button>
        ) : null}
        {remaining === 0 ? (
          <span className="pr-timeup" role="status">
            {t("prTimeUp")}
          </span>
        ) : null}
      </div>

      <p className="pr-note">{t("prPaperNote")}</p>
      <label className="pr-scratch">
        <span className="pr-stat-label">{t("prScratch")}</span>
        <textarea
          value={text}
          rows={8}
          onChange={(ev) => {
            setText(ev.target.value);
            saveDraft(e.id, ev.target.value);
          }}
        />
      </label>
      <div className="pr-card-foot">
        <span className="pr-words" aria-live="polite">
          {t("prWords", { n: countWords(text) })}
        </span>
        {doneToday ? (
          <span className="pr-done-tag" role="status">
            {t("prDoneAlready")}
          </span>
        ) : (
          <button type="button" className="btn" onClick={onDone}>
            {t("prDone")}
          </button>
        )}
      </div>
    </section>
  );
}
