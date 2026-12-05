// A start followed on a disc of side W till what it is shows (centred-worker.js's, one place for the search and its checks):
// it dies (T); it repeats within 60 generations (T its first generation repeated, period: 1, it settles); it reaches the
// walls (within 5 of the edge): nothing alive then between its debris' zone (15 from the middle) and half way, it became
// ships, its pieces of 3 cells or more past 15 by the grid's neighbours (a ship deforms as it goes on a grid that never
// repeats: never known by its shape); something there, it grows (it fills what it leaves behind); else none by `most`
// generations. a: its cells and states (changed), G: the disc's grid, mid: each cell's middle from the disc's
import { step } from '../kitesearch/engine.js';
export function follow(G, mid, a, { B, S, C }, W, most = 3000) {
  const far = W / 2 - 5,
    r = mid.map(([x, y]) => Math.hypot(x, y)),
    seen = new Map();
  let b = new Uint8Array(G.n);
  for (let g = 1; g <= most; g++) {
    const [, any] = step(a, b, G.start, G.list, B, S, C, G.side);
    [a, b] = [b, a];
    if (!any) return { what: 'dies', T: g, a };
    let hash = 2166136261,
      wide = false,
      between = false;
    for (let t = 0; t < G.n; t++)
      if (a[t]) {
        hash = Math.imul(hash ^ (t * 7 + a[t]), 16777619);
        if (r[t] > far) wide = true;
        if (r[t] > 15 && r[t] < far / 2) between = true;
      }
    if (wide) return !between ? { what: 'ships', T: g, ships: shipsOut(G, a, r), a } : { what: 'grows', T: g, a };
    if (seen.has(hash) && g - seen.get(hash) <= 60)
      return { what: 'repeats', T: seen.get(hash), period: g - seen.get(hash), a };
    seen.set(hash, g);
  }
  return { what: 'none', T: most, a };
}
// the ships flown off: the pieces of live cells past 15 from the middle (a cell of theirs past 12 too), 3 cells or more each
function shipsOut(G, a, r) {
  const out = new Set();
  let ships = 0;
  for (let t = 0; t < G.n; t++)
    if (a[t] && r[t] > 15 && !out.has(t)) {
      const cells = [t];
      out.add(t);
      for (let k = 0; k < cells.length; k++)
        for (let j = G.start[cells[k]]; j < G.start[cells[k] + 1]; j++) {
          const u = G.list[j];
          if (a[u] && r[u] > 12 && !out.has(u)) {
            out.add(u);
            cells.push(u);
          }
        }
      if (cells.length >= 3) ships++;
    }
  return ships;
}
