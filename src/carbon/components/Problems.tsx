"use client";

import { useState } from "react";
import type { NumericProblem } from "@/carbon/lib/curriculum/types";
import { useLang, useT, type Lang } from "@/carbon/lib/i18n";
import { deNum } from "@/carbon/lib/labStrings";
import { useProgress } from "@/shared/progress";

/**
 * Parse one reading of a typed answer: a number with a decimal point or a
 * decimal comma ("1,5" = 1.5), an optional exponent ("2.5e9") and an optional
 * k or M ("4.6k" = 4600). A bare "m" is not a prefix here, since it would be
 * ambiguous between milli and metres. Trailing unit words are ignored.
 * Returns NaN when nothing parses. Thousands separators are handled by
 * parseReadings below.
 */
export function parseAnswer(input: string): number {
  const m = input
    .trim()
    .replace(",", ".")
    .match(/^(-?\d+(?:\.\d+)?(?:[eE][-+]?\d+)?)\s*([kKM](?![a-zA-Z]))?/);
  if (!m) return NaN;
  const base = Number.parseFloat(m[1]);
  const mult = m[2] === "M" ? 1e6 : m[2] ? 1e3 : 1;
  return base * mult;
}

/**
 * Every plausible reading of a typed answer. "4,600" may be four thousand six
 * hundred (thousands separator) or 4.6 (decimal comma), and the same goes for
 * "4.600" and "4 600" — which one is meant depends on the writer's locale, so
 * the answer is checked against each reading rather than guessing one.
 */
export function parseReadings(input: string): number[] {
  const s = input.trim().replace(/^[~≈]\s*/, "");
  const out: number[] = [];
  const add = (v: number) => {
    if (Number.isFinite(v) && !out.includes(v)) out.push(v);
  };
  add(parseAnswer(s));
  const grouped = s.match(/^-?[1-9]\d{0,2}([.,\s'’])\d{3}(?:\1\d{3})*(?!\d)/);
  if (grouped) {
    // a decimal part after the group: "4,600.5" or "4.600,5"
    const rest = s.slice(grouped[0].length).replace(/^[.,](?=\d)/, ".");
    add(parseAnswer(grouped[0].replace(/[.,\s'’]/g, "") + rest));
  }
  return out;
}

/** Plain number with grouping — "4,600 km", "0.0125 m/s"; in German "4.600 km", "0,0125 m/s". */
function fmtAnswer(value: number, unit: string, lang: Lang): string {
  const en = Number.isInteger(value) ? value.toLocaleString("en-US") : String(Number(value.toPrecision(4)));
  const n = lang === "de" ? deNum(en) : en;
  return unit ? `${n}${lang === "de" ? "\u00a0" : " "}${unit}` : n;
}

type Verdict = "unsolved" | "wrong" | "solved";

function ProblemRow({
  lessonSlug,
  index,
  problem,
}: {
  lessonSlug: string;
  index: number;
  problem: NumericProblem;
}) {
  const progress = useProgress();
  const t = useT();
  const { lang } = useLang();
  const key = `prob:${lessonSlug}:${index}`;
  const solvedBefore = progress.getCheck(key);
  const [input, setInput] = useState("");
  const [verdict, setVerdict] = useState<Verdict>(solvedBefore ? "solved" : "unsolved");
  const [showHint, setShowHint] = useState(false);
  const [attempts, setAttempts] = useState(0);

  const check = () => {
    const readings = parseReadings(input);
    if (readings.length === 0) {
      setVerdict("wrong");
      return;
    }
    const tol = (problem.tolerancePct ?? 2) / 100;
    const ok = readings.some((v) => Math.abs(v - problem.answer) <= Math.abs(problem.answer) * tol + 1e-12);
    setAttempts((a) => a + 1);
    if (ok) {
      setVerdict("solved");
      progress.setCheck(key, true);
    } else {
      setVerdict("wrong");
    }
  };

  const solved = verdict === "solved";

  return (
    <div className={`prob-row${solved ? " solved" : ""}`}>
      <div className="prob-q">
        <span className="prob-num">{index + 1}.</span> {problem.prompt}
      </div>
      <div className="prob-answer">
        {solved ? (
          <span className="prob-solved">
            ✓ {fmtAnswer(problem.answer, problem.unit, lang)} — {problem.explain}
          </span>
        ) : (
          <>
            <input
              className="prob-input"
              placeholder={
                problem.unit
                  ? t("probPlaceholder", { unit: problem.unit })
                  : t("probPlaceholderNoUnit")
              }
              value={input}
              onChange={(e) => {
                setInput(e.target.value);
                if (verdict === "wrong") setVerdict("unsolved");
              }}
              onKeyDown={(e) => e.key === "Enter" && check()}
            />
            <button type="button" className="btn secondary small" onClick={check} disabled={!input.trim()}>
              {t("probCheck")}
            </button>
            <button type="button" className="btn secondary small" onClick={() => setShowHint((h) => !h)}>
              {showHint ? t("probHideHint") : t("probHint")}
            </button>
          </>
        )}
      </div>
      {!solved && verdict === "wrong" ? (
        <p className="prob-feedback">
          {attempts >= 3
            ? t("probReveal", { answer: fmtAnswer(problem.answer, problem.unit, lang), explain: problem.explain })
            : t("probWrong")}
        </p>
      ) : null}
      {!solved && showHint ? <p className="prob-hint">💡 {problem.hint}</p> : null}
    </div>
  );
}

export default function Problems({
  lessonSlug,
  problems,
}: {
  lessonSlug: string;
  problems: NumericProblem[];
}) {
  const progress = useProgress();
  const t = useT();
  const { lang } = useLang();
  const solved = problems.filter((_, i) => progress.getCheck(`prob:${lessonSlug}:${i}`)).length;
  // The introduction promises the tightest tolerance of the set, and says so when counts have to be exact.
  const tols = problems.map((p) => p.tolerancePct ?? 2);
  const exact = tols.some((v) => v === 0);
  const loose = tols.filter((v) => v > 0);
  const tol = String(loose.length ? Math.min(...loose) : 0).replace(".", lang === "de" ? "," : ".");

  return (
    <section className="quiz-section">
      <h2>{t("probHead", { solved, total: problems.length })}</h2>
      <p className="prob-intro">{t(exact ? (loose.length ? "probIntroMixed" : "probIntroExact") : "probIntro", { tol })}</p>
      {problems.map((p, i) => (
        <ProblemRow key={i} lessonSlug={lessonSlug} index={i} problem={p} />
      ))}
    </section>
  );
}
