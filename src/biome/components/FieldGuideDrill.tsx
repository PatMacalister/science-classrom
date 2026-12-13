"use client";

import { useCallback, useState } from "react";
import { GUIDE_ENTRIES, GUIDE_BY_ID, glyphOf, kindVar, type GuideEntry } from "@/biome/lib/fieldGuide";
import { useLang, useT } from "@/biome/lib/i18n";
import { useProgress } from "@/shared/progress";
import { HookText, KIND_KEYS } from "./FieldGuideTable";

/**
 * The field-guide drill, Biome's counterpart to Catalyst's element drill,
 * Helix's codon drill and Vector's units drill. Interactions, population
 * terms, biomes and evolution terms with their key facts in both directions;
 * the hook is never the prompt (most hooks name their own entry) — it
 * appears as the explanation on reveal, alongside the key fact.
 *
 * Missed cards are written into the same Leitner map the quiz deck uses,
 * under `fg:<id>` keys, so they resurface in /biome/review on the normal
 * spaced-repetition schedule and ride along with sync.
 */

export type DrillScope = "ecology" | "evolution" | "all";

export const FG_PREFIX = "fg:";

export function scopePool(scope: DrillScope): GuideEntry[] {
  if (scope === "ecology") return GUIDE_ENTRIES.filter((e) => e.kind !== "evolution");
  if (scope === "evolution") return GUIDE_ENTRIES.filter((e) => e.kind === "evolution");
  return GUIDE_ENTRIES;
}

export interface DrillCard {
  /** Entry id. */
  target: string;
  /** name2fact asks "how do you know it?"; fact2name asks "which object is X?". */
  dir: "name2fact" | "fact2name";
  /** Option entry ids, shuffled; the answer is among them. */
  options: string[];
}

const pick = <T,>(from: T[], n: number) => {
  const copy = [...from];
  const out: T[] = [];
  while (out.length < n && copy.length) {
    out.push(copy.splice(Math.floor(Math.random() * copy.length), 1)[0]);
  }
  return out;
};

/**
 * Build one card. Distractors prefer entries of the same kind — term
 * against neighbouring term is the confusion that actually happens
 * (bottleneck vs founder effect, commensalism vs mutualism, taiga vs
 * tundra). Ids are unique, so no option de-duplication is needed.
 * Impure by design — call it from an event handler, never during render.
 */
export function makeCard(pool: GuideEntry[], entry: GuideEntry): DrillCard {
  const dir: DrillCard["dir"] = Math.random() < 0.5 ? "name2fact" : "fact2name";
  const others = pool.filter((o) => o.id !== entry.id);
  const near = others.filter((o) => o.kind === entry.kind);
  const far = others.filter((o) => o.kind !== entry.kind);
  const distractors = [...pick(near, 3), ...pick(far, 3)].slice(0, 3);
  const options = [entry, ...distractors].map((o) => o.id);
  for (let i = options.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [options[i], options[j]] = [options[j], options[i]];
  }
  return { target: entry.id, dir, options };
}

export default function FieldGuideDrill() {
  const t = useT();
  const { lang } = useLang();
  const progress = useProgress();
  const [scope, setScope] = useState<DrillScope>("ecology");
  const [card, setCard] = useState<DrillCard | null>(null);
  const [chosen, setChosen] = useState<string | null>(null);
  const [score, setScore] = useState({ right: 0, wrong: 0 });

  /*
   * Dealing is impure (Math.random), so it only ever runs from an event
   * handler — never during render and never from an effect. That is also why
   * the drill opens on a start screen instead of auto-dealing.
   */
  const deal = useCallback(
    (forScope: DrillScope = scope) => {
      const pool = scopePool(forScope);
      setCard(makeCard(pool, pool[Math.floor(Math.random() * pool.length)]));
      setChosen(null);
    },
    [scope]
  );

  const pickScope = (s: DrillScope) => {
    setScope(s);
    setScore({ right: 0, wrong: 0 });
    if (card) deal(s);
  };

  const nameOf = (e: GuideEntry) => (lang === "de" ? e.nameDe : e.name);
  const factOf = (e: GuideEntry) => (lang === "de" ? e.factDe : e.fact);
  const answer = card ? GUIDE_BY_ID[card.target] : null;
  const revealed = chosen !== null;
  const correct = !!card && chosen === card.target;

  const choose = (id: string) => {
    if (revealed || !card) return;
    setChosen(id);
    const ok = id === card.target;
    progress.gradeReview(`${FG_PREFIX}${card.target}`, ok);
    setScore((s) => ({ right: s.right + (ok ? 1 : 0), wrong: s.wrong + (ok ? 0 : 1) }));
  };

  const total = score.right + score.wrong;

  return (
    <section className="drill">
      <div className="drill-bar">
        <div className="seg">
          {(["ecology", "evolution", "all"] as DrillScope[]).map((s) => (
            <button
              key={s}
              type="button"
              className={`seg-btn${scope === s ? " active" : ""}`}
              onClick={() => pickScope(s)}
            >
              {t(s === "ecology" ? "drillEcology" : s === "evolution" ? "drillEvolution" : "drillEverything")}
            </button>
          ))}
        </div>
        <span className="drill-count">{t("drillPoolSize", { n: scopePool(scope).length })}</span>
        <span className="drill-score" suppressHydrationWarning>
          {total > 0 ? `${score.right} / ${total}` : ""}
        </span>
      </div>

      {!card || !answer ? (
        <div className="drill-card">
          <p className="drill-q">{t("drillStartBody")}</p>
          <button type="button" className="btn" onClick={() => deal()}>
            {t("drillStart")}
          </button>
        </div>
      ) : (
      <div className={`drill-card${revealed ? (correct ? " correct" : " wrong") : ""}`}>
        <p className="drill-q">
          {card.dir === "name2fact"
            ? `${t("drillWhichFact")}  ·  ${t(KIND_KEYS[answer.kind])}`
            : t("drillWhichEntry", { fact: factOf(answer) })}
        </p>
        {card.dir === "name2fact" ? (
          <div className="drill-prompt" style={{ "--cat": kindVar(answer.kind) } as React.CSSProperties}>
            {nameOf(answer)}
          </div>
        ) : null}

        <div className="drill-options">
          {card.options.map((id) => {
            const e = GUIDE_BY_ID[id];
            const cls = revealed
              ? id === card.target
                ? " right"
                : id === chosen
                  ? " picked-wrong"
                  : " dim"
              : "";
            return (
              <button
                key={id}
                type="button"
                className={`drill-opt${cls}`}
                onClick={() => choose(id)}
                disabled={revealed}
              >
                {card.dir === "name2fact" ? factOf(e) : nameOf(e)}
              </button>
            );
          })}
        </div>

        {revealed ? (
          <div className="drill-reveal">
            <p className="drill-verdict">
              {correct
                ? t("drillRight")
                : t("drillWrong", { answer: card.dir === "name2fact" ? factOf(answer) : nameOf(answer) })}
            </p>
            <p className="drill-q">
              {glyphOf(answer, lang)} {nameOf(answer)} · {factOf(answer)}
            </p>
            <div className="drill-esel">
              <span className="esel-tag">🌿 {lang === "de" ? "Eselsbrücke" : "Memory hook"}</span>
              <p>
                <HookText text={lang === "de" ? answer.esel : answer.hook} />
              </p>
            </div>
            <button type="button" className="btn" onClick={() => deal()}>
              {t("drillNext")}
            </button>
          </div>
        ) : null}
      </div>
      )}

      <p className="drill-foot">{t("drillFoot")}</p>
    </section>
  );
}
