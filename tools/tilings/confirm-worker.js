// confirm.js's worker: a grid's spreaders, each laid on a disc of side W by its cells' middles and followed (follow.js)
import { parse } from '../kitesearch/engine.js';
import { patchGrid } from './patch.js';
import { patchOf } from './discs.js';
import { follow } from './follow.js';
self.onmessage = ({ data: { kind, jobs, W, most } }) => {
  const h = patchOf(kind, W),
    G = patchGrid(h, W),
    o = (W - 1) / 2;
  const mid = h.polys.map((p) => [
    p.reduce((s, q) => s + q[0], 0) / p.length - o,
    p.reduce((s, q) => s + q[1], 0) / p.length - o,
  ]);
  for (const { rule, off, cells } of jobs) {
    const a = new Uint8Array(G.n);
    let worst = 0;
    for (const [x, y, v] of cells) {
      let best = -1,
        bd = Infinity;
      mid.forEach(([u, w], t) => {
        const d = Math.hypot(u - x, w - y);
        if (d < bd) [bd, best] = [d, t];
      });
      worst = Math.max(worst, bd);
      a[best] = v;
    }
    const { what, T, ships } = follow(G, mid, a, parse(rule), W, most);
    self.postMessage({ kind, rule, off, what, T, ships, worst });
  }
  self.postMessage({ done: kind });
};
