/**
 * Daily Practice — the habit log.
 *
 * Completion marks live in the shared progress store's `checks` map under
 * `practice:<exerciseId>:<YYYY-MM-DD>` (the learner's LOCAL calendar day).
 * That map already syncs across devices and merges by OR, so a mark made on
 * a phone survives a merge with a laptop. Nothing else in Saga enumerates
 * `checks`: capstone checklists read exact `<slug>:<itemId>` keys, solved
 * problems exact `prob:<slug>:<n>` keys, and lesson completion is recorded
 * in `quiz`, so practice marks cannot be mistaken for either or inflate any
 * completion figure. Marks are only ever set to true — there is no "undo",
 * because an OR-merge would resurrect it from another device anyway.
 *
 * Everything here is pure; callers pass in "today" so the clock is read in
 * exactly one place (the page, after hydration).
 */

export const PRACTICE_PREFIX = "practice:";

/** Saga-only localStorage key for the optional scratch textarea. Never synced. */
export const PRACTICE_DRAFT_KEY = "saga-practice-drafts-v1";

/** The learner's local calendar day as YYYY-MM-DD (not UTC). */
export function localDay(d: Date): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

/** Parse YYYY-MM-DD as a local-midnight Date. */
export function parseDay(s: string): Date {
  const [y, m, d] = s.split("-").map(Number);
  return new Date(y, m - 1, d);
}

/** Shift a local day by n calendar days (DST-safe: works on y/m/d, not ms). */
export function addDays(day: string, n: number): string {
  const d = parseDay(day);
  return localDay(new Date(d.getFullYear(), d.getMonth(), d.getDate() + n));
}

export function practiceKey(exerciseId: string, day: string): string {
  return `${PRACTICE_PREFIX}${exerciseId}:${day}`;
}

export interface PracticeLog {
  /** day → ids of exercises completed that day */
  byDay: Map<string, string[]>;
  /** total completed sessions (exercise × day) */
  sessions: number;
}

const KEY_RE = /^practice:([a-z0-9-]+):(\d{4}-\d{2}-\d{2})$/;

export function readLog(checks: Record<string, boolean>): PracticeLog {
  const byDay = new Map<string, string[]>();
  let sessions = 0;
  for (const [key, v] of Object.entries(checks)) {
    if (!v) continue;
    const m = KEY_RE.exec(key);
    if (!m) continue;
    sessions += 1;
    const list = byDay.get(m[2]) ?? [];
    list.push(m[1]);
    byDay.set(m[2], list);
  }
  return { byDay, sessions };
}

export interface Streaks {
  /** Consecutive days with ≥1 session, ending today — or yesterday if today is not done yet. */
  current: number;
  longest: number;
  doneToday: boolean;
  activeDays: number;
}

export function streaks(log: PracticeLog, today: string): Streaks {
  const days = [...log.byDay.keys()].sort();
  let longest = 0;
  let run = 0;
  let prev: string | null = null;
  for (const d of days) {
    run = prev !== null && addDays(prev, 1) === d ? run + 1 : 1;
    longest = Math.max(longest, run);
    prev = d;
  }
  const doneToday = log.byDay.has(today);
  // a streak stays alive through today until the day is over: count back from
  // today if it is done, otherwise from yesterday
  let cursor = doneToday ? today : addDays(today, -1);
  let current = 0;
  while (log.byDay.has(cursor)) {
    current += 1;
    cursor = addDays(cursor, -1);
  }
  return { current, longest, doneToday, activeDays: days.length };
}

/** Small stable string hash (FNV-1a) for picking prompts by date. */
function hash(s: string): number {
  let h = 0x811c9dc5;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  return h >>> 0;
}

/** Today's prompt index for an exercise: stable through the day, different across days. */
export function dailyPromptIndex(exerciseId: string, day: string, poolSize: number, shift = 0): number {
  return (hash(`${exerciseId}|${day}`) + shift) % poolSize;
}

/** The exercise suggested for today when the learner hasn't picked one. */
export function dailyExerciseIndex(day: string, count: number): number {
  return hash(`daily|${day}`) % count;
}

/** Monday-first week grid of the last `weeks` weeks, ending with the week containing `today`. */
export function calendarWeeks(today: string, weeks: number): string[][] {
  const t = parseDay(today);
  const dow = (t.getDay() + 6) % 7; // Monday = 0
  const lastMonday = addDays(today, -dow);
  const firstMonday = addDays(lastMonday, -7 * (weeks - 1));
  const out: string[][] = [];
  for (let w = 0; w < weeks; w++) {
    const col: string[] = [];
    for (let d = 0; d < 7; d++) col.push(addDays(firstMonday, w * 7 + d));
    out.push(col);
  }
  return out;
}
