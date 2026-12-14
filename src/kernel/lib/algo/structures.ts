/** Hash tables with chaining and with linear probing. */

export type HashFn = "length" | "sum" | "poly";

/** The raw hash of a key, before it is reduced to a table index. */
export function hashOf(key: string, fn: HashFn): number {
  if (fn === "length") return [...key].length;
  let h = 0;
  for (const ch of key) {
    const c = ch.codePointAt(0) ?? 0;
    h = fn === "sum" ? h + c : (Math.imul(h, 31) + c) >>> 0;
  }
  return h >>> 0;
}

export interface TableBuild {
  /** Chaining: the keys of each bucket. Probing: zero or one key per slot. */
  buckets: string[][];
  /** Per inserted key: its home index, where it ended up (−1 if the table was full) and the slots or chain entries examined. */
  log: Array<{ key: string; home: number; slot: number; probes: number; collided: boolean }>;
  collisions: number;
  /** Mean entries examined to find a key that is in the table. */
  meanProbes: number;
  longest: number;
  stored: number;
}

export function buildTable(keys: readonly string[], m: number, fn: HashFn, probing: boolean): TableBuild {
  const buckets: string[][] = Array.from({ length: m }, () => []);
  const log: TableBuild["log"] = [];
  let collisions = 0;
  for (const key of keys) {
    const home = hashOf(key, fn) % m;
    if (!probing) {
      const chain = buckets[home];
      const at = chain.indexOf(key);
      if (at >= 0) {
        log.push({ key, home, slot: home, probes: at + 1, collided: false });
        continue; // already stored
      }
      const collided = chain.length > 0;
      if (collided) collisions++;
      chain.push(key);
      log.push({ key, home, slot: home, probes: chain.length, collided });
    } else {
      let probes = 0;
      let slot = -1;
      for (let k = 0; k < m; k++) {
        const i = (home + k) % m;
        probes++;
        if (buckets[i].length === 0 || buckets[i][0] === key) {
          slot = i;
          break;
        }
      }
      const collided = slot !== home;
      if (collided) collisions++;
      if (slot >= 0 && buckets[slot].length === 0) buckets[slot].push(key);
      log.push({ key, home, slot, probes, collided });
    }
  }
  // cost of a successful lookup for every stored key
  let total = 0;
  let stored = 0;
  buckets.forEach((chain, i) => {
    chain.forEach((key, pos) => {
      stored++;
      if (!probing) total += pos + 1;
      else {
        const home = hashOf(key, fn) % m;
        total += ((i - home + m) % m) + 1;
      }
    });
  });
  let longest = 0;
  if (!probing) longest = Math.max(0, ...buckets.map((b) => b.length));
  else {
    // longest run of occupied slots (a cluster), wrapping around
    let run = 0;
    for (let i = 0; i < 2 * m; i++) {
      run = buckets[i % m].length ? run + 1 : 0;
      longest = Math.max(longest, Math.min(run, m));
    }
  }
  return { buckets, log, collisions, meanProbes: stored ? total / stored : 0, longest, stored };
}

export const SAMPLE_KEYS = ["ada", "alan", "grace", "edsger", "konrad", "donald", "tim", "linus", "barbara", "dennis", "ken", "margaret", "john", "david", "tony", "leslie"];
