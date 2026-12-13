"use client";

import { useEffect, useState, useSyncExternalStore } from "react";

/**
 * Deep links into a reference page: /<course>/<page>#<entry id>, as the
 * search page writes them. The page selects that entry and scrolls it into
 * view.
 *
 * The fragment only exists in the browser, so it is read through
 * useSyncExternalStore: the server render and the hydration pass see "" (the
 * same markup on both sides), and React re-renders with the real fragment
 * straight after — also when the URL is only put in place once a client-side
 * navigation commits.
 */

function subscribe(onChange: () => void): () => void {
  window.addEventListener("hashchange", onChange);
  window.addEventListener("popstate", onChange);
  return () => {
    window.removeEventListener("hashchange", onChange);
    window.removeEventListener("popstate", onChange);
  };
}

function readHash(): string {
  const raw = window.location.hash.slice(1);
  try {
    return decodeURIComponent(raw);
  } catch {
    return raw;
  }
}

const noHash = () => "";

/**
 * The URL fragment if it names one of the page's entries, else "". `toId` maps
 * the fragment onto an entry id (or "" when there is no such entry), so other
 * fragments — the sync link's #sync=… for one — are ignored.
 */
export function useHashTarget(toId: (fragment: string) => string): string {
  const fragment = useSyncExternalStore(subscribe, readHash, noHash);
  return fragment ? toId(fragment.toLowerCase()) : "";
}

/**
 * State that belongs to one deep-link target: it starts at `initial` and goes
 * back to `initial` whenever `target` changes. A page keeps its view, its
 * filter and its picked entry in this, so arriving on #quartz shows quartz
 * whatever was open before — without setting state from an effect.
 */
export function useTargetState<T>(target: string, initial: T): [T, (value: T) => void] {
  const [held, setHeld] = useState({ target, value: initial });
  const value = held.target === target ? held.value : initial;
  return [value, (next: T) => setHeld({ target, value: next })];
}

/**
 * Bring an element into the part of the window that is really visible: below
 * the sticky top bar and above an open bottom sheet (RefSheet on a phone).
 * "center" centres it there; "ifNeeded" only scrolls when it is (partly)
 * hidden. Scrolls instantly, so a later call is never undone by an animation
 * that is still running. Inside a sideways-scrolling grid (the periodic
 * table) it is centred horizontally too.
 */
export function revealElement(el: HTMLElement, mode: "center" | "ifNeeded" = "center"): void {
  const bar = document.querySelector(".topbar");
  const top = (bar ? Math.max(0, bar.getBoundingClientRect().bottom) : 0) + 8;
  let bottom = window.innerHeight - 8;
  const sheet = document.querySelector<HTMLElement>(".ref-sheet.open");
  if (sheet && getComputedStyle(sheet).position === "fixed") bottom = sheet.getBoundingClientRect().top - 8;
  el.scrollIntoView({ block: "nearest", inline: "center", behavior: "instant" });
  const r = el.getBoundingClientRect();
  if (mode === "ifNeeded" && r.top >= top && r.bottom <= bottom) return;
  const want = top + Math.max(0, (bottom - top - r.height) / 2);
  window.scrollBy({ top: r.top - want, behavior: "instant" });
}

/**
 * Scroll the element with this DOM id to the middle of the visible area once
 * it is on the page. On a client-side navigation the router scrolls to the
 * fragment itself, sometimes after this effect has run, so the position is
 * settled again on the next frames.
 */
export function useScrollToTarget(domId: string): void {
  useEffect(() => {
    if (!domId) return;
    const run = () => {
      const el = document.getElementById(domId);
      if (el) revealElement(el);
    };
    run();
    let raf = requestAnimationFrame(() => {
      run();
      raf = requestAnimationFrame(run);
    });
    const late = window.setTimeout(run, 300);
    return () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(late);
    };
  }, [domId]);
}
