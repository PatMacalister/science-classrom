"use client";

import Link from "next/link";
import FieldGuideTable, { entryId, FieldGuideList } from "@/biome/components/FieldGuideTable";
import FieldGuideDrill from "@/biome/components/FieldGuideDrill";
import { useT } from "@/biome/lib/i18n";
import { useHashTarget, useScrollToTarget, useTargetState } from "@/shared/hashTarget";

/**
 * The field-guide page: the grouped reference (click any tile for its
 * identifying fact and memory hook), a searchable list with every hook visible at once, and
 * a drill whose misses feed the review deck — the counterpart to Catalyst's
 * periodic table, Helix's genetic code and Vector's SI table.
 */
export default function FieldGuidePage() {
  const t = useT();
  // A deep link to one entry (…/field-guide#<id>) needs the grid, where the entry
  // is selected: view and filter fall back to their defaults for a new target.
  const target = useHashTarget(entryId);
  const [view, setView] = useTargetState<"grid" | "list" | "drill">(target, "grid");
  const [query, setQuery] = useTargetState(target, "");
  useScrollToTarget(target);

  return (
    <div className="main-wide">
      <nav className="crumbs">
        <Link href="/biome">{t("allLessons")}</Link>
        <span className="chip">{t("guideChip")}</span>
      </nav>

      <header className="lesson-head">
        <h1>{t("guideTitle")}</h1>
        <p className="subtitle">{t("guideLead")}</p>
      </header>

      <div className="pt-toolbar">
        <div className="seg">
          <button
            type="button"
            className={`seg-btn${view === "grid" ? " active" : ""}`}
            onClick={() => setView("grid")}
          >
            {t("guideGridView")}
          </button>
          <button
            type="button"
            className={`seg-btn${view === "list" ? " active" : ""}`}
            onClick={() => setView("list")}
          >
            {t("guideListView")}
          </button>
          <button
            type="button"
            className={`seg-btn${view === "drill" ? " active" : ""}`}
            onClick={() => setView("drill")}
          >
            🎯 {t("guideDrillView")}
          </button>
        </div>
        {view === "list" ? (
          <input
            className="pt-search"
            placeholder={t("guideSearch")}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        ) : null}
      </div>

      {view === "drill" ? <FieldGuideDrill /> : view === "grid" ? <FieldGuideTable /> : <FieldGuideList query={query} />}
    </div>
  );
}
