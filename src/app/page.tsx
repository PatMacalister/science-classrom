"use client";

import Link from "next/link";
import { useEffect, useState, type CSSProperties } from "react";
import { LESSON_ORDER } from "@/shared/lessonOrder.generated";
import {
  COURSES,
  COURSE_GROUPS,
  COURSE_PATHS,
  type CourseInfo,
} from "@/shared/courses";

/** Suggested first courses for someone new (course ids). */
const STARTERS = ["vector", "spark"];

/*
 * The landing page: a "continue" row for courses already begun, then one
 * compact card per course from the manifest, grouped by area. Deliberately
 * self-contained (own tiny EN/DE dictionary, reads progress straight from
 * localStorage) so it never imports a course bundle — the curricula stay in
 * their own route segments' chunks.
 */

type Lang = "en" | "de";
const LANG_KEY = "science-lang";

const T = {
  en: {
    titlePre: "Learn science",
    titleZap: "by building",
    lead: "Hands-on courses that never stop at theory: every lesson pairs readable first-principles explanations with an interactive lab you can poke, drag and break — and each course ends with the real thing on your desk, or under the real sky.",
    lessons: "lessons",
    done: "done",
    cont: "Continue",
    contHead: "Pick up where you left off",
    paths: "Paths through several courses",
    newHere: "New here? Start with",
    or: "or",
    foot: "Progress is saved per course in this browser — with optional cross-device sync inside each course.",
  },
  de: {
    titlePre: "Wissenschaft lernen —",
    titleZap: "durch Bauen",
    lead: "Praxiskurse, die nie bei der Theorie stehen bleiben: Jede Lektion verbindet lesbare Erklärungen aus ersten Prinzipien mit einem interaktiven Labor zum Anfassen, Ziehen und Kaputtmachen — und jeder Kurs endet mit dem echten Ding auf deinem Tisch oder unter dem echten Himmel.",
    lessons: "Lektionen",
    done: "fertig",
    cont: "Weiter",
    contHead: "Mach weiter, wo du aufgehört hast",
    paths: "Wege durch mehrere Kurse",
    newHere: "Neu hier? Fang an mit",
    or: "oder",
    foot: "Der Fortschritt wird je Kurs in diesem Browser gespeichert — mit optionalem Geräte-Sync in jedem Kurs.",
  },
};

interface CourseProgress {
  done: number;
  last: number;
  /** First lesson in curriculum order that is not passed yet. */
  next?: string;
}

/** Passed lessons, the time of the latest quiz and the next open lesson,
 *  straight from a course's localStorage blob. */
function readProgress(courseId: string): CourseProgress {
  try {
    const raw = localStorage.getItem(`${courseId}-academy-progress-v1`);
    if (!raw) return { done: 0, last: 0 };
    const quiz = (JSON.parse(raw)?.quiz ?? {}) as Record<
      string,
      { passed?: boolean; ts?: number }
    >;
    const records = Object.values(quiz);
    return {
      done: records.filter((q) => q?.passed).length,
      last: Math.max(0, ...records.map((q) => Number(q?.ts) || 0)),
      next: (LESSON_ORDER[courseId] ?? []).find((slug) => !quiz[slug]?.passed),
    };
  } catch {
    return { done: 0, last: 0 };
  }
}

const accentOf = (c: CourseInfo) =>
  ({ "--course-accent": c.accent }) as CSSProperties;
const pct = (d: number, c: CourseInfo) =>
  `${Math.min(100, (d / c.lessonsTotal) * 100)}%`;

export default function Landing() {
  const [lang, setLang] = useState<Lang>("en");
  const [progress, setProgress] = useState<Record<string, CourseProgress>>({});

  useEffect(() => {
    try {
      const stored = localStorage.getItem(LANG_KEY);
      // eslint-disable-next-line react-hooks/set-state-in-effect -- one-time hydration from localStorage
      if (stored === "de" || stored === "en") setLang(stored);
    } catch {}
    setProgress(
      Object.fromEntries(COURSES.map((c) => [c.id, readProgress(c.id)])),
    );
  }, []);

  const pick = (l: Lang) => {
    setLang(l);
    try {
      localStorage.setItem(LANG_KEY, l);
    } catch {}
  };
  const t = T[lang];
  const doneOf = (c: CourseInfo) => progress[c.id]?.done ?? 0;

  // Courses begun and not finished, most recently used first.
  const started = COURSES.filter(
    (c) => doneOf(c) > 0 && doneOf(c) < c.lessonsTotal,
  ).sort((a, b) => (progress[b.id]?.last ?? 0) - (progress[a.id]?.last ?? 0));
  const starters = STARTERS.map((id) =>
    COURSES.find((c) => c.id === id),
  ).filter((c): c is CourseInfo => !!c);
  const groups = COURSE_GROUPS.map((g) => ({
    ...g,
    courses: COURSES.filter((c) => c.group === g.id),
  })).filter((g) => g.courses.length > 0);

  return (
    <>
      <header className="topbar">
        <span className="brand">🔬 Science Academy</span>
        <div className="topbar-right">
          <div className="lang-switch" role="group" aria-label="Language">
            {(["en", "de"] as Lang[]).map((l) => (
              <button
                key={l}
                type="button"
                className={`lang-btn${lang === l ? " active" : ""}`}
                onClick={() => pick(l)}
                aria-pressed={lang === l}
              >
                {l.toUpperCase()}
              </button>
            ))}
          </div>
        </div>
      </header>

      <main className="landing-main">
        <section className="landing-hero">
          <h1>
            {t.titlePre} <span className="accent">{t.titleZap}</span>
          </h1>
          <p className="lead">{t.lead}</p>
          <Link className="landing-search" href="/search">
            🔍{" "}
            {lang === "de"
              ? "Alle Lektionen durchsuchen"
              : "Search all lessons"}
          </Link>
        </section>

        {started.length > 0 ? (
          <section className="continue-row" aria-labelledby="continue-head">
            <h2 id="continue-head" className="group-head">
              {t.contHead}
            </h2>
            <div className="continue-list">
              {started.map((c) => (
                <Link
                  key={c.id}
                  href={
                    progress[c.id]?.next
                      ? `/${c.id}/lesson/${progress[c.id].next}`
                      : `/${c.id}`
                  }
                  className="continue-card"
                  style={accentOf(c)}
                >
                  <span className="course-emoji" aria-hidden="true">
                    {c.emoji}
                  </span>
                  <span className="continue-body">
                    <b>{c.name}</b>
                    <span className="continue-count">
                      {doneOf(c)} / {c.lessonsTotal} {t.done}
                    </span>
                    <span className="course-progress-bar">
                      <span style={{ width: pct(doneOf(c), c) }} />
                    </span>
                  </span>
                  <span className="continue-cta">{t.cont} →</span>
                </Link>
              ))}
            </div>
          </section>
        ) : starters.length > 0 ? (
          <p className="landing-start">
            {t.newHere}{" "}
            {starters.map((c, i) => (
              <span key={c.id}>
                {i > 0 ? ` ${t.or} ` : ""}
                <Link href={`/${c.id}`} style={accentOf(c)}>
                  {c.emoji} {c.name.replace(" Academy", "")}
                </Link>
              </span>
            ))}
            .
          </p>
        ) : null}

        <div className="course-groups">
          {groups.map((g) => (
            <section
              key={g.id}
              className="course-group"
              aria-labelledby={`group-${g.id}`}
              style={{ "--n": Math.min(4, g.courses.length) } as CSSProperties}
            >
              <h2 id={`group-${g.id}`} className="group-head">
                {g.label[lang]}
              </h2>
              <div className="course-grid">
                {g.courses.map((c) => {
                  const d = doneOf(c);
                  return (
                    <Link
                      key={c.id}
                      href={`/${c.id}`}
                      className="course-card"
                      style={accentOf(c)}
                    >
                      <div className="course-head">
                        <span className="course-emoji" aria-hidden="true">
                          {c.emoji}
                        </span>
                        <div>
                          <span className="course-field">{c.field[lang]}</span>
                          <h3>{c.name}</h3>
                        </div>
                      </div>
                      <p>{c.blurb[lang]}</p>
                      <div className="course-stats">
                        <span>
                          <b>{c.lessonsTotal}</b> {t.lessons}
                        </span>
                        {d > 0 ? (
                          <span>
                            <b>{d}</b> {t.done}
                          </span>
                        ) : null}
                      </div>
                      <div className="course-progress-bar">
                        <span style={{ width: pct(d, c) }} />
                      </div>
                    </Link>
                  );
                })}
              </div>
            </section>
          ))}
        </div>

        <section className="path-section" aria-labelledby="paths-head">
          <h2 id="paths-head" className="group-head">
            {t.paths}
          </h2>
          <div className="path-list">
            {COURSE_PATHS.map((path) => (
              <div key={path.id} className="path-card">
                <h3>{path.title[lang]}</h3>
                <p>{path.blurb[lang]}</p>
                <ol className="path-steps">
                  {path.courses.map((id) => {
                    const c = COURSES.find((x) => x.id === id);
                    if (!c) return null;
                    const d = doneOf(c);
                    const state =
                      d >= c.lessonsTotal ? "done" : d > 0 ? "started" : "open";
                    return (
                      <li key={id}>
                        <Link
                          href={`/${id}`}
                          className={`path-step ${state}`}
                          style={accentOf(c)}
                        >
                          <span aria-hidden="true">{c.emoji}</span>{" "}
                          {c.name.replace(" Academy", "")}
                          {state === "done" ? (
                            <span className="path-check"> ✓</span>
                          ) : null}
                        </Link>
                      </li>
                    );
                  })}
                </ol>
              </div>
            ))}
          </div>
        </section>

        <p className="landing-foot">{t.foot}</p>
      </main>
    </>
  );
}
