"use client";

import Link from "next/link";
import { useState } from "react";
import DevicesTable, { DevicesList } from "@/saga/components/DevicesTable";
import DevicesDrill from "@/saga/components/DevicesDrill";
import { useT } from "@/saga/lib/i18n";

/**
 * The Story Toolbox page: the grouped reference (click any tile for what the
 * device does and its memory hook), a searchable list with every hook visible
 * at once, and a drill whose misses feed the review deck — the counterpart to
 * the sibling courses' signature reference tables.
 */
export default function DevicesPage() {
  const t = useT();
  const [view, setView] = useState<"grid" | "list" | "drill">("grid");
  const [query, setQuery] = useState("");

  return (
    <div className="main-wide">
      <nav className="crumbs">
        <Link href="/saga">{t("allLessons")}</Link>
        <span className="chip">{t("tbChip")}</span>
      </nav>

      <header className="lesson-head">
        <h1>{t("tbTitle")}</h1>
        <p className="subtitle">{t("tbLead")}</p>
      </header>

      <div className="pt-toolbar">
        <div className="seg">
          <button
            type="button"
            className={`seg-btn${view === "grid" ? " active" : ""}`}
            onClick={() => setView("grid")}
          >
            {t("tbGridView")}
          </button>
          <button
            type="button"
            className={`seg-btn${view === "list" ? " active" : ""}`}
            onClick={() => setView("list")}
          >
            {t("tbListView")}
          </button>
          <button
            type="button"
            className={`seg-btn${view === "drill" ? " active" : ""}`}
            onClick={() => setView("drill")}
          >
            🎯 {t("tbDrillView")}
          </button>
        </div>
        {view === "list" ? (
          <input
            className="pt-search"
            placeholder={t("tbSearch")}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        ) : null}
      </div>

      {view === "drill" ? <DevicesDrill /> : view === "grid" ? <DevicesTable /> : <DevicesList query={query} />}
    </div>
  );
}
