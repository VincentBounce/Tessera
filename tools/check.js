// Tessera's self-check, run in the page (it uses the app's own functions) before a commit:
//   await import(`/tools/check.js?${Date.now()}`); await tesseraCheck();   // the meshes, the sheets' rules (see checkSheets), a few links cold (see checkColdLinks), 35 to 50 s
//   await tesseraCheck({ crawl: true });                                   // and every tab, shape and tiling, a few minutes
//   await tesseraCheck({ clickAll: true, clickFrom: 0 });                  // and on each, every control clicked (a night's, ~25 minutes; from a look's number, localStorage.tesseraCrawlAt, after a crash)
//   await tesseraCheck({ hovers: true });                                  // and on each, every control hovered (no error), a greyed one's first hover under 100 ms, there and at its surface's largest size (a night's; in parts side by side by clickFrom, clickTo)
//   await tesseraCheck({ fuzz: 400, seed: 7 });                            // 400 actions at random, menu to menu (transitions, smallest sizes)
//   await tesseraCheck({ fuzz: 400, seed: 7, hovers: true });              // and after each, every greyed control hovered: its search builds nothing (see watchSearches)
//   await tesseraCheck({ fuzz: 100, cold: true });                          // and after each, its link loaded cold beside: the same menus offered
//   await tesseraCheck({ hunts: true });                                   // a hunt's results each clicked: its list kept, the one clicked lit, what it says played (battles', Life's)
//   await tesseraCheck({ colours: true });                                 // every Life surface offers colours (more than Solo) at one of its sizes at least
//   await tesseraCheck({ battles: true });                                 // every walk on a surface: its battles' walkers each A's path moved, Land no collision kept apart, 5 minutes
//   await tesseraCheck({ parts: true });                                   // every count of colours offered, as many cells a colour: plane and solids, 7 minutes
//   await tesseraCheck({ alike: true });                                   // and every count offered on a solid or a torus, its parts alike: its symmetries carry each onto every other (TEAMS.md's rule)
//   await tesseraCheck({ deep: true });                                    // every grid's rules (yours too), How it works, colours, zones, smallest size: a night's
//   await tesseraCheck({ known: true });                                   // Life's known results, played on the graphics card: a minute
// Returns { ok, failures, checked }. The meshes: a torus straight and turned, its tiles' neighbours alike; a Möbius
// strip's cells away from its edges, as many neighbours as the torus of its tiles, a Klein bottle's all; each surface its cells as many as
// said; the grids that never repeat, their walls closed; every button shown its tooltip; those in a hexagon, their walls closed, turning onto themselves, as many cells as said. The crawl: no error, the link's variant the one shown, the size said its cells' count. Known:
// Life's oscillators' periods and methuselahs' loops (FINDINGS-LIFE.md's), a hunt's best, reversible rules' returns to their start.

// its own scope: none of its names meets main.js's (the page's globals), loaded again as often as wanted; what the console
// calls set on window (tesseraCheck, the sizes' searches)
(() => {
  const neighbourShares = (g, keep = () => true) => {
    // the share of a mesh's cells that have k neighbours (see neighbourCounts), its walls left out
    const walls = new Set(g.walls ?? []),
      cells = neighbourCounts(cornerNeighbours(g).start, (t) => !walls.has(t) && keep(t)),
      n = [...cells.values()].reduce((a, b) => a + b, 0);
    return Object.fromEntries([...cells].map(([k, c]) => [k, c / n]));
  };
  const alike = (a, b) => Object.keys({ ...a, ...b }).every((k) => Math.abs((a[k] ?? 0) - (b[k] ?? 0)) < 0.02);
  const within = (a, b) => Object.keys(a).every((k) => k in b); // (a's counts all among b's)
  const show = (c) =>
    Object.entries(c)
      .map(([k, v]) => `${k}:${v.toFixed(2)}`)
      .join(' ');

  // a strip's tiles and the torus of the same tiles
  const STRIP_TORUS = {
    mobius: 'torus',
    mobiusHex: 'torusHex',
    mobiusTri: 'torusTri',
    mobiusHexTurned: 'torusHex',
    mobiusTriTurned: 'torusTri',
    mobiusCairo: 'torusCairo',
    mobiusKite: 'torusKite',
    mobiusKiteTurned: 'torusKite',
    mobiusTurned: 'torus', // (the squares turned by 45°, since v0.5.569: the squares' torus)
  };
  const torusOfStrip = (strip) => STRIP_TORUS[strip] ?? FOLDS.torus.of(MOBIUS_STRIPS[strip].kind);

  function checkMeshes(fail) {
    let checked = 0;
    const size = () => 12; // (a size every torus takes)
    // the tori: their cells as many as said; a tiling's, straight and turned alike
    const tori = TORI.filter((k) => /torus/.test(k) && !/Turned$/.test(k)); // (the app's tori, as it lists them)
    const ref = {};
    // each tile's sheet corners its corners, in the same order (unrolled, its grid's edges drawn from them, see gpuSurface)
    const sheetOff = (g) => {
      let bad = 0;
      for (let s = 0; s < g.n * g.sides; s++) {
        const v = g.poly[s],
          P = sheetPoint(g, g.uv[2 * s], g.uv[2 * s + 1], 1);
        bad += Math.hypot(P[0] - g.verts[3 * v], P[1] - g.verts[3 * v + 1], P[2] - g.verts[3 * v + 2]) > 1e-6;
      }
      return bad;
    };
    // a tiling's lattice: b a quarter turn clockwise from a on screen (see tools/tilings/build.js); its sheets alike, B from A:
    // the plane's tiles turned on its tori, not mirrored (see torusSheets)
    for (const [
      kind,
      {
        basis: [a, b],
      },
    ] of Object.entries(TILINGS)) {
      checked++;
      if (a[0] * b[1] - a[1] * b[0] <= 0) fail(`${kind}: its lattice listed the other way round`);
    }
    for (const kind of Object.keys(TILINGS))
      if (TILINGS[kind].torus)
        for (const [way, S] of Object.entries(torusSheets(kind)))
          if (Array.isArray(S)) {
            const [a, b] = TILINGS[kind].basis,
              W = ([u, v]) => [u * a[0] + v * b[0], u * a[1] + v * b[1]],
              A = W(S[0]),
              B = W(S[1]);
            checked++;
            if (A[0] * B[1] - A[1] * B[0] <= 0) fail(`${kind} ${way}: its torus the plane's mirror`);
          }
    for (const kind of tori) {
      const g = SURFACES[kind].mesh(size(kind)),
        c = neighbourShares(g);
      ref[kind] = c;
      checked++;
      for (const [name, h] of [
        [kind, g],
        ...(TURNED[kind] && SURFACES[TURNED[kind]] ? [[TURNED[kind], SURFACES[TURNED[kind]].mesh(size(kind))]] : []),
      ])
        if (h.uv && !h.mobius) {
          const bad = sheetOff(h);
          if (bad) fail(`${name}: ${bad} sheet corners off their corners`);
        }
      if (SURFACES[kind].tiles(size(kind)) !== g.n)
        fail(`${kind}: ${g.n} cells, said ${SURFACES[kind].tiles(size(kind))}`);
      if (TURNED[kind] && SURFACES[TURNED[kind]]) {
        const h = neighbourShares(SURFACES[TURNED[kind]].mesh(size(kind)));
        checked++;
        if (!alike(c, h)) fail(`${kind}: straight ${show(c)}, turned ${show(h)}`);
      }
    }
    // the strips: away from their edges (a lattice side and a half), as on the torus
    for (const kind of MOBIUS_KINDS) {
      const g = SURFACES[kind].mesh(6),
        torus = ref[torusOfStrip(kind)],
        far = g.tiling ? 1.5 * Math.max(...gridMotif(g.tiling).basis.map((v) => Math.hypot(...v))) : 2;
      const y = (t) => sheetMiddle(g, t)[1]; // (its middle across the strip)
      const inside = neighbourShares(g, (t) => t < g.front && y(t) > far && y(t) < g.W - far);
      checked++;
      if (SURFACES[kind].tiles(6) !== g.n) fail(`${kind}: ${g.n} cells, said ${SURFACES[kind].tiles(6)}`);
      {
        const bad = sheetOff(g);
        if (bad) fail(`${kind}: ${bad} sheet corners off their corners`);
      } // (as the tori's)
      if (mobiusMiddle(g) !== g.L / 2) fail(`${kind}: its back facing the view, not its front`); // (its sheet laid east and south, as a torus's)
      if (!torus) fail(`${kind}: no torus of its tiles to compare with`);
      else if (!within(inside, torus)) fail(`${kind}: inside ${show(inside)}, its torus ${show(torus)}`);
    }
    // the Klein bottles: no edge, every cell as on the torus of its tiles (a tiling's, or the squares', hexagons', … own)
    for (const kind of Object.keys(SURFACES).filter((k) => /^klein/.test(k))) {
      const torus =
        ref[FOLDED[kind] ? FOLDS.torus.of(FOLDED[kind].kind) : kind.replace(/^klein/, 'torus').replace(/Turned$/, '')];
      if (!torus) continue; // (a fold with no torus of its own tiles)
      const c = neighbourShares(SURFACES[kind].mesh(6));
      checked++;
      if (!alike(c, torus)) fail(`${kind}: ${show(c)}, its torus ${show(torus)}`);
    }
    // the grids that never repeat in a disc: their walls closed round them (a point just past each side of a cell, a hundredth
    // of the side out, in a cell or a wall; each tile in every square of 3 its box covers), sizes 16 to 64 (the pinwheel's
    // triangle none: its sides its edge, no wall)
    const sarea = (P) =>
      P.reduce((t, p, i) => t + p[0] * P[(i + 1) % P.length][1] - P[(i + 1) % P.length][0] * p[1], 0);
    for (const kind of Object.keys(APERIODIC).filter(inDisc))
      for (const W of [16, 24, 32, 48, 64]) {
        const h = APERIODIC[kind](W),
          all = Array.from({ length: h.m }, (_, k) => h.poly(k)),
          grid = new Map();
        all.forEach((P, j) => {
          const xs = P.map((p) => Math.floor(p[0] / 3)),
            ys = P.map((p) => Math.floor(p[1] / 3));
          for (let x = Math.min(...xs); x <= Math.max(...xs); x++)
            for (let y = Math.min(...ys); y <= Math.max(...ys); y++)
              (grid.get(`${x},${y}`) ?? grid.set(`${x},${y}`, []).get(`${x},${y}`)).push(j);
        });
        const covered = (x, y) =>
          (grid.get(`${Math.floor(x / 3)},${Math.floor(y / 3)}`) ?? []).some((j) => insidePolygon(all[j], x, y));
        let gaps = 0;
        for (const P of all.slice(0, h.n)) {
          // (its cells, then its walls)
          const o = sarea(P) > 0 ? 1 : -1;
          for (let i = 0; i < P.length; i++) {
            const a = P[i],
              b = P[(i + 1) % P.length],
              len = Math.hypot(b[0] - a[0], b[1] - a[1]);
            if (
              len > 1e-6 &&
              !covered((a[0] + b[0]) / 2 + 0.01 * o * (b[1] - a[1]), (a[1] + b[1]) / 2 - 0.01 * o * (b[0] - a[0]))
            )
              gaps++;
          }
        }
        checked++;
        if (gaps) fail(`${kind} ${W}: its walls open (${gaps} sides)`);
      }
    // the six-fold grids with walls in a hexagon (see planeShape): their walls closed round the live cells, and the live
    // cells turning onto each other round its centre
    const saved = { torus: plane.torus, shape: plane.shape };
    for (const kind of ['hex', 'tri', 'kite', ...Object.keys(TILINGS), ...Object.keys(RECTS)]) {
      if ((!tilingOf(kind) && !TILES_PER_GRID_CELL[kind]) || !hexagonFits(kind)) continue; // (a rectangle's cells: built when first asked for, if any)
      Object.assign(plane, { torus: false, shape: 'hex' });
      const W = planeW(kind, 32),
        row = planeRow(kind, W),
        sh = planeShape(kind, W);
      if (!sh) continue; // (started on a page of blocks: no hexagon there)
      const live = Array.from({ length: planeGrid(kind, W).n }, (_, t) => cellPolys(kind, W)(t)),
        all = [...live, ...sh.walls.map(([x, y]) => planeCorners(kind, x, y))],
        grid = new Map(),
        cell = (x, y) => `${Math.floor(x / 3)},${Math.floor(y / 3)}`;
      const mid = (P) => [P.reduce((t, p) => t + p[0], 0) / P.length, P.reduce((t, p) => t + p[1], 0) / P.length];
      all.forEach((P, j) => {
        const c = cell(...mid(P));
        (grid.get(c) ?? grid.set(c, []).get(c)).push(j);
      });
      const covered = (x, y) => {
        for (let dx = -1; dx <= 1; dx++)
          for (let dy = -1; dy <= 1; dy++)
            for (const j of grid.get(`${Math.floor(x / 3) + dx},${Math.floor(y / 3) + dy}`) ?? [])
              if (insidePolygon(all[j], x, y)) return true;
        return false;
      };
      let gaps = 0;
      for (const P of live) {
        const o = sarea(P) > 0 ? 1 : -1;
        for (let i = 0; i < P.length; i++) {
          const a = P[i],
            b = P[(i + 1) % P.length],
            len = Math.hypot(b[0] - a[0], b[1] - a[1]);
          if (
            len > 1e-6 &&
            !covered(
              (a[0] + b[0]) / 2 + (0.03 * o * (b[1] - a[1])) / len,
              (a[1] + b[1]) / 2 - (0.03 * o * (b[0] - a[0])) / len,
            )
          )
            gaps++;
        }
      }
      // its symmetry: the live cells' middles turned by a turn of the grid round their mean, onto live ones
      const mids = live.map(mid),
        c = [0, 1].map((d) => mids.reduce((t, m) => t + m[d], 0) / mids.length),
        turn = (2 * Math.PI) / gridTurns(baseOf(kind));
      const sig = (P) => `${P.length}|${Math.round(Math.abs(sarea(P)) * 50)}`,
        keys = new Set(mids.map(([u, v], i) => `${Math.round(u * 100)},${Math.round(v * 100)}|${sig(live[i])}`)); // (a cell by its middle and its shape)
      const off = mids.filter(([u, v], i) => {
        const x = c[0] + (u - c[0]) * Math.cos(turn) - (v - c[1]) * Math.sin(turn),
          y = c[1] + (u - c[0]) * Math.sin(turn) + (v - c[1]) * Math.cos(turn);
        return ![-1, 0, 1].some((e) =>
          [-1, 0, 1].some((f) => keys.has(`${Math.round(x * 100) + e},${Math.round(y * 100) + f}|${sig(live[i])}`)),
        );
      }).length;
      checked++;
      const what = `${kind} hexagon ${W}`;
      if (gaps) fail(`${what}: its walls open (${gaps} sides)`);
      if (off) fail(`${what}: ${off} of its ${live.length} cells not turning onto others`);
      const W0 = sideW(kind, 32),
        want = (Math.PI / 4) * planeRow(kind, W0) * W0; // (as a disc of ⌀ 32's, see shapeW; a grid of few big lattice cells: by big steps)
      if (Math.abs(live.length / want - 1) > 0.3 + 4 / W)
        fail(`${what}: ${live.length} cells, ${Math.round(want)} wanted`);
    }
    // every grid that repeats, as a torus (its sides round: a rectangle's columns not its rows; its size as Life's, whatever the variant): each cell's neighbours
    // touching it, a few cells' width away at most the shortest way round (not glued to far ones, as v0.1.1305's to 1371's)
    for (const kind of ['square', 'hex', 'tri', 'cairo', 'kite', ...Object.keys(TILINGS), ...Object.keys(RECTS)]) {
      if ((!tilingOf(kind) && !TILES_PER_GRID_CELL[kind]) || APERIODIC[kind]) continue;
      Object.assign(plane, { torus: true });
      const W = widthForColours(kind, sideW(kind, 32)),
        row = planeRow(kind, W),
        { start, list } = planeNeighbours(kind, W, true),
        c0 = cellMiddle(kind, 0, 0);
      const P = [cellMiddle(kind, row, 0), cellMiddle(kind, 0, W)].map((c) => [c[0] - c0[0], c[1] - c0[1]]),
        mid = cellMids(kind, W),
        reach = 3 * cellWidth(kind);
      let far = 0;
      for (let t = 0; t < planeGrid(kind, W).n; t++)
        for (let q = start[t]; q < start[t + 1]; q++) {
          const a = mid(t),
            b = mid(list[q]);
          if (
            Math.min(
              ...[-1, 0, 1].flatMap((i) =>
                [-1, 0, 1].map((j) =>
                  Math.hypot(b[0] + i * P[0][0] + j * P[1][0] - a[0], b[1] + i * P[0][1] + j * P[1][1] - a[1]),
                ),
              ),
            ) > reach
          )
            far++;
        }
      checked++;
      if (far) fail(`${kind} torus ${W}: ${far} neighbours far from their cell`);
    }
    Object.assign(plane, saved);
    return checked;
  }

  // after an action: no error, the link's variant the one shown, a surface's cells as many as said, more than one start (the crawl's, the fuzz's)
  const wait = (ms) => new Promise((go) => setTimeout(go, ms));
  // ok() true and nothing waited for (the app's waits, see waitBegin: digits, a build on its way, a battle's others), 10 s at most
  const until = async (ok) => {
    for (let t = 0; t < 600 && !(ok() && !waits.size) && (t < 100 || busy || waits.size); t++) await wait(100);
    return ok(); // (whether it came: in 10 s, or while the page still computes, in a minute at most)
  };
  // the link the page wrote last (its tab's history entry's, see syncLink; the address bar the page's alone)
  const linkWritten = () => parseHash(`#${history.state?.link ?? ''}`);
  const shown =
    (w, more = () => true) =>
    () =>
      $('variant').value === w && more(); // (variant w on the page, and more)
  // a Life link opened and its own game built: a new one, of its variant and its setup (not the one before, still shown while the
  // next is built: a wait's guess, 1.5 s, read the grid before's symmetries on a page busy after the other checks)
  const openLife = async (link) => {
    const before = walk.life,
      w = setupVariant(parseHash(link));
    location.hash = link;
    await until(
      shown(
        w,
        () => walk.life && walk.life !== before && walk.variant === w && !!linkWritten() && isInUse(linkWritten()),
      ),
    );
  };
  // to gen g, its batches awaited (Life's on the card come back later, see lifeSettle)
  const goTo = async (g) => {
    advanceTo(g);
    await lifeSettle();
  };
  // the buttons shown with no words of their own in their tooltip, or only their name (see tipOf; Size's − +, the words of
  // their box, one control)
  const untipped = () =>
    [...document.querySelectorAll('button, label')]
      .filter((b) => {
        const { el, tip } = tipOf(b),
          name = (b.querySelector('.mode-name') ?? b.querySelector('span') ?? b).textContent.trim();
        return (
          b.offsetParent !== null &&
          !(el === b && b.dataset.tipHtml) && // (its own tooltip in HTML: a hunt's result's, see resultsTable)
          !(tip && tip.replace(/^[^:]*:\s*/, '') !== name && (el === b || el.dataset.tipHtml))
        );
      })
      .map(
        (b) =>
          `${b.closest('[id]:not(button)')?.id ?? ''} › ${((b.querySelector('.mode-name') ?? b.querySelector('span') ?? b).textContent.trim() || b.id).slice(0, 24)}`,
      );
  // Draw's patterns each once in a rule: two alike (turned by the grid's own turns or mirrored) in one rule show twice (the
  // search's HighLife glider beside LifeWiki's, v0.1.484 to v0.5.974)
  function checkPatternsOnce(fail) {
    const form = (p) => {
      const forms = [];
      for (let turn = 0; turn < gridTurns(p[1]); turn++)
        for (const flip of [false, true]) {
          const c = orientPattern(p[1], p[4], turn, flip),
            [x0, y0] = [0, 1].map((d) => Math.min(...c.map((q) => q[d])));
          forms.push(
            c
              .map(([x, y, v]) => `${x - x0},${y - y0},${v}`)
              .sort()
              .join(' '),
          );
        }
      return `${p[1]}|${forms.sort()[0]}`;
    };
    const seen = new Map();
    for (const p of LIFE_PATTERNS.filter((q) => typeof q[4] === 'string')) {
      const k = form(p),
        q = seen.get(k),
        both = q?.[2].filter((rule) => p[2].includes(rule)) ?? [];
      if (both.length) fail(`Draw's patterns: ${q[0]} and ${p[0]} alike in ${both.join(', ')}`);
      if (!q) seen.set(k, p);
    }
    // and in their order on each grid: by type (PATTERN_TYPES), then cells (Draw shows them so, see LIFE_PATTERNS)
    const last = new Map();
    for (const p of LIFE_PATTERNS) {
      const at = [PATTERN_TYPES.indexOf(p[6]), patternCells(p)],
        before = last.get(p[1]);
      if (at[0] < 0) fail(`Draw's patterns: ${p[0]}'s type ${p[6]} not in PATTERN_TYPES`);
      if (before && (at[0] < before[0] || (at[0] === before[0] && at[1] < before[1])))
        fail(`Draw's patterns: ${p[0]} out of order on ${p[1]} (by type, then cells)`);
      last.set(p[1], at);
      // and its number where its type has one: a period for what moves or oscillates (Glider, the puffers and rakes had
      // none till v0.5.1269: their titles their cells)
      if (['Spaceship', 'Puffer', 'Rake', 'Gun', 'Oscillator'].includes(p[6]) && p[8] === null)
        fail(`Draw's patterns: ${p[0]} (${p[6]}) has no period`);
    }
    return 1;
  }
  // every function declared once in each script: a second one of the same name replaces the first with no word (battleScore,
  // v0.4.247: the hunt's score over a battle's stats, a battle frozen at its first step)
  async function checkNames(fail) {
    let checked = 0;
    for (const file of ['main.js', 'emoji.js', 'punkgen.js', 'pixelarticons.js']) {
      const names = [
          ...(await (await fetch(`${file}?${Date.now()}`)).text()).matchAll(/^(?:async\s+)?function\*?\s+([\w$]+)/gm),
        ].map((m) => m[1]),
        seen = new Set();
      for (const n of names) {
        if (seen.has(n)) fail(`${file}: function ${n} declared twice, the second replacing the first`);
        seen.add(n);
      }
      checked++;
    }
    return checked;
  }
  function checkTips(fail) {
    const none = untipped();
    if (none.length) fail(`buttons with no tooltip: ${none.join(', ')}`);
    return 1;
  }
  function checker(fail) {
    const errors = [],
      onError = (e) =>
        errors.push(
          `${e.message} (${
            (e.error?.stack ?? '')
              .split('\n')[1]
              ?.trim()
              .replace(/\?v=[\w.]+/, '') ?? ''
          })`,
        ); // (where: its first frame, main.js:line)
    window.addEventListener('error', onError);
    const c = { checked: 0, stop: () => window.removeEventListener('error', onError) };
    c.look = async (what, ms = 450) => {
      await wait(ms);
      for (let t = 0; waits.size && t < 600; t++) await wait(100); // (its digits or its build still on their way: the link follows the walk once built, see buildWalk)
      c.checked++;
      const w = $('variant').value,
        hashW = linkWritten() && setupVariant(linkWritten()),
        said = [
          ...$('sizeLabel')
            .innerText.split('\n')
            .at(-1)
            .matchAll(/([\d,]+)\s+[a-z]+/gi),
        ].reduce((sum, m) => sum + Number(m[1].replace(/,/g, '')), 0); // (its cells, its terms summed: 1,910 hexagons + 12 pentagons)
      const n = VARIANTS[w].surface && !VARIANTS[w].plane ? walk.surface?.n : null;
      const nan = document.querySelectorAll('svg[viewBox*="NaN"], svg[viewBox*="Infinity"]').length; // (a picture with nothing to frame: no error thrown, drawn empty)
      const starts = $('startSection').hidden
        ? 2
        : [...$('lifeStartTabs').querySelectorAll('button')].filter((b) => !b.hidden).length; // (an automaton's starts: never Digits alone)
      const none = untipped();
      const bad = [
        errors.length && errors.splice(0).join(' / '),
        none.length && `no tooltip on ${none.join(', ')}`,
        hashW !== w && `the link says ${hashW}`,
        n && said && said !== n && `${n} cells, said ${said}`,
        nan && `${nan} pictures framed NaN`,
        starts < 2 && `${starts} start offered`,
      ].filter(Boolean);
      if (bad.length) fail(`${what} → ${w}: ${bad.join('; ')}`);
      return !bad.length;
    };
    return c;
  }
  // (each: on each variant reached, after its look: clickAll's; from: the look it starts at, each look's number kept in
  // localStorage.tesseraCrawlAt: a pass that took the tab down, run again from there; to: the look it stops before, a pass cut
  // in parts, run side by side)
  async function crawl(fail, each = null, from = 0, to = Infinity) {
    let at = 0;
    const C = checker(fail),
      look = async (what) => {
        const its = at >= from && at < to;
        localStorage.tesseraCrawlAt = at++;
        if (!its) return true; // (another part's: only clicked through)
        const r = await C.look(what);
        if (each) await each(what);
        return r;
      };
    const tabs = () =>
      [...document.querySelectorAll('#modeTabs [role=tab]')].filter((b) => !/Gallery/.test(b.textContent)); // (Life, Rewind, Ant, Walk)
    for (let ti = 0; ti < tabs().length; ti++) {
      tabs()[ti].click();
      await look(`tab ${tabs()[ti].textContent.trim()}`);
      const how = document.querySelector('#walkHeading .how-it-works'); // (its How it works open: it follows the grid and the rule)
      if (how && $('ruleTuto').hidden) {
        how.click();
        await look(`How it works ${tabs()[ti].textContent.trim()}`);
      }
      const spaces = () => $('navSpace').querySelectorAll('button'); // (its tab group's buttons, not the group)
      for (let si = 0; si < spaces().length; si++) {
        spaces()[si].click();
        await look(`space ${spaces()[si]?.textContent}`);
        const shapeButtons = () => $('navShapes').querySelectorAll('button'); // (in 2D, among the groups' titles)
        for (let hi = 0; hi < shapeButtons().length; hi++) {
          const b = shapeButtons()[hi],
            name = b.textContent.trim();
          b.click();
          await look(`shape ${name}`);
          const rulesBox = $('navRules'); // its rules' cards (a walk's, an ant's creatures and rules)
          const rules = () => rulesBox.querySelectorAll(':scope > button'); // (not your own rule's field)
          if (!rulesBox.closest('[hidden]'))
            for (let r = 0; r < rules().length; r++) {
              const rb = rules()[r];
              if (rb.disabled || rb.classList.contains('active')) continue;
              rb.click();
              await look(`${name} rule ${rb.textContent.trim()}`);
            }
          if ($('torusTiles').hidden) continue;
          for (let k = 0; k < $('torusTiles').children.length; k++) {
            const tile = $('torusTiles').children[k],
              tn = tile.textContent.trim();
            tile.click();
            await look(`${name}/${tn}`);
            if (!tile.classList.contains('switch')) continue;
            tile.click(); // (turned)
            await look(`${name}/${tn} turned`);
            tile.click();
            await wait(300);
          }
        }
      }
    }
    C.stop();
    return C.checked;
  }

  // The fuzz: count actions at random, as a visitor would go from menu to menu (seeded: a failure comes back with its seed): a
  // tab, 2D or 3D, a shape, a tiling, colours, a zone, a rule, a start, a look, the smallest size (often), a size up, a few
  // steps, a short play, the link loaded again (not back in the history: it can leave the page); after each, the crawl's checks; a failure told with the
  // actions that led to it
  // what the menus offer (a choice: its name, greyed or not, picked or not), the size said: a link loaded cold offers the same
  const offered = (w, apart = []) => {
    const d = w.document,
      row = (sel, all = false) =>
        [...d.querySelectorAll(sel)]
          .filter((b) => (all ? !b.hidden : !b.closest('[hidden]')))
          .map(
            (b) =>
              `${b.textContent.trim().slice(0, 16)}${b.disabled ? '⊘' : ''}${b.classList.contains('active') ? '•' : ''}`,
          )
          .join(' ');
    return {
      size: d.getElementById('sizeLabel').closest('[hidden]') ? '' : d.getElementById('sizeLabel').innerText,
      plane: d.getElementById('planeLabel').closest('[hidden]') ? '' : d.getElementById('planeLabel').innerText,
      tiles: row('#torusTiles button'),
      colours: row('#colourBlocks button'),
      starts: row('#lifeStartTabs button, #startIcons button'),
      rules: row('#navRules button'),
      ...panel(d, apart),
    };
  };
  // the page as its link has it, its views closed while looked at, then open again: Custom rule open (customOpen, Life's, a
  // walk's or a creature's: a link opens it only on a rule no card has, a card's rule its card's)
  const linkedAgain = (apart = []) => {
    const custom = customOpen,
      views = () => {
        renderPlaneRow();
        renderHunt();
        renderRuleSection();
        renderModePicker();
      };
    if (!custom) return offered(window, apart);
    customOpen = false;
    views();
    try {
      return offered(window, apart);
    } finally {
      customOpen = custom;
      views();
    }
  };
  // the whole left panel, section by section (its sections' ids): each button shown, its name, greyed or not, picked or not
  // (what a path through the menus left there, a link loaded cold must show the same), but those in apart (what a link cannot hold)
  const panel = (d, apart = []) =>
    Object.fromEntries(
      [...d.querySelectorAll('#paramsPane > *')]
        .map((s, i) => [s, `#${s.id || i}`])
        .filter(([s]) => !s.hidden)
        .map(([s, k]) => [
          k,
          [...s.querySelectorAll('button')]
            .filter(
              (b) =>
                !b.closest('[hidden]') &&
                getComputedStyle(b).display !== 'none' &&
                !apart.some((sel) => b.closest(sel)),
            )
            .map(
              (b) =>
                `${b.textContent.trim().slice(0, 16)}${b.disabled ? '⊘' : ''}${b.classList.contains('active') ? '•' : ''}`,
            )
            .join(' '),
        ]),
    );
  // Links opened cold, each in a page of its own (an iframe): their walk built, its variant the link's, its battle as the link
  // asks (v0.4.426: a strip's battle looped on its own size, opened cold);
  // a walk, an ant and Life on the plane first, no surface (v0.5.732 to v0.5.749: a walk on the plane, the page's own at its
  // opening, built nothing, figureOf reading a surface it has none of, unseen by a check of surfaces' links only)
  const COLD_LINKS = [
    [toHash({ ...variantWords('walkSquaresTurtleEdges'), walkNumberA: '1/112', maxSteps: 20000 }), {}],
    [toHash({ ...variantWords('antSquaresCells'), maxSteps: 2000 }), {}],
    [toHash({ ...variantWords('lifeSquares'), playRule: 'B3/S23' }), {}],
    [
      toHash({
        ...variantWords('walkKleinBottleHexTurtleEdges'),
        walkNumberA: 'pi',
        maxSteps: 3000,
        gridSize: 72,
        teams: 2,
        walkNumberB: 'e',
      }),
      { teams: 2 },
    ],
    [
      toHash({
        ...variantWords('walkMobiusStripHexTurtleCells'),
        walkNumberA: 'pi',
        maxSteps: 3000,
        gridSize: 5,
        teams: 3,
        walkNumberB: 'sqrt(2)',
        walkNumberC: 'sqrt(3)',
        battleWays: 'line.pierce.die.land',
      }),
      { teams: 3 },
    ],
    [
      toHash({
        ...variantWords('walkIcosahedronHexTurtleEdges'),
        walkNumberA: 'pi',
        maxSteps: 3000,
        gridSize: 24,
        teams: 2,
        walkNumberB: 'e',
      }),
      { teams: 2 },
    ],
  ];
  async function checkColdLinks(fail) {
    for (const [link, want] of COLD_LINKS) {
      const f = document.createElement('iframe'),
        w = setupVariant(parseHash(link));
      f.style.cssText = 'position:fixed;left:0;top:0;width:1200px;height:900px;opacity:0;pointer-events:none';
      f.src = `${location.pathname}?cold=${Date.now()}#${link}&version=${VERSION}`;
      document.body.append(f);
      await new Promise((go) => f.addEventListener('load', go, { once: true }));
      for (let t = 0; t < 60 && f.contentWindow.eval('walk.variant') !== w; t++) await wait(100); // (built: its walk the link's variant, 6 s at most)
      let variant, teams;
      try {
        [variant, teams] = f.contentWindow.eval('[walk.variant, battleOn() ? walkTeams : 1]');
      } catch (e) {
        variant = `${e.name}: ${e.message}`;
      } // (its page broken: said, not thrown)
      f.remove();
      if (variant !== w) fail(`#${link} opened cold: no walk built (${variant})`);
      else if (want.teams && teams !== want.teams) fail(`#${link} opened cold: ${teams} teams, not ${want.teams}`);
    }
    return COLD_LINKS.length;
  }
  // Click everything, as a brute (a night's, clickAll): on each variant the crawl reaches, every control seen and not greyed (the
  // panel's, Display's, the player's), clicked then clicked again (back as it was), then a step on, a step back and the start:
  // no error thrown, its control named; no click holding the page over CLICK_SLOW_MS (its handler's own time: a battle hunt's
  // Search held it 2.7 s till v0.5.1013, every slanted grid built for its workers). Not the crawl's own (tabs, spaces, shapes, tilings, rules, sides), nor what downloads,
  // copies, erases or plays a sound (Display › Blocks threw from v0.4.21 to v0.4.503: the fuzz picks menus only)
  const CLICK_SKIP =
    '#modeTabs, #navSpace, #navShapes, #torusTiles, #navRules, #walkOn, #galleryPane, #exportPng, #copyRle, #copyNumber, [hidden]';
  const CLICK_SLOW_MS = 500;
  function clickEverything(fail) {
    let errors = [],
      at = '';
    window.addEventListener('error', (e) => errors.push(`${e.message} (${at})`));
    return async (where) => {
      const roots = [document.querySelector('aside.panel'), $('viewTools'), $('animBar')];
      const list = () =>
        roots
          .flatMap((r) => [...r.querySelectorAll('button, label.check')])
          .filter((b) => b.offsetParent && !b.disabled && !b.closest(CLICK_SKIP) && b !== soundButton);
      const name = (b) => (b.querySelector('.mode-name') ?? b).textContent.trim().slice(0, 30) || b.id || b.className;
      const done = new Set(),
        slow = [],
        click = (x) => {
          const t = performance.now();
          x.click();
          const ms = performance.now() - t;
          if (ms > CLICK_SLOW_MS) slow.push(`${name(x)} ${Math.round(ms)} ms`);
        };
      for (let i = 0; i < 400; i++) {
        // (re-read each time: a click may draw the panel again)
        const b = list().find((x) => !done.has(name(x)));
        if (!b) break;
        done.add(name(b));
        at = `${where} › ${name(b)}`;
        localStorage.tesseraClickAt = `${new Date().toTimeString().slice(0, 8)} ${at}`; // (the click under way: a slow one found)
        click(b);
        await wait(120);
        const again = list().find((x) => name(x) === name(b));
        if (again && !again.disabled) {
          click(again);
          await wait(120);
        }
        for (let t = 0; waits.size && t < 300; t++) await wait(100); // (a walk built again: its digits, its build)
      }
      at = `${where} › step, back, start`;
      for (const id of ['step', 'back', 'restart'])
        if ($(id) && !$(id).disabled) {
          $(id).click();
          await wait(150);
        }
      if (errors.length) {
        fail(`clickAll: ${errors.splice(0).slice(0, 3).join(' / ')}`);
      }
      if (slow.length) fail(`clickAll: ${where}: clicks over ${CLICK_SLOW_MS} ms: ${slow.slice(0, 3).join(' / ')}`);
    };
  }
  // Each greyed control hovered, as a visitor would (its tooltip's why and its Click to locate, see setTile's pathsTo), at the size
  // shown and, on a surface, at its largest: none slower than HOVER_BUDGET at its first hover (Hunt › Longest on a globe of
  // 795,026 cells, 9.7 s till v0.4.787: each surface next to it built whole to judge its teams, see surfaceFrame)
  const HOVER_BUDGET = 100;
  // What a greyed control's search builds: its question (whyNot) is asked of hundreds of setups next to the one shown (see
  // pathsTo), so an answer that builds a figure (a mesh, a grid's shape, a list of starts, a table) is paid at each: every
  // slow hover found so far. While a search runs (pathsTo wrapped), the time spent in the app's builders (wrapped too, the
  // outermost counted), by their names: none over BUILD_BUDGET, whatever the hover's own time
  const SEARCH_BUILDERS = [
    'startList',
    'edgeGraph',
    'planeShape',
    'planeTurns',
    'discPatch',
    'placeCells',
    'huntParts',
    'iconLay',
    'tilingStrip',
    'mobiusSheetOf',
    'stripCounted',
    'loopTransitions',
    'hexSolidMesh',
    'meshBlocks',
    'planeBlocks',
    'planeSlices',
    'partPlaces',
  ];
  const BUILD_BUDGET = 30;
  function watchSearches() {
    let searching = 0,
      building = false,
      built = {};
    const undo = [];
    const wrap = (holder, key, name, around) => {
      const f = holder[key];
      holder[key] = function (...args) {
        return around(() => f.apply(this, args), name);
      };
      undo.push(() => (holder[key] = f));
    };
    wrap(window, 'pathsTo', 'pathsTo', (run) => {
      searching++;
      try {
        return run();
      } finally {
        searching--;
      }
    });
    const timed = (run, name) => {
      if (!searching || building) return run();
      building = true;
      const t = performance.now();
      try {
        return run();
      } finally {
        building = false;
        built[name] = (built[name] ?? 0) + performance.now() - t;
      }
    };
    for (const name of SEARCH_BUILDERS) wrap(window, name, name, timed);
    for (const [kind, S] of Object.entries(SURFACES)) wrap(S, 'mesh', `${kind}'s mesh`, timed);
    return {
      // (the builders of the searches since the last ask, the costliest first: "startList 3,200 ms, octa's mesh 1,000 ms", '' under the budget)
      built: () => {
        const total = Object.values(built).reduce((a, b) => a + b, 0),
          words = Object.entries(built)
            .filter(([, ms]) => ms >= 5)
            .sort((a, b) => b[1] - a[1])
            .map(([name, ms]) => `${name} ${Math.round(ms)} ms`)
            .join(', ');
        built = {};
        return total > BUILD_BUDGET ? words : '';
      },
      stop: () => undo.forEach((back) => back()),
    };
  }
  // (sized: each variant's largest size hovered too, the crawl's; not the fuzz's, its sizes its own)
  function hoverGreyed(fail, sized = true) {
    const name = (b) => (b.querySelector('.mode-name') ?? b).textContent.trim().slice(0, 30) || b.id;
    // every control shown hovered: a greyed one timed (its first hover, its search building nothing); the others hovered in
    // and out, no error thrown (v0.5.902 to v0.5.939: Size's − and + hovered threw, the shape gone)
    const hoverAll = async (where) => {
      const watch = watchSearches(),
        errors = [],
        onError = (e) => errors.push(e.message);
      addEventListener('error', onError);
      for (const b of document.querySelectorAll('aside.panel button, #viewTools button, #animBar button')) {
        if (b.offsetParent && !b.disabled) {
          for (const type of ['mouseover', 'mouseenter', 'mouseout', 'mouseleave'])
            b.dispatchEvent(new MouseEvent(type, { bubbles: type === 'mouseover' || type === 'mouseout' }));
          if (errors.length) fail(`${where} › ${name(b)}: hovered, ${errors.splice(0).join('; ')} (${setupHash()})`);
        }
        if (b.disabled && b.offsetParent) {
          localStorage.tesseraHoverAt = `${new Date().toTimeString().slice(0, 8)} ${where} › ${name(b)}`; // (the hover under way: one that never ends found, as clickAll's)
          const t = performance.now();
          b.dispatchEvent(new MouseEvent('mouseover', { bubbles: true }));
          const ms = performance.now() - t,
            built = watch.built();
          if (ms > HOVER_BUDGET || built)
            fail(
              `${where} › ${name(b)}: its first hover ${Math.round(ms)} ms${built ? `, its search built ${built}` : ''} (${setupHash()})`,
            ); // (its link: the setup to open it again at)
        }
      }
      await wait(100); // (what a hover drew in the frames after it: its errors too)
      if (errors.length) fail(`${where}: after its hovers, ${errors.join('; ')} (${setupHash()})`);
      removeEventListener('error', onError);
      watch.stop();
    };
    const resize = async (value) => {
      localStorage.tesseraHoverAt = `${new Date().toTimeString().slice(0, 8)} ${tabVariant()} sized ${value}`; // (a size built: its own wait)
      $('gridSizeField').value = value;
      $('gridSizeField').dispatchEvent(new Event('change'));
      await wait(200);
      await until(() => true);
    };
    const largeDone = new Set(); // (each variant once at its largest: a whyNot's cost is its mesh's, not the setup's)
    return async (where) => {
      await hoverAll(where);
      if (!sized) return;
      const F = $('gridSizeField'),
        largest = F.options[F.options.length - 1]?.value;
      if (VARIANTS[tabVariant()].plane || !largest || F.value === largest || largeDone.has(tabVariant())) return;
      largeDone.add(tabVariant());
      const was = F.value;
      await resize(largest);
      await hoverAll(`${where} at ${largest}`);
      await resize(was);
    };
  }
  async function coldLike(fail, what) {
    const f = document.createElement('iframe');
    f.style.cssText = 'position:fixed;left:0;top:0;width:1200px;height:900px;opacity:0;pointer-events:none';
    f.src = `${location.pathname}?cold=${Date.now()}${setupHash()}`;
    document.body.append(f);
    await new Promise((go) => f.addEventListener('load', go, { once: true }));
    await wait(1500);
    for (let t = 0; f.contentWindow.eval('waits.size') && t < 600; t++) await wait(100); // (its digits or its build still on their way: as the page's own look waits, see checker)
    // (what a link cannot hold, its buttons left out wherever they are: a reversible one's return found by playing it, in its
    // hunt's section; Draw's tools with View on (turned on by a generation played, kept back at gen 0: see brushInHand);
    // Undo and Redo, the drawing's own history: Draw picked from a game keeps the generation shown for Undo, a link opened
    // at Draw nothing)
    const unheld = [
      '#drawUndo',
      '#drawRedo',
      ...(walk.life?.margolus && walk.life.stable ? ['#returnRow'] : []),
      ...(drawing && brush.view ? ['#startSection'] : []),
    ];
    const a = linkedAgain(unheld),
      b = offered(f.contentWindow, unheld);
    f.remove();
    const diff = [...new Set([...Object.keys(a), ...Object.keys(b)])]
      .filter((k) => a[k] !== b[k])
      .map((k) => `${k}: «${a[k]}» here, «${b[k]}» cold`);
    if (diff.length) fail(`${what} ${setupHash()}: ${diff.join('; ')}`);
  }
  async function fuzz(fail, count, seedv, cold = false, each = null) {
    const C = checker(fail);
    let sd = seedv >>> 0 || 1;
    const rnd = () => (sd = (Math.imul(sd, 1103515245) + 12345) >>> 0) / 4294967296,
      pick = (a) => a[Math.floor(rnd() * a.length)];
    const shown = (sel) =>
      [...document.querySelectorAll(sel)].filter(
        (b) => !b.disabled && b.offsetParent !== null && !b.closest('[hidden]'),
      );
    const clickIn = (sel) => () => {
      const b = pick(shown(sel));
      if (!b) return null;
      b.click();
      return `${sel.split(' ')[0]} ${b.textContent.trim().slice(0, 24)}`;
    };
    const actions = [
      [3, clickIn('#modeTabs [role=tab]')],
      [2, clickIn('#navSpace button')],
      [4, clickIn('#navShapes button')],
      [2, clickIn('#torusTiles button')],
      [2, clickIn('#navRules > button')],
      [2, clickIn('#colourBlocks button')],
      [2, clickIn('#startIcons button, #startSeed button, #startWild button')],
      [2, clickIn('#ruleCards button')],
      [1, clickIn('#lifeStartTabs button, #antStartTabs button')],
      [1, clickIn('#cellModes button, #colourButtons button, #areaModes button')],
      [
        3,
        () => {
          const down = shown('#sizeDown, #planeDown')[0];
          if (!down) return null;
          for (let k = 0; k < 14 && !down.disabled; k++) down.click();
          return 'smallest';
        },
      ],
      [
        1,
        () => {
          const up = shown('#sizeUp, #planeUp')[0];
          if (!up) return null;
          up.click();
          return 'size up';
        },
      ],
      [
        2,
        () => {
          const b = shown('#step')[0];
          if (!b) return null;
          for (let k = 0; k < 3; k++) b.click();
          return '3 steps';
        },
      ],
      [
        1,
        async () => {
          const b = shown('#play')[0];
          if (!b) return null;
          b.click();
          await wait(400);
          if (shown('#play')[0]) shown('#play')[0].click();
          return 'play';
        },
      ],
      [
        1,
        () => {
          location.hash = setupHash(); // (the address bar the page's alone: the setup shown as a link come in)
          return 'link again';
        },
      ],
    ];
    const total = actions.reduce((s, a) => s + a[0], 0),
      trail = [];
    for (let i = 0; i < count; i++) {
      let r = rnd() * total,
        act = actions[0][1];
      for (const [w, f] of actions) {
        if ((r -= w) < 0) {
          act = f;
          break;
        }
      }
      const what = await act();
      if (!what) continue;
      trail.push(what);
      if (trail.length > 8) trail.shift();
      if (!(await C.look(`fuzz #${i} (seed ${seedv}) ${trail.join(' › ')}`, 300))) trail.length = 0;
      else if (each) await each(`fuzz #${i} (seed ${seedv}) ${trail.join(' › ')}`);
      else if (cold) await coldLike(fail, `fuzz #${i} (seed ${seedv}) ${trail.join(' › ')}`);
    }
    C.stop();
    return C.checked;
  }

  // The deep crawl (a night's): every grid of Life and Rewind from its link, then on each: every rule of its menu and one of
  // your own (B36/S23; blocks: their menu's), each with How it works (and its Letters page); every colour (and Mixed); every zone of
  // Hunt; its smallest size; 30 gens played. No error anywhere (a click's included), the link's variant the one shown.
  // only: those grids alone; from: the grid it starts at (after a crash: localStorage.tesseraDeep holds the one it was on, and its failures so far)
  async function deep(fail, from, only) {
    const wait = (ms) => new Promise((go) => setTimeout(go, ms)),
      errors = [];
    const onError = (e) => errors.push(e.message);
    window.addEventListener('error', onError);
    let checked = 0;
    const look = async (what, ms = 350) => {
      await wait(ms);
      checked++;
      if (errors.length) fail(`${what}: ${errors.splice(0).join(' / ')}`);
    };
    const play = async (what) => {
      try {
        await goTo(stepShown + 30);
      } catch (e) {
        fail(`${what}: playing: ${e.message}`);
      }
    };
    const how = async (what) => {
      // its How it works, then its Letters, closed again
      $('watchRule').click();
      await look(`${what} How it works`);
      const letters = document.querySelector('.tut-letters');
      if (letters) {
        letters.click();
        await look(`${what} Letters`);
        document.querySelector('.tut-letters')?.click();
        await wait(100);
      }
      if (!$('ruleTuto').hidden) $('ruleTuto').querySelector('.tut-close')?.click();
    };
    const all = (only ?? Object.keys(VARIANTS)).filter(
      (m) => playsLife(m) && [...$('variant').options].some((o) => o.value === m),
    );
    for (const w of all.slice(Math.max(0, all.indexOf(from)))) {
      localStorage.tesseraDeep = `${w} ${Math.round((performance.memory?.usedJSHeapSize ?? 0) / 1e6)} MB`; // (the page's memory too)
      location.hash = toHash(variantWords(w));
      await look(`${w} from its link`, 900);
      if ($('variant').value !== w) fail(`${w}: the link opened ${$('variant').value}`);
      for (let i = 0; i < $('ruleCards').children.length; i++) {
        const b = $('ruleCards').children[i],
          name = b.querySelector('.mode-name')?.textContent ?? '';
        if (/Custom/.test(name)) continue;
        b.click();
        await look(`${w} rule ${name}`, 500);
        await play(`${w} rule ${name}`);
        if (i < 2) await how(`${w} rule ${name}`); // (How it works: the first two, and your own)
      }
      if (!VARIANTS[w].margolus) {
        // (blocks: their rules tables of their own size, all in the menu)
        $('lifeRule').value = 'B36/S23';
        $('lifeRule').dispatchEvent(new Event('change'));
        await look(`${w} a rule of your own`, 500);
        await play(`${w} a rule of your own`);
        await how(`${w} a rule of your own`);
      }
      for (const b of [...$('colourBlocks').children].filter((x) => !x.disabled)) {
        b.click();
        await look(`${w} colours ${b.textContent.trim()}`);
      }
      for (const b of [...$('lifeStartTabs').querySelectorAll('button')].filter((x) => !x.disabled && !x.hidden)) {
        b.click();
        await look(`${w} start ${b.textContent.trim()}`);
      }
      const down = VARIANTS[w].plane ? $('planeDown') : $('sizeDown');
      for (let k = 0; k < 12 && !down.disabled; k++) {
        down.click();
        await wait(250);
      }
      await look(`${w} smallest`, 500);
      await play(`${w} smallest`);
    }
    window.removeEventListener('error', onError);
    return checked;
  }

  // Colours offered: every Life surface, its sizes from the least up till one offers a count of colours past Solo (none at
  // any: its colours never fair there, as Klein Trihex's were, its length always half a period off)
  async function coloursOffered(fail) {
    let checked = 0;
    for (const w of Object.keys(VARIANTS).filter(
      (m) => VARIANTS[m].life && VARIANTS[m].surface && [...$('variant').options].some((o) => o.value === m),
    )) {
      const kind = surfaceOf(VARIANTS[w]),
        sizes = SURFACES[kind]?.sizes ?? [];
      let some = false;
      for (const s of sizes) {
        location.hash = toHash({ ...variantWords(w), gridSize: s });
        await until(shown(w, () => $('gridSizeField').value === String(s))); // (the size asked: the one played may be a row off, its walkers')
        if (TEAM_COUNTS.some((K) => K > 1 && teamsFit(K))) {
          some = true;
          break;
        }
      }
      checked++;
      if (!some) fail(`${w}: Solo only at every size (${sizes.join(', ')})`);
    }
    return checked;
  }

  // A solid's start 1 the same kind of point at every size (the turns of the solid leaving it in place as many): what lets
  // battleFits judge it on the solid's least mesh (see battleFits), every walk on a closed solid whose team counts depend on
  // the start, its sizes to 30,000 cells
  // The sets of blocks that come round a surface (BLOCKS_NOT_ROUND) as its meshes say: every block variant on a surface, as it is
  // and turned, each of its rules' sets: its blocks there at each of its small sizes (to 32 a side, its sizes' step's), the
  // mesh made for that variant (its colours, see ringFor), as blocksFit says
  function checkBlocksRound(fail) {
    let checked = 0;
    const rules = rulesOf('life')
      .map((r) => [r, parseRule(r.rule)])
      .filter(([, R]) => R?.margolus);
    for (const w of Object.keys(VARIANTS).filter((w) => VARIANTS[w].margolus && VARIANTS[w].surface)) {
      const variant = VARIANTS[w],
        seen = new Set();
      for (const turned of [false, true]) {
        const sp = shownSurface(variant.surface, turned);
        for (const [r, R] of rules) {
          const key = `${sp} ${blockSetName(R)}`;
          if (!r.tiling.includes(lifeMark(variant)) || !blocksFit(R, variant, null) || seen.has(key)) continue;
          seen.add(key);
          checked++;
          const round = ringFor(w, 3, () =>
            SURFACES[sp].sizes
              .filter((f) => f <= 32 && f % (BLOCK_STEPS[sp] ?? 1) === 0)
              .every((f) => !!surfaceBlocks(SURFACES[sp].mesh(f), blocksGrid(variant), R)),
          );
          if (round !== blocksFit(R, variant, sp))
            fail(`${w} on ${sp}: its ${blockSetName(R)} come round: ${round}, said ${!round}`);
        }
      }
    }
    return checked;
  }
  // A hunt's results, each clicked in turn (the battles' hunt, Life's): its list as long after as before (never emptied: a
  // battle of another order of its numbers played emptied both lists till v0.4.1069), the one clicked lit and no other, and
  // what it says played: a battle's steps, a Life start's cells. No error is thrown by a list emptied: click-everything
  // cannot see it, and it stops each hunt 120 ms after starting it
  async function huntResultsKept(fail) {
    let checked = 0;
    const cards = (id) => [...$(id).querySelectorAll('button')],
      number = (b) => Number(b.textContent.match(/[\d,]+/)[0].replace(/,/g, ''));
    const clickEach = async (what, id, says, played) => {
      for (let t = 0; t < 150 && cards(id).length < 3; t++) await wait(100); // (a few found: 15 s at most)
      if (!cards(id).length) return fail(`${what}: the hunt found nothing in 15 s`);
      let kept = null;
      for (let i = 0; i < (kept ?? cards(id).length); i++) {
        const b = cards(id)[i],
          before = cards(id).length,
          said = b.textContent.trim().slice(0, 60);
        b.click();
        await wait(300);
        await until(() => true);
        await wait(300);
        kept ??= cards(id).length; // (the first click stops the hunt: its list as it is then)
        checked++;
        const lit = cards(id).flatMap((c, j) => (c.classList.contains('active') ? [j] : []));
        if (cards(id).length < before) {
          fail(`${what}: result ${i} (${said}) clicked, ${cards(id).length} results left of ${before}`);
          break;
        }
        const same = (c) => c?.textContent.trim().slice(0, 60) === said,
          at = same(cards(id)[i]) ? i : cards(id).findIndex(same); // (two results may say the same: its own place first) // (its place now: a battle ended as the hunt stopped may have come in over it)
        if (`${lit}` !== `${at}`)
          fail(`${what}: result ${i} (${said}) clicked, now at ${at}, lit: ${lit.length ? lit : 'none'}`);
        const got = played();
        if (at >= 0 && got !== says(cards(id)[at])) fail(`${what}: result ${i} says ${said}, played ${got}`);
      }
    };
    // the battles' hunt: three walkers' orders drawn with the starts alone, then with the numbers
    const trio = {
      ...variantWords('walkIcosahedronHexTurtleEdges'),
      walkNumberA: 'sqrt(2923)',
      maxSteps: 20000,
      gridSize: 24,
      teams: 3,
      walkNumberB: 'sqrt(5359)',
      walkNumberC: 'sqrt(3363)',
      battleWays: 'line.stop.stop.land',
    };
    for (const [formulas, starts] of [
      [false, true],
      [true, false],
    ]) {
      location.hash = toHash({ ...trio, walkStart: formulas ? 2 : 3 }); // (another link each: opened again)
      await wait(500);
      await until(shown('walkIcosahedronHexTurtleEdges', () => walk.battle?.player?.K === 3));
      const tiles = $('battleHuntVary').children;
      if (huntVary.formulas !== formulas) tiles[0].click();
      if (huntVary.starts !== starts) $('battleHuntVary').children[1].click();
      $('battleHuntBtn').click();
      await clickEach(
        `battles' hunt (${formulas ? 'Numbers' : 'Starts'})`,
        'battleHuntTop',
        number,
        () => walk.battle?.player?.n ?? -1,
      );
      stopBattleHunt();
    }
    // Life's hunt: one colour (the longest lives: a start's cells), then two (a battle's: its list and its light only)
    for (const [life, K] of [
      ['#mode=life&shape=squares&gridSize=32&teams=1', 1],
      ['#mode=life&shape=squares&gridSize=32&teams=2', 2],
    ]) {
      await openLife(life);
      $('huntBtn').click();
      await clickEach(
        `Life's hunt (${K} colour${K > 1 ? 's' : ''})`,
        'huntTop',
        (b) => (K > 1 ? 0 : Number(b.dataset.tipHtml.match(/From<\/b>: ([\d,]+)/)[1].replace(/,/g, ''))), // (one colour: its start's cells, its row's From, see resultsTable; a battle's: its list and its light only)
        () => (K > 1 ? 0 : walk.life.seedAlive),
      );
      if (hunt.run) stopHunt();
    }
    return checked;
  }
  // Every variant's key its link's words in one (see variantName): its tab, its shape, its tiling, a walk's kind, its side, as the
  // menu says them (NAV, its family's tab); and a place in the menu each
  function checkVariantNames(fail) {
    for (const w of Object.keys(VARIANTS)) {
      if (!NAV[w]) {
        fail(`${w}: no place in the menu`);
        continue;
      }
      const [kind, space, shape, rule, side] = NAV[w],
        want = variantName(
          kind,
          shape,
          familyOf(w) ? tilingNameOf(w) : null,
          rule,
          side,
          variantWords(w).space && SPACES[space][0],
        );
      if (w !== want) fail(`${w}: its key is not its link's words, ${want}`);
    }
    return Object.keys(VARIANTS).length;
  }
  // The grids apart from the modes (see GRIDS.md): on each grid, every field of its variants the grid's (the same in all of
  // them) or its mode's (the same for each mode and its own choices there: a walk's kind, its side), none mixed; and the
  // variants as they were (VARIANTS_PRINT: their fields, the menu's places and order, the families, the page's options; the
  // variants made in any order)
  const VARIANTS_PRINT = 1188876366; // (v0.5.1426: the snub cube, Grids and Life; v0.5.1421: Explore named Grids, first in the menu; v0.5.1417: Dode sph in Twisted and in Penrose's pentagons, and their disc, Life and Grids, their field fill named area on the ants' and two walks'; v0.5.1287: Boy's surface in Pinwheel, Life and Grids; v0.5.1246: 2D circles named 2D discs; v0.5.1163: Boy's surface in Tetrakis, Life and Grids; v0.5.1138: Grids' grids on the infinite plane keyed by their link's words, their space in them; v0.5.1125: the plane's turtles by one table, Cairo's label as the others'; v0.5.1123: Grids on the infinite plane, its 4 grids; v0.5.1112: the plane's turtles' words their Life grid's; v0.5.1110: the surfaces' walks' words their Life grid's; v0.5.1108: the surfaces' walks and ants by one table, their words by shape and surface, the hexagon solids' icons their solid's, the dead ant field gone, the plane's Rewind by Life's grids; v0.5.1065: Bases after Elementary; v0.5.1018: Bases, a mode of its own; v0.5.991: the Grids tab after Ant; v0.5.862: Pinwheel triangle after Pinwheel; v0.5.777: 2D squares named 2D boxed; v0.5.755: the pinwheel's triangle; v0.5.728: a getter by its kind, not its words: the ants' rule changed with the rule played; v0.5.653: the pinwheel rings, torus, Möbius strip and Klein bottle; v0.5.634: the pinwheel solids, v0.5.542, and the squares turned on a Möbius strip and a Klein bottle, v0.5.569; v0.5.530: Boy's surface, its variants by their links' words; v0.5.452: lattice's 'surface' gone)
  const variantsPrint = () => {
    const text = JSON.stringify([
      Object.keys(NAV)
        .sort()
        .map((w) => [
          w,
          NAV[w],
          Object.keys(VARIANTS[w])
            .filter((k) => !k.endsWith('Memo')) // (a memory kept on it as the page goes: arrowsMemo, see walkArrows)
            .sort()
            .map((k) => [
              k,
              Object.getOwnPropertyDescriptor(VARIANTS[w], k)?.get // (a getter's words the state's: an ant's rule, see antRuleText)
                ? 'getter'
                : typeof VARIANTS[w][k] === 'function'
                  ? 'function'
                  : VARIANTS[w][k],
            ]),
        ]),
      FAMILIES.map((F) => F.variants.map((ms) => [...ms].sort())),
      MODE_TABS.map(([kind]) => [1, 2].map((level) => navValues(level, [kind]))), // (the menu's order: each mode's spaces and its first space's shapes)
      [...$('variant').options].map((o) => [o.value, o.text, variantGroup(o.value)]).sort(), // (the variant list: each its words, its group)
    ]);
    let h = 0;
    for (let i = 0; i < text.length; i++) h = (Math.imul(h, 31) + text.charCodeAt(i)) | 0;
    return h;
  };
  function checkGrids(fail) {
    const said = (x) => (typeof x === 'function' ? 'function' : JSON.stringify(x));
    for (const [g, { variants }] of Object.entries(grids())) {
      const all = Object.values(variants).flat(),
        fields = new Set(all.flatMap((w) => Object.keys(VARIANTS[w])));
      for (const f of fields) {
        const byMode = Map.groupBy(all, (w) => [NAV[w][0], NAV[w][3], NAV[w][4]].join('/'));
        for (const [mode, ws] of byMode)
          if (new Set(ws.map((w) => said(VARIANTS[w][f]))).size > 1)
            fail(`${g}: ${f} differs within ${mode} (${ws.join(', ')}): neither the grid's nor the mode's`);
      }
    }
    if (variantsPrint() !== VARIANTS_PRINT)
      fail(`the variants changed: their print ${variantsPrint()}, ${VARIANTS_PRINT} before`);
    return Object.keys(grids()).length;
  }
  // Centred's edges (CENTRED_EDGES) as the meshes' own: every battle along a solid's grid, at its two least sizes of each
  // class (3 divides it or not): the edges out of its faces' centres and corners as its table says, and its walkers grouped
  // where groupedCan says so
  function checkCentred(fail) {
    let checked = 0;
    for (const w of Object.keys(VARIANTS).filter((w) => battleVariant(w) && VARIANTS[w].edges)) {
      const variant = VARIANTS[w],
        kind = surfaceOf(variant),
        S = SURFACES[kind];
      if (S.columns) continue;
      const sizes = sizesOf(kind, variant);
      for (const size of [0, 1].flatMap((rest) => sizes.filter((f) => !(f % 3) === !rest).slice(0, 2))) {
        const g = S.mesh(size);
        checked++;
        for (const K of TEAM_COUNTS.filter((K) => K > 1))
          if (!!groupedStarts(g, walkStart(g, variant), K) !== groupedCan(w, size, K))
            fail(`${w} at ${size}: ${K} walkers centred, the mesh says ${!groupedCan(w, size, K)}`);
        const edges = [...new Set((g.groupedOut ?? []).map((q) => q.out.length))].sort((a, b) => a - b);
        if (`${edges}` !== `${centredEdges(kind, size)}`)
          fail(`${w} at ${size}: edges out ${edges}, said ${centredEdges(kind, size)}`);
      }
    }
    return checked;
  }
  function checkFirstStarts(fail) {
    let checked = 0;
    for (const w of Object.keys(VARIANTS).filter(battleVariant)) {
      const variant = VARIANTS[w],
        kind = surfaceOf(variant),
        S = SURFACES[kind];
      if (S.columns) continue;
      const counts = solidTeamCounts(kind);
      if (counts.some.every((K) => counts.any.includes(K))) continue; // (any start: none depends on it)
      // each count K a group may set start 1's walkers apart for, judged on the mesh of the size itself, as battleFits
      // judges it on its class's least mesh (start 1 may be another kind of point there: Tetra, Triangles, Edges at 12 to 72,
      // the user's call 2026-12-01, see startList's sort; what matters is the counts offered alike)
      const fitsAt = (size, K) => {
        const g = S.mesh(size);
        return startsApart(g, variant, walkStart(g, variant, 1), K);
      };
      const sizes = sizesOf(kind, variant).filter((size) => S.tiles(size) <= 30000);
      for (const size of sizes) {
        if (startClassLeast(kind, size) === size) continue;
        checked++;
        for (const K of counts.some.filter((K) => !counts.any.includes(K)))
          if (fitsAt(size, K) !== battleFits(w, K, size, 1))
            fail(
              `${w} at ${size}: ${K} walkers ${battleFits(w, K, size, 1) ? '' : 'not '}offered, its own mesh says otherwise`,
            );
      }
    }
    return checked;
  }

  // Battles fair: every walk on a surface (see battleVariant), at its size, offers a count of walkers past Solo, and in each
  // count offered every walker, its digits A's, walks A's path moved by its map (see battleMaps, placeMap), step for step,
  // till one dies: none its mirror. A night's (4 minutes)
  async function battlesFair(fail) {
    let checked = 0;
    for (const w of Object.keys(VARIANTS).filter(battleVariant)) {
      location.hash = toHash({ ...variantWords(w), walkNumberA: 'pi' });
      await until(shown(w, () => !walk.battle && walk.surface));
      const counts = battleCounts(w),
        grid = !!VARIANTS[w].edges;
      const built = (K, stops) =>
        $('variant').value === w && walk.battle?.player?.K === K && walk.battle.player.stops === stops; // (this link's battle, not the one before it)
      checked++;
      if (!counts.length) fail(`${w}: no battle at size ${gridSizePlayed()}`);
      for (const K of counts) {
        location.hash = toHash({
          ...variantWords(w),
          walkNumberA: 'pi',
          maxSteps: 3000,
          teams: K,
          ...Object.fromEntries([...'BCDEFGHIJKL'.slice(0, K - 1)].map((c) => [`walkNumber${c}`, 'pi'])),
        });
        for (let t = 0; t < 30 && !built(K, false); t++) await wait(300);
        const P = walk.battle?.player,
          g = walk.surface;
        checked++;
        if (P?.K !== K) {
          fail(`${w} ${K} walkers: no battle (${walkSaid})`);
          continue;
        }
        P.to(Infinity);
        const start = walkStart(g, VARIANTS[w]),
          spread = startSpread(g, grid, start),
          G = battleGroups(g, K).reduce((a, b) => (spread(b) > spread(a) + 1e-9 ? b : a));
        const end = Math.min(...P.dead.map((d) => (d < 0 ? P.n : d)));
        let off = 0;
        for (let s = 1; s < K; s++)
          for (let i = 0; i < end; i++) if (P.places[s][i] !== G[s](P.places[0][i], grid)) off++;
        if (off)
          fail(
            `${w} ${K} walkers: ${off} steps off A's path moved (#${toHash({ ...variantWords(w), walkNumberA: 'pi', teams: K })})`,
          );
      }
      // Land no collision, its fewest walkers: no walker's step along another's (a line's edge along the grid, a tile
      // on cells), and none moving once stopped
      const stop = BATTLE_RULES.findIndex((p) => p[0] === 'landStop'),
        K = counts[0],
        ruled = (br) =>
          `#${toHash({
            ...variantWords(w),
            walkNumberA: 'pi',
            maxSteps: 3000,
            teams: K,
            battleWays: BATTLE_RULES[br][2].replaceAll(' ', '.'), // (a rule by its four ways, as a link writes it since v0.5.1038)
            ...Object.fromEntries(
              [...'BCDEFGHIJKL'.slice(0, K - 1)].map((c, j) => [`walkNumber${c}`, `sqrt(${j + 2})`]),
            ),
          })}`,
        link = ruled(stop);
      if (!K) continue;
      location.hash = link;
      for (let t = 0; t < 30 && !built(K, true); t++) await wait(300);
      const P = walk.battle?.player;
      checked++;
      if (!P?.stops) {
        fail(`${w} Land no collision: no battle (${link})`);
        continue;
      }
      P.to(Infinity);
      const mine = new Map();
      let shared = 0,
        moved = 0;
      for (let s = 0; s < K; s++) {
        const Q = P.places[s],
          end = P.dead[s] < 0 ? P.n : P.dead[s];
        for (let i = grid ? 1 : 0; i <= end; i++) {
          if (grid && Q[i] === Q[i - 1]) continue;
          const key = grid ? `${Math.min(Q[i], Q[i - 1])},${Math.max(Q[i], Q[i - 1])}` : Q[i],
            o = mine.get(key);
          if (o !== undefined && o !== s) shared++;
          mine.set(key, s);
        }
        for (let i = end + 1; i <= P.n; i++) if (Q[i] !== Q[end]) moved++;
      }
      if (shared || moved)
        fail(
          `${w} Land no collision: ${shared} ${grid ? 'edges' : 'tiles'} shared, ${moved} steps once stopped (${link})`,
        );
      // Snake cells (on cells), its fewest walkers: a snake grows a cell a step at most (an even step till a tenth of the
      // surface, an odd one by what it has eaten), and none past a tenth before the first bite (no cells eaten yet)
      const snake = BATTLE_RULES.findIndex((p) => p[0] === 'snakeCells');
      if (grid || snake < 0) continue;
      const slink = ruled(snake);
      location.hash = slink;
      for (
        let t = 0;
        t < 30 &&
        !(
          walk.battle?.player?.K === K &&
          $('variant').value === w &&
          linkWritten()?.battleWays === BATTLE_RULES[snake][2].replaceAll(' ', '.')
        );
        t++
      )
        await wait(300);
      const S = walk.battle?.player;
      checked++;
      if (S?.K !== K) {
        fail(`${w} Snake cells: no battle (${slink})`);
        continue;
      }
      const cap = Math.floor(walk.surface.n / 10),
        before = Array(K).fill(0);
      let fast = 0,
        over = 0,
        bitten = false;
      S.to(0);
      for (let i = 1; i <= S.n; i++) {
        S.to(i);
        for (let s = 0; s < K; s++) {
          if (S.size[s] > before[s] + 1) fast++;
          if (S.size[s] < before[s]) bitten = true; // (a bite, one cell lost or more: cells eaten from then on)
          if (!bitten && S.size[s] > cap) over++;
          before[s] = S.size[s];
        }
      }
      if (fast || over)
        fail(
          `${w} Snake cells: ${fast} steps a snake grew more than a cell, ${over} past a tenth before any bite (${slink})`,
        );
    }
    return checked;
  }

  // a grid that never repeats, round (by its own measure: Ammann's an octagon): in each of 72 ways from its middle, its cells as far out as the median less 3 at most (a
  // disc of its patch, never cut by the patch's edge: the pinwheel's big triangle's, v0.1.1386's), its sizes up to 128
  function checkDiscs(fail) {
    let checked = 0;
    for (const kind of Object.keys(APERIODIC).filter(inDisc))
      // (a disc's: the pinwheel's triangle its own shape, its sides straight)
      for (const side of planeSides(kind).filter((f) => f <= 128)) {
        const W = planeW(kind, side),
          o = (W - 1) / 2,
          far = new Array(72).fill(0),
          { poly, norm, n } = APERIODIC[kind](W);
        for (let t = 0; t < n; t++) {
          const p = poly(t),
            [u, v] = [0, 1].map((d) => p.reduce((sum, q) => sum + q[d], 0) / p.length - o),
            k = Math.floor(((Math.atan2(v, u) + Math.PI) / (2 * Math.PI)) * 72) % 72;
          far[k] = Math.max(far[k], norm(u, v));
        }
        const sorted = [...far].sort((a, b) => a - b);
        checked++;
        if (sorted[36] - sorted[0] > 3)
          fail(
            `${kind} at ${side}: its disc cut, ${(sorted[36] - sorted[0]).toFixed(1)} cells short ${far.indexOf(sorted[0]) * 5 - 180}° from its middle`,
          );
      }
    return checked;
  }

  // a torus of blocks: whether its sets go round, as a side of the same remainder mod 6 does (see blocksWrap)
  function checkBlockWraps(fail) {
    let checked = 0;
    for (const k0 of new Set(
      Object.values(VARIANTS)
        .filter((m) => m.margolus && m.plane)
        .map((m) => m.plane),
    )) {
      const kind = STRAIGHT_RECTS.has(k0) ? `${k0}Rect` : k0; // (a torus of a slanted grid: its rectangle's)
      for (let W = 25; W <= 30; W++) {
        checked++;
        if (planeBlocks(kind, W, true).wraps !== blocksWrap(kind, W))
          fail(`${kind}: blocks at side ${W} wrap otherwise than at ${18 + (W % 6)}`);
      }
    }
    return checked;
  }

  // Life's known results (its only engine the graphics card's: none here to compare with): a link's start played till it
  // repeats, from gen T with period P (null: not checked); FINDINGS-LIFE.md's records, and reversible rules' returns to their
  // start (from a seeded start: played, and Find its return's); a hunt's 8 best of all a zone's starts (the processor's
  // worker's, v0.1.1394)
  const KNOWN = [
    ['#mode=life&shape=squares&playRule=B3678/S34678&gridSize=64&popStart=draw&popCells=32,32:.A$.A$2A$A!', null, 16],
    [
      '#mode=life&shape=squares&playRule=B3678/S34678&gridSize=64&popStart=draw&popCells=32,32:2.A$2A2.A$2A2.A$A.2A$2A.2A!',
      219,
      null,
    ],
    [
      '#mode=life&shape=squares&playRule=B36/S23&gridSize=64&popStart=draw&popCells=32,32:5.A2.A$2A2.A3.A$2A2.2A.2A!',
      null,
      10,
    ],
    [
      '#mode=life&shape=squares&playRule=B2/S/C3&gridSize=64&popStart=draw&popCells=32,32:3.2A$A$.4A$4.A$3A.A!',
      2595,
      null,
    ],
    [
      '#mode=life&shape=squares&playRule=B36/S23&gridSize=64&popStart=draw&popCells=32,32:A.2A$3.2A$2A$3.2A$3A!',
      2652,
      2,
    ],
    ['#mode=life&shape=squares&playRule=B3/S12345&gridSize=64&popStart=draw&popCells=32,32:A3.A$2.A$2A$5A!', 430, 1],
    ['#mode=life&shape=hex&playRule=B2/S34&gridSize=64&popStart=draw&popCells=58,16:A$2A.A$.A.A!', 0, 48],
    ['#mode=life&shape=hex&playRule=B2/S34&gridSize=64&popStart=draw&popCells=54,16:4.A2.A$.A.3A.A$A.A.A!', 254, 20],
    [
      '#mode=life&shape=hex&playRule=B2o/S2m34&gridSize=64&popStart=draw&popCells=53,16:6.A$A.5A.A.A.A$.A2.A2.A2.A!',
      0,
      30,
    ],
    ['#mode=life&shape=triangles&playRule=B3/S23&gridSize=64&popStart=draw&popCells=80,12:A3.2A.A!', 430, 8],
    [
      '#mode=rewind&shape=squares&playRule=M15,1,2,3,4,5,6,7,8,9,10,11,12,13,14,0&gridSize=6&g=2000&popStart=random&popDraw=30.6',
      0,
      70,
    ],
    ['#mode=rewind&shape=squares&playRule=Q2R&gridSize=6&g=2000&popStart=random&popDraw=30.6', 0, 116],
    [
      '#mode=rewind&shape=tetrakis&playRule=M0,4,8,12,1,10,9,13,2,6,5,14,3,7,11,15*&gridSize=8&g=2000&popStart=random&popDraw=30.8',
      0,
      84,
    ],
  ];
  async function checkKnown(fail) {
    let checked = 0;
    for (const [link, T, P] of KNOWN) {
      await openLife(link);
      const L = walk.life;
      lifeReset();
      stepShown = 0;
      for (let far = (T ?? 600) + (P ?? 600), was = -1; !L.stable && stepShown < far && stepShown !== was;) {
        was = stepShown;
        await goTo(Math.min(far, stepShown + LIFE_BATCH));
      } // (none going on: stopped, not spun)
      checked++;
      if ((T !== null && L.stable?.T !== T) || (P !== null && L.stable?.P !== P))
        fail(`${link}: repeats from ${L.stable?.T} with period ${L.stable?.P}, known ${T} and ${P}`);
    }
    // Find its return, past the generations played (Swirl on hexagons, 6 cells of 90: 48,924, found by the graphics card too)
    location.hash = '#mode=rewind&shape=hex&playRule=M0,2,4,5,1,6,3,7&gridSize=6&popStart=random&popDraw=10.6';
    for (
      let i = 0;
      i < 100 &&
      !($('variant').value === 'rewindHex' && walk.life?.margolus && walk.life.seedAlive === 6 && !waits.size);
      i++
    )
      await wait(100); // (built, not a wait's guess)
    lifeReset();
    stepShown = 0;
    searchBack(true);
    for (let i = 0; i < 300 && backSearch.life; i++) await wait(50);
    checked++;
    if (backSearch.found !== 48924) fail(`Swirl on hexagons: its return found at ${backSearch.found}, known 48,924`);
    searchBack(false);
    // a run played back and round its loop: a Game of Life's back (no rule backwards: round its loop forth, else again from its
    // start, see advanceTo) the very state played to (a pentadecathlon, a domino dying: from 1, period 15; v0.2.52); a jump across
    // a reversible one's return to its end, not its start (v0.2.50)
    location.hash =
      '#mode=life&shape=squares&playRule=B3/S23&gridSize=32&gridWalls=1&popCells=10,10:2A7$2.A4.A$2A.4A.2A$2.A4.A!&popStart=draw';
    await until(shown('lifeSquares', () => plane.side === 32 && !plane.torus));
    restart();
    const at = [],
      cells = () => Uint8Array.from(walk.life.alive, (v) => +(v > 0));
    for (let g = 0; g <= 16; g++) {
      if (g) await goTo(g);
      at.push(cells());
    }
    checked++;
    if (walk.life.stable?.T !== 1 || walk.life.stable?.P !== 15)
      fail(
        `a pentadecathlon and a domino: repeats from ${walk.life.stable?.T} with period ${walk.life.stable?.P}, known 1 and 15`,
      );
    for (const [from, to] of [
      [15, 1],
      [12, 3],
      [15, 0],
    ]) {
      await goTo(from);
      await goTo(to);
      checked++;
      if (stepShown !== to || !cells().every((v, t) => v === at[to][t]))
        fail(
          `a Game of Life back from ${from} to ${to}: at ${stepShown}, ${stepShown === to ? 'not the state played to' : ''}`,
        );
    }
    await openLife(
      '#mode=rewind&shape=squares&popNumber=1/28&maxSteps=200&playRule=M15,1,2,3,4,5,6,7,8,9,10,11,12,13,14,0&gridSize=16&gridWalls=1&popStart=digits',
    );
    restart();
    await goTo(30);
    checked++;
    if (stepShown !== 6)
      fail(
        `1/28's blocks, a jump to 30 across its return (12): at ${stepShown}, not round its loop (6, as a Game of Life)`,
      );
    // a text in colours laid at all, each colour as many (v0.2.78, v0.2.82)
    {
      const link =
        '#mode=life&shape=squares&playRule=B3/S23&teams=4&gridSize=144&gridWalls=1&popStart=text&popText=Walking%0Api&popFont=mono';
      await openLife(link);
      const by = [...walk.life.seedByColour].slice(1);
      checked++;
      if (!walk.life.seedAlive) fail(`${link}: nothing laid`);
      else if (by.length > 1 && new Set(by).size > 1) fail(`${link}: its colours unequal (${by.join(', ')})`);
    }
    // a hunt: of the 2^14 starts of 14 cells (radius 2's first), the 8 longest
    location.hash = '#mode=life&shape=squares&playRule=B3/S23&gridSize=48&popStart=seed2&popDraw=49.5';
    await until(shown('lifeSquares', () => plane.side === 48 && plane.torus));
    const plan = { cells: huntPlan().cells.slice(0, 14), all: 2 ** 14 };
    const top = await new Promise((done) => {
      const h = huntRuns(walk.life, plan, 50000, 'longest', (best, n, end) => {
        if (best) h.best = best;
        if (end) {
          h.stop();
          done(h.best);
        }
      });
    });
    checked++;
    const lives = top.map((r) => `${r.T}/${r.P}`).join(' ');
    if (lives !== '2401/2 2400/2 1942/2 1758/2 1757/2 1756/2 1755/2 1754/2') fail(`a hunt's 8 longest: ${lives}`);
    return checked;
  }

  // each tiling's mark (its rules' options begin with it, see lifeMark) its own: shared only with its torus, strip and bottle,
  // and the solids made of its cells
  function checkMarks(fail) {
    for (const [kind, t] of Object.entries(TILINGS)) {
      const others = Object.keys(VARIANTS).filter(
        (w) =>
          VARIANTS[w].life &&
          !VARIANTS[w].margolus &&
          !VARIANTS[w].loops &&
          !VARIANTS[w].elementary &&
          lifeMark(VARIANTS[w]) === t.mark &&
          VARIANTS[w].plane !== kind &&
          FOLDED[VARIANTS[w].surface]?.kind !== kind &&
          !(kind === 'tetrakis' && VARIANTS[w].surface?.endsWith('Tetrakis')) &&
          SURFACES[VARIANTS[w].surface]?.tiling !== kind,
      ); // (a surface of its cells: see SURFACES' tiling)  // (the solids of squares cut as tetrakis: its triangles, see TETRAKIS_SOLIDS)
      if (others.length) fail(`${t.name}'s mark ${t.mark} also ${others.join(', ')}'s: their rules shown on it`);
    }
    return 1;
  }

  // The sheets (tori, Möbius strips, Klein bottles), each rule as the app means it, so that a change of one never breaks another
  // (v0.3.73 made the motif's lattice cell the colours' unit too: a slanted cell across a torus's seam, its tiles in the other colour):
  //  - a tiling's torus: each brick (the motif) one lattice cell, its tiles all there; each colour unit (its sheet's cell) side by
  //    side as laid, within 1.5 sheet cells (not across the seam, drawn at both ends once unrolled);
  //  - a tiling's Klein bottle in Duel and Quartet, from 24 rows: its colours' slices square, 0.85 to 1.15 (by the shape asked,
  //    not its rounding: before v0.3.83, one size in two its usual length);
  //  - the globe: its parallels a unit apart, its cells 0.70 to 1.42 as wide as high, each band a multiple of its colours, at every size of every count (see globeBands);
  //  - the colours offered the same whatever is picked (a bottle's length its count's: before v0.3.80, Prismatic's 3 in Trio, 8 in
  //    Nonet), each offered count as many cells a colour once taken
  async function checkSheets(fail) {
    const keepAsked = cellsAsked;
    cellsAsked = null; // (each surface at its own first size, whatever was picked by hand: a picked one of 350,000 cells, a build longer than the waits, the surface before measured)
    let checked = 0;
    const sizeOne = (S) => S.sizes?.[1] ?? S.sizes?.[0];
    for (const name of foldedIn('torus')) {
      const S = SURFACES[name],
        g = S.mesh(sizeOne(S)),
        m = gridMotif(g.tiling).polys.length;
      const bricks = Map.groupBy([...Array(g.n).keys()], (t) => g.latticeCells[t]),
        odd = [...bricks.values()].filter((ts) => ts.length !== m);
      if (odd.length) fail(`${name}: ${odd.length} bricks not one lattice cell (${m} tiles): ${odd[0].length}`);
      const place = colourUnitPlaces(g),
        units = Map.groupBy([...Array(g.n).keys()], (t) => `${place[2 * t].toFixed(4)},${place[2 * t + 1].toFixed(4)}`);
      const spread = (ts, d) => {
        const x = ts.map((t) => g.uvMid[2 * t + d]);
        return Math.max(...x) - Math.min(...x);
      };
      const apart = [...units.values()].filter((ts) => spread(ts, 0) > 1.5 || spread(ts, 1) > 1.5);
      if (apart.length)
        fail(
          `${name}: ${apart.length} colour units across its seam (${spread(apart[0], 0).toFixed(1)} sheet cells along)`,
        );
      checked += 2;
    }
    for (const name of foldedIn('klein'))
      for (const K of [2, 4]) {
        const off = SURFACES[name].sizes
          .filter((s) => Number(s) >= 24)
          .map((s) => {
            const L = kleinLength(name, s, K),
              [a, b] = L.blocks; // (its blocks a × b: slices along, or halves round the tube by its half turn)
            return [s, (L.n * L.step * b) / a / L.W, a];
          })
          .filter(([, r, a]) => a > 1 && (r < 0.85 || r > 1.15)); // (a Duel round the tube, one slice along: the whole bottle long, kept so, see TEAMS.md's Klein bottle)
        if (off.length)
          fail(
            `${name} in ${K} colours: its blocks not square at ${off.map(([s, r]) => `${s} (${r.toFixed(2)})`).join(', ')}`,
          );
        checked++;
      }
    // the globe, made for its colours (see globeBands): its parallels a unit apart, every band's cells 0.70 to 1.42 as wide as high, at
    // every size of every count
    for (const K of TEAM_COUNTS) {
      for (const E of SURFACES.globe.ownSizes(K)) {
        // (K's own sizes, not those offered for the variant and colours in use)
        const { N, lines } = globeBands(E, K),
          off = N.slice(1, -1)
            .map((n, j) => (2 * Math.PI * Math.cos((lines[j] + lines[j + 1]) / 2)) / n / (lines[j + 1] - lines[j]))
            .filter((r) => r < 0.7 || r > 1.42),
          uneven = lines.slice(1).some((l, j) => Math.abs(l - lines[j] - (2 * Math.PI) / E) > 1e-9);
        if (off.length || uneven || N.slice(1, -1).some((n) => n % K))
          fail(
            `the globe at ${E} in ${K} colours: ${off.length} bands past 0.70 to 1.42${uneven ? ', its parallels not a unit apart' : ''}${N.some((n) => n % K) ? ', a band not a multiple of its colours' : ''}`,
          );
      }
      checked++;
    }
    for (const w of [
      'lifeKleinBottlePrismatic',
      'lifeKleinBottleType15',
      'lifeTorusRhombitri',
      'lifeMobiusStripType10',
      'lifeGlobe',
    ]) {
      const offered = [];
      for (const K of [1, 3]) {
        await openLife(toHash({ ...variantWords(w), teams: K }));
        offered.push(TEAM_COUNTS.filter((k) => teamsFit(k)).join(','));
      }
      if (offered[0] !== offered[1]) fail(`${w}: colours offered ${offered[0]} in Solo, ${offered[1]} in Trio`);
      if (w === 'lifeKleinBottleType15' && offered[0] !== '1,2,3,5,6,7')
        fail(
          `${w}: colours offered ${offered[0]}, not 1,2,3,5,6,7 (its twist odd: an odd count along, twice one by its half turn, see TEAMS.md)`,
        ); // (v0.3.88 to 0.3.93: g.period left by the rename, every count offered)
      for (const K of [2, 3, 5].filter((k) => offered[0].split(',').includes(`${k}`))) {
        location.hash = toHash({ ...variantWords(w), teams: K });
        if (!(await until(shown(w, () => lifeTeams === K && walk.life?.colours === K)))) {
          fail(`${w}: ${K} colours offered, ${lifeTeams} taken${walk.life ? '' : ', no grid built'} (${setupHash()})`);
          continue;
        }
        const sizes = huntParts(null, K).map((p) => p.length);
        if (new Set(sizes).size > 1)
          fail(`${w} in ${K} colours: its parts ${sizes.join(' / ')} (${walk.life.seed.length} cells, ${setupHash()})`); // (its link: the grid as it was, a size kept from the grid before when the link writes none)
      }
      checked += 2;
    }
    cellsAsked = keepAsked; // (the size picked by hand, back)
    return checked;
  }

  // Every count of colours offered, as many cells a colour once taken: each Life grid of the plane, walled and on a torus (one cell
  // apart at most: a slice's cells whole), each solid (none apart), at its first size (before v0.3.90: the rosettes' halves and
  // Penrose's mirror halves, 2 to 9 cells apart; the bicupola's 5 and 10, the rhombicuboctahedron's 9, up to 97)
  async function partsEqual(fail) {
    const keepAsked = cellsAsked;
    cellsAsked = null; // (each grid at its own first size, whatever was picked by hand: a picked one of 350,000 cells, a build longer than the waits)
    let checked = 0;
    const lifeVariants = Object.keys(VARIANTS).filter(
      (w) =>
        VARIANTS[w].life &&
        playsLife(w) && // (Grids' colours its Tiles' own, never Life's teams: none to wait for)
        !VARIANTS[w].margolus &&
        !VARIANTS[w].elementary &&
        !VARIANTS[w].loops &&
        [...$('variant').options].some((o) => o.value === w),
    );
    const runs = [
      ...lifeVariants
        .filter((w) => VARIANTS[w].plane)
        .flatMap((w) => [
          [w, {}, 1],
          [w, { gridWalls: 1 }, 1],
        ]),
      ...lifeVariants
        .filter((w) => VARIANTS[w].surface && !TORI.includes(surfaceOf(VARIANTS[w])))
        .map((w) => [w, {}, SURFACES[VARIANTS[w].surface]?.disc ? 1 : 0]),
    ]; // (a rosette sphere: its discs' lunes, cells whole, one apart as the plane's)
    for (const [w, walls, slack] of runs) {
      const named = `${w}${walls.gridWalls ? ' walled' : ''}`; // (its walls by a word, an object before: [object Object])
      await openLife(toHash({ ...variantWords(w), ...walls, teams: 1 })); // (its own grid built: the counts offered its walls', not the grid's before, still shown till v0.5.882)
      for (const K of TEAM_COUNTS.filter((k) => k > 1 && teamsFit(k))) {
        await openLife(toHash({ ...variantWords(w), ...walls, teams: K }));
        if (hullColours(VARIANTS[w].surface, K)?.unlike) continue; // (unlike by choice: the pyramid's Duel Up / Down, its Quintet, see hullColourings)
        checked++;
        if (lifeTeams !== K) {
          fail(`${named}: ${K} colours offered, ${lifeTeams} taken (${setupHash()})`);
          continue;
        } // (its parts asked of the K built only: K's of a grid built with other teams, none, a throw till v0.5.850)
        const sizes = huntParts(null, K).map((p) => p.length);
        if (Math.max(...sizes) - Math.min(...sizes) > slack)
          fail(`${named} in ${K} colours: ${Math.min(...sizes)} to ${Math.max(...sizes)} cells a colour`);
      }
    }
    cellsAsked = keepAsked; // (the size picked by hand, back)
    return checked;
  }

  // Every count of colours offered on a solid or a torus (FIGURE_PARTS' fits), its parts alike, TEAMS.md's rule: a symmetry of
  // the figure that lays one part wholly onto another joins them, and they all end joined. Its symmetries: a solid's turns and
  // mirrors in space (surfaceSymmetries); a torus's sheet's moves (its places, see colourUnitPlaces: its blocks' steps a × b,
  // round its seam's twist, see torusBlocks; its one face's runs, see faceRuns), not its turns in space (a block round the tube
  // is no turn of the torus in view). A Klein bottle, a Möbius strip, the globe, a rosette sphere, Boy's surface: not checked
  // here (their parts by their own construction; their counts, see partsEqual)
  async function partsAlike(fail) {
    const keepAsked = cellsAsked;
    cellsAsked = null;
    let checked = 0;
    const variants = Object.keys(VARIANTS).filter((w) => {
      const m = VARIANTS[w],
        kind = m.surface && surfaceOf(m);
      return (
        m.life &&
        playsLife(w) &&
        !m.margolus &&
        !m.elementary &&
        !m.loops &&
        kind &&
        (SOLIDS.includes(kind) || (TORI.includes(kind) && !kind.startsWith('klein') && !MOBIUS_KINDS.includes(kind))) &&
        [...$('variant').options].some((o) => o.value === w)
      );
    });
    for (const w of variants) {
      location.hash = toHash({ ...variantWords(w), teams: 1 });
      await until(shown(w, () => lifeTeams === 1));
      for (const K of TEAM_COUNTS.filter((k) => k > 1 && teamsFit(k))) {
        location.hash = toHash({ ...variantWords(w), teams: K });
        await until(shown(w, () => lifeTeams === K && walk.life?.colours === K));
        if (lifeTeams !== K) continue; // (its count taken: partsEqual's to tell)
        if (hullColours(VARIANTS[w].surface, K)?.unlike) continue; // (unlike by choice: the pyramid's Duel Up / Down, its Quintet, see hullColourings)
        if (walk.surface.asManyCells) continue; // (the pinwheel solids: their parts as many cells, none alike face to face, v0.5.644; partsEqual's)
        const g = walk.surface,
          own = FIGURE_PARTS[figureOf(K)].parts(K),
          moves = [];
        if (g.nu) {
          // (a move of the sheet by du along, dv across: past its seam, its twist; a cell to the one at its place moved)
          const P = colourUnitPlaces(g),
            key = (u, v) => {
              const tw = g.seamTwist ?? 0;
              while (u >= g.nu - 1e-6) [u, v] = [u - g.nu, v + tw];
              while (u < -1e-6) [u, v] = [u + g.nu, v - tw];
              v = ((v % g.nv) + g.nv) % g.nv;
              return `${Math.round(u * 1000) % Math.round(g.nu * 1000)},${Math.round(v * 1000) % Math.round(g.nv * 1000)}`;
            },
            at = new Map();
          for (let t = 0; t < g.n; t++) at.set(key(P[2 * t], P[2 * t + 1]), t);
          const [a, b] = torusBlocks(K),
            steps = [
              [g.nu / a, 0],
              [0, g.nv / b],
              ...(faceRunsOn(K, g) ? [[(2 * g.nu) / torusForm().corners, 0]] : []),
            ];
          for (const [du, dv] of steps) moves.push((t) => at.get(key(P[2 * t] + du, P[2 * t + 1] + dv)) ?? -1);
        } else {
          const at = new Map(
            Array.from({ length: g.n }, (_, t) => [pointCode(g.cen[3 * t], g.cen[3 * t + 1], g.cen[3 * t + 2]), t]),
          );
          for (const M of surfaceSymmetries(g))
            moves.push(
              (t) => at.get(pointCode(...matTimesPoint(M, Array.from(g.cen.subarray(3 * t, 3 * t + 3))))) ?? -1,
            );
        }
        // (the parts joined: each move laying part i wholly onto part j joins them)
        const root = Array.from({ length: K }, (_, i) => i),
          find = (i) => (root[i] === i ? i : (root[i] = find(root[i])));
        for (const move of moves) {
          const onto = new Array(K).fill(undefined);
          for (let t = 0; t < g.n; t++) {
            if (own[t] < 0) continue;
            const u = move(t),
              j = u < 0 ? -1 : own[u];
            onto[own[t]] = onto[own[t]] === undefined || onto[own[t]] === j ? j : -1;
          }
          onto.forEach((j, i) => {
            if (j >= 0) root[find(i)] = find(j);
          });
        }
        const sets = new Set(root.map((_, i) => find(i))).size;
        if (sets > 1) fail(`${w} in ${K} colours (${figureOf(K)}): its parts in ${sets} sets no symmetry joins`);
        checked++;
      }
    }
    cellsAsked = keepAsked;
    return checked;
  }

  // The Penrose sphere's sizes (PENROSE_SPHERES in main.js): Todd's algorithm II's corners P1 up to radius most (the rhombi's
  // corners v, and v + λ d along the decagon's 10 ways, λ in {φ, 1, tan 18°}), one of each turned by 72° or mirrored (the
  // rhombi's own symmetries: the same pentagon, the same tiling); each judged first on a band along its pentagon's sides (where
  // the copies meet: inside, Penrose's own tiling), its points there 3 neighbours or more, its cells there rhombi; then those
  // kept built whole: their graph closes (V − E + F = 2) with Penrose's rhombi alone, thick and thin both, by their cells; in the
  // console, its table for main.js
  window.penroseSphereSizes = (most = 10, band = 3, from = 0.5) => {
    // (from: the corners P1 from that radius on only, a search cut in slices)
    const phi = (1 + Math.sqrt(5)) / 2,
      corners = penroseCorners(most + 2);
    const tried = new Map();
    for (const v of corners)
      for (const l of [0, phi, 1, Math.tan(Math.PI / 10)])
        for (let d = 0; d < (l ? 10 : 1); d++) {
          const P1 = [v[0] + l * Math.cos((Math.PI * d) / 5), v[1] + l * Math.sin((Math.PI * d) / 5)],
            rho = Math.hypot(...P1);
          if (rho < from || rho > most) continue;
          let turn = ((((Math.atan2(P1[1], P1[0]) * 180) / Math.PI) % 72) + 72) % 72;
          if (turn > 72 - 1e-6) turn = 0;
          tried.set(`${rho.toFixed(6)}|${Math.min(turn, 72 - turn).toFixed(4)}`, P1); // (its turn by 72° and its mirror one)
        }
    const rhombus = (G, t) => {
      const [p, q, r] = [G.points[t[0]], G.points[t[1]], G.points[t[3]]],
        cos = dot3(unit(sub(q, p)), unit(sub(r, p)));
      return Math.abs(cos) > Math.cos((54 * Math.PI) / 180) ? 'thin' : 'thick'; // (its sharp corner 36° or 72°)
    };
    const out = {},
      todo = [...tried.values()].sort((a, b) => Math.hypot(...a) - Math.hypot(...b));
    let shown = performance.now();
    for (const [k, P1] of todo.entries()) {
      if (performance.now() - shown > 60000) {
        shown = performance.now();
        console.log(`penroseSphereSizes: ${k} of ${todo.length} corners, radius ${Math.hypot(...P1).toFixed(3)}`); // (where to start again: its from)
      }
      const B = penroseSphereGraph(P1, penroseFace(P1, corners, band)),
        near = (i) => B.depth[i] <= band - 1.5; // (its neighbours all in the band)
      if (!B.nbrs.every((l, i) => !near(i) || l.length >= 3)) continue;
      if (!B.tiles.every((t) => t.some((i) => B.depth[i] > band - 0.5) || t.length === 4)) continue; // (the band's own cut aside)
      const G = penroseSphereGraph(P1, penroseFace(P1, corners));
      if (
        G.points.length - G.edges + G.tiles.length === 2 &&
        G.nbrs.every((l) => l.length >= 3) &&
        G.tiles.every((t) => t.length === 4) &&
        new Set(G.tiles.map((t) => rhombus(G, t))).size === 2 &&
        !out[G.tiles.length]
      ) {
        out[G.tiles.length] = P1.map((x) => +x.toFixed(9));
        console.log(`penroseSphereSizes: ${G.tiles.length} cells at [${out[G.tiles.length]}]`);
      }
    }
    return `const PENROSE_SPHERES = {\n${Object.entries(out)
      .map(([n, [x, y]]) => `  ${n}: [${x}, ${y}],`)
      .join(
        '\n',
      )}\n}; // (each size's cells: its corner P1, made by penroseSphereSizes(${most}${from > 0.5 ? `, ${band}, ${from}` : ''}))`;
  };

  // The Penrose spheres' kites and darts (see kitesDartsOf): each size of PENROSE_SPHERES, its rhombi turned into kites and darts,
  // whether every half finds its partner, and the graph they make closes (V − E + F = 2); in the console, a line a size
  window.penroseKitesDartsSizes = (most = Infinity) =>
    Object.entries(PENROSE_SPHERES)
      .filter(([n]) => +n <= most)
      .map(([n, P1]) => {
        const t0 = performance.now(),
          K = kitesDartsOf(penroseSphereGraph(P1));
        if (!K) return console.log(`${n} rhombi: no cover`) ?? `${n} rhombi: no cover`;
        const kinds = [0, 1, 2].map((k) => K.filter((c) => c.kind === k));
        const line = `${n} rhombi: ${K.length} cells: ${kinds[0].length} kites, ${kinds[1].length} darts, ${kinds[2].length} holes (of ${[...new Set(kinds[2].map((c) => c.corners.length))].join(', ')} corners), ${Math.round(performance.now() - t0)} ms`;
        console.log(line); // (as it goes: the large ones take minutes)
        return line;
      });

  // The rosette spheres' sizes and their cells (ROSETTE_SPHERES in main.js): each rosette's discs, W from 4 to most, whose rims pair teeth to
  // notches within ROSETTE_BITE of a tile (see rosetteSeam), one W a disc (two Ws the same tiles: the first), as many cells as the
  // others (CELLS); in the console, its line for main.js
  window.rosetteSphereSizes = (most = 100) => {
    const out = {};
    for (const k of Object.keys(ROSETTES)) {
      const cells = [],
        seen = new Set();
      for (let W = 4; W <= most; W++) {
        const F = APERIODIC[k](W);
        if (seen.has(F.m) || 2 * F.m < CELLS.least || 2 * F.m > CELLS.most) continue;
        seen.add(F.m);
        if (rosetteSeam(F).best[1] < ROSETTE_BITE) cells.push(W, 2 * F.m);
      }
      if (cells.length) out[k] = cells;
    }
    return `const ROSETTE_SPHERES = { ${Object.entries(out)
      .map(([k, cells]) => `${k}: [${cells.join(', ')}]`)
      .join(', ')} };`;
  };
  // the discs that never repeat each one tiling cut to their sizes: every cell of a small disc in a large one, at its place
  // round the middle (Penrose's wheel cut n ≡ 1 mod 4 times; the hats', spectres' and pinwheel's built for the largest, see
  // DISC_TOP): their patterns laid at every size
  function checkDiscCuts(fail) {
    const keyOf = (P, o) =>
      P.map(([x, y]) => pointKey(x - o, y - o, 1e3))
        .sort()
        .join('|');
    let checked = 0;
    for (const kind of [
      'penrose',
      'penrosePentagons',
      'ammann',
      'rhombs12',
      'rhombs14',
      'hat',
      'spectre',
      'pinwheel',
    ]) {
      const big = APERIODIC[kind](113),
        inBig = new Set();
      for (let t = 0; t < big.n; t++) inBig.add(keyOf(big.poly(t), 56));
      for (const W of [21, 28, 43, 57]) {
        const A = APERIODIC[kind](W);
        let found = 0;
        for (let t = 0; t < A.n; t++) found += inBig.has(keyOf(A.poly(t), (W - 1) / 2));
        if (found !== A.n) fail(`${kind}'s disc of ${W}: ${found} of its ${A.n} cells in the disc of 113`);
        checked++;
      }
    }
    return checked;
  }
  // the twisted sphere at a few sizes: its cells as many as said (3F − 4), each corner of three of them (two cells and a triangle:
  // closed, no gap), a hexagon 12 neighbours, a pentagon 10, a triangle 3 (Twisted's, see twistedSphereMesh)
  function checkTwistedSphere(fail) {
    let checked = 0;
    for (const f of [2, 5, 16]) {
      const g = SURFACES.twistedsphere.mesh(f),
        k = g.sides,
        corners = (t) => [...new Set(g.poly.subarray(k * t, k * t + k))],
        at = new Map();
      if (g.n !== SURFACES.twistedsphere.tiles(f))
        fail(`twisted sphere ${f}: ${g.n} cells, ${SURFACES.twistedsphere.tiles(f)} said`);
      for (let t = 0; t < g.n; t++) for (const v of corners(t)) (at.get(v) ?? at.set(v, []).get(v)).push(t);
      if ([...at.values()].some((ts) => ts.length !== 3)) fail(`twisted sphere ${f}: a corner not of three cells`);
      const kinds = {}; // (by its corners: its neighbours, those sharing one)
      for (let t = 0; t < g.n; t++) {
        const c = corners(t),
          nb = new Set(c.flatMap((v) => at.get(v))).size - 1,
          key = `${c.length}:${nb}`;
        kinds[key] = (kinds[key] ?? 0) + 1;
      }
      const want = { '12:12': 10 * f * f - 10, '10:10': 12, '3:3': 20 * f * f };
      if (Object.keys(kinds).length !== 3 || JSON.stringify(kinds, Object.keys(want)) !== JSON.stringify(want))
        fail(
          `twisted sphere ${f}: cells (corners:neighbours) ${JSON.stringify(kinds)}, ${JSON.stringify(want)} by construction`,
        );
      checked++;
    }
    return checked;
  }
  // each rosette sphere at its smallest and largest size: its rims paired within ROSETTE_BITE, closed (each side two tiles'),
  // its cells as many as said
  function checkRosetteSpheres(fail) {
    let checked = 0;
    for (const k of Object.keys(ROSETTE_SPHERES))
      for (const W of [SURFACES[`${k}Sphere`].sizes[0], SURFACES[`${k}Sphere`].sizes.at(-1)]) {
        const rough = rosetteSeam(APERIODIC[k](W)).best[1],
          g = SURFACES[`${k}Sphere`].mesh(W),
          uses = new Map();
        for (let t = 0; t < g.n; t++)
          for (let q = 0; q < g.sides; q++) {
            const a = g.poly[g.sides * t + q],
              b = g.poly[g.sides * t + ((q + 1) % g.sides)],
              e = `${Math.min(a, b)},${Math.max(a, b)}`;
            if (a !== b) uses.set(e, (uses.get(e) ?? 0) + 1);
          }
        const open = [...uses.values()].filter((c) => c !== 2).length;
        checked++;
        if (!(rough < ROSETTE_BITE)) fail(`${k} sphere W${W}: its rims ${rough.toFixed(3)} of a tile apart`);
        if (open) fail(`${k} sphere W${W}: ${open} sides not shared by two tiles`);
        if (g.n !== SURFACES[`${k}Sphere`].tiles(W))
          fail(`${k} sphere W${W}: ${g.n} cells, said ${SURFACES[`${k}Sphere`].tiles(W)}`);
        // its north disc seen from outside as the plane draws it (the plane's y down, the sphere's y up seen from its north: not
        // mirrored), its cells the plane's (its start laid as there, see cellsPlane)
        const F = APERIODIC[k](W),
          o = (W - 1) / 2;
        let xx = 0,
          yy = 0;
        for (let t = 0; t < g.disc.n; t++) {
          const P = F.poly(t),
            X = P.reduce((s, p) => s + p[0], 0) / P.length - o,
            Y = P.reduce((s, p) => s + p[1], 0) / P.length - o;
          xx += X * g.cen[3 * t];
          yy += Y * g.cen[3 * t + 1];
        }
        if (!(xx > 0 && yy < 0)) fail(`${k} sphere W${W}: its north disc mirrored, seen from outside`);
        if (g.disc.n !== F.n) fail(`${k} sphere W${W}: its disc ${g.disc.n} cells, the plane's ${F.n}`);
      }
    return checked;
  }

  // Patterns from outside (tools/catagolue.py's candidates: Catagolue's ships, Golly's methuselahs and replicators) each played
  // in the app on a square torus of 96: its words as Draw writes them, or why it is refused. A spaceship repeats from gen 0, round the
  // torus (its period a whole count of its own, more: it moved); a methuselah settles (its gen); a replicator or a puffer, none
  // within 4,000 gens and more cells than it started with.
  // A gun: in its box (its start's cells' frame) the same state again every P gens from a gen on (its core beating in place),
  // more cells outside it each period (what it shoots): its words then its period; gen by gen on the plane opened, 700 gens
  // (a period up to 350, past a start's settling up to 350)
  const gunBeat = async (c) => {
    const { xy } = walk.plane,
      seed = walk.life.seed,
      own = [...seed.keys()].filter((t) => seed[t] > 0).map(xy),
      [x0, x1, y0, y1] = [0, 1].flatMap((d) => [Math.min(...own.map((q) => q[d])), Math.max(...own.map((q) => q[d]))]),
      inside = (t) => {
        const [x, y] = xy(t);
        return x >= x0 && x <= x1 && y >= y0 && y <= y1;
      },
      boxes = [],
      outs = [];
    for (let g = 0; g <= 700; g++) {
      await goTo(g);
      const a = walk.life.alive;
      let key = '',
        out = 0;
      for (let t = 0; t < a.length; t++)
        if (a[t] > 0)
          if (inside(t)) key += `${t},`;
          else out++;
      boxes.push(key);
      outs.push(out);
    }
    const P = [...Array(350).keys()].map((p) => p + 1).find((p) => boxes[350] === boxes[350 + p]);
    if (!P) return { words: '', why: 'its box never beats again within 350 gens' };
    if (!(outs[350 + P] > outs[350])) return { words: '', why: `its box beats every ${P} gens, but nothing goes out` };
    return { words: `shoots every ${P} gens · ${formatNumber(c.cells)} cells`, why: '' };
  };
  // cells [x, y, state] of a grid where they lie: its link's popCells (its box's top left, then its rows' RLE: A alive, B C…
  // dying)
  const popCellsOf = (cells) => {
    const x0 = Math.min(...cells.map((c) => c[0])),
      y0 = Math.min(...cells.map((c) => c[1])),
      at = new Map(cells.map(([x, y, v]) => [`${x},${y}`, v])),
      x1 = Math.max(...cells.map((c) => c[0])),
      y1 = Math.max(...cells.map((c) => c[1])),
      rows = [];
    for (let y = y0; y <= y1; y++) {
      let row = '';
      for (let x = x0; x <= x1; x++) row += at.has(`${x},${y}`) ? String.fromCharCode(64 + at.get(`${x},${y}`)) : '.';
      rows.push(row.replace(/\.+$/, '').replace(/(.)\1+/g, (m, ch) => `${m.length}${ch}`));
    }
    return `${x0},${y0}:${rows.join('$')}!`;
  };
  window.checkPatterns = async (candidates) => {
    const out = [];
    for (const c of candidates) {
      // (what leaves a trail, a puffer, a rake, a gun, a growth: on a walled plane of 256 from its middle, its trail never coming round a
      // torus onto it, as it did on 96: the Puffer train settled at 732; 200 gens, before a c/2 one meets the wall, ~270)
      // (c.shape: its grid's word, squares by default; its RLE the lattice's, laid as Draw lays it: the grid's own cells, a
      // hexagons' rectangle's, see orientPattern)
      const trail = ['Puffer', 'Rake', 'Gun', 'Infinite_growth'].includes(c.kind),
        shape = c.shape ?? 'squares',
        grid = trail
          ? `#mode=life&shape=${shape}&playRule=${c.rule}&teams=1&gridSize=256&gridWalls=1`
          : `#mode=life&shape=${shape}&playRule=${c.rule}&teams=1&gridSize=96&gridWalls=0`,
        at = trail ? 120 : 40;
      await openLife('#mode=life&shape=squares&playRule=B36/S23&teams=1&gridSize=32&gridWalls=1&popStart=draw'); // (a game of its own: the same grid and rule again kept the one before's generations, its gens read again)
      await openLife(`${grid}&popStart=draw`);
      const { kind, xy } = walk.plane,
        laid = patternAt(0, 1, orientPattern(kind, c.rle, 0, false), true, cellMiddle(kind, at, at), true).map(
          ([t, v]) => [...xy(t), v],
        ); // (laid as Draw lays it: moved by whole steps of its lattice, its shape kept, see brushAt)
      await openLife(`${grid}&popCells=${popCellsOf(laid)}&popStart=draw`);
      const L = walk.life,
        start = L.seedAlive;
      lifeReset();
      stepShown = 0;
      if (c.kind === 'Gun') {
        out.push({ ...c, ...(await gunBeat(c)) });
        continue;
      }
      for (let far = trail ? 200 : 4000, was = -1; !L.stable && stepShown < far && stepShown !== was;) {
        was = stepShown;
        await goTo(Math.min(far, stepShown + LIFE_BATCH));
      }
      const { T, P } = L.stable ?? {},
        n = `${formatNumber(c.cells)} cells`; // (its dying ones too, as Draw's patterns count them)
      let words = '',
        why = '';
      if (c.kind === 'Spaceship')
        if (T === 0 && P > c.period && P % c.period === 0) words = `flies, period ${c.period} · ${n}`;
        else why = T === undefined ? 'never repeats' : `repeats from ${T}, period ${P}: no spaceship`;
      else if (c.kind === 'Oscillator')
        if (T === 0 && P === c.period) words = `period ${c.period} · ${n}`;
        else why = T === undefined ? 'never repeats' : `repeats from ${T}, period ${P}: not its period ${c.period}`;
      else if (c.kind === 'Methuselah')
        if (T > 50) words = `settles at gen ${formatNumber(T)} · ${n}`;
        else why = T === undefined ? 'never settles in 4,000 gens' : `settles at gen ${T}: too soon`;
      else if (!L.stable && L.alive.reduce((k, v) => k + (v > 0), 0) > start)
        words =
          c.kind === 'Replicator'
            ? `copies itself · ${n}`
            : c.kind === 'Puffer'
              ? `flies, leaving a trail of debris · ${n}`
              : c.kind === 'Rake'
                ? `flies, shooting spaceships · ${n}`
                : `keeps spreading · ${n}`;
      else why = `settles at gen ${T}`;
      out.push({ ...c, words, why });
    }
    return out;
  };

  window.tesseraCheck = async ({
    parts = false,
    alike = false,
    known = false,
    crawl: andCrawl = false,
    clickAll = false,
    clickFrom = 0,
    clickTo = Infinity,
    hovers = false,
    hunts = false,
    deep: andDeep = false,
    fuzz: actions = 0,
    cold = false,
    colours = false,
    battles = false,
    seed = Date.now() % 1e6,
    from,
    only,
  } = {}) => {
    const failures = [],
      fail = (s) => {
        failures.push(s);
        localStorage.tesseraDeepFailures = JSON.stringify(failures);
      };
    let checked =
      checkMeshes(fail) +
      checkBlockWraps(fail) +
      checkDiscs(fail) +
      checkTips(fail) +
      checkMarks(fail) +
      checkRosetteSpheres(fail) +
      checkTwistedSphere(fail) +
      checkDiscCuts(fail) +
      checkFirstStarts(fail) +
      checkVariantNames(fail) +
      checkGrids(fail) +
      checkCentred(fail) +
      checkBlocksRound(fail) +
      checkPatternsOnce(fail) +
      (await checkSheets(fail)) +
      (await checkNames(fail)) +
      (await checkColdLinks(fail));
    if (known) checked += await checkKnown(fail);
    if (andCrawl) checked += await crawl(fail);
    if (clickAll) checked += await crawl(fail, clickEverything(fail), clickFrom, clickTo);
    if (hovers && !actions) checked += await crawl(fail, hoverGreyed(fail), clickFrom, clickTo);
    if (actions) checked += await fuzz(fail, actions, seed, cold, hovers ? hoverGreyed(fail, false) : null);
    if (hunts) checked += await huntResultsKept(fail);
    if (colours) checked += await coloursOffered(fail);
    if (battles) checked += await battlesFair(fail);
    if (parts) checked += await partsEqual(fail);
    if (alike) checked += await partsAlike(fail);
    if (andDeep) checked += await deep(fail, from, only);
    return { ok: !failures.length, failures, checked };
  };
})();
