"use client";

import Link from "next/link";
import { type CSSProperties, type ReactNode } from "react";
import {
  LEVELS,
  PLAN_H,
  PLAN_W,
  STATIONS,
  STATION_BY_ID,
  areaVar,
  type Area,
  type Level,
  type Station,
} from "@/zenith/lib/stations";
import { useHashTarget, useTargetState } from "@/shared/hashTarget";
import RefSheet from "@/shared/RefSheet";
import { useProgress } from "@/shared/progress";
import { useLang, useT, type UIKey } from "@/zenith/lib/i18n";

export const AREA_KEYS: Record<Area, UIKey> = {
  grounds: "areaGrounds",
  rotunda: "areaRotunda",
  eye: "areaEye",
  sky: "areaSky",
  domes: "areaDomes",
  connection: "areaConnection",
  edge: "areaEdge",
  depths: "areaDepths",
};

export const LEVEL_KEYS: Record<Level, UIKey> = { upper: "levelUpper", lower: "levelLower" };

/** Render a hook: text between *asterisks* becomes bold. */
export function HookText({ text }: { text: string }): ReactNode {
  return (
    <>
      {text.split("*").map((p, i) => (i % 2 === 1 ? <b key={i}>{p}</b> : <span key={i}>{p}</span>))}
    </>
  );
}

function stationStyle(s: Station): CSSProperties {
  // the shared detail and list styles read --aa, the drill styles --cat — serve both
  return { "--aa": areaVar(s.area), "--cat": areaVar(s.area) } as CSSProperties;
}

export function StationDetail({ station, visited }: { station: Station; visited: boolean }) {
  const t = useT();
  const { lang } = useLang();
  const de = lang === "de";
  return (
    <div className="codon-detail zn-detail" style={stationStyle(station)}>
      <div className="codon-big">
        <span className="c-code">{station.num}</span>
      </div>
      <div className="codon-info">
        <h3>{de ? station.nameDe : station.name}</h3>
        <div className="codon-facts">
          <span>
            {t(AREA_KEYS[station.area])} · {t(LEVEL_KEYS[station.level])}
          </span>
          {visited ? <span className="c-start">✓ {t("planVisited")}</span> : null}
        </div>
        <dl className="zn-dl">
          <dt>{t("planWhatIs")}</dt>
          <dd>{de ? station.factDe : station.fact}</dd>
          <dt>{t("planWhatShows")}</dt>
          <dd>{de ? station.useDe : station.use}</dd>
        </dl>
        <Link className="btn small" href={`/zenith/lesson/${station.lesson}`}>
          {t("openExhibit")}
        </Link>
      </div>
      <div className="codon-hook">
        <span className="esel-tag">🏛️ {de ? "Eselsbrücke" : "Memory hook"}</span>
        <p>
          <HookText text={de ? station.esel : station.hook} />
        </p>
      </div>
    </div>
  );
}

/** The station a URL fragment names, or "" — exported for the page, which resets its view for a deep link. */
export function entryId(fragment: string): string {
  return Object.hasOwn(STATION_BY_ID, fragment) ? fragment : "";
}

/*
 * The two drawings. They are our own diagram of which rooms exist and how
 * they connect, from the descriptions in our sources: wings left and right of
 * a rotunda, a large dome behind it, a lawn in front; below, a corridor, a
 * mezzanine and a hall. Nothing in them is measured.
 */
function UpperPlan({ label }: { label: (k: UIKey) => string }) {
  return (
    <>
      {/* lawn and pavement */}
      <rect className="zn-room zn-grounds" x="20" y="326" width="300" height="100" rx="14" />
      <path className="zn-path" d="M170 326 V 300" />
      <path className="zn-pave" d="M206 356 H 310" />
      <text className="zn-label" x="34" y="346">{label("areaGrounds")}</text>
      {/* planetarium under the central dome */}
      <circle className="zn-room zn-domes" cx="170" cy="92" r="66" />
      <circle className="zn-dome" cx="170" cy="92" r="58" />
      <text className="zn-label" x="170" y="50" textAnchor="middle">{label("planPlanetarium")}</text>
      <path className="zn-path" d="M170 158 V 180" />
      {/* wings */}
      <rect className="zn-room zn-sky" x="12" y="158" width="108" height="154" rx="12" />
      <rect className="zn-room zn-eye" x="220" y="158" width="108" height="154" rx="12" />
      <text className="zn-label" x="66" y="150" textAnchor="middle">{label("areaSky")}</text>
      <text className="zn-label" x="274" y="150" textAnchor="middle">{label("areaEye")}</text>
      {/* the small domes on the roof at the ends of the wings */}
      <circle className="zn-dome" cx="38" cy="186" r="25" />
      <circle className="zn-dome" cx="302" cy="186" r="25" />
      {/* rotunda */}
      <circle className="zn-room zn-rotunda" cx="170" cy="230" r="52" />
      <path className="zn-path" d="M120 230 H 118 M222 230 H 220" />
      <text className="zn-label" x="170" y="172" textAnchor="middle">{label("areaRotunda")}</text>
    </>
  );
}

function LowerPlan({ label }: { label: (k: UIKey) => string }) {
  return (
    <>
      {/* corridor down from the main building */}
      <rect className="zn-room zn-connection" x="20" y="20" width="48" height="300" rx="12" />
      <text className="zn-label" x="44" y="40" textAnchor="middle">↓</text>
      <text className="zn-label zn-vertical" transform="translate(34 300) rotate(-90)">{label("areaConnection")}</text>
      <path className="zn-path" d="M68 290 H 84" />
      {/* mezzanine */}
      <rect className="zn-room zn-edge" x="84" y="30" width="236" height="96" rx="12" />
      <text className="zn-label" x="202" y="22" textAnchor="middle">{label("areaEdge")}</text>
      <path className="zn-path" d="M202 126 V 150" />
      {/* the hall */}
      <rect className="zn-room zn-depths" x="84" y="150" width="236" height="270" rx="12" />
      <text className="zn-label" x="96" y="170">{label("areaDepths")}</text>
      {/* the small room beneath the model of the Earth */}
      <rect className="zn-room zn-inner" x="218" y="258" width="98" height="76" rx="8" />
      <text className="zn-label zn-small" x="267" y="252" textAnchor="middle">{label("planSmallRoom")}</text>
      {/* the photograph on the north wall */}
      <path className="zn-wall" d="M98 414 H 306" />
      <text className="zn-label zn-small" x="202" y="434" textAnchor="middle">{label("planNorthWall")}</text>
    </>
  );
}

/**
 * The plan view: two levels with a switch, every station a button on our
 * schematic. Picking one opens what the exhibit is, what it shows, its memory
 * hook and a link to the lesson that simulates it. Stations whose lesson is
 * complete are marked as visited.
 */
export default function FloorPlan() {
  const t = useT();
  const { lang } = useLang();
  const progress = useProgress();
  // a deep link (…/floorplan#<id>, as /search writes them) opens on that station
  const target = useHashTarget(entryId);
  const [picked, setPicked] = useTargetState<string>(target, target || "foucault-pendulum");
  const station = STATION_BY_ID[picked] ?? STATIONS[0];
  const [level, setLevel] = useTargetState<Level>(target, target ? STATION_BY_ID[target].level : "upper");
  // on a phone the detail opens as a bottom sheet after a tap or a deep link
  const [sheetOpen, setSheetOpen] = useTargetState<boolean>(target, target !== "");
  const visited = (s: Station) => progress.ready && progress.isComplete(s.lesson);
  const onLevel = STATIONS.filter((s) => s.level === level);
  const seen = STATIONS.filter(visited).length;

  return (
    <div className="codon-wrap">
      <div className="pt-toolbar zn-levels">
        <div className="seg" role="group" aria-label={t("planLevelSwitch")}>
          {LEVELS.map((l) => (
            <button
              key={l}
              type="button"
              className={`seg-btn${level === l ? " active" : ""}`}
              aria-pressed={level === l}
              onClick={() => {
                setLevel(l);
                // the detail follows the level: show its first station unless the picked one is already there
                if (STATION_BY_ID[picked]?.level !== l) setPicked(STATIONS.find((s) => s.level === l)!.id);
              }}
            >
              {t(LEVEL_KEYS[l])}
            </button>
          ))}
        </div>
        <span className="drill-count" suppressHydrationWarning>
          {t("planSeen", { n: seen, total: STATIONS.length })}
        </span>
      </div>

      <div className="zn-layout">
        <div className="zn-plan-col">
          <div className="zn-plan" style={{ aspectRatio: `${PLAN_W} / ${PLAN_H}` }}>
            <svg viewBox={`0 0 ${PLAN_W} ${PLAN_H}`} role="img" aria-label={t(level === "upper" ? "planAltUpper" : "planAltLower")}>
              {level === "upper" ? <UpperPlan label={(k) => t(k)} /> : <LowerPlan label={(k) => t(k)} />}
            </svg>
            {onLevel.map((s) => {
              const name = lang === "de" ? s.nameDe : s.name;
              const done = visited(s);
              return (
                <button
                  key={s.id}
                  id={s.id}
                  type="button"
                  className={`zn-stop${picked === s.id ? " selected" : ""}${done ? " visited" : ""}${target === s.id ? " ref-target" : ""}`}
                  style={{ ...stationStyle(s), left: `${(s.x / PLAN_W) * 100}%`, top: `${(s.y / PLAN_H) * 100}%` }}
                  aria-pressed={picked === s.id}
                  aria-label={`${s.num}: ${name}${done ? ` (${t("planVisited")})` : ""}`}
                  title={name}
                  onClick={() => {
                    setPicked(s.id);
                    setSheetOpen(true);
                  }}
                >
                  {s.num}
                  {done ? <span className="zn-tick" aria-hidden="true">✓</span> : null}
                </button>
              );
            })}
          </div>
          <p className="zn-note">{t("planNote")}</p>
        </div>
        <RefSheet open={sheetOpen} onClose={() => setSheetOpen(false)} lang={lang} anchorKey={picked}>
          <StationDetail station={station} visited={visited(station)} />
        </RefSheet>
      </div>

      <ol className="zn-legend">
        {onLevel.map((s) => (
          <li key={s.id} value={s.num} style={stationStyle(s)}>
            <button
              type="button"
              className={`zn-legend-btn${picked === s.id ? " active" : ""}`}
              onClick={() => {
                setPicked(s.id);
                setSheetOpen(true);
              }}
            >
              <span className="aa-dot" />
              {lang === "de" ? s.nameDe : s.name}
              {visited(s) ? " ✓" : ""}
            </button>
          </li>
        ))}
      </ol>
    </div>
  );
}

/** Searchable list of all stations with every hook visible at once. */
export function StationList({ query }: { query: string }) {
  const t = useT();
  const { lang } = useLang();
  const de = lang === "de";
  const q = query.trim().toLowerCase();
  const rows = STATIONS.filter(
    (s) =>
      !q ||
      s.name.toLowerCase().includes(q) ||
      s.nameDe.toLowerCase().includes(q) ||
      s.fact.toLowerCase().includes(q) ||
      s.factDe.toLowerCase().includes(q) ||
      (de ? s.useDe : s.use).toLowerCase().includes(q) ||
      t(AREA_KEYS[s.area]).toLowerCase().includes(q) ||
      (de ? s.esel : s.hook).toLowerCase().replace(/\*/g, "").includes(q)
  );

  if (rows.length === 0) return <p className="pt-empty">{t("refNoHit", { q: query.trim() })}</p>;

  return (
    <div className="pt-list-wrap">
      <table className="pt-list">
        <thead>
          <tr>
            <th>{t("refColSymbol")}</th>
            <th>{t("colName")}</th>
            <th>{t("refColMeaning")}</th>
            <th>{t("colEsel")}</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((s) => (
            <tr key={s.id} style={stationStyle(s)}>
              <td className="cell-sym">
                <span className="cell-z">{s.num}</span>
              </td>
              <td>
                <span className="aa-dot" title={t(AREA_KEYS[s.area])} />
                <Link href={`/zenith/lesson/${s.lesson}`}>{de ? s.nameDe : s.name}</Link>
                <br />
                <small>
                  {t(AREA_KEYS[s.area])} · {t(LEVEL_KEYS[s.level])}
                </small>
              </td>
              <td className="zn-cell-text">
                {de ? s.factDe : s.fact}
                <br />→ {de ? s.useDe : s.use}
              </td>
              <td className="cell-esel">
                <HookText text={de ? s.esel : s.hook} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
