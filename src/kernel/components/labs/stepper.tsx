"use client";

import { useState } from "react";
import { Actions, PickSlider, Slider, useTl } from "@/kernel/components/controls";
import { useAutoStep } from "./run";

/**
 * The transport of a step-through lab. A lab computes the whole record of
 * what its algorithm does (every comparison, every machine cycle) from its
 * inputs; the stepper only holds how far into that record the display is.
 * Stepping, running, pausing, going back and resetting all move that one
 * number, so nothing can get out of step with anything else.
 */
export interface Stepper {
  step: number;
  max: number;
  running: boolean;
  speedIdx: number;
  setStep: (n: number) => void;
  setRunning: (on: boolean) => void;
  setSpeedIdx: (i: number) => void;
  /** Back to the start (step `home`, normally 0) and paused; call it when an input changes. */
  reset: () => void;
}

/** Steps per second. */
const SPEEDS = [1, 2, 4, 8, 16, 32];

export function useStepper(max: number, startSpeed = 1, home = 0): Stepper {
  const [raw, setRaw] = useState(home);
  const [wantRun, setWantRun] = useState(false);
  const [speedIdx, setSpeedIdx] = useState(startSpeed);
  const step = Math.min(raw, max);
  const running = wantRun && step < max;
  useAutoStep(running, 1000 / SPEEDS[speedIdx], () => setRaw((s) => Math.min(max, s + 1)));
  return {
    step,
    max,
    running,
    speedIdx,
    setStep: (n) => setRaw(Math.max(0, Math.min(max, n))),
    setRunning: setWantRun,
    setSpeedIdx,
    reset: () => {
      setRaw(home);
      setWantRun(false);
    },
  };
}

/** Back / Step / Run or Pause / Reset, a position slider and the speed. */
export function StepBar({ s, unit = "Step" }: { s: Stepper; unit?: string }) {
  const tl = useTl();
  return (
    <>
      <Actions
        actions={[
          { label: "◀ Back", onClick: () => { s.setRunning(false); s.setStep(s.step - 1); }, disabled: s.step <= 0 },
          { label: "Step ▶", onClick: () => { s.setRunning(false); s.setStep(s.step + 1); }, disabled: s.step >= s.max },
          {
            label: s.running ? "⏸ Pause" : "▶ Run",
            onClick: () => {
              if (s.running) s.setRunning(false);
              else {
                if (s.step >= s.max) s.setStep(0);
                s.setRunning(true);
              }
            },
            active: s.running,
            disabled: s.max === 0,
          },
          { label: "↺ Reset", onClick: s.reset },
        ]}
      />
      <Slider label={unit} min={0} max={Math.max(1, s.max)} step={1} value={s.step} onChange={(v) => { s.setRunning(false); s.setStep(v); }} fmt={(v) => `${v} / ${s.max}`} />
      <PickSlider label="Speed" values={SPEEDS} index={s.speedIdx} onChange={s.setSpeedIdx} fmt={(v) => `${v} ${tl("per second")}`} />
    </>
  );
}
