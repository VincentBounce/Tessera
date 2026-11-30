// The starts' survey: each surface with a start picker (STARTS_ON: the solids, the tori, the pinwheel's sheets), its starts
// listed (see startList) at its first size from 8, as many and in what order: one fingerprint a surface, "count:hash", its
// list's [corner, corner it comes from] in turn. Compared with tools/starts.json, the reference: a surface changed printed, so
// that a change to the starts (their zone, their order, a solid's coordinates turned) shows which surfaces it moves and
// proves the others untouched (2026-11-30: the rhombi's zone cut along their grid moved Pyramid's and Bicupola's too, seen so).
//   BROWSER_PORT=9463 [SITE=http://localhost:8322/] node tools/starts.js [--save: the reference written anew]
const { execFileSync } = require('child_process'),
  fs = require('fs'),
  path = require('path');
const ROOT = path.join(__dirname, '..'),
  FILE = path.join(__dirname, 'starts.json'),
  SITE = process.env.SITE ?? 'http://localhost:8321/',
  browser = (...args) =>
    execFileSync('node', [path.join(ROOT, 'tools', 'browser.js'), ...args], { encoding: 'utf8' }).trim();
const survey = `(() => {
  const out = {};
  for (const kind of STARTS_ON) {
    try {
      const S = SURFACES[kind],
        f = S.sizes?.find((x) => Number.parseFloat(x) >= 8) ?? S.sizes?.[0] ?? 8,
        list = startList(S.mesh(f));
      let h = 0;
      for (const [a, b] of list) h = (h * 31 + a * 7919 + b) % 1000000007;
      out[kind] = list.length + ':' + h;
    } catch (e) {
      out[kind] = 'error: ' + e.message;
    }
  }
  return JSON.stringify(out);
})()`;
browser('start');
const tab = browser('open', 'about:blank').split('\n').pop().trim();
browser('go', tab, `${SITE}?starts${Date.now()}`);
let now = null;
for (let tries = 0; tries < 20 && !now; tries++)
  try {
    now = JSON.parse(JSON.parse(browser('eval', tab, survey)));
  } catch {
    execFileSync('sleep', ['1']); // (the page still loading)
  }
browser('stop');
if (!now) throw new Error('the page gave no survey');
if (process.argv.includes('--save') || !fs.existsSync(FILE)) {
  fs.writeFileSync(FILE, `${JSON.stringify(now, null, 2)}\n`);
  console.log(`${Object.keys(now).length} surfaces written to tools/starts.json`);
} else {
  const ref = JSON.parse(fs.readFileSync(FILE, 'utf8')),
    changed = Object.keys({ ...ref, ...now }).filter((k) => ref[k] !== now[k]);
  for (const k of changed) console.log(`changed ${k}: ${ref[k] ?? 'none'} → ${now[k] ?? 'none'}`);
  console.log(`${Object.keys(now).length - changed.length} of ${Object.keys(now).length} surfaces as the reference`);
}
