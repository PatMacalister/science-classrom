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

/** Scroll the element with this DOM id to the middle of the view once it is on the page. */
export function useScrollToTarget(domId: string): void {
  useEffect(() => {
    if (!domId) return;
    document.getElementById(domId)?.scrollIntoView({ block: "center", inline: "center" });
  }, [domId]);
}
