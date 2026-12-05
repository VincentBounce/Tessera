// centred.js's worker: one grid, one rule, its share of the small starts at the middle, each followed till what it is shows
// (see follow.js); or one start given by its cells' middles (another disc's), followed on this one; or a methuselah's least
// side (sides: the app's, [side, W] each, smallest first): the first it settles on as on the largest, at its generation T
import { parse } from '../kitesearch/engine.js';
import { patchGrid } from './patch.js';
import { patchOf } from './discs.js';
import { follow } from './follow.js';
self.onmessage = ({ data: { kind, rule, W, trials, from, at = [0, 0], cells, sides, T } }) => {
  if (sides) return self.postMessage({ least: leastSide(kind, rule, cells, T, sides) });
  // at: where the starts are, from the middle (colours: away from it)
  const { h, G, mid } = discOf(kind, W),
    n = G.n;
  const R = parse(rule); // (the app's own notation: see parse)
  if (cells) return self.postMessage(followAt(G, mid, cells, R, W));
  const dead = new Set(h.dead),
    live = (t) => !dead.has(t) && G.start[t] < G.start[t + 1];
  const d = mid.map(([x, y]) => Math.hypot(x - at[0], y - at[1]));
  const core = [...Array(n).keys()]
    .filter(live)
    .sort((u, v) => d[u] - d[v])
    .slice(0, 30); // (the 30 nearest it: round a ring's hole too)
  let seed = 977 + from;
  const rnd = () => (seed = (seed * 1103515245 + 12345) >>> 0) / 4294967296;
  const cellsOf = (ts, a) => ts.map((t) => [+mid[t][0].toFixed(3), +mid[t][1].toFixed(3), a ? a[t] : 1]);
  let osc = null,
    meth = null,
    shipSeed = null;
  const spreads = [];
  for (let k = 0; k < trials; k++) {
    const a = new Uint8Array(n),
      start = core.filter(() => rnd() < 0.5);
    if (start.length < 3) continue;
    for (const t of start) a[t] = 1;
    const f = follow(G, mid, a, R, W);
    // kept: the smallest seed of ships, every spreader (the walls of its disc reached: centred.js tells which grows), the
    // longest-lived start that settles or dies (a methuselah, 200 generations at least), the smallest oscillator it settles
    // into (within 5 of the middle)
    if (f.what === 'ships' && (!shipSeed || start.length < shipSeed.cells.length))
      shipSeed = { ships: f.ships, cells: cellsOf(start) };
    if (f.what === 'grows') spreads.push({ T: f.T, cells: cellsOf(start) });
    if ((f.what === 'dies' || f.what === 'repeats') && f.T >= 200 && (!meth || f.T > meth.T))
      meth = { T: f.T, cells: cellsOf(start) };
    if (f.what === 'repeats' && f.period >= 2) {
      const cells = [...Array(n).keys()].filter((t) => f.a[t]);
      if (cells.every((t) => d[t] < 5) && (!osc || cells.length < osc.cells.length))
        osc = { period: f.period, cells: cellsOf(cells, f.a) };
    }
  }
  self.postMessage({ osc, meth, spreads, seed: shipSeed });
};
// a start by its cells' middles laid here, each on the cell whose middle it is, followed for 20,000 generations at most
function followAt(G, mid, cells, R, W) {
  const a = new Uint8Array(G.n);
  for (const [x, y, v] of cells) {
    let best = -1,
      bd = Infinity;
    mid.forEach(([u, w], t) => {
      const d = Math.hypot(u - x, w - y);
      if (d < bd) [bd, best] = [d, t];
    });
    if (bd > 0.01) return { what: 'not laid' };
    a[best] = v;
  }
  const { what, T, ships } = follow(G, mid, a, R, W, 20000);
  return { what, T, ships };
}
// a disc of side W: its patch, its grid, each cell's middle from the disc's
function discOf(kind, W) {
  const h = patchOf(kind, W),
    o = (W - 1) / 2;
  const mid = h.polys.map((p) => [
    p.reduce((s, q) => s + q[0], 0) / p.length - o,
    p.reduce((s, q) => s + q[1], 0) / p.length - o,
  ]);
  return { h, G: patchGrid(h, W), mid };
}
function leastSide(kind, rule, cells, T, sides) {
  for (const [side, W] of sides) {
    const { G, mid } = discOf(kind, W),
      f = followAt(G, mid, cells, parse(rule), W);
    if ((f.what === 'dies' || f.what === 'repeats') && f.T === T) return side;
  }
  return null;
}
