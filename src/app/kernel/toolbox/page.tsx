"use client";

import Link from "next/link";
import ToolboxTable, { entryId, ToolboxList } from "@/kernel/components/ToolboxTable";
import ToolboxDrill from "@/kernel/components/ToolboxDrill";
import { useT } from "@/kernel/lib/i18n";
import { useHashTarget, useScrollToTarget, useTargetState } from "@/shared/hashTarget";

/**
 * The toolbox page: the grouped reference (click any tile for what it is,
 * what it costs and its memory hook), a searchable list with every hook
 * visible at once, and a drill whose misses feed the review deck — the counterpart to Catalyst's
 * periodic table, Helix's genetic code and Vector's SI table.
 */
export default function ToolboxPage() {
  const t = useT();
  // A deep link to one entry (…/toolbox#<id>) needs the grid, where the entry
  // is selected: view and filter fall back to their defaults for a new target.
  const target = useHashTarget(entryId);
  const [view, setView] = useTargetState<"grid" | "list" | "drill">(target, "grid");
  const [query, setQuery] = useTargetState(target, "");
  useScrollToTarget(target);

  return (
    <div className="main-wide">
      <nav className="crumbs">
        <Link href="/kernel">{t("allLessons")}</Link>
        <span className="chip">{t("toolChip")}</span>
      </nav>

      <header className="lesson-head">
        <h1>{t("toolTitle")}</h1>
        <p className="subtitle">{t("toolLead")}</p>
      </header>

      <div className="pt-toolbar">
        <div className="seg">
          <button
            type="button"
            className={`seg-btn${view === "grid" ? " active" : ""}`}
            onClick={() => setView("grid")}
          >
            {t("toolGridView")}
          </button>
          <button
            type="button"
            className={`seg-btn${view === "list" ? " active" : ""}`}
            onClick={() => setView("list")}
          >
            {t("toolListView")}
          </button>
          <button
            type="button"
            className={`seg-btn${view === "drill" ? " active" : ""}`}
            onClick={() => setView("drill")}
          >
            🎯 {t("toolDrillView")}
          </button>
        </div>
        {view === "list" ? (
          <input
            className="pt-search"
            placeholder={t("toolSearch")}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        ) : null}
      </div>

      {view === "drill" ? <ToolboxDrill /> : view === "grid" ? <ToolboxTable /> : <ToolboxList query={query} />}
    </div>
  );
}
