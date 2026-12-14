/**
 * The course's tiny machine: 32 memory cells, an accumulator, a program
 * counter and ten instructions. A program is assembled from text into
 * numbers (opcode × 100 + address), stored in the same memory as its data,
 * and executed one fetch–decode–execute cycle at a time by `step`.
 */

export const MEM_SIZE = 32;

export const OPCODES = ["HALT", "LOAD", "STORE", "ADD", "SUB", "JUMP", "JZ", "JNEG", "IN", "OUT"] as const;
export type Mnemonic = (typeof OPCODES)[number];

const NO_OPERAND = new Set<string>(["HALT", "IN", "OUT"]);

export interface AsmError {
  /** 1-based line of the source. */
  line: number;
  /** An English message; labs translate it. */
  msg: string;
  /** The offending word, appended untranslated. */
  detail: string;
}

export interface Assembled {
  mem: number[];
  errors: AsmError[];
  labels: Record<string, number>;
  /** Source line (1-based) that produced each memory cell, or 0. */
  lineOf: number[];
  /** Number of cells the program and its data occupy. */
  used: number;
}

/** 16-bit two's-complement wrap-around, as in the first lesson. */
export const wrap16 = (v: number): number => ((((v + 32768) % 65536) + 65536) % 65536) - 32768;

export function assemble(source: string): Assembled {
  const errors: AsmError[] = [];
  const labels: Record<string, number> = {};
  const rows: Array<{ line: number; op: string; arg: string }> = [];
  source.split("\n").forEach((raw, idx) => {
    const line = idx + 1;
    let text = raw.replace(/[;#].*$/, "").trim();
    if (!text) return;
    const colon = text.indexOf(":");
    if (colon >= 0) {
      const name = text.slice(0, colon).trim().toLowerCase();
      if (!/^[a-z_][a-z0-9_]*$/.test(name)) errors.push({ line, msg: "not a valid label name:", detail: name });
      else if (name in labels) errors.push({ line, msg: "label defined twice:", detail: name });
      else labels[name] = rows.length;
      text = text.slice(colon + 1).trim();
      if (!text) return;
    }
    const [op, ...rest] = text.split(/\s+/);
    rows.push({ line, op: op.toUpperCase(), arg: rest.join(" ").toLowerCase() });
  });

  const mem = Array<number>(MEM_SIZE).fill(0);
  const lineOf = Array<number>(MEM_SIZE).fill(0);
  if (rows.length > MEM_SIZE) errors.push({ line: rows[MEM_SIZE].line, msg: "the program does not fit into 32 cells", detail: "" });
  rows.slice(0, MEM_SIZE).forEach((row, addr) => {
    lineOf[addr] = row.line;
    if (row.op === "DAT") {
      const v = row.arg === "" ? 0 : Number(row.arg);
      if (!Number.isInteger(v) || v < -32768 || v > 32767) errors.push({ line: row.line, msg: "DAT needs a whole number from −32768 to 32767:", detail: row.arg });
      else mem[addr] = v;
      return;
    }
    const code = OPCODES.indexOf(row.op as Mnemonic);
    if (code < 0) {
      errors.push({ line: row.line, msg: "unknown instruction:", detail: row.op });
      return;
    }
    if (NO_OPERAND.has(row.op)) {
      if (row.arg) errors.push({ line: row.line, msg: "this instruction takes no address:", detail: row.op });
      mem[addr] = code * 100;
      return;
    }
    let target = -1;
    if (/^\d+$/.test(row.arg)) target = Number(row.arg);
    else if (row.arg in labels) target = labels[row.arg];
    if (row.arg === "") errors.push({ line: row.line, msg: "this instruction needs an address or a label:", detail: row.op });
    else if (target < 0) errors.push({ line: row.line, msg: "unknown label:", detail: row.arg });
    else if (target >= MEM_SIZE) errors.push({ line: row.line, msg: "address outside the memory (0 to 31):", detail: row.arg });
    else mem[addr] = code * 100 + target;
  });
  return { mem, errors, labels, lineOf, used: Math.min(rows.length, MEM_SIZE) };
}

export interface Machine {
  mem: number[];
  pc: number;
  acc: number;
  /** The instruction word fetched in the last cycle. */
  ir: number;
  /** How many input values have been consumed. */
  inPos: number;
  out: number[];
  halted: boolean;
  /** Why the machine stopped abnormally, in English, or "". */
  fault: string;
  cycles: number;
  /** The memory cell written in the last cycle, or −1. */
  wrote: number;
  /** The memory cell read as data in the last cycle, or −1. */
  read: number;
}

export function boot(mem: readonly number[]): Machine {
  return { mem: [...mem], pc: 0, acc: 0, ir: 0, inPos: 0, out: [], halted: false, fault: "", cycles: 0, wrote: -1, read: -1 };
}

export interface Decoded {
  op: Mnemonic | "???";
  addr: number;
}

export function decode(word: number): Decoded {
  const code = Math.floor(word / 100);
  const addr = word % 100;
  if (word < 0 || code >= OPCODES.length || addr >= MEM_SIZE) return { op: "???", addr };
  return { op: OPCODES[code], addr };
}

/** One fetch–decode–execute cycle. Returns a new machine; the old one is untouched. */
export function step(m: Machine, inputs: readonly number[]): Machine {
  if (m.halted) return m;
  const next: Machine = { ...m, mem: [...m.mem], out: [...m.out], cycles: m.cycles + 1, wrote: -1, read: -1 };
  if (m.pc < 0 || m.pc >= MEM_SIZE) return { ...next, halted: true, fault: "the program counter left the memory" };
  // fetch
  const word = m.mem[m.pc];
  next.ir = word;
  next.pc = m.pc + 1;
  // decode
  const { op, addr } = decode(word);
  // execute
  switch (op) {
    case "HALT":
      next.halted = true;
      next.pc = m.pc;
      break;
    case "LOAD":
      next.acc = m.mem[addr];
      next.read = addr;
      break;
    case "STORE":
      next.mem[addr] = m.acc;
      next.wrote = addr;
      break;
    case "ADD":
      next.acc = wrap16(m.acc + m.mem[addr]);
      next.read = addr;
      break;
    case "SUB":
      next.acc = wrap16(m.acc - m.mem[addr]);
      next.read = addr;
      break;
    case "JUMP":
      next.pc = addr;
      break;
    case "JZ":
      if (m.acc === 0) next.pc = addr;
      break;
    case "JNEG":
      if (m.acc < 0) next.pc = addr;
      break;
    case "IN":
      if (m.inPos >= inputs.length) return { ...next, pc: m.pc, halted: true, fault: "IN found no input value left" };
      next.acc = wrap16(inputs[m.inPos]);
      next.inPos = m.inPos + 1;
      break;
    case "OUT":
      next.out.push(m.acc);
      break;
    default:
      return { ...next, pc: m.pc, halted: true, fault: "this memory cell does not hold an instruction" };
  }
  return next;
}

/** The machine after `cycles` cycles from a fresh start. */
export function runFor(mem: readonly number[], inputs: readonly number[], cycles: number): Machine {
  let m = boot(mem);
  for (let i = 0; i < cycles && !m.halted; i++) m = step(m, inputs);
  return m;
}

/** Cycles until the machine halts, or `limit` if it has not halted by then. */
export function cyclesToHalt(mem: readonly number[], inputs: readonly number[], limit: number): number {
  let m = boot(mem);
  while (!m.halted && m.cycles < limit) m = step(m, inputs);
  return m.cycles;
}

export const SAMPLE_PROGRAMS: Record<string, { source: string; inputs: string }> = {
  countdown: {
    inputs: "5",
    source: `; count down from the input to 0
        IN
loop:   OUT
        JZ done
        SUB one
        JUMP loop
done:   HALT
one:    DAT 1`,
  },
  multiply: {
    inputs: "6 7",
    source: `; multiply two inputs by repeated addition
        IN
        STORE a
        IN
        STORE b
loop:   LOAD b
        JZ done
        SUB one
        STORE b
        LOAD sum
        ADD a
        STORE sum
        JUMP loop
done:   LOAD sum
        OUT
        HALT
a:      DAT 0
b:      DAT 0
sum:    DAT 0
one:    DAT 1`,
  },
  larger: {
    inputs: "12 30",
    source: `; output the larger of two inputs
        IN
        STORE a
        IN
        STORE b
        SUB a
        JNEG first
        LOAD b
        OUT
        HALT
first:  LOAD a
        OUT
        HALT
a:      DAT 0
b:      DAT 0`,
  },
  empty: { inputs: "", source: "" },
};

/** "5 3, -2" → [5, 3, -2]; anything that is not a whole number is skipped. */
export function parseInputs(text: string): number[] {
  return text
    .split(/[\s,;]+/)
    .filter((w) => /^-?\d+$/.test(w))
    .map(Number);
}
