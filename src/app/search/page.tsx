"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import {
  REFERENCE_INDEX,
  SEARCH_BODY_URL,
  SEARCH_INDEX,
  type ReferenceRow,
  type SearchBodies,
  type SearchRow,
} from "@/shared/searchIndex.generated";
import { COURSES } from "@/shared/courses";

const LANG_KEY = "science-lang";

/**
 * Cross-course lesson search.
 *
 * The index is a generated list of plain strings (see
 * scripts/build-search-index.mjs), so this route stays a few kB — importing the
 * curriculum registries directly would pull every lab of every course into it.
 *
 * Titles, subtitles and reference entries are in the bundle. The lesson
 * bodies are much larger, so they are a static JSON file fetched the first
 * time the box is pressed or typed in; until it arrives, or if it never does,
 * the page searches titles only, as it did before bodies were indexed. (The
 * box is auto-focused, so a focus event would mean "on every page view".)
 */

const COURSE_BY_ID = Object.fromEntries(COURSES.map((c) => [c.id, c]));

/** Most hits listed at once. */
const MAX_HITS = 40;

/** The fetched bodies plus a lower-cased copy to match against. Index 0 is English, 1 German. */
interface Bodies {
  text: SearchBodies;
  lower: SearchBodies;
}

/** Lower-case without changing the length, so a match position in the lower-cased
 *  text is the same position in the original (a few characters grow when lower-cased). */
function lowerSameLength(s: string): string {
  const l = s.toLowerCase();
  if (l.length === s.length) return l;
  return Array.from(s, (ch) => (ch.toLowerCase().length === ch.length ? ch.toLowerCase() : ch)).join("");
}

/** One request per page load, shared by every caller. A failed one is forgotten, so the next call tries again. */
let bodiesRequest: Promise<Bodies> | null = null;
function loadBodies(): Promise<Bodies> {
  bodiesRequest ??= fetch(SEARCH_BODY_URL)
    .then((res) => {
      if (!res.ok) throw new Error(`${SEARCH_BODY_URL}: HTTP ${res.status}`);
      return res.json() as Promise<SearchBodies>;
    })
    .then((text) => {
      const lower: SearchBodies = {};
      for (const [key, [en, de]] of Object.entries(text)) lower[key] = [lowerSameLength(en), lowerSameLength(de)];
      return { text, lower };
    })
    .catch((err) => {
      bodiesRequest = null;
      throw err;
    });
  return bodiesRequest;
}

/** Score a row against the query; higher is better, 0 means "no match". */
function score(row: SearchRow, q: string, de: boolean): number {
  const title = (de && row.titleDe ? row.titleDe : row.title).toLowerCase();
  const subtitle = (de && row.subtitleDe ? row.subtitleDe : row.subtitle).toLowerCase();
  const unit = row.unitTitle.toLowerCase();
  // search both languages regardless of the interface language, so a German
  // query works from the English interface and the other way round
  const haystacks = [
    title,
    subtitle,
    unit,
    row.title.toLowerCase(),
    row.subtitle.toLowerCase(),
    (row.titleDe ?? "").toLowerCase(),
    (row.subtitleDe ?? "").toLowerCase(),
  ];

  if (title.startsWith(q)) return 100;
  if (title.includes(q)) return 70;
  if (row.slug.includes(q)) return 60;
  if (unit.includes(q)) return 40;
  if (haystacks.some((h) => h.includes(q))) return 20;
  return 0;
}

/** Score a reference-page entry (an element, a cloud, a story device…) by its name. */
function scoreRef(row: ReferenceRow, q: string): number {
  const names = [row.name.toLowerCase(), row.nameDe.toLowerCase()];
  if (names.some((n) => n === q)) return 95;
  if (names.some((n) => n.startsWith(q))) return 65;
  if (names.some((n) => n.includes(q))) return 30;
  return 0;
}

/**
 * Score a lesson by its body text. Always below the weakest title match (20):
 * 10–15 when the text matches in the interface language, 4–9 when only the
 * other language does, with more occurrences ranking higher inside each band.
 */
function scoreBody(row: SearchRow, q: string, de: boolean, bodies: Bodies): { s: number; lang: 0 | 1; at: number } | null {
  const lower = bodies.lower[`${row.course}/${row.slug}`];
  if (!lower) return null;
  const order: (0 | 1)[] = de ? [1, 0] : [0, 1];
  for (const lang of order) {
    const at = lower[lang].indexOf(q);
    if (at < 0) continue;
    let count = 1;
    for (let i = lower[lang].indexOf(q, at + q.length); i >= 0 && count < 10; i = lower[lang].indexOf(q, i + q.length)) count++;
    return { s: (lang === order[0] ? 10 : 4) + count / 2, lang, at };
  }
  return null;
}

/** The words around a match: about 60 characters before and 100 after, cut at word boundaries. */
function snippet(text: string, at: number, len: number): { before: string; match: string; after: string } {
  let start = Math.max(0, at - 60);
  if (start > 0) {
    const space = text.indexOf(" ", start);
    if (space >= 0 && space < at) start = space + 1;
  }
  let end = Math.min(text.length, at + len + 100);
  if (end < text.length) {
    const space = text.lastIndexOf(" ", end);
    if (space > at + len) end = space;
  }
  return {
    before: (start > 0 ? "… " : "") + text.slice(start, at),
    match: text.slice(at, at + len),
    after: text.slice(at + len, end) + (end < text.length ? " …" : ""),
  };
}

type Hit =
  | { kind: "lesson"; r: SearchRow; s: number }
  | { kind: "ref"; r: ReferenceRow; s: number }
  | { kind: "body"; r: SearchRow; s: number; lang: 0 | 1; at: number };

export default function SearchPage() {
  const [query, setQuery] = useState("");
  const [course, setCourse] = useState<string>("all");
  // Self-contained language read, like the landing page: this route must not
  // import a course's i18n provider (that would pull in its curriculum).
  const [de, setDe] = useState(false);
  useEffect(() => {
    const read = () => {
      try {
        setDe(localStorage.getItem(LANG_KEY) === "de");
      } catch {}
    };
    const id = setTimeout(read, 0);
    return () => clearTimeout(id);
  }, []);

  // Lesson bodies: null until fetched. The request starts from an event
  // handler (first press or first keystroke), never from render or an effect.
  const [bodies, setBodies] = useState<Bodies | null>(null);
  const [bodiesFailed, setBodiesFailed] = useState(false);
  const wantBodies = () => {
    if (bodies) return;
    loadBodies().then(
      (b) => {
        setBodies(b);
        setBodiesFailed(false);
      },
      // titles keep working; the next press or keystroke tries the fetch again
      () => setBodiesFailed(true)
    );
  };

  // matching is on lower-cased text with single spaces, which is how the bodies are stored
  const q = query.trim().replace(/\s+/g, " ");

  const { results, total } = useMemo(() => {
    const needle = q.toLowerCase();
    if (needle.length < 2) return { results: [], total: 0 };
    const inCourse = (r: { course: string }) => course === "all" || r.course === course;
    const hits: Hit[] = [];
    for (const r of SEARCH_INDEX.filter(inCourse)) {
      const s = score(r, needle, de);
      if (s > 0) {
        hits.push({ kind: "lesson", r, s });
        continue; // already listed by its title: no second row for its body
      }
      const body = bodies ? scoreBody(r, needle, de, bodies) : null;
      if (body) hits.push({ kind: "body", r, ...body });
    }
    for (const r of REFERENCE_INDEX.filter(inCourse)) {
      const s = scoreRef(r, needle);
      if (s > 0) hits.push({ kind: "ref", r, s });
    }
    hits.sort((a, b) => b.s - a.s || a.r.course.localeCompare(b.r.course));
    return { results: hits.slice(0, MAX_HITS), total: hits.length };
  }, [q, course, de, bodies]);

  return (
    <div className="search-page">
      <nav className="crumbs">
        <Link href="/">{de ? "← Alle Kurse" : "← All courses"}</Link>
        <span className="chip">{de ? "SUCHE" : "SEARCH"}</span>
      </nav>

      <header className="lesson-head">
        <h1>{de ? "Lektionen durchsuchen" : "Search the lessons"}</h1>
        <p className="subtitle">
          {de
            ? `Alle ${SEARCH_INDEX.length} Lektionen aus jedem Kurs, mit Titel und vollem Lektionstext, dazu die Einträge der Nachschlageseiten, in einem Feld.`
            : `All ${SEARCH_INDEX.length} lessons across every course, by title and by their full text, plus the entries of the reference pages, in one box.`}
        </p>
      </header>

      <div className="search-controls">
        {/* the whole page is this one box, so focusing it is the expected behaviour */}
        <input
          className="search-box"
          autoFocus
          placeholder={de ? "z. B. Elektronegativität, Ohm, Titration…" : "e.g. electronegativity, Ohm, titration…"}
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            wantBodies();
          }}
          onPointerDown={wantBodies}
          onKeyDown={wantBodies}
          aria-label={de ? "Lektionen durchsuchen" : "Search lessons"}
        />
        <div className="seg">
          <button
            type="button"
            className={`seg-btn${course === "all" ? " active" : ""}`}
            onClick={() => setCourse("all")}
          >
            {de ? "Alle Kurse" : "All courses"}
          </button>
          {COURSES.map((c) => (
            <button
              key={c.id}
              type="button"
              className={`seg-btn${course === c.id ? " active" : ""}`}
              onClick={() => setCourse(c.id)}
            >
              {c.emoji} {c.name.replace(" Academy", "")}
            </button>
          ))}
        </div>
      </div>

      {bodiesFailed && q.length >= 2 ? (
        <p className="search-note" role="status">
          {de
            ? "Der Lektionstext konnte nicht geladen werden. Gesucht wird nur in Titeln und Nachschlageseiten."
            : "The lesson text could not be loaded. Searching titles and reference pages only."}
        </p>
      ) : null}

      {q.length < 2 ? (
        <p className="search-hint">
          {de ? "Tippe mindestens zwei Zeichen." : "Type at least two characters."}
        </p>
      ) : results.length === 0 && !bodies && !bodiesFailed ? (
        <p className="search-hint">{de ? "Durchsuche den Lektionstext…" : "Searching the lesson text…"}</p>
      ) : results.length === 0 ? (
        <p className="search-hint">
          {de ? `Nichts passt zu „${q}“.` : `Nothing matches “${q}”.`}
        </p>
      ) : (
        <ul className="search-results">
          {results.map((hit) => {
            const info = COURSE_BY_ID[hit.r.course];
            if (hit.kind === "ref") {
              const e = hit.r;
              return (
                <li key={`${e.course}/${e.route}/${e.name}`}>
                  <Link href={`/${e.course}/${e.route}#${e.id}`} className="search-hit">
                    <span className="hit-course" style={{ color: info?.accent }}>
                      {info?.emoji}
                    </span>
                    <span className="hit-body">
                      <strong>{de ? e.nameDe : e.name}</strong>
                      <span className="hit-sub">
                        {de ? `Eintrag auf der Seite „${e.pageDe}“` : `An entry on the ${e.page} page`}
                      </span>
                    </span>
                    <span className="hit-unit">{de ? e.pageDe : e.page}</span>
                  </Link>
                </li>
              );
            }
            const r = hit.r;
            // a body hit shows the words around the match, in the language they were found in
            const found =
              hit.kind === "body" && bodies
                ? snippet(bodies.text[`${r.course}/${r.slug}`][hit.lang], hit.at, q.length)
                : null;
            return (
              <li key={`${r.course}/${r.slug}`}>
                <Link href={`/${r.course}/lesson/${r.slug}`} className="search-hit">
                  <span className="hit-course" style={{ color: info?.accent }}>
                    {info?.emoji} {r.lessonNo}
                  </span>
                  <span className="hit-body">
                    <strong>{de && r.titleDe ? r.titleDe : r.title}</strong>
                    {found && hit.kind === "body" ? (
                      <span className="hit-sub hit-snippet" lang={hit.lang === 1 ? "de" : "en"}>
                        {found.before}
                        <mark>{found.match}</mark>
                        {found.after}
                      </span>
                    ) : (
                      <span className="hit-sub">{de && r.subtitleDe ? r.subtitleDe : r.subtitle}</span>
                    )}
                  </span>
                  <span className="hit-unit">{r.unitTitle}</span>
                </Link>
              </li>
            );
          })}
          {total > results.length ? (
            <li className="search-note">
              {de
                ? `Die ersten ${results.length} von ${total} Treffern. Tippe weiter oder wähle einen Kurs, um einzugrenzen.`
                : `The first ${results.length} of ${total} matches. Keep typing or pick a course to narrow it down.`}
            </li>
          ) : null}
        </ul>
      )}
    </div>
  );
}
