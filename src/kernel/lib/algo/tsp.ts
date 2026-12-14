/** The travelling salesman problem on a handful of cities: exhaustive search and two heuristics. */

export interface City {
  x: number;
  y: number;
}

const dist = (a: City, b: City) => Math.hypot(a.x - b.x, a.y - b.y);

/** Length of the closed tour that visits the cities in the given order. */
export function tourLength(cities: readonly City[], tour: readonly number[]): number {
  let total = 0;
  for (let i = 0; i < tour.length; i++) total += dist(cities[tour[i]], cities[tour[(i + 1) % tour.length]]);
  return total;
}

/** Distinct round trips through n cities: (n − 1)! / 2. */
export function routeCount(n: number): number {
  if (n < 3) return 1;
  let f = 1;
  for (let k = 2; k < n; k++) f *= k;
  return f / 2;
}

/** Tries every round trip (city 0 fixed, mirror images skipped). Returns the best and how many were tried. */
export function bruteForce(cities: readonly City[]): { tour: number[]; length: number; tried: number } {
  const n = cities.length;
  if (n < 3) return { tour: cities.map((_, i) => i), length: tourLength(cities, cities.map((_, i) => i)), tried: 1 };
  const rest = Array.from({ length: n - 1 }, (_, i) => i + 1);
  let best: number[] = [];
  let bestLen = Infinity;
  let tried = 0;
  const d: number[][] = cities.map((a) => cities.map((b) => dist(a, b)));
  const permute = (k: number, lenSoFar: number) => {
    if (k === rest.length) {
      if (rest[0] > rest[rest.length - 1]) return; // the same loop walked backwards
      tried++;
      const total = lenSoFar + d[rest[k - 1]][0];
      if (total < bestLen) {
        bestLen = total;
        best = [0, ...rest];
      }
      return;
    }
    for (let i = k; i < rest.length; i++) {
      [rest[k], rest[i]] = [rest[i], rest[k]];
      permute(k + 1, lenSoFar + d[k === 0 ? 0 : rest[k - 1]][rest[k]]);
      [rest[k], rest[i]] = [rest[i], rest[k]];
    }
  };
  permute(0, 0);
  return { tour: best, length: bestLen, tried };
}

/** Always travel to the closest city not yet visited. */
export function nearestNeighbour(cities: readonly City[], start = 0): number[] {
  const left = new Set(cities.map((_, i) => i));
  const tour = [start];
  left.delete(start);
  while (left.size) {
    const here = cities[tour[tour.length - 1]];
    let next = -1;
    let bestD = Infinity;
    for (const c of left) {
      const dd = dist(here, cities[c]);
      if (dd < bestD) {
        bestD = dd;
        next = c;
      }
    }
    tour.push(next);
    left.delete(next);
  }
  return tour;
}

/** 2-opt: keep reversing a stretch of the tour whenever that makes it shorter (it removes crossings). */
export function twoOpt(cities: readonly City[], start: readonly number[]): { tour: number[]; swaps: number } {
  const tour = [...start];
  const n = tour.length;
  let swaps = 0;
  let improved = true;
  while (improved && swaps < 10000) {
    improved = false;
    for (let i = 0; i < n - 1; i++) {
      for (let j = i + 2; j < n; j++) {
        if (i === 0 && j === n - 1) continue; // the same edge twice
        const a = cities[tour[i]];
        const b = cities[tour[i + 1]];
        const c = cities[tour[j]];
        const e = cities[tour[(j + 1) % n]];
        if (dist(a, c) + dist(b, e) < dist(a, b) + dist(c, e) - 1e-9) {
          for (let lo = i + 1, hi = j; lo < hi; lo++, hi--) [tour[lo], tour[hi]] = [tour[hi], tour[lo]];
          swaps++;
          improved = true;
        }
      }
    }
  }
  return { tour, swaps };
}
