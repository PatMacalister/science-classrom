/** Binary search trees, with and without AVL balancing. Trees are immutable: an insert returns a new root. */

export interface TNode {
  key: number;
  left: TNode | null;
  right: TNode | null;
  h: number;
}

const height = (n: TNode | null): number => (n ? n.h : 0);
const mk = (key: number, left: TNode | null, right: TNode | null): TNode => ({ key, left, right, h: 1 + Math.max(height(left), height(right)) });

/** Height in levels: an empty tree has 0, a single node 1. */
export const treeHeight = height;

export function bstInsert(n: TNode | null, key: number): TNode {
  if (!n) return mk(key, null, null);
  if (key < n.key) return mk(n.key, bstInsert(n.left, key), n.right);
  if (key > n.key) return mk(n.key, n.left, bstInsert(n.right, key));
  return n;
}

const rotateRight = (n: TNode): TNode => mk(n.left!.key, n.left!.left, mk(n.key, n.left!.right, n.right));
const rotateLeft = (n: TNode): TNode => mk(n.right!.key, mk(n.key, n.left, n.right!.left), n.right!.right);

/** AVL insert: after the ordinary insert, every node on the way back up is rebalanced by rotations. */
export function avlInsert(n: TNode | null, key: number, count: { rotations: number }): TNode {
  if (!n) return mk(key, null, null);
  let node: TNode;
  if (key < n.key) node = mk(n.key, avlInsert(n.left, key, count), n.right);
  else if (key > n.key) node = mk(n.key, n.left, avlInsert(n.right, key, count));
  else return n;
  const balance = height(node.left) - height(node.right);
  if (balance > 1) {
    if (height(node.left!.left) < height(node.left!.right)) {
      node = mk(node.key, rotateLeft(node.left!), node.right);
      count.rotations++;
    }
    count.rotations++;
    return rotateRight(node);
  }
  if (balance < -1) {
    if (height(node.right!.right) < height(node.right!.left)) {
      node = mk(node.key, node.left, rotateRight(node.right!));
      count.rotations++;
    }
    count.rotations++;
    return rotateLeft(node);
  }
  return node;
}

export function buildTree(keys: readonly number[], balanced: boolean): { root: TNode | null; rotations: number } {
  const count = { rotations: 0 };
  let root: TNode | null = null;
  for (const k of keys) root = balanced ? avlInsert(root, k, count) : bstInsert(root, k);
  return { root, rotations: count.rotations };
}

export type Order = "in" | "pre" | "post" | "level";

export function traverse(root: TNode | null, order: Order): number[] {
  const out: number[] = [];
  if (order === "level") {
    const queue: TNode[] = root ? [root] : [];
    while (queue.length) {
      const n = queue.shift()!;
      out.push(n.key);
      if (n.left) queue.push(n.left);
      if (n.right) queue.push(n.right);
    }
    return out;
  }
  const walk = (n: TNode | null) => {
    if (!n) return;
    if (order === "pre") out.push(n.key);
    walk(n.left);
    if (order === "in") out.push(n.key);
    walk(n.right);
    if (order === "post") out.push(n.key);
  };
  walk(root);
  return out;
}

/** The keys compared on the way to `key`, ending at it if it is present. */
export function lookupPath(root: TNode | null, key: number): number[] {
  const path: number[] = [];
  let n = root;
  while (n) {
    path.push(n.key);
    if (key === n.key) break;
    n = key < n.key ? n.left : n.right;
  }
  return path;
}

export interface Placed {
  key: number;
  /** Rank in sorted order (0-based) and depth (0 = root). */
  col: number;
  depth: number;
  parent: number | null;
}

/** Every node with its column (in-order rank) and depth, for drawing. */
export function layout(root: TNode | null): Placed[] {
  const out: Placed[] = [];
  let col = 0;
  const walk = (n: TNode | null, depth: number, parent: number | null) => {
    if (!n) return;
    walk(n.left, depth + 1, n.key);
    out.push({ key: n.key, col: col++, depth, parent });
    walk(n.right, depth + 1, n.key);
  };
  walk(root, 0, null);
  return out;
}

/** Mean number of comparisons to find a key that is in the tree. */
export function meanDepth(root: TNode | null): number {
  const placed = layout(root);
  return placed.length ? placed.reduce((s, p) => s + p.depth + 1, 0) / placed.length : 0;
}
