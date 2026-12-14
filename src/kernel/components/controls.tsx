"use client";

import type { ReactNode } from "react";
import { useLang } from "@/kernel/lib/i18n";
import { LAB_DE, deNum } from "@/kernel/lib/labStrings";

/**
 * Language-aware lab-string lookup: subscribes to the language context (so
 * controls re-render on switch) and translates via the exact-match lab
 * dictionary. Dynamic strings fall through with their numbers rewritten in
 * German notation (decimal comma). Also used by labs for composed canvas
 * labels and option labels.
 */
export function useTl(): (s: string) => string {
  const { lang } = useLang();
  return lang === "de" ? (s: string) => LAB_DE[s] ?? deNum(s) : (s: string) => s;
}

/* ---------- Slider over a continuous range ---------- */

export function Slider({
  label,
  min,
  max,
  step,
  value,
  onChange,
  fmt,
}: {
  label: string;
  min: number;
  max: number;
  step: number;
  value: number;
  onChange: (v: number) => void;
  fmt?: (v: number) => string;
}) {
  const tl = useTl();
  return (
    <div className="ctl-row">
      <label>{tl(label)}</label>
      <input
        type="range"
        aria-label={tl(label)}
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
      />
      <span className="read">{tl(fmt ? fmt(value) : String(value))}</span>
    </div>
  );
}

/* ---------- Slider over a discrete list of values ---------- */

export function PickSlider({
  label,
  values,
  index,
  onChange,
  fmt,
}: {
  label: string;
  values: number[];
  index: number;
  onChange: (index: number) => void;
  fmt: (v: number) => string;
}) {
  const tl = useTl();
  return (
    <div className="ctl-row">
      <label>{tl(label)}</label>
      <input
        type="range"
        aria-label={tl(label)}
        min={0}
        max={values.length - 1}
        step={1}
        value={index}
        onChange={(e) => onChange(Number(e.target.value))}
      />
      <span className="read">{tl(fmt(values[index]))}</span>
    </div>
  );
}

/* ---------- Segmented button group ---------- */

export function Segmented<T extends string>({
  label,
  options,
  value,
  onChange,
}: {
  label?: string;
  options: Array<{ value: T; label: string }>;
  value: T;
  onChange: (v: T) => void;
}) {
  const tl = useTl();
  return (
    <div className="ctl-row">
      {label ? <label>{tl(label)}</label> : null}
      <div className="seg">
        {options.map((o) => (
          <button
            key={o.value}
            type="button"
            className={`seg-btn${o.value === value ? " active" : ""}`}
            onClick={() => onChange(o.value)}
          >
            {tl(o.label)}
          </button>
        ))}
      </div>
    </div>
  );
}

/* ---------- A row of action buttons (step, run, reset…) ---------- */

export function Actions({
  label,
  actions,
}: {
  label?: string;
  actions: Array<{ label: string; onClick: () => void; active?: boolean; disabled?: boolean }>;
}) {
  const tl = useTl();
  return (
    <div className="ctl-row">
      {label ? <label>{tl(label)}</label> : null}
      <div className="seg">
        {actions.map((a) => (
          <button
            key={a.label}
            type="button"
            className={`seg-btn${a.active ? " active" : ""}`}
            aria-pressed={a.active === undefined ? undefined : a.active}
            disabled={a.disabled}
            onClick={a.onClick}
          >
            {tl(a.label)}
          </button>
        ))}
      </div>
    </div>
  );
}

/* ---------- On/off switch ---------- */

export function Toggle({
  label,
  value,
  onChange,
  on = "on",
  off = "off",
}: {
  label: string;
  value: boolean;
  onChange: (v: boolean) => void;
  on?: string;
  off?: string;
}) {
  const tl = useTl();
  return (
    <div className="ctl-row">
      <label>{tl(label)}</label>
      <button
        type="button"
        className={`seg-btn${value ? " active" : ""}`}
        aria-pressed={value}
        aria-label={tl(label)}
        onClick={() => onChange(!value)}
      >
        {tl(value ? on : off)}
      </button>
    </div>
  );
}

/* ---------- Select dropdown ---------- */

export function Select({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: Array<{ value: string; label: string }>;
  value: string;
  onChange: (v: string) => void;
}) {
  const tl = useTl();
  return (
    <div className="ctl-row">
      <label>{tl(label)}</label>
      <select aria-label={tl(label)} value={value} onChange={(e) => onChange(e.target.value)}>
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {tl(o.label)}
          </option>
        ))}
      </select>
    </div>
  );
}

/* ---------- Readout tiles ---------- */

export function Readouts({ children }: { children: ReactNode }) {
  return (
    // A live region: canvas pixels are invisible to a screen reader, so the
    // readouts are how a lab reports its state. Changes are announced politely.
    <div className="readouts" role="status" aria-live="polite" aria-atomic="false">
      {children}
    </div>
  );
}

export function Readout({
  label,
  value,
  tone,
}: {
  label: string;
  value: ReactNode;
  tone?: "warn" | "good" | "amber";
}) {
  const tl = useTl();
  return (
    <div className="ro">
      <div className="ro-label">{tl(label)}</div>
      <div className={`ro-val${tone ? ` ${tone}` : ""}`}>
        {typeof value === "string" ? tl(value) : value}
      </div>
    </div>
  );
}

export function Controls({ children }: { children: ReactNode }) {
  return <div className="controls">{children}</div>;
}

/* ---------- One-line text input ---------- */

export function TextField({
  label,
  value,
  onChange,
  maxLength = 40,
  mono,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  maxLength?: number;
  mono?: boolean;
}) {
  const tl = useTl();
  return (
    <div className="ctl-row">
      <label>{tl(label)}</label>
      <input
        type="text"
        className={`kn-field${mono ? " mono" : ""}`}
        aria-label={tl(label)}
        value={value}
        maxLength={maxLength}
        spellCheck={false}
        autoCapitalize="off"
        autoCorrect="off"
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  );
}

/* ---------- Multi-line code editor ---------- */

export function CodeField({
  label,
  value,
  onChange,
  rows = 12,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  rows?: number;
}) {
  const tl = useTl();
  return (
    <div className="kn-code-field">
      <label>
        <span>{tl(label)}</span>
        <textarea
          className="kn-field mono"
          aria-label={tl(label)}
          value={value}
          rows={rows}
          wrap="off"
          spellCheck={false}
          autoCapitalize="off"
          autoCorrect="off"
          onChange={(e) => onChange(e.target.value)}
        />
      </label>
    </div>
  );
}

/** A translated string inside the DOM markup of a lab (table headings, notes). */
export function T({ s }: { s: string }) {
  const tl = useTl();
  return <>{tl(s)}</>;
}
