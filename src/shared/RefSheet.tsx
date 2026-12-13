"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { revealElement } from "./hashTarget";

const UI = {
  en: { close: "Close", closeLabel: "Close the details" },
  de: { close: "Schließen", closeLabel: "Details schließen" },
};

/**
 * The detail card of a reference page (element, codon, part, device …).
 *
 * On a desktop it stays where the page puts it, next to or under the grid.
 * On a phone (≤ 640 px) the grid is long and the card would sit a screen or
 * two away from the tile that was tapped, so while `open` it slides up as a
 * bottom sheet over the page instead: the grid keeps its scroll position, the
 * picked tile is kept visible above the sheet, and the sheet closes with its
 * button or Escape. It is not modal: focus stays on the tile, the rest of the
 * page stays usable, and picking another tile simply updates the sheet.
 * Closed, the card is shown in its usual place in the page.
 *
 * The page decides when it is open: after a tile is tapped, and when a deep
 * link (#id) selects an entry. `anchorKey` (the picked entry) re-runs the
 * "keep the tile visible" step when the selection changes.
 */
export default function RefSheet({
  open,
  onClose,
  lang,
  anchorKey,
  children,
}: {
  open: boolean;
  onClose: () => void;
  lang: "en" | "de";
  anchorKey?: string | number | null;
  children: ReactNode;
}) {
  const ui = lang === "de" ? UI.de : UI.en;
  const sheetRef = useRef<HTMLDivElement>(null);
  const spacerRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef(onClose);

  useEffect(() => {
    closeRef.current = onClose;
  });

  /** The picked tile: the selected one in the grid this sheet belongs to. */
  const anchor = () => sheetRef.current?.parentElement?.querySelector<HTMLElement>(".selected") ?? null;

  useEffect(() => {
    const sheet = sheetRef.current;
    const spacer = spacerRef.current;
    if (!open || !sheet || !spacer) return;
    const phone = window.matchMedia("(max-width: 640px)");
    // the page gets room at the bottom for the sheet, so the last row of tiles can be scrolled above it
    const fit = () => {
      spacer.style.height = phone.matches ? `${sheet.offsetHeight}px` : "";
    };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(sheet);
    const onKey = (ev: KeyboardEvent) => {
      if (ev.key === "Escape" && phone.matches) closeRef.current();
    };
    document.addEventListener("keydown", onKey);
    // after the page's own deep-link scroll: keep the picked tile clear of the sheet
    const raf = requestAnimationFrame(() => {
      const a = sheet.parentElement?.querySelector<HTMLElement>(".selected");
      if (a && phone.matches) revealElement(a, "ifNeeded");
    });
    return () => {
      ro.disconnect();
      cancelAnimationFrame(raf);
      document.removeEventListener("keydown", onKey);
      spacer.style.height = "";
    };
  }, [open, anchorKey]);

  return (
    <>
      <div ref={sheetRef} className={`ref-sheet${open ? " open" : ""}`}>
        <div className="ref-sheet-head">
          <span className="ref-sheet-grip" aria-hidden="true" />
          <button
            type="button"
            className="ref-sheet-close"
            aria-label={ui.closeLabel}
            onClick={() => {
              // focus goes back to the tile the sheet belongs to, not to the top of the page
              anchor()?.focus({ preventScroll: true });
              onClose();
            }}
          >
            <span aria-hidden="true">✕</span> {ui.close}
          </button>
        </div>
        {children}
      </div>
      <div ref={spacerRef} className="ref-sheet-spacer" aria-hidden="true" />
    </>
  );
}
