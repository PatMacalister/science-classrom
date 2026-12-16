"use client";

import Link from "next/link";
import FloorPlan, { entryId, StationList } from "@/zenith/components/FloorPlan";
import StationDrill from "@/zenith/components/StationDrill";
import { useT } from "@/zenith/lib/i18n";
import { useHashTarget, useScrollToTarget, useTargetState } from "@/shared/hashTarget";

/**
 * The floor plan: our schematic of the building on two levels (pick a
 * station for what the exhibit is, what it shows, its memory hook and the
 * lesson that simulates it), a searchable list with every hook visible at
 * once, and a drill whose misses feed the review deck.
 */
export default function FloorPlanPage() {
  const t = useT();
  // A deep link to one entry (…/floorplan#<id>) needs the grid, where the entry
  // is selected: view and filter fall back to their defaults for a new target.
  const target = useHashTarget(entryId);
  const [view, setView] = useTargetState<"grid" | "list" | "drill">(target, "grid");
  const [query, setQuery] = useTargetState(target, "");
  useScrollToTarget(target);

  return (
    <div className="main-wide">
      <nav className="crumbs">
        <Link href="/zenith">{t("allLessons")}</Link>
        <span className="chip">{t("refChip")}</span>
      </nav>

      <header className="lesson-head">
        <h1>{t("refTitle")}</h1>
        <p className="subtitle">{t("refLead")}</p>
        <p className="zn-unofficial">{t("unofficial")}</p>
      </header>

      <div className="pt-toolbar">
        <div className="seg">
          <button
            type="button"
            className={`seg-btn${view === "grid" ? " active" : ""}`}
            onClick={() => setView("grid")}
          >
            {t("refGridView")}
          </button>
          <button
            type="button"
            className={`seg-btn${view === "list" ? " active" : ""}`}
            onClick={() => setView("list")}
          >
            {t("refListView")}
          </button>
          <button
            type="button"
            className={`seg-btn${view === "drill" ? " active" : ""}`}
            onClick={() => setView("drill")}
          >
            🎯 {t("refDrillView")}
          </button>
        </div>
        {view === "list" ? (
          <input
            className="pt-search"
            placeholder={t("refSearch")}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        ) : null}
      </div>

      {view === "drill" ? <StationDrill /> : view === "grid" ? <FloorPlan /> : <StationList query={query} />}
    </div>
  );
}
