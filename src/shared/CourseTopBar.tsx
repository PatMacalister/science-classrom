"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState, type ReactNode } from "react";

type Lang = "en" | "de";

export interface TopBarLink {
  href: string;
  /** Visible label, emoji included ("🧪 Elements"). */
  label: string;
}

const UI = {
  en: { home: "All courses", more: "More", moreLabel: "More pages", language: "Language" },
  de: { home: "Alle Kurse", more: "Mehr", moreLabel: "Weitere Seiten", language: "Sprache" },
};

/**
 * The sticky top bar of a course, shared by every course's TopBar.
 *
 * Desktop: home icon, brand, search icon, the course's page links, language
 * switch and the progress chip — as it has always looked. On a phone
 * (≤ 640 px) it stays on one line: the brand shrinks to its emoji and short
 * name (ellipsised), the progress chip to a count ("3/22"), the page links
 * move into a "⋯" menu, and every control is a 40 px touch target. The
 * search icon and the language switch always stay visible.
 */
export default function CourseTopBar({
  emoji,
  name,
  href,
  links,
  searchTitle,
  lang,
  setLang,
  progressText,
  progressShort,
  extra,
}: {
  emoji: string;
  /** Short course name ("Catalyst"); " Academy" is added on wider screens. */
  name: string;
  href: string;
  links: TopBarLink[];
  searchTitle: string;
  lang: Lang;
  setLang: (l: Lang) => void;
  /** Full progress text ("3 / 22 complete"). */
  progressText: string;
  /** The same as a count for small screens ("3/22"). */
  progressShort: string;
  /** Extra control before the language switch (the sound toggle of the music courses). */
  extra?: ReactNode;
}) {
  const ui = UI[lang];
  return (
    <header className="topbar course-topbar">
      <div className="topbar-left">
        <Link className="topbar-home" href="/" title={ui.home} aria-label={ui.home}>
          ⌂
        </Link>
        <Link className="brand" href={href}>
          <span className="brand-emoji" aria-hidden="true">
            {emoji}
          </span>{" "}
          <span className="brand-name">
            {name}
            <span className="brand-tail"> Academy</span>
          </span>
        </Link>
      </div>
      <div className="topbar-right">
        <Link className="topbar-link topbar-search" href="/search" title={searchTitle} aria-label={searchTitle}>
          🔍
        </Link>
        {links.map((l) => (
          <Link key={l.href} className="topbar-link topbar-page" href={l.href}>
            {l.label}
          </Link>
        ))}
        {links.length ? <MoreMenu links={links} label={ui.moreLabel} text={ui.more} /> : null}
        {extra}
        <div className="lang-switch" role="group" aria-label={ui.language}>
          {(["en", "de"] as Lang[]).map((l) => (
            <button
              key={l}
              type="button"
              className={`lang-btn${lang === l ? " active" : ""}`}
              onClick={() => setLang(l)}
              aria-pressed={lang === l}
            >
              {l.toUpperCase()}
            </button>
          ))}
        </div>
        <span className="pill" suppressHydrationWarning>
          <span className="pill-long" suppressHydrationWarning>
            {progressText}
          </span>
          <span className="pill-short" aria-hidden="true" suppressHydrationWarning>
            {progressShort}
          </span>
        </span>
      </div>
    </header>
  );
}

/**
 * The "⋯" disclosure that holds the page links on a phone. A button with
 * aria-expanded opening a list of links right after it in the tab order;
 * closes on Escape (focus back to the button), on a tap or focus outside it,
 * and when a link is followed.
 */
function MoreMenu({ links, label, text }: { links: TopBarLink[]; label: string; text: string }) {
  const [open, setOpen] = useState(false);
  const boxRef = useRef<HTMLDivElement>(null);
  const btnRef = useRef<HTMLButtonElement>(null);
  const menuId = useId();

  useEffect(() => {
    if (!open) return;
    const outside = (target: EventTarget | null) => !(target instanceof Node && boxRef.current?.contains(target));
    const onPointer = (ev: PointerEvent) => {
      if (outside(ev.target)) setOpen(false);
    };
    const onFocus = (ev: FocusEvent) => {
      if (outside(ev.target)) setOpen(false);
    };
    const onKey = (ev: KeyboardEvent) => {
      if (ev.key === "Escape") {
        setOpen(false);
        btnRef.current?.focus();
      }
    };
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("focusin", onFocus);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("focusin", onFocus);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div className="topbar-more" ref={boxRef}>
      <button
        ref={btnRef}
        type="button"
        className="topbar-more-btn"
        aria-expanded={open}
        aria-controls={menuId}
        aria-label={label}
        title={text}
        onClick={() => setOpen((o) => !o)}
        onKeyDown={(ev) => {
          if (ev.key === "ArrowDown" && open) {
            ev.preventDefault();
            boxRef.current?.querySelector<HTMLElement>(".topbar-menu a")?.focus();
          }
        }}
      >
        <span aria-hidden="true">⋯</span>
      </button>
      <div id={menuId} className="topbar-menu" hidden={!open}>
        {links.map((l) => (
          <Link key={l.href} href={l.href} onClick={() => setOpen(false)}>
            {l.label}
          </Link>
        ))}
      </div>
    </div>
  );
}
