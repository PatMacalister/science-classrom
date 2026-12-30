"use client";

import { useEffect, useRef, useState } from "react";
import { depict, type DrawMode } from "@/carbon/lib/chem/layout";
import { parse, type Mol as Molecule } from "@/carbon/lib/chem/mol";

/**
 * A structural formula as inline SVG, drawn by the course's own layout
 * (lib/chem/layout.ts) from line notation or from a molecule graph. Used in
 * the theory text, on the Group Table and in the labs. The picture is drawn
 * in real pixels: on a narrow screen the bonds get shorter, the letters keep
 * their size, and a structure that still does not fit scrolls sideways
 * inside its own box.
 */

/** The width of an element in CSS pixels, kept up to date. */
export function useWidth<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [width, setWidth] = useState(0);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver((entries) => setWidth(Math.floor(entries[0].contentRect.width)));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  return [ref, width] as const;
}

/** Shortest bond, in pixels, before the drawing scrolls instead of shrinking. */
export const MIN_BOND = 20;

/** Pixels per bond length so that `units` bond lengths fit into `width`. */
export function fitBond(wanted: number, units: number, width: number, least = MIN_BOND): number {
  if (!width) return wanted;
  return Math.max(least, Math.min(wanted, width / units));
}

/** Letter size in pixels for a bond length in pixels. */
export const letterSize = (bondPx: number) => Math.max(12.5, Math.min(16, bondPx * 0.5));

export const ELEMENT_COLOR: Record<string, string> = {
  C: "var(--text)",
  H: "var(--muted)",
  O: "#f26d6d",
  N: "#4cc9f0",
  S: "#ffd166",
  F: "#86efac",
  Cl: "#4ade80",
  Br: "#e0915a",
};

function safeParse(s: string): Molecule | null {
  try {
    return parse(s);
  } catch {
    return null;
  }
}

export default function Mol({
  smiles,
  mol,
  mode = "skeletal",
  bond = 30,
  least = MIN_BOND,
  maxWidth,
  highlight,
  label,
  caption,
}: {
  /** The structure in line notation … */
  smiles?: string;
  /** … or as a graph. */
  mol?: Molecule;
  mode?: DrawMode;
  /** Pixels per bond length. */
  bond?: number;
  /** Shortest bond in pixels before the drawing scrolls sideways. */
  least?: number;
  maxWidth?: number;
  /** Atoms to mark (a functional group, a stereocentre). */
  highlight?: number[];
  /** What a screen reader says for the picture. */
  label: string;
  /** Text shown under the drawing. */
  caption?: string;
}) {
  const [ref, width] = useWidth<HTMLDivElement>();
  const m = mol ?? (smiles ? safeParse(smiles) : null);
  if (!m || !m.atoms.length) return null;
  const d = depict(m, mode);
  const pad = 0.3;
  const w = d.box.x1 - d.box.x0 + 2 * pad;
  const h = d.box.y1 - d.box.y0 + 2 * pad;
  const px = fitBond(bond, w, Math.min(width || Infinity, maxWidth ?? Infinity) === Infinity ? 0 : Math.min(width || Infinity, maxWidth ?? Infinity), least);
  const marked = new Set(highlight ?? []);
  const fs = letterSize(px) / px;
  const svg = (
    <div className="cb-molbox" ref={ref}>
      <svg className="cb-mol" role="img" aria-label={label} viewBox={`${d.box.x0 - pad} ${d.box.y0 - pad} ${w} ${h}`} width={Math.round(w * px)} height={Math.round(h * px)}>
        {m.bonds.map((bd, k) =>
          marked.has(bd.a) && marked.has(bd.b) ? (
            <line key={`m${k}`} x1={d.x[bd.a]} y1={d.y[bd.a]} x2={d.x[bd.b]} y2={d.y[bd.b]} stroke="var(--accent)" strokeOpacity={0.3} strokeWidth={0.5} strokeLinecap="round" />
          ) : null,
        )}
        {[...marked].map((i) => (
          <circle key={`c${i}`} cx={d.x[i]} cy={d.y[i]} r={0.33} fill="var(--accent)" fillOpacity={0.3} />
        ))}
        {d.lines.map((l, k) => (
          <line key={k} x1={l.x1} y1={l.y1} x2={l.x2} y2={l.y2} stroke="var(--text)" strokeWidth={1.6 / px} strokeLinecap="round" />
        ))}
        {d.labels.map((l, k) => (
          <text key={k} x={l.anchor === "middle" ? l.x : d.x[l.atom] + (l.x - d.x[l.atom]) * (fs / 0.5)} y={l.y} fontSize={fs} textAnchor={l.anchor} dominantBaseline="central" fill={ELEMENT_COLOR[l.el] ?? "var(--text)"} fontFamily="'Segoe UI', system-ui, sans-serif">
            {l.text}
          </text>
        ))}
      </svg>
    </div>
  );
  if (!caption) return svg;
  return (
    <figure className="cb-fig">
      {svg}
      <figcaption>{caption}</figcaption>
    </figure>
  );
}

/** Several structures side by side with captions (wraps on a phone). */
export function MolRow({ children }: { children: React.ReactNode }) {
  return <div className="cb-molrow">{children}</div>;
}
