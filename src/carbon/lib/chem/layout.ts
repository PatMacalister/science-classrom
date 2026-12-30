/**
 * Two-dimensional drawing coordinates for a molecule, in units of one bond
 * length, y pointing down as on a screen.
 *
 * Rings become regular polygons (rings that share a bond are built outward
 * from that bond), chains become zig-zags with 120° between bonds, and
 * whatever hangs off a ring or a chain is put into the widest free angle.
 * A cis or trans mark on a double bond decides which way the chain turns
 * there. The result is the usual textbook picture for the small molecules
 * of this course; crowded structures can overlap, and rings that share only
 * one atom or more than one bond are not laid out as rings.
 */

import { bondBetween, hybrid, hydrogens, neighbours, rings, subscript, type Mol } from "./mol";

export interface Layout {
  x: number[];
  y: number[];
}

const TAU = Math.PI * 2;
const norm = (a: number) => {
  let v = a % TAU;
  if (v <= -Math.PI) v += TAU;
  if (v > Math.PI) v -= TAU;
  return v;
};

function layoutOne(mol: Mol): Layout {
  const n = mol.atoms.length;
  const x = new Array<number>(n).fill(0);
  const y = new Array<number>(n).fill(0);
  if (!n) return { x, y };
  const nb = neighbours(mol);
  const placed = new Array<boolean>(n).fill(false);
  const turn = new Array<number>(n).fill(1);
  const parent = new Array<number>(n).fill(-1);
  const allRings = rings(mol);
  const ringDone = allRings.map(() => false);
  const centre: Array<[number, number]> = allRings.map(() => [0, 0]);

  const put = (i: number, px: number, py: number) => {
    x[i] = px;
    y[i] = py;
    placed[i] = true;
  };

  /** Longest way into atoms that are not placed yet, starting over the bond from → to. */
  const reach = (from: number, to: number): number => {
    let best = 0;
    const seen = new Set([from]);
    const go = (i: number, d: number) => {
      seen.add(i);
      if (d > best) best = d;
      if (d > 14) return;
      for (const j of nb[i]) if (!seen.has(j) && !placed[j]) go(j, d + 1);
      seen.delete(i);
    };
    go(to, 1);
    return best;
  };

  /** A ring as a regular polygon whose atom `anchor` is already placed; the ring lies in direction `dir` from it. */
  const ringFromAtom = (r: number, anchor: number, dir: number) => {
    const ring = allRings[r];
    const m = ring.length;
    const R = 1 / (2 * Math.sin(Math.PI / m));
    const cx = x[anchor] + R * Math.cos(dir);
    const cy = y[anchor] + R * Math.sin(dir);
    const k0 = ring.indexOf(anchor);
    for (let k = 1; k < m; k++) {
      const a = dir + Math.PI + (k * TAU) / m;
      const i = ring[(k0 + k) % m];
      if (!placed[i]) put(i, cx + R * Math.cos(a), cy + R * Math.sin(a));
    }
    centre[r] = [cx, cy];
    ringDone[r] = true;
  };

  /** Rings that share exactly one bond with what is drawn are built outward from that bond. */
  const fuse = () => {
    for (let again = true; again; ) {
      again = false;
      allRings.forEach((ring, r) => {
        if (ringDone[r]) return;
        const m = ring.length;
        const have = ring.filter((i) => placed[i]);
        if (have.length !== 2) return;
        const ku = ring.indexOf(have[0]);
        const kv = ring.indexOf(have[1]);
        if ((ku + 1) % m !== kv && (kv + 1) % m !== ku) return;
        // order the ring so that it starts u, v and continues through the atoms still to place
        const start = (ku + 1) % m === kv ? ku : kv;
        const seq = ring.map((_, k) => ring[(start + k) % m]);
        const [u, v] = [seq[0], seq[1]];
        const mx = (x[u] + x[v]) / 2;
        const my = (y[u] + y[v]) / 2;
        let nx = -(y[v] - y[u]);
        let ny = x[v] - x[u];
        // away from the ring that owns the shared bond
        const owner = allRings.findIndex((o, k) => ringDone[k] && o.includes(u) && o.includes(v));
        const ox = owner >= 0 ? centre[owner][0] : mx - nx;
        const oy = owner >= 0 ? centre[owner][1] : my - ny;
        if ((ox - mx) * nx + (oy - my) * ny > 0) {
          nx = -nx;
          ny = -ny;
        }
        const ap = 1 / (2 * Math.tan(Math.PI / m));
        const R = 1 / (2 * Math.sin(Math.PI / m));
        const cx = mx + nx * ap;
        const cy = my + ny * ap;
        const au = Math.atan2(y[u] - cy, x[u] - cx);
        const av = Math.atan2(y[v] - cy, x[v] - cx);
        const step = norm(av - au) > 0 ? TAU / m : -TAU / m;
        for (let k = 2; k < m; k++) {
          const a = av + (k - 1) * step;
          put(seq[k], cx + R * Math.cos(a), cy + R * Math.sin(a));
        }
        centre[r] = [cx, cy];
        ringDone[r] = true;
        again = true;
      });
    }
  };

  /* ---- where to start ---- */
  const queue: number[] = [];
  if (allRings.length) {
    // the ring with the most ring neighbours first, so that fused systems grow from their middle
    let first = 0;
    let most = -1;
    allRings.forEach((ring, r) => {
      const shared = allRings.filter((o, k) => k !== r && o.filter((i) => ring.includes(i)).length >= 2).length;
      if (shared > most || (shared === most && ring.length > allRings[first].length)) {
        most = shared;
        first = r;
      }
    });
    const ring = allRings[first];
    put(ring[0], 0, 0);
    ringFromAtom(first, ring[0], Math.PI / 2);
    fuse();
    for (let i = 0; i < n; i++) if (placed[i]) queue.push(i);
  } else {
    // one end of the longest chain
    const far = (s: number) => {
      const dist = new Array<number>(n).fill(-1);
      dist[s] = 0;
      const q = [s];
      let last = s;
      while (q.length) {
        const u = q.shift() as number;
        last = u;
        for (const v of nb[u]) if (dist[v] < 0) {
          dist[v] = dist[u] + 1;
          q.push(v);
        }
      }
      return last;
    };
    const root = far(far(0));
    put(root, 0, 0);
    queue.push(root);
  }

  /* ---- grow chains outward ---- */
  while (queue.length) {
    const a = queue.shift() as number;
    const todo = nb[a].filter((j) => !placed[j]);
    if (!todo.length) continue;
    todo.sort((p, q) => reach(a, q) - reach(a, p));
    const taken = nb[a].filter((j) => placed[j]).map((j) => Math.atan2(y[j] - y[a], x[j] - x[a]));
    const dirs: number[] = [];
    const free = (cand: number) => !mol.atoms.some((_, i) => placed[i] && Math.hypot(x[i] - (x[a] + Math.cos(cand)), y[i] - (y[a] + Math.sin(cand))) < 0.45);

    /** How crowded the place one bond away in direction `cand` is (and the places a chain would reach next from there). */
    const crowd = (cand: number) => {
      let c = 0;
      for (const step of [1, 1.9]) {
        const px = x[a] + step * Math.cos(cand);
        const py = y[a] + step * Math.sin(cand);
        for (let i = 0; i < n; i++) if (placed[i] && i !== a) c += 1 / ((x[i] - px) ** 2 + (y[i] - py) ** 2 + 0.05);
      }
      return c;
    };

    todo.forEach((j, k) => {
      let dir: number;
      if (!taken.length && !dirs.length) {
        dir = -Math.PI / 6;
        turn[j] = -1;
      } else if (taken.length === 1 && !dirs.length && k === 0) {
        const into = taken[0] + Math.PI; // direction in which the chain arrived here
        if (hybrid(mol, a) === "sp") {
          dir = into;
          turn[j] = turn[a];
        } else {
          let s = -turn[a];
          // cis or trans across a double bond that ends here
          const p = parent[a];
          const bd = p >= 0 ? bondBetween(mol, p, a) : undefined;
          if (bd?.stereo && placed[bd.a === a ? bd.stereo.y : bd.stereo.x]) {
            const mine = bd.a === a ? bd.stereo.x : bd.stereo.y;
            const theirs = bd.a === a ? bd.stereo.y : bd.stereo.x;
            const side = Math.sign((x[a] - x[p]) * (y[theirs] - y[p]) - (y[a] - y[p]) * (x[theirs] - x[p])) || 1;
            // on screen (y down) a turn of +60° goes to the side where this cross product is positive
            const want = bd.stereo.cis ? side : -side;
            s = mine === j ? want : -want;
          } else if ((!free(into + (s * Math.PI) / 3) && free(into - (s * Math.PI) / 3)) || crowd(into + (s * Math.PI) / 3) > 1.6 * crowd(into - (s * Math.PI) / 3) + 0.25) {
            // the zig-zag would run into what is already drawn: turn the other way
            s = -s;
          }
          dir = into + (s * Math.PI) / 3;
          turn[j] = s;
        }
      } else {
        // the middle of the widest free angle, shared evenly by everything still to place here
        const all = [...taken, ...dirs].map(norm).sort((p, q) => p - q);
        let gapStart = all[0];
        let gap = TAU;
        if (all.length > 1) {
          gap = 0;
          all.forEach((v, i) => {
            const w = i + 1 < all.length ? all[i + 1] - v : all[0] + TAU - v;
            if (w > gap + 1e-9) {
              gap = w;
              gapStart = v;
            }
          });
        }
        const rest = todo.length - k;
        dir = gapStart + gap / (rest + 1);
        const into = taken.length ? taken[0] + Math.PI : dirs[0] + Math.PI;
        turn[j] = Math.sign(norm(dir - into)) || 1;
      }
      dirs.push(dir);
      put(j, x[a] + Math.cos(dir), y[a] + Math.sin(dir));
      parent[j] = a;
      // an atom of a ring that is not drawn yet brings its ring along
      const r = allRings.findIndex((ring, idx) => !ringDone[idx] && ring.includes(j) && ring.filter((i) => placed[i]).length === 1);
      if (r >= 0) {
        ringFromAtom(r, j, dir);
        fuse();
        for (const i of allRings.flat()) if (placed[i] && !queue.includes(i)) queue.push(i);
      }
      queue.push(j);
    });
  }
  untangle(mol, nb, x, y, allRings);
  return { x, y };
}

/** Coordinates for a molecule; separate pieces (two molecules in one drawing) are set side by side. */
export function layout(mol: Mol): Layout {
  const n = mol.atoms.length;
  const nb = neighbours(mol);
  const piece = new Array<number>(n).fill(-1);
  let pieces = 0;
  for (let i = 0; i < n; i++) {
    if (piece[i] >= 0) continue;
    const stack = [i];
    piece[i] = pieces;
    while (stack.length) for (const j of nb[stack.pop() as number]) if (piece[j] < 0) {
      piece[j] = pieces;
      stack.push(j);
    }
    pieces++;
  }
  if (pieces <= 1) return layoutOne(mol);
  const x = new Array<number>(n).fill(0);
  const y = new Array<number>(n).fill(0);
  let left = 0;
  for (let p = 0; p < pieces; p++) {
    const ids = mol.atoms.map((_, i) => i).filter((i) => piece[i] === p);
    const map = new Map(ids.map((i, k) => [i, k]));
    const sub: Mol = {
      atoms: ids.map((i) => mol.atoms[i]),
      bonds: mol.bonds.filter((bd) => piece[bd.a] === p).map((bd) => ({ ...bd, a: map.get(bd.a) as number, b: map.get(bd.b) as number, ...(bd.stereo ? { stereo: { x: map.get(bd.stereo.x) as number, y: map.get(bd.stereo.y) as number, cis: bd.stereo.cis } } : {}) })),
    };
    const l = layoutOne(sub);
    const x0 = Math.min(...l.x);
    const x1 = Math.max(...l.x);
    const mid = (Math.min(...l.y) + Math.max(...l.y)) / 2;
    ids.forEach((i, k) => {
      x[i] = l.x[k] - x0 + left;
      y[i] = l.y[k] - mid;
    });
    left += x1 - x0 + 2.2;
  }
  return { x, y };
}

/**
 * Where two parts of the drawing lie on top of each other, flip one of them
 * over the single bond it hangs on (a mirror image across that bond keeps
 * every bond length and angle, and cis stays cis) if that clears the
 * overlap.
 */
function untangle(mol: Mol, nb: number[][], x: number[], y: number[], allRings: number[][]) {
  const n = mol.atoms.length;
  if (n < 5) return;
  const bonded = new Set(mol.bonds.map((bd) => `${Math.min(bd.a, bd.b)},${Math.max(bd.a, bd.b)}`));
  const clash = () => {
    let c = 0;
    for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) {
      if (bonded.has(`${i},${j}`)) continue;
      const d = Math.hypot(x[i] - x[j], y[i] - y[j]);
      if (d < 0.95) c += (0.95 - d) ** 2 + 0.01;
    }
    return c;
  };
  const inRing = (a: number, b: number) => allRings.some((r) => r.includes(a) && r.includes(b));
  let now = clash();
  for (let round = 0; round < 6 && now > 0; round++) {
    let better = false;
    for (const bd of mol.bonds) {
      if (bd.order !== 1 || inRing(bd.a, bd.b)) continue;
      for (const [fix, move] of [[bd.a, bd.b], [bd.b, bd.a]]) {
        // everything on the far side of `move`
        const side = new Set<number>([move]);
        const stack = [move];
        while (stack.length) for (const j of nb[stack.pop() as number]) if (j !== fix && !side.has(j)) {
          side.add(j);
          stack.push(j);
        }
        if (side.has(fix) || side.size < 2 || side.size > n / 2 + 1) continue;
        const [ax, ay] = [x[fix], y[fix]];
        const len = Math.hypot(x[move] - ax, y[move] - ay) || 1;
        const [ux, uy] = [(x[move] - ax) / len, (y[move] - ay) / len];
        const old: Array<[number, number, number]> = [];
        for (const i of side) {
          old.push([i, x[i], y[i]]);
          const [dx, dy] = [x[i] - ax, y[i] - ay];
          const along = dx * ux + dy * uy;
          x[i] = ax + 2 * along * ux - dx;
          y[i] = ay + 2 * along * uy - dy;
        }
        const after = clash();
        if (after < now - 1e-9) {
          now = after;
          better = true;
        } else {
          for (const [i, ox, oy] of old) {
            x[i] = ox;
            y[i] = oy;
          }
        }
      }
    }
    if (!better) break;
  }
}

/* ------------------------------------------------------------------ */
/* Depiction: lines and labels, ready for SVG or canvas                */
/* ------------------------------------------------------------------ */

export type DrawMode = "skeletal" | "full";

export interface DepLine {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  /** Index of the bond, or -1 for a bond to a drawn hydrogen. */
  bond: number;
}

export interface DepLabel {
  x: number;
  y: number;
  text: string;
  anchor: "middle" | "start" | "end";
  /** Heavy atom the label belongs to. */
  atom: number;
  el: string;
}

export interface Depiction {
  lines: DepLine[];
  labels: DepLabel[];
  /** Atom positions (heavy atoms). */
  x: number[];
  y: number[];
  box: { x0: number; y0: number; x1: number; y1: number };
}

const GAP = 0.085;
const TRIM = 0.3;
const symW = (el: string) => (el.length > 1 ? 0.3 : 0.2);

/**
 * The drawing of a molecule. "skeletal": carbons are the corners and ends of
 * the lines, hydrogens on carbon are left out. "full": every atom and every
 * bond is drawn, hydrogens included.
 */
export function depict(mol: Mol, mode: DrawMode = "skeletal", given?: Layout): Depiction {
  const { x, y } = given ?? layout(mol);
  const h = hydrogens(mol);
  const nb = neighbours(mol);
  const allRings = rings(mol);
  const lines: DepLine[] = [];
  const labels: DepLabel[] = [];
  const shown = mol.atoms.map((a, i) => mode !== "skeletal" || a.el !== "C" || nb[i].length === 0 || !!a.charge);

  // hydrogens drawn as atoms of their own (full mode): into the free angles
  const hx: Array<Array<[number, number]>> = mol.atoms.map(() => []);
  if (mode === "full") {
    mol.atoms.forEach((_, i) => {
      if (!h[i]) return;
      const used = nb[i].map((j) => Math.atan2(y[j] - y[i], x[j] - x[i])).map(norm).sort((p, q) => p - q);
      let dirs: number[];
      if (!used.length) dirs = Array.from({ length: h[i] }, (_, k) => -Math.PI / 2 + (k * TAU) / h[i]);
      else if (used.length === 1) {
        const t = used[0];
        dirs = h[i] === 1 ? [t + Math.PI] : h[i] === 2 ? [t + TAU / 3, t - TAU / 3] : [t + Math.PI, t + Math.PI / 2, t - Math.PI / 2];
      } else {
        let gap = 0;
        let start = used[0];
        used.forEach((v, q) => {
          const w = q + 1 < used.length ? used[q + 1] - v : used[0] + TAU - v;
          if (w > gap + 1e-9) {
            gap = w;
            start = v;
          }
        });
        dirs = Array.from({ length: h[i] }, (_, k) => start + (gap * (k + 1)) / (h[i] + 1));
      }
      for (const dir of dirs) hx[i].push([x[i] + 0.7 * Math.cos(dir), y[i] + 0.7 * Math.sin(dir)]);
    });
  }

  mol.bonds.forEach((bd, k) => {
    let [ax, ay, bx, by] = [x[bd.a], y[bd.a], x[bd.b], y[bd.b]];
    const len = Math.hypot(bx - ax, by - ay) || 1;
    const ux = (bx - ax) / len;
    const uy = (by - ay) / len;
    if (shown[bd.a]) {
      ax += ux * TRIM;
      ay += uy * TRIM;
    }
    if (shown[bd.b]) {
      bx -= ux * TRIM;
      by -= uy * TRIM;
    }
    const px = -uy;
    const py = ux;
    const line = (o: number, s0 = 0, s1 = 0) =>
      lines.push({ x1: ax + px * o + ux * s0, y1: ay + py * o + uy * s0, x2: bx + px * o - ux * s1, y2: by + py * o - uy * s1, bond: k });
    if (bd.order === 1) line(0);
    else if (bd.order === 3) {
      line(0);
      line(GAP * 1.5);
      line(-GAP * 1.5);
    } else {
      const ring = allRings.find((r) => r.includes(bd.a) && r.includes(bd.b));
      if (ring) {
        // second line inside the ring, a little shorter
        const cx = ring.reduce((s, i) => s + x[i], 0) / ring.length;
        const cy = ring.reduce((s, i) => s + y[i], 0) / ring.length;
        const side = Math.sign((cx - ax) * px + (cy - ay) * py) || 1;
        line(0);
        line(side * GAP * 2, shown[bd.a] ? 0 : 0.14, shown[bd.b] ? 0 : 0.14);
      } else {
        const ends = (i: number) => nb[i].length === 1;
        if (ends(bd.a) || ends(bd.b) || shown[bd.a] || shown[bd.b]) {
          line(GAP);
          line(-GAP);
        } else {
          // inside a chain: the second line on the side where the chain continues
          const j = nb[bd.a].find((q) => q !== bd.b) as number;
          const side = Math.sign((x[j] - ax) * px + (y[j] - ay) * py) || 1;
          line(0);
          line(side * GAP * 2, 0.12, 0.12);
        }
      }
    }
  });

  mol.atoms.forEach((a, i) => {
    hx[i].forEach(([px, py]) => {
      const len = Math.hypot(px - x[i], py - y[i]);
      const ux = (px - x[i]) / len;
      const uy = (py - y[i]) / len;
      lines.push({ x1: x[i] + ux * TRIM, y1: y[i] + uy * TRIM, x2: px - ux * 0.22, y2: py - uy * 0.22, bond: -1 });
      labels.push({ x: px, y: py, text: "H", anchor: "middle", atom: i, el: "H" });
    });
    if (!shown[i]) return;
    const q = a.charge ? (a.charge > 0 ? "⁺" : "⁻") : "";
    if (mode === "full" || !h[i]) {
      labels.push({ x: x[i], y: y[i], text: a.el + q, anchor: "middle", atom: i, el: a.el });
      return;
    }
    const hs = `H${h[i] > 1 ? subscript(h[i]) : ""}`;
    // hydrogens are written on the side away from the bonds
    const mean = nb[i].length ? nb[i].reduce((s, j) => s + (x[j] - x[i]), 0) / nb[i].length : -1;
    labels.push({ x: x[i], y: y[i], text: a.el, anchor: "middle", atom: i, el: a.el });
    if (mean > 0.2) labels.push({ x: x[i] - symW(a.el), y: y[i], text: (q ? q : "") + hs, anchor: "end", atom: i, el: "H" });
    else labels.push({ x: x[i] + symW(a.el), y: y[i], text: hs + q, anchor: "start", atom: i, el: "H" });
  });

  let [x0, y0, x1, y1] = [Infinity, Infinity, -Infinity, -Infinity];
  const grow = (px: number, py: number, m: number) => {
    x0 = Math.min(x0, px - m);
    y0 = Math.min(y0, py - m);
    x1 = Math.max(x1, px + m);
    y1 = Math.max(y1, py + m);
  };
  mol.atoms.forEach((_, i) => grow(x[i], y[i], 0.35));
  for (const l of labels) {
    const w = l.anchor === "middle" ? 0.3 : 0.75;
    grow(l.anchor === "end" ? l.x - w : l.anchor === "start" ? l.x + w : l.x, l.y, 0.3);
  }
  return { lines, labels, x, y, box: { x0, y0, x1, y1 } };
}
