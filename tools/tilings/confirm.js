// Each spreader centred.js kept (out/centred.json, out/centred-off.json) followed again on a disc of side 384, the app's
// largest: one that dies or settles there is no spreader (its disc of 149 too small: it only came out to its walls), made a
// methuselah of that generation when it lives longer than the one kept; one that flies off in ships, a seed if none is kept: deno run --allow-read --allow-write confirm.js [workers]
const N = Number(Deno.args[0] ?? 8),
  W = 384,
  most = 20000;
const files = ['centred.json', 'centred-off.json'].map((f) => [
    f,
    JSON.parse(Deno.readTextFileSync(new URL(`./out/${f}`, import.meta.url))),
  ]),
  byKind = {};
for (const [f, out] of files)
  for (const kind in out)
    for (const rule in out[kind]) {
      const spread = out[kind][rule].spread;
      if (spread) (byKind[kind] ??= []).push({ rule, off: f !== 'centred.json', cells: spread.cells });
    }
const kinds = Object.keys(byKind).sort((a, b) => byKind[b].length - byKind[a].length),
  t0 = Date.now();
await Promise.all(
  Array.from({ length: N }, async () => {
    for (let kind; (kind = kinds.shift());) {
      const w = new Worker(new URL('./confirm-worker.js', import.meta.url).href, { type: 'module' });
      await new Promise((done) => {
        w.onmessage = ({ data }) => {
          if (data.done) return done();
          const { rule, off, what, T, ships, worst } = data,
            found = files[off ? 1 : 0][1][kind][rule];
          console.log(
            kind.padEnd(9),
            rule.padEnd(18),
            off ? 'off' : '   ',
            what,
            T,
            worst > 0.01 ? `laid ${worst.toFixed(3)} off` : '',
            `${Math.round((Date.now() - t0) / 1000)}s`,
          );
          if (what === 'grows') return;
          if ((what === 'dies' || what === 'repeats') && T > (found.meth?.T ?? 0))
            found.meth = { T, cells: found.spread.cells };
          if (what === 'ships' && !found.seed) found.seed = { ships, cells: found.spread.cells };
          found.spread = null;
        };
        w.postMessage({ kind, jobs: byKind[kind], W, most });
      });
      w.terminate();
    }
  }),
);
for (const [f, out] of files) Deno.writeTextFileSync(new URL(`./out/${f}`, import.meta.url), JSON.stringify(out));
