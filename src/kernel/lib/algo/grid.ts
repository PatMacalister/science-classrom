/**
 * Four ways to find a route on a grid: breadth-first and depth-first search,
 * Dijkstra's algorithm and A*. A cell costs 1 to enter (5 for mud); walls
 * cannot be entered. Each search records the order in which it settles cells.
 */

export const FREE = 0;
export const WALL = 1;
export const MUD = 2;
export const MUD_COST = 5;

export type PathAlgo = "bfs" | "dfs" | "dijkstra" | "astar";

export interface PathResult {
  /** Cells in the order the search took them out of its queue or stack. */
  order: number[];
  /** Start to goal inclusive, or empty when the goal cannot be reached. */
  path: number[];
  /** Sum of the entry costs along the path (the start cell is free). */
  cost: number;
  found: boolean;
}

/** A binary min-heap of [priority, tie-break, sequence number, cell]. */
class Heap {
  private items: Array<[number, number, number, number]> = [];
  get size() {
    return this.items.length;
  }
  private less(i: number, j: number) {
    const a = this.items[i];
    const b = this.items[j];
    return a[0] !== b[0] ? a[0] < b[0] : a[1] !== b[1] ? a[1] < b[1] : a[2] < b[2];
  }
  push(item: [number, number, number, number]) {
    const it = this.items;
    it.push(item);
    let i = it.length - 1;
    while (i > 0) {
      const parent = (i - 1) >> 1;
      if (!this.less(i, parent)) break;
      [it[i], it[parent]] = [it[parent], it[i]];
      i = parent;
    }
  }
  pop(): [number, number, number, number] {
    const it = this.items;
    const top = it[0];
    const last = it.pop()!;
    if (it.length) {
      it[0] = last;
      let i = 0;
      for (;;) {
        const l = 2 * i + 1;
        const r = l + 1;
        let m = i;
        if (l < it.length && this.less(l, m)) m = l;
        if (r < it.length && this.less(r, m)) m = r;
        if (m === i) break;
        [it[i], it[m]] = [it[m], it[i]];
        i = m;
      }
    }
    return top;
  }
}

export function findPath(algo: PathAlgo, cells: readonly number[], cols: number, rows: number, start: number, goal: number): PathResult {
  const n = cols * rows;
  const stepCost = (c: number) => (cells[c] === MUD ? MUD_COST : 1);
  const neighbours = (c: number): number[] => {
    const x = c % cols;
    const y = Math.floor(c / cols);
    const out: number[] = [];
    // right, down, left, up
    if (x + 1 < cols) out.push(c + 1);
    if (y + 1 < rows) out.push(c + cols);
    if (x > 0) out.push(c - 1);
    if (y > 0) out.push(c - cols);
    return out.filter((d) => cells[d] !== WALL);
  };
  const manhattan = (c: number) => Math.abs((c % cols) - (goal % cols)) + Math.abs(Math.floor(c / cols) - Math.floor(goal / cols));
  const prev = new Int32Array(n).fill(-1);
  const order: number[] = [];
  let found = false;

  if (algo === "bfs" || algo === "dfs") {
    const seen = new Uint8Array(n);
    const open: number[] = [start];
    if (algo === "bfs") seen[start] = 1;
    while (open.length) {
      const c = algo === "bfs" ? open.shift()! : open.pop()!;
      if (algo === "dfs") {
        if (seen[c]) continue;
        seen[c] = 1;
      }
      order.push(c);
      if (c === goal) {
        found = true;
        break;
      }
      const next = neighbours(c);
      if (algo === "dfs") next.reverse(); // so that "right" is tried first
      for (const d of next) {
        if (seen[d]) continue;
        if (algo === "bfs") {
          seen[d] = 1;
          prev[d] = c;
        } else prev[d] = c;
        open.push(d);
      }
    }
  } else {
    const dist = new Float64Array(n).fill(Infinity);
    const done = new Uint8Array(n);
    const heap = new Heap();
    let seq = 0;
    dist[start] = 0;
    heap.push([algo === "astar" ? manhattan(start) : 0, 0, seq++, start]);
    while (heap.size) {
      const [, , , c] = heap.pop();
      if (done[c]) continue;
      done[c] = 1;
      order.push(c);
      if (c === goal) {
        found = true;
        break;
      }
      for (const d of neighbours(c)) {
        const g = dist[c] + stepCost(d);
        if (g < dist[d]) {
          dist[d] = g;
          prev[d] = c;
          const h = algo === "astar" ? manhattan(d) : 0;
          heap.push([g + h, h, seq++, d]);
        }
      }
    }
  }

  const path: number[] = [];
  let cost = 0;
  if (found) {
    for (let c = goal; c !== -1; c = c === start ? -1 : prev[c]) path.push(c);
    path.reverse();
    for (let i = 1; i < path.length; i++) cost += stepCost(path[i]);
  }
  return { order, path, cost, found };
}
