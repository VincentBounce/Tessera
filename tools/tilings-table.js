// The tilings each 3D shape offers (3D solids' and 3D's), as the menu offers them: read from the app's own tables (NAV,
// FAMILIES, TURNED) in the hidden browser (tools/browser.js), nothing measured. A table, a shape a row, a tiling offered by
// two shapes or more a column (the others in the last, each by its name; a shape with no tilings to pick: Its faces); a cell
// No, or the ways round it is offered: 0° straight, and its Turned's turn (turnedAllowed's tabs, its tiles' turn against the
// straight one's, see tilesTurn).
// Written to « _To delete/tilings-table.md ».
//   BROWSER_PORT=9453 [SITE=http://localhost:8322/] node tools/tilings-table.js
const { execFileSync } = require('child_process'),
  fs = require('fs'),
  path = require('path');
const ROOT = path.join(__dirname, '..'),
  OUT = path.join(ROOT, '_To delete', 'tilings-table.md'),
  SITE = process.env.SITE ?? 'http://localhost:8321/',
  browser = (...args) =>
    execFileSync('node', [path.join(ROOT, 'tools', 'browser.js'), ...args], { encoding: 'utf8' }).trim();

// in the page: [version, [[shape, tiling, ways]…]] in the menu's order, ways '0°' or '0°, 30°'
const READ = `(() => {
  const cells = new Map();
  for (const [w, [, space, shape]] of Object.entries(NAV)) {
    const surface = VARIANTS[w].surface;
    if (!surface || !['3D solids', '3D'].includes(space)) continue;
    const fam = familyOf(w),
      tiling = fam ? tilingNameOf(w) : 'Its faces',
      key = shape + '|' + tiling;
    if (cells.has(key)) continue;
    const turnable = !!fam && fam.F.tabs.some(([f, turned]) => f === fam.m && turned),
      turn = turnable
        ? (((tilesTurn(shownSurface(surface, true)) - tilesTurn(shownSurface(surface, false))) % 360) + 360) % 360
        : 0;
    cells.set(key, [shape, tiling, turn ? '0°, ' + Math.round(turn) + '°' : '0°']);
  }
  return JSON.stringify([VERSION, [...cells.values()]]);
})()`;

browser('start');
let version, cells;
try {
  const tab = browser('open', 'about:blank').split('\n').pop().trim();
  browser('go', tab, `${SITE}?tilings${Date.now()}`);
  for (let tries = 0; !cells && tries < 30; tries++) {
    try {
      [version, cells] = JSON.parse(JSON.parse(browser('eval', tab, READ)));
    } catch {
      execFileSync('sleep', ['1']);
    }
  }
} finally {
  browser('stop');
}
if (!cells) throw new Error(`the app did not answer at ${SITE}`);

const shapes = [...new Set(cells.map(([shape]) => shape))],
  shared = [...new Set(cells.map(([, tiling]) => tiling))].filter(
    (t) => new Set(cells.filter(([, tiling]) => tiling === t).map(([shape]) => shape)).size > 1,
  ),
  ways = (shape, tiling) => cells.find(([s, t]) => s === shape && t === tiling)?.[2] ?? 'No';
const lines = [
  `# Tilings on the 3D shapes (v${version})`,
  '',
  "A cell: No, or the ways round its tiling is offered (0° straight, then Turned's turn). Made by tools/tilings-table.js.",
  '',
  `| Shape | ${shared.join(' | ')} | Its own |`,
  `|---|${shared.map(() => '---|').join('')}---|`,
  ...shapes.map((shape) => {
    const own = cells.filter(([s, t]) => s === shape && !shared.includes(t)).map(([, t, w]) => `${t} ${w}`);
    return `| ${shape} | ${shared.map((t) => ways(shape, t)).join(' | ')} | ${own.join(', ')} |`;
  }),
  '',
];
fs.writeFileSync(OUT, lines.join('\n'));
console.log(OUT);
