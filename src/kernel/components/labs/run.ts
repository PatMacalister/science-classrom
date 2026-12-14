"use client";

import { useEffect, useRef } from "react";

/**
 * Calls `step` every `ms` milliseconds while `running` is true. The latest
 * `step` is used without restarting the timer, so a lab can pass a closure
 * over its current state.
 */
export function useAutoStep(running: boolean, ms: number, step: () => void) {
  const latest = useRef(step);
  useEffect(() => {
    latest.current = step;
  });
  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => latest.current(), ms);
    return () => window.clearInterval(id);
  }, [running, ms]);
}
