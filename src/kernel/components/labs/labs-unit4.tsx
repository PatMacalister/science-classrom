"use client";

import { useRef, useState } from "react";
import SimCanvas, { type PointerInfo } from "@/shared/SimCanvas";
import { Actions, Controls, Readout, Readouts, Segmented, Select, Slider, T, TextField, Toggle, useTl } from "@/kernel/components/controls";
import { StepBar, useStepper } from "@/kernel/components/labs/stepper";
import { TouchHint, useTightTouch } from "@/kernel/components/labs/touch";
import { focusFrame, useCanvasKeys } from "@/kernel/components/labs/keys";
import { shuffled } from "@/kernel/lib/algo/bits";
import { buildTree, layout, lookupPath, meanDepth, traverse, treeHeight, type Order } from "@/kernel/lib/algo/tree";
import { FREE, MUD, WALL, findPath, type PathAlgo } from "@/kernel/lib/algo/grid";
import { editDistance, naiveCalls } from "@/kernel/lib/algo/editdist";
import { fmtInt } from "@/kernel/lib/sim/helpers";
import { tl as ctl } from "@/kernel/lib/labStrings";
import * as D from "@/kernel/lib/sim/draw";

/* =====================================================================
 * Lab 4.1 — A binary search tree grown key by key, with or without AVL
 * rebalancing. Both trees are built for real from the same sequence of
 * insertions; the stepper walks a traversal in the chosen order.
 * ===================================================================== */

const TREE_MAX = 15;
const SORTED_KEYS = Array.from({ length: TREE_MAX }, (_, i) => (i + 1) * 5);

export function TreeLab() {
  const [keys, setKeys] = useState<number[]>([50, 30, 70, 20, 40, 60, 80]);
  const [balanced, setBalanced] = useState(false);
  const [order, setOrder] = useState<Order>("in");
  const [next, setNext] = useState(45);
  const [seed, setSeed] = useState(1);
  const tl = useTl();
  const tree = buildTree(keys, balanced);
  const other = buildTree(keys, !balanced);
  const placed = layout(tree.root);
  const walk = traverse(tree.root, order);
  const st = useStepper(walk.length, 1);
  const visited = walk.slice(0, st.step);
  const current = visited[visited.length - 1];
  const hgt = treeHeight(tree.root);
  const n = placed.length;
  const path = lookupPath(tree.root, next);
  const set = (k: number[]) => {
    setKeys(k);
    st.reset();
  };

  const draw = (ctx: CanvasRenderingContext2D) => {
    ctx.fillStyle = D.COL.space;
    ctx.fillRect(0, 0, 900, 440);
    D.panel(ctx, 10, 10, 880, 420);
    if (!n) {
      D.label(ctx, "The tree is empty. Insert a key.", 450, 220, { size: 15, color: D.COL.muted });
      return;
    }
    const rowH = Math.min(64, 350 / Math.max(1, hgt));
    const r = Math.max(12, Math.min(18, rowH / 2 - 1));
    const sx = (col: number) => 40 + ((col + 0.5) * 820) / n;
    const sy = (depth: number) => 44 + depth * rowH + r * 0.2;
    const at = new Map(placed.map((p) => [p.key, p]));
    for (const p of placed) {
      if (p.parent === null) continue;
      const q = at.get(p.parent)!;
      D.wire(ctx, [[sx(q.col), sy(q.depth)], [sx(p.col), sy(p.depth)]], D.COL.line, 2);
    }
    for (const p of placed) {
      const seen = visited.includes(p.key);
      const onPath = st.step === 0 && path.includes(p.key);
      const hot = p.key === current;
      D.dot(ctx, sx(p.col), sy(p.depth), r, hot ? D.alpha(D.COL.accent, 0.45) : seen ? D.alpha(D.COL.good, 0.3) : onPath ? D.alpha(D.COL.amber, 0.25) : D.COL.cell);
      D.ring(ctx, sx(p.col), sy(p.depth), r, hot ? D.COL.accent : seen ? D.COL.good : onPath ? D.COL.amber : D.COL.s1, hot ? 3 : 1.8);
      D.label(ctx, String(p.key), sx(p.col), sy(p.depth) + 1, { size: 13, bold: true, mono: true });
    }
    D.label(ctx, st.step === 0 ? "amber: the nodes compared when looking for the chosen key" : "green: visited so far in the chosen order", 450, 414, { size: 13, color: D.COL.muted, maxW: 850 });
  };

  return (
    <>
      <SimCanvas
        width={900}
        height={440}
        draw={draw}
        label="A binary search tree drawn with smaller keys to the left and larger keys to the right; the nodes compared in a lookup or visited so far by the traversal are highlighted"
      />
      <Controls>
        <Slider label="Key" min={1} max={99} step={1} value={next} onChange={setNext} />
        <Actions
          actions={[
            { label: "Insert this key", onClick: () => set([...keys, next]), disabled: n >= TREE_MAX || keys.includes(next) },
            { label: "Insert 5, 10, 15 … in order", onClick: () => set(SORTED_KEYS) },
            { label: "Insert the same keys shuffled", onClick: () => { set(shuffled(SORTED_KEYS, seed)); setSeed(seed + 1); } },
            { label: "Empty the tree", onClick: () => set([]) },
          ]}
        />
        <Toggle label="Rebalance after every insert (AVL)" value={balanced} onChange={(v) => { setBalanced(v); st.reset(); }} />
        <Segmented
          label="Traversal order"
          options={[{ value: "in", label: "In-order" }, { value: "pre", label: "Pre-order" }, { value: "post", label: "Post-order" }, { value: "level", label: "Level by level" }]}
          value={order}
          onChange={(v) => { setOrder(v); st.reset(); }}
        />
        <StepBar s={st} unit="Nodes visited" />
      </Controls>
      <Readouts>
        <Readout label="Nodes" value={String(n)} />
        <Readout label="Height (levels)" value={String(hgt)} tone={hgt > 2 * Math.ceil(Math.log2(n + 1)) ? "warn" : "good"} />
        <Readout label="Smallest possible height" value={String(n ? Math.floor(Math.log2(n)) + 1 : 0)} />
        <Readout label={balanced ? "Height without rebalancing" : "Height with rebalancing"} value={String(treeHeight(other.root))} />
        <Readout label="Rotations used" value={balanced ? String(tree.rotations) : "–"} />
        <Readout label="Comparisons per lookup, on average" value={n ? meanDepth(tree.root).toFixed(2) : "–"} tone="amber" />
        <Readout label="Comparisons to look up the chosen key" value={`${path.length} (${tl(path[path.length - 1] === next ? "found" : "not found")})`} />
        <Readout label="Visited so far" value={visited.join(" ") || "–"} />
      </Readouts>
    </>
  );
}

/* =====================================================================
 * Lab 4.2 — Four searches on one grid. Walls block, mud costs 5 instead
 * of 1 to enter. Breadth-first, depth-first, Dijkstra and A* each run to
 * completion on the grid as drawn; the stepper replays the order in which
 * the chosen one settled its cells.
 * ===================================================================== */

const G_COLS = 16;
const G_ROWS = 9;
const G_CELL = 50;
const G_START = 4 * G_COLS + 1;
const G_GOAL = 4 * G_COLS + 14;

function gridPreset(name: string): number[] {
  const c = Array<number>(G_COLS * G_ROWS).fill(FREE);
  if (name === "wall") for (let y = 1; y < G_ROWS; y++) c[y * G_COLS + 8] = WALL;
  if (name === "mud") for (let y = 0; y < G_ROWS - 1; y++) for (let x = 6; x <= 9; x++) c[y * G_COLS + x] = MUD;
  if (name === "maze") {
    for (let y = 0; y < G_ROWS - 2; y++) c[y * G_COLS + 4] = WALL;
    for (let y = 2; y < G_ROWS; y++) c[y * G_COLS + 8] = WALL;
    for (let y = 0; y < G_ROWS - 2; y++) c[y * G_COLS + 12] = WALL;
    for (let x = 9; x <= 11; x++) c[5 * G_COLS + x] = MUD;
  }
  return c;
}

const PATH_ALGOS: Array<{ value: PathAlgo; label: string }> = [
  { value: "bfs", label: "Breadth-first search" },
  { value: "dfs", label: "Depth-first search" },
  { value: "dijkstra", label: "Dijkstra" },
  { value: "astar", label: "A* (Manhattan distance)" },
];

type Tool = "wall" | "mud" | "erase" | "start" | "goal";

const GRID_SCENE =
  "A grid of squares with walls and mud, a start and a goal; the squares the chosen search has settled so far are shaded in the order it took them, and the route it found is drawn when it finishes";
const GRID_KEYS =
  "Arrow keys move the cursor square, Space or Enter builds or removes a wall there, M changes the ground from free to mud to wall, E erases, S puts the start there and G the goal";

export function GridLab() {
  const [cells, setCells] = useState<number[]>(() => gridPreset("wall"));
  const [start, setStart] = useState(G_START);
  const [goal, setGoal] = useState(G_GOAL);
  const [algo, setAlgo] = useState<PathAlgo>("bfs");
  const [tool, setTool] = useState<Tool>("wall");
  const [cursor, setCursor] = useState(4 * G_COLS + 7);
  const painting = useRef(false);
  const [tight, watch] = useTightTouch(G_CELL);
  const tl = useTl();
  const results = PATH_ALGOS.map((a) => ({ ...a, res: findPath(a.value, cells, G_COLS, G_ROWS, start, goal) }));
  const res = results.find((r) => r.value === algo)!.res;
  const st = useStepper(res.order.length, 3);
  const done = st.step === st.max;
  const rank = new Map(res.order.map((c, i) => [c, i]));

  /** What the tool does to square c; shared by the pointer and the keyboard. */
  const apply = (c: number, what: Tool) => {
    if (what === "start") {
      if (c !== goal && cells[c] !== WALL) setStart(c);
    } else if (what === "goal") {
      if (c !== start && cells[c] !== WALL) setGoal(c);
    } else {
      if (c === start || c === goal) return;
      const v = what === "wall" ? WALL : what === "mud" ? MUD : FREE;
      if (cells[c] !== v) setCells(cells.map((old, i) => (i === c ? v : old)));
    }
    st.reset();
  };

  const paint = (p: PointerInfo) => {
    const x = Math.floor((p.x - 50) / G_CELL);
    const y = Math.floor(p.y / G_CELL);
    if (x < 0 || x >= G_COLS || y < 0 || y >= G_ROWS) return;
    const c = y * G_COLS + x;
    if (c !== cursor) setCursor(c);
    apply(c, tool);
  };

  const cx = cursor % G_COLS;
  const cy = Math.floor(cursor / G_COLS);
  const keys = useCanvasKeys(GRID_SCENE, GRID_KEYS, (key) => {
    switch (key) {
      case "arrowleft":
        setCursor(cy * G_COLS + Math.max(0, cx - 1));
        return true;
      case "arrowright":
        setCursor(cy * G_COLS + Math.min(G_COLS - 1, cx + 1));
        return true;
      case "arrowup":
        setCursor(Math.max(0, cy - 1) * G_COLS + cx);
        return true;
      case "arrowdown":
        setCursor(Math.min(G_ROWS - 1, cy + 1) * G_COLS + cx);
        return true;
      case " ":
      case "enter":
        apply(cursor, cells[cursor] === WALL ? "erase" : "wall");
        return true;
      case "m":
      case "t":
        apply(cursor, cells[cursor] === FREE ? "mud" : cells[cursor] === MUD ? "wall" : "erase");
        return true;
      case "e":
      case "delete":
      case "backspace":
        apply(cursor, "erase");
        return true;
      case "s":
        apply(cursor, "start");
        return true;
      case "g":
        apply(cursor, "goal");
        return true;
      default:
        return false;
    }
  });
  const cursorKind = cursor === start ? "start" : cursor === goal ? "goal" : cells[cursor] === WALL ? "wall" : cells[cursor] === MUD ? "mud" : "free";

  const draw = (ctx: CanvasRenderingContext2D, _dt: number, _t: number, view: Parameters<typeof watch>[0]) => {
    watch(view);
    ctx.fillStyle = D.COL.space;
    ctx.fillRect(0, 0, 900, 450);
    for (let c = 0; c < G_COLS * G_ROWS; c++) {
      const x = 50 + (c % G_COLS) * G_CELL;
      const y = Math.floor(c / G_COLS) * G_CELL;
      const order = rank.get(c);
      const seen = order !== undefined && order < st.step;
      let fill = cells[c] === WALL ? "#3a465c" : cells[c] === MUD ? "#4a3a22" : D.COL.cell;
      if (seen && cells[c] !== WALL) fill = cells[c] === MUD ? "#6b5a2c" : D.alpha(D.COL.s1, 0.16 + 0.3 * (order / Math.max(1, res.order.length)));
      ctx.fillStyle = fill;
      ctx.fillRect(x + 1, y + 1, G_CELL - 2, G_CELL - 2);
      if (seen && order === st.step - 1) {
        ctx.strokeStyle = D.COL.amber;
        ctx.lineWidth = 3;
        ctx.strokeRect(x + 2.5, y + 2.5, G_CELL - 5, G_CELL - 5);
      }
    }
    if (done && res.found) D.wire(ctx, res.path.map((c): [number, number] => [50 + (c % G_COLS) * G_CELL + G_CELL / 2, Math.floor(c / G_COLS) * G_CELL + G_CELL / 2]), D.COL.accent, 5);
    const mark = (c: number, text: string, color: string) => {
      const x = 50 + (c % G_COLS) * G_CELL + G_CELL / 2;
      const y = Math.floor(c / G_COLS) * G_CELL + G_CELL / 2;
      D.dot(ctx, x, y, 17, color);
      D.label(ctx, text, x, y + 1, { size: 15, bold: true, color: "#0a0e14" });
    };
    mark(start, "S", D.COL.good);
    mark(goal, "G", D.COL.amber);
    if (keys.focused) focusFrame(ctx, 50 + cx * G_CELL + 2, cy * G_CELL + 2, G_CELL - 4, G_CELL - 4, view.scale, 4);
  };

  return (
    <>
      <div {...keys.wrap}>
        <SimCanvas
          width={900}
          height={450}
          draw={draw}
          label={GRID_SCENE}
          onPointerDown={(p) => {
            painting.current = true;
            paint(p);
          }}
          onPointerMove={(p) => {
            if (painting.current && tool !== "start" && tool !== "goal") paint(p);
          }}
          onPointerUp={() => (painting.current = false)}
        />
      </div>
      <TouchHint show={tight} />
      <Controls>
        <Segmented
          label="Drawing tool"
          options={[{ value: "wall", label: "Wall" }, { value: "mud", label: "Mud (cost 5)" }, { value: "erase", label: "Erase" }, { value: "start", label: "Move the start" }, { value: "goal", label: "Move the goal" }]}
          value={tool}
          onChange={setTool}
        />
        <Actions
          label="Ready-made maps"
          actions={[
            { label: "Open field", onClick: () => { setCells(gridPreset("open")); st.reset(); } },
            { label: "Wall with one gap", onClick: () => { setCells(gridPreset("wall")); st.reset(); } },
            { label: "Mud in the way", onClick: () => { setCells(gridPreset("mud")); st.reset(); } },
            { label: "Zigzag", onClick: () => { setCells(gridPreset("maze")); st.reset(); } },
          ]}
        />
        <Select label="Search" options={PATH_ALGOS} value={algo} onChange={(v) => { setAlgo(v as PathAlgo); st.reset(); }} />
        <StepBar s={st} unit="Squares settled" />
      </Controls>
      <Readouts>
        <Readout label="Cursor square" value={`${tl("column")} ${cx + 1} · ${tl("row")} ${cy + 1} · ${tl(cursorKind)}`} />
        <Readout label="Walls · mud squares" value={`${cells.filter((v) => v === WALL).length} · ${cells.filter((v) => v === MUD).length}`} />
        <Readout label="Squares settled so far" value={`${st.step} / ${res.order.length}`} />
        <Readout label="Route found" value={!done ? "still searching" : res.found ? "yes" : "no route exists"} tone={done ? (res.found ? "good" : "warn") : undefined} />
        <Readout label="Steps along the route" value={done && res.found ? String(res.path.length - 1) : "–"} />
        <Readout label="Cost of the route" value={done && res.found ? String(res.cost) : "–"} tone="amber" />
      </Readouts>
      <div className="kn-scroll">
        <table>
          <caption><T s="All four searches on this map" /></caption>
          <thead>
            <tr><th><T s="Search" /></th><th><T s="Squares settled" /></th><th><T s="Steps" /></th><th><T s="Cost" /></th></tr>
          </thead>
          <tbody>
            {results.map((r) => (
              <tr key={r.value}>
                <td>{tl(r.label)}</td>
                <td className="kn-mono">{r.res.order.length}</td>
                <td className="kn-mono">{r.res.found ? r.res.path.length - 1 : "–"}</td>
                <td className="kn-mono">{r.res.found ? r.res.cost : "–"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}

/* =====================================================================
 * Lab 4.3 — Edit distance, one table cell at a time. The table is the
 * real dynamic-programming table for the two words; the stepper reveals
 * its cells row by row, and at the end the route traced back from the
 * bottom-right corner gives the alignment.
 * ===================================================================== */

const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

export function EditLab() {
  const tl = useTl();
  const [a, setA] = useState("kitten");
  const [b, setB] = useState("sitting");
  const wa = [...a].slice(0, 9);
  const wb = [...b].slice(0, 9);
  const res = editDistance(wa.join(""), wb.join(""));
  const inner = wa.length * wb.length;
  const st = useStepper(inner + 1, 2);
  const filled = Math.min(st.step, inner);
  const done = st.step === st.max;
  const ci = filled > 0 && !done ? Math.floor((filled - 1) / Math.max(1, wb.length)) + 1 : -1;
  const cj = filled > 0 && !done ? ((filled - 1) % Math.max(1, wb.length)) + 1 : -1;
  const onRoute = new Set(res.route.map(([i, j]) => `${i},${j}`));
  const set = (f: (v: string) => void) => (v: string) => {
    f(v);
    st.reset();
  };

  const draw = (ctx: CanvasRenderingContext2D) => {
    ctx.fillStyle = D.COL.space;
    ctx.fillRect(0, 0, 900, 440);
    D.panel(ctx, 10, 10, 500, 420);
    const size = Math.min(40, 400 / (Math.max(wa.length, wb.length) + 2));
    const ox = 30 + size;
    const oy = 30 + size;
    wb.forEach((ch, j) => D.label(ctx, ch, ox + (j + 1.5) * size, oy - size / 2, { size: 16, bold: true, mono: true, color: D.COL.s3 }));
    wa.forEach((ch, i) => D.label(ctx, ch, ox - size / 2, oy + (i + 1.5) * size, { size: 16, bold: true, mono: true, color: D.COL.s1 }));
    for (let i = 0; i <= wa.length; i++) {
      for (let j = 0; j <= wb.length; j++) {
        const known = i === 0 || j === 0 || (i - 1) * wb.length + j <= filled;
        const here = i === ci && j === cj;
        const source = ci > 0 && ((i === ci - 1 && j === cj - 1) || (i === ci - 1 && j === cj) || (i === ci && j === cj - 1));
        const route = done && onRoute.has(`${i},${j}`);
        D.cell(ctx, ox + j * size, oy + i * size, size - 2, size - 2, known ? String(res.d[i][j]) : "", {
          fill: here ? D.alpha(D.COL.accent, 0.4) : route ? D.alpha(D.COL.good, 0.3) : source ? D.alpha(D.COL.amber, 0.25) : i === 0 || j === 0 ? "#0b0f17" : D.COL.cell,
          stroke: here ? D.COL.accent : route ? D.COL.good : source ? D.COL.amber : D.COL.line,
          size: 14,
          bold: here || route,
        });
      }
    }
    D.panel(ctx, 520, 10, 370, 420);
    if (ci > 0) {
      const same = wa[ci - 1] === wb[cj - 1];
      const diag = res.d[ci - 1][cj - 1];
      const up = res.d[ci - 1][cj];
      const left = res.d[ci][cj - 1];
      D.label(ctx, `${wa.slice(0, ci).join("")}  →  ${wb.slice(0, cj).join("")}`, 705, 50, { size: 17, bold: true, mono: true, maxW: 340 });
      D.label(ctx, same ? "the last letters match" : "the last letters differ", 705, 84, { size: 14, color: same ? D.COL.good : D.COL.amber, maxW: 340 });
      const rowsTxt: Array<[string, number]> = [[same ? "keep the letter: diagonal + 0" : "replace the letter: diagonal + 1", diag + (same ? 0 : 1)], ["delete a letter: above + 1", up + 1], ["insert a letter: left + 1", left + 1]];
      rowsTxt.forEach(([text, v], k) => {
        D.label(ctx, text, 540, 140 + k * 44, { size: 14, align: "left", maxW: 280, color: v === res.d[ci][cj] ? D.COL.text : D.COL.muted });
        D.label(ctx, String(v), 860, 140 + k * 44, { size: 18, bold: true, mono: true, align: "right", color: v === res.d[ci][cj] ? D.COL.accent : D.COL.muted });
      });
      D.label(ctx, `${ctl("smallest:")} ${res.d[ci][cj]}`, 705, 300, { size: 18, bold: true, color: D.COL.accent, maxW: 340 });
    } else if (done) {
      D.label(ctx, "alignment traced back through the table", 705, 44, { size: 14, color: D.COL.muted, maxW: 340 });
      const cw = Math.min(30, 330 / Math.max(1, res.ops.length));
      const x0 = 705 - (res.ops.length * cw) / 2;
      res.ops.forEach((op, k) => {
        const color = op === "=" ? D.COL.good : op === "s" ? D.COL.amber : D.COL.bad;
        D.cell(ctx, x0 + k * cw, 80, cw - 2, 36, res.alignA[k], { fill: D.alpha(color, 0.18), stroke: color, size: 16, bold: true });
        D.label(ctx, op === "=" ? "|" : op === "s" ? "×" : op === "d" ? "−" : "+", x0 + k * cw + cw / 2 - 1, 134, { size: 15, color, bold: true });
        D.cell(ctx, x0 + k * cw, 152, cw - 2, 36, res.alignB[k], { fill: D.alpha(color, 0.18), stroke: color, size: 16, bold: true });
      });
      D.label(ctx, "| same   × replace   − delete   + insert", 705, 226, { size: 13, color: D.COL.muted, maxW: 340 });
      D.label(ctx, `${ctl("edit distance:")} ${res.distance}`, 705, 290, { size: 22, bold: true, color: D.COL.accent, maxW: 340 });
    } else {
      D.label(ctx, "Step ▶", 705, 200, { size: 30, bold: true, color: D.COL.muted, maxW: 330 });
      D.label(ctx, "fills in the first cell", 705, 240, { size: 18, color: D.COL.muted, maxW: 330 });
    }
  };

  // the same explanation as text under the canvas: readable on a phone, and by a screen reader
  let explain: string;
  if (ci > 0) {
    const same = wa[ci - 1] === wb[cj - 1];
    const diag = res.d[ci - 1][cj - 1] + (same ? 0 : 1);
    explain =
      `${tl("Cell in row")} ${ci}, ${tl("column")} ${cj}: „${wa.slice(0, ci).join("")}“ → „${wb.slice(0, cj).join("")}“. ` +
      `${cap(tl(same ? "the last letters match" : "the last letters differ"))} (${wa[ci - 1]}, ${wb[cj - 1]}). ` +
      `${cap(tl(same ? "keep the letter: diagonal + 0" : "replace the letter: diagonal + 1"))} = ${diag}; ` +
      `${tl("delete a letter: above + 1")} = ${res.d[ci - 1][cj] + 1}; ` +
      `${tl("insert a letter: left + 1")} = ${res.d[ci][cj - 1] + 1}. ` +
      `${cap(tl("smallest:"))} ${res.d[ci][cj]}.`;
  } else if (done) {
    explain = `${cap(tl("edit distance:"))} ${res.distance}. ${tl("The green cells are the route traced back from the bottom-right corner. On the right the two words are aligned along it: | same letter, × replace, − delete, + insert.")}`;
  } else {
    explain = tl("Row 0 and column 0 are known at once: turning a word into nothing, or nothing into a word, costs one edit per letter. Step to fill in the rest.");
  }

  return (
    <>
      <SimCanvas
        width={900}
        height={440}
        draw={draw}
        label="The edit-distance table for the two words, filled in cell by cell, with the three neighbouring cells that the current cell is computed from highlighted; at the end the traced-back route and the alignment of the two words"
      />
      <p className="kn-note kn-explain" aria-live="polite">{explain}</p>
      <Controls>
        <TextField label="From this word" value={a} onChange={set(setA)} maxLength={9} mono />
        <TextField label="To this word" value={b} onChange={set(setB)} maxLength={9} mono />
        <StepBar s={st} unit="Cells filled" />
      </Controls>
      <Readouts>
        <Readout label="Cells filled" value={`${filled} / ${inner}`} />
        <Readout label="Edit distance" value={done ? String(res.distance) : "not finished"} tone={done ? "good" : undefined} />
        <Readout label="Cells in the whole table" value={String((wa.length + 1) * (wb.length + 1))} tone="amber" />
        <Readout label="Calls the plain recursion would make" value={fmtInt(naiveCalls(wa.length, wb.length))} tone="warn" />
      </Readouts>
    </>
  );
}
