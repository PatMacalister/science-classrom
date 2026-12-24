"use client";

import Link from "next/link";
import FormulaTable, { entryId, FormulaList } from "@/kelvin/components/FormulaTable";
import FormulaDrill from "@/kelvin/components/FormulaDrill";
import { useT } from "@/kelvin/lib/i18n";
import { useHashTarget, useScrollToTarget, useTargetState } from "@/shared/hashTarget";

/**
 * The formula sheet: the grouped reference (click any tile for what it says,
 * when to use it and its memory hook), a searchable list with every hook
 * visible at once, and a drill whose misses feed the review deck — the counterpart to Catalyst's
 * periodic table, Helix's genetic code and Vector's SI table.
 */
export default function FormulasPage() {
  const t = useT();
  // A deep link to one entry (…/formulas#<id>) needs the grid, where the entry
  // is selected: view and filter fall back to their defaults for a new target.
  const target = useHashTarget(entryId);
  const [view, setView] = useTargetState<"grid" | "list" | "drill">(target, "grid");
  const [query, setQuery] = useTargetState(target, "");
  useScrollToTarget(target);

  return (
    <div className="main-wide">
      <nav className="crumbs">
        <Link href="/kelvin">{t("allLessons")}</Link>
        <span className="chip">{t("refChip")}</span>
      </nav>

      <header className="lesson-head">
        <h1>{t("refTitle")}</h1>
        <p className="subtitle">{t("refLead")}</p>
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

      {view === "drill" ? <FormulaDrill /> : view === "grid" ? <FormulaTable /> : <FormulaList query={query} />}
    </div>
  );
}
