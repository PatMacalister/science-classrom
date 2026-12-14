/** Recursive factorial and Fibonacci, run for real with every call and return recorded. */

export interface CallEvent {
  t: "call" | "ret";
  /** Id of the call this event belongs to (calls are numbered in order). */
  id: number;
  arg: number;
  depth: number;
  /** Set on returns. */
  value?: number;
}

export type RecFn = "fact" | "fib";

export function traceCalls(fn: RecFn, n: number): CallEvent[] {
  const events: CallEvent[] = [];
  let nextId = 0;
  const call = (arg: number, depth: number): number => {
    const id = nextId++;
    events.push({ t: "call", id, arg, depth });
    let value: number;
    if (fn === "fact") value = arg <= 1 ? 1 : arg * call(arg - 1, depth + 1);
    else value = arg <= 1 ? arg : call(arg - 1, depth + 1) + call(arg - 2, depth + 1);
    events.push({ t: "ret", id, arg, depth, value });
    return value;
  };
  call(n, 0);
  return events;
}

export interface Frame {
  id: number;
  arg: number;
  depth: number;
}

export interface StackView {
  frames: Frame[];
  /** The value the last finished call handed back, if the last event was a return. */
  returned?: { arg: number; value: number };
  calls: number;
  maxDepth: number;
}

/** The call stack after the first `count` events. */
export function stackAfter(events: readonly CallEvent[], count: number): StackView {
  const frames: Frame[] = [];
  let calls = 0;
  let maxDepth = 0;
  let returned: StackView["returned"];
  for (let k = 0; k < count && k < events.length; k++) {
    const e = events[k];
    if (e.t === "call") {
      frames.push({ id: e.id, arg: e.arg, depth: e.depth });
      calls++;
      maxDepth = Math.max(maxDepth, frames.length);
      returned = undefined;
    } else {
      frames.pop();
      returned = { arg: e.arg, value: e.value ?? 0 };
    }
  }
  return { frames, returned, calls, maxDepth };
}

/** Calls the naive recursive Fibonacci makes for fib(n), counted by running it. */
export function fibCalls(n: number): number {
  let calls = 0;
  const fib = (k: number): number => {
    calls++;
    return k <= 1 ? k : fib(k - 1) + fib(k - 2);
  };
  fib(n);
  return calls;
}

/** Calls made when every result is remembered (memoisation). */
export function fibMemoCalls(n: number): number {
  let calls = 0;
  const memo = new Map<number, number>();
  const fib = (k: number): number => {
    calls++;
    if (k <= 1) return k;
    const known = memo.get(k);
    if (known !== undefined) return known;
    const v = fib(k - 1) + fib(k - 2);
    memo.set(k, v);
    return v;
  };
  fib(n);
  return calls;
}
