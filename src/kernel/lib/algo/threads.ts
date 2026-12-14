/**
 * Two threads sharing one counter. Each thread runs a short list of machine
 * steps; which thread runs next is the schedule, and the outcome depends on
 * it. `explore` runs every possible schedule.
 */

export type ThreadOp =
  | { op: "load" } // register ← counter
  | { op: "add" } // register ← register + 1
  | { op: "store" } // counter ← register
  | { op: "lock"; name: string }
  | { op: "unlock"; name: string };

export type Scenario = "race" | "locked" | "deadlock" | "ordered";

const INC: ThreadOp[] = [{ op: "load" }, { op: "add" }, { op: "store" }];
const lock = (name: string): ThreadOp => ({ op: "lock", name });
const unlock = (name: string): ThreadOp => ({ op: "unlock", name });

/** The two programs of a scenario. */
export function programsOf(s: Scenario): [ThreadOp[], ThreadOp[]] {
  if (s === "race") return [[...INC, ...INC], [...INC, ...INC]];
  if (s === "locked") {
    const once = [lock("L"), ...INC, unlock("L")];
    return [[...once, ...once], [...once, ...once]];
  }
  const a = [lock("X"), lock("Y"), ...INC, unlock("Y"), unlock("X")];
  const b = s === "deadlock" ? [lock("Y"), lock("X"), ...INC, unlock("X"), unlock("Y")] : [lock("X"), lock("Y"), ...INC, unlock("Y"), unlock("X")];
  return [a, b];
}

export interface ThreadState {
  pc: [number, number];
  reg: [number, number];
  counter: number;
  /** Owner of each lock: 0, 1 or −1. */
  locks: Record<string, number>;
}

export const startState = (): ThreadState => ({ pc: [0, 0], reg: [0, 0], counter: 0, locks: { L: -1, X: -1, Y: -1 } });

export const finished = (st: ThreadState, progs: [ThreadOp[], ThreadOp[]], t: number) => st.pc[t] >= progs[t].length;

/** A thread can run unless it is done or waiting for a lock the other thread holds. */
export function canStep(st: ThreadState, progs: [ThreadOp[], ThreadOp[]], t: number): boolean {
  if (finished(st, progs, t)) return false;
  const op = progs[t][st.pc[t]];
  return !(op.op === "lock" && st.locks[op.name] !== -1);
}

export function stepThread(st: ThreadState, progs: [ThreadOp[], ThreadOp[]], t: number): ThreadState {
  if (!canStep(st, progs, t)) return st;
  const op = progs[t][st.pc[t]];
  const next: ThreadState = { pc: [...st.pc], reg: [...st.reg], counter: st.counter, locks: { ...st.locks } };
  next.pc[t]++;
  if (op.op === "load") next.reg[t] = st.counter;
  else if (op.op === "add") next.reg[t] = st.reg[t] + 1;
  else if (op.op === "store") next.counter = st.reg[t];
  else if (op.op === "lock") next.locks[op.name] = t;
  else next.locks[op.name] = -1;
  return next;
}

/** The state after a schedule (a list of thread numbers); steps a thread cannot take are skipped. */
export function runSchedule(progs: [ThreadOp[], ThreadOp[]], schedule: readonly number[]): ThreadState {
  let st = startState();
  for (const t of schedule) st = stepThread(st, progs, t);
  return st;
}

export const allDone = (st: ThreadState, progs: [ThreadOp[], ThreadOp[]]) => finished(st, progs, 0) && finished(st, progs, 1);
export const deadlocked = (st: ThreadState, progs: [ThreadOp[], ThreadOp[]]) => !allDone(st, progs) && !canStep(st, progs, 0) && !canStep(st, progs, 1);

export interface Exploration {
  /** Number of complete schedules ending with each final counter value. */
  finals: Record<number, number>;
  /** Schedules that end in a deadlock. */
  deadlocks: number;
  total: number;
}

/** Follows every possible schedule to its end and tallies the outcomes. */
export function explore(progs: [ThreadOp[], ThreadOp[]]): Exploration {
  const out: Exploration = { finals: {}, deadlocks: 0, total: 0 };
  const walk = (st: ThreadState) => {
    if (allDone(st, progs)) {
      out.finals[st.counter] = (out.finals[st.counter] ?? 0) + 1;
      out.total++;
      return;
    }
    let moved = false;
    for (const t of [0, 1]) {
      if (canStep(st, progs, t)) {
        moved = true;
        walk(stepThread(st, progs, t));
      }
    }
    if (!moved) {
      out.deadlocks++;
      out.total++;
    }
  };
  walk(startState());
  return out;
}

/** Increments each thread performs in a scenario. */
export const incrementsPerThread = (s: Scenario) => (s === "race" || s === "locked" ? 2 : 1);
