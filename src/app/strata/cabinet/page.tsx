"use client";

import Link from "next/link";
import CabinetTable, { entryId, CabinetList } from "@/strata/components/CabinetTable";
import CabinetDrill from "@/strata/components/CabinetDrill";
import { useT } from "@/strata/lib/i18n";
import { useHashTarget, useScrollToTarget, useTargetState } from "@/shared/hashTarget";

/**
 * The cabinet page: the grouped reference (click any tile for its
 * identifying fact and memory hook), a searchable list with every hook visible at once, and
 * a drill whose misses feed the review deck — the counterpart to Catalyst's
 * periodic table, Helix's genetic code and Vector's SI table.
 */
export default function CabinetPage() {
  const t = useT();
  // A deep link to one entry (…/cabinet#<id>) needs the grid, where the entry
  // is selected: view and filter fall back to their defaults for a new target.
  const target = useHashTarget(entryId);
  const [view, setView] = useTargetState<"grid" | "list" | "drill">(target, "grid");
  const [query, setQuery] = useTargetState(target, "");
  useScrollToTarget(target);

  return (
    <div className="main-wide">
      <nav className="crumbs">
        <Link href="/strata">{t("allLessons")}</Link>
        <span className="chip">{t("cabChip")}</span>
      </nav>

      <header className="lesson-head">
        <h1>{t("cabTitle")}</h1>
        <p className="subtitle">{t("cabLead")}</p>
      </header>

      <div className="pt-toolbar">
        <div className="seg">
          <button
            type="button"
            className={`seg-btn${view === "grid" ? " active" : ""}`}
            onClick={() => setView("grid")}
          >
            {t("cabGridView")}
          </button>
          <button
            type="button"
            className={`seg-btn${view === "list" ? " active" : ""}`}
            onClick={() => setView("list")}
          >
            {t("cabListView")}
          </button>
          <button
            type="button"
            className={`seg-btn${view === "drill" ? " active" : ""}`}
            onClick={() => setView("drill")}
          >
            🎯 {t("cabDrillView")}
          </button>
        </div>
        {view === "list" ? (
          <input
            className="pt-search"
            placeholder={t("cabSearch")}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        ) : null}
      </div>

      {view === "drill" ? <CabinetDrill /> : view === "grid" ? <CabinetTable /> : <CabinetList query={query} />}
    </div>
  );
}
