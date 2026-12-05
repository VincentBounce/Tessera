// Patterns at the middle of the grids that never repeat (no lattice: Patterns' RLEs cannot say them): deno run --allow-read
// --allow-write centred.js [workers]. For each grid and each of its menu rules, small random starts of the 30 cells nearest the
// middle (about half of them alive), each followed on a disc of side 149 (a disc's cells numbered the same at every size:
// its patterns laid alike on the app's) till what it is shows (follow.js: it dies, repeats, a ship flies off, or it reaches
// the walls, 70 cells out; 3,000 generations at most). Kept: the smallest oscillator they settle into (period 2 or more,
// all of it within 5 of the middle: its cells and states, as it is then), the longest-lived start (a methuselah, 200
// generations at least), the smallest seed of ships and the smallest that keeps growing on the app's largest disc (Size 384), and each methuselah's least Size.
// Their cells as their middles' offsets from the disc's middle. Out: out/centred.json. Each grid's rules main.js's (RULES,
// by the grid's mark). [only]: a grid's name, or a JSON file of grids' rules ({ hexa4: ['B24/S134/C4'] }): those searched
// again, the others kept
const N = Number(Deno.args[0] ?? 4),
  only = Deno.args[2],
  off = Deno.args[1] === 'off',
  W = 149,
  file = off ? 'centred-off.json' : 'centred.json'; // (off: 6 from the middle, for colours: a copy a colour turned round it)  // (the app's W for ⌀ 48: the pinwheel's middle moves with W)
const main = Deno.readTextFileSync(new URL('../../main.js', import.meta.url)),
  rulesText = main.slice(main.indexOf('const RULES = ['), main.indexOf('\n];', main.indexOf('const RULES = ['))),
  // (the app's sizes of a disc up to 384, its largest: [side, its W] each, see planeW and sideW in main.js)
  SIZES = main
    .slice(main.indexOf('const SIDES = ['), main.indexOf(']', main.indexOf('const SIDES = [')))
    .match(/\d+/g)
    .map(Number)
    .filter((side) => side >= 24 && side <= 384)
    .map((side) => [side, Math.round((side * Math.sqrt(Math.PI)) / 2)]),
  LARGEST = SIZES.at(-1)[1],
  RULES = [...rulesText.matchAll(/\[\s*'([^']+)',\s*'(B[^']*)'/g)].map(([, mark, rule]) => [mark, rule]); // (Life's: [its grid's mark, its rule])
const MARKS = {
  '◺': 'pinwheel',
  '🎩': 'hat',
  '✧': 'penrose',
  '✺': 'spectre',
  '✵': 'ammann',
  '❄': 'rhombs12',
  '❀': 'flower',
  '✾': 'flower5',
  '✽': 'flower7',
  '✸': 'flower3',
  '✷': 'flower4',
  '✹': 'flower8',
  '✼': 'flower9',
  '✥': 'flower10',
  '⁕': 'flower11',
  '⚘': 'flower12',
  '❇': 'ring7',
  '✲': 'ring8',
  '✻': 'ring9',
  '✴': 'ring10',
  '⊚': 'ring11',
  '❈': 'ring12',
  '⚝': 'mirror3',
  '※': 'mirror4',
  '✩': 'mirror5',
  '✫': 'mirror6',
  '❊': 'mirror7',
  '✱': 'mirror8',
  '✭': 'mirror9',
  '✮': 'mirror10',
  '✰': 'mirror11',
  '⊛': 'mirror12',
  '⎔': 'hexa4',
  '⬢': 'hexa5',
  '⏣': 'hexa6',
  '◉': 'hexa7',
  '◎': 'hexa8',
  '◍': 'hexa9',
  '◌': 'hexa10',
  '◐': 'hexa11',
  '◑': 'hexa12',
  '❅': 'rhombs14',
};
const jobs = [],
  some = only?.endsWith('.json') ? JSON.parse(Deno.readTextFileSync(only)) : null;
// (the Hexas take the hexagons' rules too, those counting neighbours only, no letter: see main.js's CONED)
const hexas = Object.values(MARKS).filter((k) => k.startsWith('hexa'));
for (const [mark, rule] of RULES) {
  const kinds = MARKS[mark] ? [MARKS[mark]] : mark === '⬡' && /^B\d*\/S\d*(\/C\d+)?$/.test(rule) ? hexas : [];
  for (const k of kinds)
    if (/^B/.test(rule) && (!only || (some ? some[k]?.includes(rule) : k === only))) jobs.push([k, rule]);
}
const workers = Array.from(
  { length: N },
  () => new Worker(new URL('./centred-worker.js', import.meta.url).href, { type: 'module' }),
);
const call = (w, msg) =>
  new Promise((res) => {
    w.onmessage = (e) => res(e.data);
    w.postMessage(msg);
  });
// a start by its cells on the largest disc, in a worker of its own ended after (its grid, large, not kept)
const followLarge = async (msg) => {
  const w = new Worker(new URL('./centred-worker.js', import.meta.url).href, { type: 'module' }),
    fate = await call(w, msg);
  w.terminate();
  return fate;
};
const out = only ? JSON.parse(Deno.readTextFileSync(new URL(`./out/${file}`, import.meta.url))) : {},
  t0 = Date.now();
for (const [kind, rule] of jobs) {
  const parts = await Promise.all(
    workers.map((w, k) => call(w, { kind, rule, W, trials: 600, from: k * 600, at: off ? [6, 0] : [0, 0] })),
  );
  const osc =
    parts
      .map((p) => p.osc)
      .filter(Boolean)
      .sort((a, b) => a.cells.length - b.cells.length)[0] ?? null;
  let meth =
    parts
      .map((p) => p.meth)
      .filter(Boolean)
      .sort((a, b) => b.T - a.T)[0] ?? null;
  let seed =
    parts
      .map((p) => p.seed)
      .filter(Boolean)
      .sort((a, b) => a.cells.length - b.cells.length)[0] ?? null;
  // the spreaders, smallest first, N at a time, each followed on the app's largest disc (one that reached the walls here
  // may settle there: this disc too small), 4N at most: the first that grows there kept; one that settles or dies is a
  // methuselah, one that flies off in ships a seed, kept as the others
  let spread = null;
  const spreads = parts.flatMap((p) => p.spreads).sort((a, b) => a.cells.length - b.cells.length);
  for (let k = 0; k < Math.min(spreads.length, 4 * N) && !spread; k += N) {
    const tried = spreads.slice(k, k + N),
      fates = await Promise.all(tried.map((s) => followLarge({ kind, rule, W: LARGEST, cells: s.cells })));
    tried.forEach((s, j) => {
      const { what, T, ships } = fates[j];
      if (what === 'not laid') console.log('not laid on the largest disc:', kind, rule);
      if (what === 'grows') spread ??= s;
      if ((what === 'dies' || what === 'repeats') && T >= 200 && (!meth || T > meth.T)) meth = { T, cells: s.cells };
      if (what === 'ships' && (!seed || s.cells.length < seed.cells.length)) seed = { ships, cells: s.cells };
    });
  }
  // a methuselah's least Size: the smallest it settles on as on the largest (the walls of the smaller ones reached first)
  if (meth) meth.least = (await followLarge({ kind, rule, cells: meth.cells, T: meth.T, sides: SIZES })).least;
  (out[kind] ??= {})[rule] = { osc, meth, spread, seed };
  console.log(
    kind.padEnd(9),
    rule.padEnd(18),
    osc ? `osc p${osc.period} ${osc.cells.length} cells` : 'no osc',
    '·',
    meth ? `meth ${meth.T} gens ${meth.cells.length} cells, Size ${meth.least} at least` : 'no meth',
    '·',
    spread ? `spreads ${spread.cells.length} cells` : 'no spreader',
    '·',
    seed ? `${seed.ships} ships from ${seed.cells.length} cells` : 'no seed',
    `${Math.round((Date.now() - t0) / 1000)}s`,
  );
  Deno.writeTextFileSync(new URL(`./out/${file}`, import.meta.url), JSON.stringify(out));
}
workers.forEach((w) => w.terminate());
