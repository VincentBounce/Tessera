// Patterns at the middle of the grids that never repeat (no lattice: Patterns' RLEs cannot say them): deno run --allow-read
// --allow-write centred.js [workers]. For each grid and each of its menu rules, small random starts of the 30 cells nearest the
// middle (about half of them alive), each followed on a disc of side 149 (a disc's cells numbered the same at every size:
// its patterns laid alike on the app's) till what it is shows (follow.js: it dies, repeats, a ship flies off, or it reaches
// the walls, 70 cells out: it keeps growing; 3,000 generations at most). Kept: the smallest oscillator they settle into
// (period 2 or more, all of it within 5 of the middle: its cells and states, as it is then), the longest-lived start (a
// methuselah, 200 generations at least), the smallest seed of ships and the smallest that keeps growing. Their cells as their
// middles' offsets from the disc's middle. Out: out/centred.json. Each grid's rules main.js's (RULES, by the grid's mark)
const N = Number(Deno.args[0] ?? 4),
  only = Deno.args[2],
  off = Deno.args[1] === 'off',
  W = 149,
  file = off ? 'centred-off.json' : 'centred.json'; // (off: 6 from the middle, for colours: a copy a colour turned round it)  // (the app's W for ⌀ 48: the pinwheel's middle moves with W)
const main = Deno.readTextFileSync(new URL('../../main.js', import.meta.url)),
  rulesText = main.slice(main.indexOf('const RULES = ['), main.indexOf('\n];', main.indexOf('const RULES = ['))),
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
const jobs = [];
// (the Hexas take the hexagons' rules too, those counting neighbours only, no letter: see main.js's CONED)
const hexas = Object.values(MARKS).filter((k) => k.startsWith('hexa'));
for (const [mark, rule] of RULES) {
  const kinds = MARKS[mark] ? [MARKS[mark]] : mark === '⬡' && /^B\d*\/S\d*(\/C\d+)?$/.test(rule) ? hexas : [];
  for (const k of kinds) if (/^B/.test(rule) && (!only || k === only)) jobs.push([k, rule]);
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
  const meth =
    parts
      .map((p) => p.meth)
      .filter(Boolean)
      .sort((a, b) => b.T - a.T)[0] ?? null;
  const spread =
    parts
      .map((p) => p.spread)
      .filter(Boolean)
      .sort((a, b) => a.cells.length - b.cells.length)[0] ?? null;
  const seed =
    parts
      .map((p) => p.seed)
      .filter(Boolean)
      .sort((a, b) => a.cells.length - b.cells.length)[0] ?? null;
  (out[kind] ??= {})[rule] = { osc, meth, spread, seed };
  console.log(
    kind.padEnd(9),
    rule.padEnd(18),
    osc ? `osc p${osc.period} ${osc.cells.length} cells` : 'no osc',
    '·',
    meth ? `meth ${meth.T} gens ${meth.cells.length} cells` : 'no meth',
    '·',
    spread ? `spreads ${spread.cells.length} cells` : 'no spreader',
    '·',
    seed ? `${seed.ships} ships from ${seed.cells.length} cells` : 'no seed',
    `${Math.round((Date.now() - t0) / 1000)}s`,
  );
  Deno.writeTextFileSync(new URL(`./out/${file}`, import.meta.url), JSON.stringify(out));
}
workers.forEach((w) => w.terminate());
