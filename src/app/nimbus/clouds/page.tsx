"use client";

import Link from "next/link";
import { useState } from "react";
import CloudsTable, { CloudsList } from "@/nimbus/components/CloudsTable";
import CloudsDrill from "@/nimbus/components/CloudsDrill";
import { useT } from "@/nimbus/lib/i18n";

/**
 * The cloud-atlas page: the grouped reference (click any tile for its
 * identifying fact and memory hook), a searchable list with every hook visible at once, and
 * a drill whose misses feed the review deck — the counterpart to Catalyst's
 * periodic table, Helix's genetic code and Vector's SI table.
 */
export default function CloudsPage() {
  const t = useT();
  const [view, setView] = useState<"grid" | "list" | "drill">("grid");
  const [query, setQuery] = useState("");

  return (
    <div className="main-wide">
      <nav className="crumbs">
        <Link href="/nimbus">{t("allLessons")}</Link>
        <span className="chip">{t("atlasChip")}</span>
      </nav>

      <header className="lesson-head">
        <h1>{t("atlasTitle")}</h1>
        <p className="subtitle">{t("atlasLead")}</p>
      </header>

      <div className="pt-toolbar">
        <div className="seg">
          <button
            type="button"
            className={`seg-btn${view === "grid" ? " active" : ""}`}
            onClick={() => setView("grid")}
          >
            {t("atlasGridView")}
          </button>
          <button
            type="button"
            className={`seg-btn${view === "list" ? " active" : ""}`}
            onClick={() => setView("list")}
          >
            {t("atlasListView")}
          </button>
          <button
            type="button"
            className={`seg-btn${view === "drill" ? " active" : ""}`}
            onClick={() => setView("drill")}
          >
            🎯 {t("atlasDrillView")}
          </button>
        </div>
        {view === "list" ? (
          <input
            className="pt-search"
            placeholder={t("atlasSearch")}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        ) : null}
      </div>

      {view === "drill" ? <CloudsDrill /> : view === "grid" ? <CloudsTable /> : <CloudsList query={query} />}
    </div>
  );
}
