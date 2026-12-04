// Patterns at the middle of the pinwheel's triangle (main.js's PINWHEEL_TRIANGLE: one right triangle, its legs 2L and L,
// cut in 5 k times, its middle its incircle's): deno run --allow-read --allow-write --allow-net pinwheel-triangle.js [k…]
// Unlike the pinwheel's disc (one tiling round one middle for every size, see centred.js), the triangle is cut again at
// each level k: the tiles round its middle differ from one k to the next, so each k is searched on its own. As centred.js:
// small random starts of the 30 cells nearest the middle (about half alive), followed until they die, settle (repeat
// within 60) or reach 3,000 generations; a start whose cells come within 2 of the triangle's sides or 20 of its middle
// spreads. Kept, each k and rule: the smallest oscillator (all within 5 of the middle), the longest-lived start (200
// generations at least), the smallest spreader; their cells as their middles' offsets from the middle. Out:
// out/pinwheel-triangle.json
import { parse, step } from '../kitesearch/engine.js';
const RULES = ['B37/S016', 'B3/S1v0.368', 'B3v023/S014v135v26v27', 'B389/S0168']; // (the pinwheel's, see CENTRED.pinwheel)
const levels = Deno.args.length ? Deno.args.map(Number) : [3, 4, 5, 6, 7, 8];
const mid = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
// main.js's pinwheelSplit
const split = ([R, P, Q]) => {
  const d = [Q[0] - P[0], Q[1] - P[1]],
    t = ((R[0] - P[0]) * d[0] + (R[1] - P[1]) * d[1]) / (d[0] ** 2 + d[1] ** 2),
    H = [P[0] + t * d[0], P[1] + t * d[1]],
    Mr = mid(H, R),
    Mp = mid(H, P),
    Mh = mid(R, P);
  return [
    [H, R, Q],
    [Mr, Mh, R],
    [Mp, P, Mh],
    [Mr, Mh, H],
    [Mp, H, Mh],
  ];
};
// the triangle at level k, its tiles near its middle (within R), each its corners and the others' corners on its sides
// (its neighbours by a shared corner, by a side where two or more: see pinwheel.js)
function grid(k, R = 26) {
  const L = 5 ** (k / 2),
    r = (L * (3 - Math.sqrt(5))) / 2,
    o = [r, r];
  let tris = [
    [
      [0, 0],
      [2 * L, 0],
      [0, L],
    ],
  ];
  for (let c = 0; c < k; c++)
    tris = tris
      .flatMap(split)
      .filter((T) => T.some((p) => Math.hypot(p[0] - o[0], p[1] - o[1]) < R + 3 * 5 ** ((k - c - 1) / 2)));
  const key = ([x, y]) => `${Math.round(x * 1e4)},${Math.round(y * 1e4)}`,
    at = new Map(),
    cell = ([x, y]) => `${Math.floor(x)},${Math.floor(y)}`;
  for (const T of tris) for (const p of T) (at.get(cell(p)) ?? at.set(cell(p), []).get(cell(p))).push(p);
  const polys = tris.map((T) =>
    T.flatMap((a, i) => {
      const b = T[(i + 1) % 3],
        len = Math.hypot(b[0] - a[0], b[1] - a[1]),
        on = [];
      for (let x = Math.floor(Math.min(a[0], b[0])); x <= Math.floor(Math.max(a[0], b[0])); x++)
        for (let y = Math.floor(Math.min(a[1], b[1])); y <= Math.floor(Math.max(a[1], b[1])); y++)
          for (const q of at.get(`${x},${y}`) ?? []) {
            const u = ((q[0] - a[0]) * (b[0] - a[0]) + (q[1] - a[1]) * (b[1] - a[1])) / len / len,
              off = Math.abs((q[0] - a[0]) * (b[1] - a[1]) - (q[1] - a[1]) * (b[0] - a[0])) / len;
            if (u > 1e-9 && u < 1 - 1e-9 && off < 1e-9 && !on.some(([v]) => Math.abs(v - u) < 1e-9)) on.push([u, q]);
          }
      return [a, ...on.sort((x, y) => x[0] - y[0]).map(([, q]) => q)];
    }),
  );
  const m = polys.map((p) => [0, 1].map((d) => p.reduce((sum, q) => sum + q[d], 0) / p.length - o[d])); // (a cell's middle its corners' mean, its neighbours' on its sides too: main.js's meanPoint)
  // (its sides: the legs y = 0 and x = 0, the hypotenuse x + 2y = 2L; a cell's room, its middle's distance to the nearest)
  const edge = m.map(([x, y]) => Math.min(y + o[1], x + o[0], (2 * L - (x + o[0]) - 2 * (y + o[1])) / Math.sqrt(5)));
  const n = tris.length,
    by = new Map(),
    start = new Int32Array(n + 1),
    list = [],
    side = [];
  polys.forEach((p, t) => p.forEach((q) => (by.get(key(q)) ?? by.set(key(q), []).get(key(q))).push(t)));
  for (let t = 0; t < n; t++) {
    const around = new Map();
    for (const q of polys[t]) for (const u of by.get(key(q))) if (u !== t) around.set(u, (around.get(u) ?? 0) + 1);
    start[t] = list.length;
    for (const u of [...around.keys()].sort((a, b) => a - b)) {
      list.push(u);
      side.push(around.get(u) >= 2 ? 1 : 0);
    }
  }
  start[n] = list.length;
  return { n, m, edge, start, list: Int32Array.from(list), side: Uint8Array.from(side), L };
}
function search(G, rule, trials = 2400) {
  const { n, m, edge } = G,
    d = m.map(([x, y]) => Math.hypot(x, y)),
    core = [...Array(n).keys()].sort((u, v) => d[u] - d[v]).slice(0, 30),
    { B, S, C } = parse(rule),
    far = (t) => d[t] > 20 || edge[t] < 2; // (a wall near: the triangle's side, or the search's room)
  let seed = 977;
  const rnd = () => (seed = (seed * 1103515245 + 12345) >>> 0) / 4294967296;
  let osc = null,
    meth = null,
    spread = null;
  const cellsOf = (ts, a) => ts.map((t) => [+m[t][0].toFixed(3), +m[t][1].toFixed(3), a ? a[t] : 1]);
  for (let k = 0; k < trials; k++) {
    let a = new Uint8Array(n),
      b = new Uint8Array(n);
    const start = core.filter(() => rnd() < 0.5);
    if (start.length < 3) continue;
    for (const t of start) a[t] = 1;
    const seen = new Map();
    let T = 0,
      period = 0,
      out = false;
    for (let g = 1; g <= 3000; g++) {
      const [, any] = step(a, b, G.start, G.list, B, S, C, G.side);
      [a, b] = [b, a];
      if (!any) {
        T = g;
        break;
      }
      let hash = 2166136261;
      for (let t = 0; t < n; t++)
        if (a[t]) {
          hash = Math.imul(hash ^ (t * 7 + a[t]), 16777619);
          if (far(t)) out = true;
        }
      if (out) break;
      if (seen.has(hash) && g - seen.get(hash) <= 60) {
        T = g;
        period = g - seen.get(hash);
        break;
      }
      seen.set(hash, g);
    }
    if (out && (!spread || start.length < spread.cells.length)) spread = { cells: cellsOf(start) };
    if (out || !T) continue;
    if (T >= 200 && (!meth || T > meth.T)) meth = { T, cells: cellsOf(start) };
    if (period >= 2) {
      const cells = [...Array(n).keys()].filter((t) => a[t]);
      if (cells.every((t) => d[t] < 5) && (!osc || cells.length < osc.cells.length))
        osc = { period, cells: cellsOf(cells, a) };
    }
  }
  return { osc, meth, spread };
}
const file = new URL('./out/pinwheel-triangle.json', import.meta.url),
  out = (() => {
    try {
      return JSON.parse(Deno.readTextFileSync(file));
    } catch {
      return {};
    }
  })(),
  t0 = Date.now();
for (const k of levels) {
  const G = grid(k);
  for (const rule of RULES) {
    const r = search(G, rule);
    (out[k] ??= {})[rule] = r;
    console.log(
      `k ${k} (${G.n} tiles near)`.padEnd(22),
      rule.padEnd(24),
      r.osc ? `osc p${r.osc.period} ${r.osc.cells.length} cells` : 'no osc',
      '·',
      r.meth ? `meth ${r.meth.T} gens ${r.meth.cells.length} cells` : 'no meth',
      '·',
      r.spread ? `spreads ${r.spread.cells.length} cells` : 'no spreader',
      `${Math.round((Date.now() - t0) / 1000)}s`,
    );
    Deno.writeTextFileSync(file, JSON.stringify(out));
  }
}
