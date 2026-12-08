"use client";

import Link from "next/link";
import PracticeBody from "@/saga/components/Practice";
import { useT } from "@/saga/lib/i18n";
import { useProgress } from "@/shared/progress";

/**
 * Daily Practice: short, repeatable writing exercises with today's prompt, an
 * optional timer and scratch pad, and a streak log that turns them into a
 * habit. The body waits for the progress store to load, because it reads the
 * clock (the learner's local day) and localStorage — neither exists during
 * prerendering.
 */
export default function PracticePage() {
  const t = useT();
  const progress = useProgress();

  return (
    <div className="main-wide">
      <nav className="crumbs">
        <Link href="/saga">{t("allLessons")}</Link>
        <span className="chip">{t("prChip")}</span>
      </nav>

      <header className="lesson-head">
        <h1>{t("prTitle")}</h1>
        <p className="subtitle">{t("prLead")}</p>
      </header>

      {progress.ready ? <PracticeBody /> : null}
    </div>
  );
}
