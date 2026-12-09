"use client";

import { useState } from "react";
import type { NumericProblem } from "@/nimbus/lib/curriculum/types";
import { useT } from "@/nimbus/lib/i18n";
import { useProgress } from "@/shared/progress";

/**
 * Parse a typed answer. Nimbus's numbers are pressures, heights, temperatures and rates,
 * often large, so thousands separators matter more than SI prefixes (a bare
 * "m" would be ambiguous between milli and metres): "4,600", "4.600",
 * "4 600" and "4.6k" all read as 4600; a lone comma is a decimal comma
 * ("1,5" = 1.5); "2.5e9" works for the very large. Trailing unit words are
 * ignored. Returns NaN when nothing parses.
 */
export function parseAnswer(input: string): number {
  let s = input.trim().replace(/^[~≈]/, "");
  const grouped = s.match(/^-?\d{1,3}(?:[.,\s'’]\d{3})+(?!\d)/);
  if (grouped) s = grouped[0].replace(/[.,\s'’]/g, "") + s.slice(grouped[0].length);
  s = s.replace(",", ".");
  const m = s.match(/^(-?\d+(?:\.\d+)?(?:[eE][-+]?\d+)?)\s*([kKM](?![a-zA-Z]))?/);
  if (!m) return NaN;
  const base = Number.parseFloat(m[1]);
  const mult = m[2] === "M" ? 1e6 : m[2] ? 1e3 : 1;
  return base * mult;
}

/** Plain number with grouping — "4,600 km", "0.0125 m/s". */
function fmtAnswer(value: number, unit: string): string {
  const n = Number.isInteger(value) ? value.toLocaleString("en-US") : String(Number(value.toPrecision(4)));
  return unit ? `${n} ${unit}` : n;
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
  const key = `prob:${lessonSlug}:${index}`;
  const solvedBefore = progress.getCheck(key);
  const [input, setInput] = useState("");
  const [verdict, setVerdict] = useState<Verdict>(solvedBefore ? "solved" : "unsolved");
  const [showHint, setShowHint] = useState(false);
  const [attempts, setAttempts] = useState(0);

  const check = () => {
    const v = parseAnswer(input);
    if (!Number.isFinite(v)) {
      setVerdict("wrong");
      return;
    }
    const tol = (problem.tolerancePct ?? 2) / 100;
    const ok = Math.abs(v - problem.answer) <= Math.abs(problem.answer) * tol + 1e-12;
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
            ✓ {fmtAnswer(problem.answer, problem.unit)} — {problem.explain}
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
            ? t("probReveal", { answer: fmtAnswer(problem.answer, problem.unit), explain: problem.explain })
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
  const solved = problems.filter((_, i) => progress.getCheck(`prob:${lessonSlug}:${i}`)).length;

  return (
    <section className="quiz-section">
      <h2>{t("probHead", { solved, total: problems.length })}</h2>
      <p className="prob-intro">{t("probIntro", { tol: problems[0]?.tolerancePct ?? 2 })}</p>
      {problems.map((p, i) => (
        <ProblemRow key={i} lessonSlug={lessonSlug} index={i} problem={p} />
      ))}
    </section>
  );
}
