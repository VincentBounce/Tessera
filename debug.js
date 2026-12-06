/* ==============================================================================================
 * TESSERA — debug.js
 * ==============================================================================================
 *
 * A panel to try settings by eye, over the view's top left corner, under its axes: numbers, each a slider, and colours to
 * pick from. Not a part of the app's menu: main.js calls it where a trial needs it (see debugTuning), and debugPanel(null)
 * takes it away. Its numbers are an object's, changed in place; what they change is the caller's (its onChange).
 * Below it, Display › Shine' modes on trial (LED+, Tube, Debug), tried in it alone: see Shine on trial.
 *   debugPanel({
 *     key, title,                             what it shows (the same key: the panel left as it is), its name
 *     tabs,                                   the caller's tabs over its title (main.js's textTabs: Cells, Line)
 *     numbers, shown, shared, signed,         an object of numbers, those named in shown (all if none) each a slider (0
 *     firsts, onNumbers,                      to 3 times its first value, firsts' if given (a mode's default), else as it
 *                                             came first; those in signed as far below 0), those of them
 *                                             in shared apart under their own heading (numbers others read too), and
 *                                             what to do once one changed (the object's own values already set)
 *     colours, picked, onPick, note,          colours to pick from, the one picked, what a pick does (none: shown only),
 *                                             and a line under them
 *     more,                                   another object's numbers under them, past a line ({ title, numbers,
 *                                             onNumbers }: a figure's sizes), copied and reset with the others
 *     controls,                               the caller's own controls under its title (a switch: main.js's tile)
 *     showsDrawer,                            the code drawing what it tunes (main.js's drawnBy), a greyed tab under its title
 *   })
 */

/* ---- Its look ---------------------------------------------------------------------------------- */
const DEBUG_STYLE = `
#debugPanel {
  left: calc(var(--view-left) + var(--view-gap));
  top: var(--view-top);
  z-index: 5;
  width: 240px;
  padding: 8px 10px;
  color: var(--text-color);
  font-size: var(--label-text-size);
} /* a box of the view's (.stage-box: its look, its blur), its place and size */
#debugPanel .text-tabs { margin: 0 0 6px; }
#debugPanel h4 { margin: 0 0 6px; font-size: var(--text-size); }
#debugPanel h5 { margin: 8px 0 4px; font-size: var(--label-text-size); color: var(--muted-text-color); }
#debugPanel label { display: grid; grid-template-columns: 78px 1fr 34px; align-items: center; gap: 6px; }
#debugPanel label.wide { grid-template-columns: 1fr auto; row-gap: 0; }
#debugPanel label.wide input { grid-column: 1 / -1; } /* (its slider under its words, the panel's whole width) */
#debugPanel input[type='range'] { width: 100%; }
#debugPanel output { font-family: var(--mono-font); text-align: right; }
#debugPanel .debug-colours { display: flex; flex-wrap: wrap; gap: var(--short-gap); margin-top: 8px; }
#debugPanel .debug-colours button {
  width: 20px; height: 20px; padding: 0; border: 1px solid var(--border-color); border-radius: 4px; cursor: pointer;
}
#debugPanel .debug-colours button.picked { outline: 2px solid var(--accent-color); outline-offset: 1px; }
#debugPanel .debug-colours input { width: 24px; height: 22px; padding: 0; border: 0; background: none; }
#debugPanel p { margin: 6px 0 0; color: var(--muted-text-color); }
#debugPanel .debug-button { margin: 8px 6px 0 0; }
#debugPanel hr { margin: 10px 0; border: 0; border-top: 1px solid var(--border-color); }
`;

/* ---- The panel ---------------------------------------------------------------------------------- */
// the function that drew the view last, its Shine mode with it, each writing its name as it draws (main.js's gpuPlane,
// gpuSurface, gpuLatticeWalk)
const debugFirst = new WeakMap(); // (each numbers object's values as it came first: its sliders' ranges, Reset's values)
// a button of the panel's, a word or two
function debugButton(words, title, click) {
  const b = document.createElement('button');
  b.type = 'button';
  b.className = 'debug-button';
  b.textContent = words;
  b.title = title;
  b.addEventListener('click', click);
  return b;
}
// the view shown's Display settings each its default again, as a link opened sets them (see main.js's syncDefaults)
function resetDisplay() {
  scopesSet = {};
  syncDefaults();
}
function debugPanel(spec) {
  let panel = document.getElementById('debugPanel');
  if (!spec) {
    panel?.remove();
    return;
  }
  if (!document.getElementById('debugStyle')) {
    const style = document.createElement('style');
    style.id = 'debugStyle';
    style.textContent = DEBUG_STYLE;
    document.head.append(style);
  }
  if (!panel) {
    panel = document.createElement('div');
    panel.id = 'debugPanel';
    panel.className = 'stage-box';
    keepsItsPresses(panel); // (a slider dragged moves it, never the view: main.js's)
    document.getElementById('stage').append(panel);
  } else if (panel.dataset.key === `${spec.key}|${spec.showsDrawer && drawnBy}`) return; // (shown already: its sliders and picks as they are)
  panel.dataset.key = `${spec.key}|${spec.showsDrawer && drawnBy}`;
  const {
    tabs,
    title,
    numbers,
    shown = Object.keys(numbers),
    shared = [],
    signed = [],
    firsts,
    onNumbers,
    colours = [],
    picked,
    onPick,
    note,
    more,
    controls = [],
    showsDrawer,
  } = spec;
  const firstOf = (o) => (debugFirst.has(o) ? debugFirst.get(o) : debugFirst.set(o, { ...o }).get(o)),
    first = firsts ?? firstOf(numbers);
  panel.replaceChildren();
  const button = (...made) => panel.append(debugButton(...made)); // (its buttons under the sliders)
  panel.append(
    debugButton('Reset display', 'Every Display setting back to its default for the view shown', resetDisplay),
  );
  if (tabs) panel.append(tabs);
  const head = document.createElement('h4');
  head.textContent = title;
  panel.append(head);
  if (showsDrawer && drawnBy) {
    // (shown only: greyed, its words why in its tooltip)
    const by = document.createElement('button');
    by.type = 'button';
    by.textContent = drawnBy;
    by.title = 'The code drawing it here';
    by.disabled = true;
    by.dataset.greyed = 'Shown only: the function that drew the view last';
    panel.append(textTabs([by])); // (main.js's)
  }
  panel.append(...controls);
  // a slider a number of an object: its value set at once, the caller told once the drag pauses (a 3D view made again is slow)
  let wait = 0;
  const slider = (name, of = numbers, then = onNumbers) => {
    const row = document.createElement('label'),
      words = document.createElement('span'),
      input = document.createElement('input'),
      value = document.createElement('output'),
      at = (of === numbers ? first : firstOf(of))[name],
      reach = Math.max(signed.includes(name) ? 3 : 1, 3 * Math.abs(at)); // (a signed one from 0 at first: ±3)
    words.textContent = name;
    Object.assign(input, {
      type: 'range',
      min: signed.includes(name) ? -reach : 0,
      max: reach,
      step: 0.01,
      value: of[name],
    });
    input.title = `${name}: from ${input.min} to ${input.max}, ${at} at first`;
    value.textContent = of[name].toFixed(2);
    input.addEventListener('input', () => {
      of[name] = Number(input.value);
      value.textContent = of[name].toFixed(2);
      clearTimeout(wait);
      wait = setTimeout(then, 150);
    });
    row.append(words, input, value);
    panel.append(row);
  };
  const own = shown.filter((name) => !shared.includes(name)),
    others = shown.filter((name) => shared.includes(name));
  for (const name of [...own, ...others]) {
    if (name === others[0]) {
      const heading = document.createElement('h5'); // (these change the others too)
      heading.textContent = 'Every mode';
      panel.append(heading);
    }
    slider(name);
  }
  let pickedNow = picked; // (the colour picked, as Copy copies it)
  if (shown.length) {
    // (Reset and Copy: numbers to put back or copy only)
    button('Reset', 'Every number back to its first value', () => {
      Object.assign(numbers, first);
      onNumbers();
      if (more) {
        Object.assign(more.numbers, firstOf(more.numbers));
        more.onNumbers();
      }
      panel.dataset.key = '';
      debugPanel(spec);
    });
    button('Copy', 'The numbers shown and the colour picked, copied as JSON', () =>
      navigator.clipboard.writeText(
        JSON.stringify({
          [title]: { ...Object.fromEntries(shown.map((name) => [name, numbers[name]])), colour: pickedNow },
          ...(more && { [more.title]: { ...more.numbers } }),
        }),
      ),
    );
  }
  if (colours.length) {
    const row = document.createElement('div');
    row.className = 'debug-colours';
    for (const c of colours) {
      const swatch = document.createElement('button');
      swatch.type = 'button';
      swatch.style.background = c;
      swatch.title = c;
      if (c === picked) swatch.className = 'picked';
      if (onPick)
        swatch.addEventListener('click', () => {
          row.querySelector('.picked')?.classList.remove('picked');
          swatch.className = 'picked';
          pickedNow = c;
          onPick(c);
        });
      else {
        swatch.disabled = true;
        swatch.dataset.greyed = 'Shown only: in a battle, the teams’ colours';
      }
      row.append(swatch);
    }
    if (onPick) {
      const any = document.createElement('input'); // (any colour)
      any.type = 'color';
      any.title = 'Any colour';
      any.addEventListener('input', () => {
        pickedNow = any.value;
        onPick(any.value);
      });
      row.append(any);
    }
    panel.append(row);
  }
  if (note) {
    const line = document.createElement('p');
    line.textContent = note;
    panel.append(line);
  }
  if (more) {
    const heading = document.createElement('h5');
    heading.textContent = more.title;
    panel.append(document.createElement('hr'), heading);
    for (const name of Object.keys(more.numbers)) slider(name, more.numbers, more.onNumbers);
  }
  // main.js's controls in it (its tabs, its tiles), their tooltips by their words, kept here (see DEBUG_TIPS)
  for (const b of panel.querySelectorAll('button')) {
    const words = b.textContent.trim();
    if (!b.title && !b.dataset.tip) b.title = DEBUG_TIPS[words] ?? '';
    if (b.disabled && DEBUG_GREYED[words]) b.dataset.greyed = DEBUG_GREYED[words];
  }
}
// the tooltips of the controls main.js puts in the panel, by their words, and why its tabs are greyed: here, the dev's page's
// only (none in the app's code); the Shines tried, their own words (see SHINES_TRIED)
const DEBUG_TIPS = {
    Pose: 'The shape turned round z, then x, then y, as its view at first shows it: its angles copied for Claude, who turns its coordinates so',
    Shine: "Display › Shine: their light's numbers, the live cell's colour; Glow's",
    Light: "A 3D view's light: its glint",
    'Side light':
      'A lamp at the top left, with its glints and shadows; off, lit from the front (from the viewer, no shadows)',
  },
  DEBUG_GREYED = {
    Pose: 'A 3D view only',
    Shine: 'Display › Shine shows in Life, on a walk and on a surface only',
    Light: 'A 3D view only',
  };

/* ---- Shine on trial ---------------------------------------------------------------------------- */
// Display › Shine' modes tried in the panel's Shine (main.js's debugTuning), out of the menu: their names and words (main.js's
// SHINES ends with them), their numbers (its SHINE_LIGHT's, and in Solo on a light page in 3D, its
// SHINE_LIGHT_SOLO_3D's) and their lamps (its LAMPS', see there: ledLight, vec3Of main.js's)
const SHINES_TRIED = [
  [
    'LED+',
    'Each tile painted a frosted slab lit from under it: brightest over its middle, dark at its joint, the sky still glinting on it, its light spilling a little round it',
  ],
  ['Tube', 'Each tile painted a neon tube along its edge, its middle dark, its light spilling far round it'],
  ['Debug', 'Each tile painted a lamp, every number of its light to try in the debug panel'],
  [
    'Lantern',
    'Each tile a pane of stained glass lit from the solid inside: brightest facing you, dimmer aslant, its lead dark',
  ],
  ['Tessera-', "Tessera's pieces of mosaic, their colours as painted"],
];
Object.assign(DEBUG_TIPS, Object.fromEntries(SHINES_TRIED)); // (their tiles' tooltips)
const SHINE_TRIED_LIGHT = {
  tubePeak: 1.6, // (Tube: its light, strongest at tubeAt)
  tubeAt: 0.14, // (its tube's middle, its share of the way from its edge to its middle)
  tubeWidth: 0.07, // (its tube's width, the same share)
  tubeFloor: 0.06, // (its light off the tube: its middle, and between its edge and its tube)
  ledPlusEdge: 0.35, // (LED+: its light at its edge)
  ledPlusMiddle: 0.9, // (and added over its middle, where its lamp is)
  ledPlusJoint: 0.12, // (its dark joint, its share of the way from its edge to its middle)
  ledPlusGloss: 0.6, // (the sky's glint on it, its grey)
  debugEdge: 0.85, // (Debug: its light at its edge)
  debugMiddle: 0, // (and added in its middle: below 0, dark there, LED inside out)
  debugSpot: 1, // (its middle's width: wider the higher)
  debugWhite: 0, // (its light turned white where strongest, its share: a white core)
  debugFrame: 0, // (its frame, its share of the way from its edge to its middle: none)
  debugFrameLight: 0, // (the frame's light)
  debugFrameFade: 0.7, // (where its frame starts fading into its light, its share of the frame)
  debugGloss: 0, // (the sky's glint on it, its grey)
  debugAngle: 0, // (its light weaker seen aslant, its share)
  debugCeiling: 1, // (the tiles none painted, darkened: none)
  debugColour: null, // (its light's colour; none: its ink's)
  debugCast: false, // (its halo cast on the tiles round it, else added)
  debugReach: 2, // (its halo's blurs, 1 to 4: wider)
  lanternBase: 0.3, // (Lantern: its light seen edge on, through the most glass)
  lanternFace: 1, // (and added facing the viewer, the light straight through it)
  lanternPower: 1.5, // (how fast it dims aslant: higher, a brighter middle)
  lanternLead: 0.08, // (its dark lead, its share of the way from its edge to its middle)
  tubeHalo: 1.6,
  ledPlusHalo: 0.8,
  debugHalo: 1.6,
  lanternHalo: 0.5,
};
const SHINE_TRIED_SOLO_3D = {
  debugEdge: 1,
  debugCeiling: 0.67,
  debugColour: '#fff68f',
  debugCast: true,
  debugReach: 3,
  debugHalo: 0.84,
};
const LAMPS_TRIED = {
  'LED+': {
    light: (L) =>
      `return col * (${L.ledPlusEdge} + ${L.ledPlusMiddle} * l * l) * smoothstep(0.0, ${L.ledPlusJoint}, w);`, // (a slab over its lamp: brightest over it, dark at its joint)
    gloss: (L) => L.ledPlusGloss, // (the sky glinting on its slab)
    halo: (L) => ({ share: L.ledPlusHalo, steps: [1] }),
  },
  Tube: {
    light: (L) =>
      `let t = (w - ${L.tubeAt}) / ${Math.max(L.tubeWidth, 0.01)}; return col * (${L.tubeFloor} + ${L.tubePeak} * exp(-t * t));`,
    halo: (L) => ({ share: L.tubeHalo, steps: [1, 2, 4, 8] }),
  },
  Lantern: {
    // (a lamp in the solid's middle, seen through each tile: as much as the tile faces the viewer, its lead dark)
    light: (L) =>
      `return col * (${L.lanternBase} + ${L.lanternFace} * pow(max(dot(n, u.V), 0.0), ${Math.max(L.lanternPower, 0.1)})) * smoothstep(0.0, ${Math.max(L.lanternLead, 1e-4)}, w);`,
    halo: (L) => ({ share: L.lanternHalo, steps: [1, 2] }),
  },
  'Tessera-': {
    mosaic: (L) => ({ slope: L.tesseraSlope, bevel: Math.max(L.tesseraBevel, 0.01), ink: 1, vivid: 1 }), // (Tessera's rounding, its colours as painted)
  },
  Debug: {
    // (every number of a lamp: its middle, a white core, a frame, weaker aslant; its light debugColour's, if any; debugMiddle
    // below 0: never a light below none)
    light: (L) => `let peak = pow(l, 2.0 / ${Math.max(L.debugSpot, 0.05)});
    let lit = mix(${L.debugColour ? vec3Of(L.debugColour) : 'col'}, vec3f(1.0), ${L.debugWhite} * peak) * (${L.debugEdge} + ${L.debugMiddle} * peak);
    let framed = lit * mix(${L.debugFrameLight}, 1.0, smoothstep(${L.debugFrame} * ${L.debugFrameFade}, ${Math.max(L.debugFrame, 1e-4)}, w));
    return max(framed * mix(1.0, max(dot(n, u.V), 0.0), ${L.debugAngle}), vec3f(0.0));`,
    gloss: (L) => L.debugGloss,
    ceiling: (L) => L.debugCeiling,
    halo: (L) => ({
      share: L.debugHalo,
      steps: [1, 2, 4, 8].slice(0, Math.min(4, Math.max(1, Math.round(L.debugReach)))),
      cast: L.debugCast,
    }),
  },
};

/* ---- Its tabs ------------------------------------------------------------------------------------- */
// The debug panel (debug.js) over the 3D view wherever Cells shows (Life, a walk on a surface), Solo or a battle: the numbers of Cells'
// mode shown (see SHINE_LIGHT, shineLightOf), and the battles' colours: in Solo, a pick the live cell's colour (the theme's palette's, till the page
// is opened again), in a battle the teams' shown
let ALIVE_FIRST = null; // (the live cell's colours as the palettes have them: main.js's, read at the panel's first opening, before any pick)
// the debug panel open (Credits › Actions' switch, or D) and its tab: Cells (wherever Cells shows) or Light
// (a 3D view), the first allowed where the tab picked has nothing to tune
let debugOpen = false,
  debugTab = 'Parts';
// Credits › Actions' switch (main.js's debugSwitch): the panel opened or closed, its new state
function debugToggle() {
  debugOpen = !debugOpen;
  debugTuning();
  return debugOpen;
}
// the debug panel's tabs, each greyed where it has nothing to tune (allowed: true where it has)
const DEBUG_TABS = [
  ['Parts', (w) => !!VARIANTS[w].life], // (the code laying Start › Wild's parts on the figure shown: see debugPartsTab)
  ['Shine', (w) => shows('shine', w)], // (Display › Shine: their light's numbers, the live cell's colour; Glow's)
  ['Light', (w) => shows('glint', w)], // (a 3D view's light: its glint)
  ['Pose', (w) => shows('glint', w)], // (a 3D view's shape turned: see debug.js's debugPoseTab)
  ['Lines', (w) => !!VARIANTS[w].explore || shows('tiles', w)], // (the lines' colour over colours, Explore's and Grid's palettes': see main.js's groundLineTuning)
];
function debugTuning() {
  ALIVE_FIRST ??= { dark: PALETTES.dark.alive, light: PALETTES.light.alive };
  const w = tabVariant(),
    allowed = DEBUG_TABS.filter(([, allows]) => allows(w)).map(([name]) => name);
  if (!debugOpen) return debugPanel(null);
  const tab = allowed.includes(debugTab) ? debugTab : allowed[0],
    tabs = textTabs(
      DEBUG_TABS.map(([name, allows]) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.textContent = name;
        b.disabled = !allows(w);
        b.classList.toggle('active', name === tab);
        b.addEventListener('click', () => {
          debugTab = name;
          debugTuning();
        });
        return b;
      }),
    );
  // (none allowed: its tabs greyed)
  if (!allowed.length) return debugPanel({ key: 'none', tabs, title: '', numbers: {}, onNumbers() {} });
  if (tab === 'Pose') return debugPoseTab(tabs);
  if (tab === 'Parts') return debugPartsTab(tabs);
  if (tab === 'Lines')
    return debugPanel({
      key: 'lines',
      tabs,
      title: 'Lines over colours',
      numbers: groundLineTuning,
      onNumbers: () => (needsFull = true),
      note: "The lines over Explore's colourings and Grid's palettes: each share of red, green and blue, 0 to 1 (black at first); over Grid's palettes, opacity from none to whole (Explore's: Colours › Grid)",
    });
  if (tab === 'Light')
    return debugPanel({
      key: `light|${SCOPE_PARTS.tab(tabVariant())}|${allowed}`, // (its mode's default, again at each tab: see syncDefaults)
      tabs,
      title: 'Light › Glint',
      numbers: glintTuning,
      firsts: { glint: defaultOf('glint', w) },
      onNumbers: () => (needsFull = true),
      note: '0: in each tile’s own colour, never past it; 1: white added on it',
      controls: [
        tile({
          text: 'Side light',
          toggle: true,
          on: $('light').checked,
          click: (e) => {
            $('light').checked = !$('light').checked;
            $('light').dispatchEvent(new Event('change'));
            setTile(e.currentTarget, { on: $('light').checked });
          },
        }),
      ], // (Display's tile once, out of its view's switches: see VIEW_TILES)
    });
  // (the Shines tried: picked here, out of Display › Shine)
  const trials = textTabs(
    SHINES.slice(SHINES_SHOWN).map(([name], j) =>
      tile({
        text: name,
        on: shineNow() === SHINES_SHOWN + j,
        whyNot: lampWhyNot,
        click: () => {
          $('shine').value = SHINES_SHOWN + j;
          needsFull = true;
          debugTuning();
        },
      }),
    ),
  );
  if (SHINES[shineNow()][0] === 'Glow')
    return debugPanel({
      key: `glow|${allowed}`, // (its tabs as they are greyed)
      tabs,
      title: 'Shine › Glow',
      showsDrawer: true,
      numbers: lineGlow,
      onNumbers: () => (needsFull = true),
      controls: [trials],
    });
  const theme = themeName(),
    solo = lifeTeams === 1,
    lights = shineLightNow(), // (Solo on a light page its own)
    lightColour = { Panel: 'panelColour', Debug: 'debugColour' }[SHINES[shineNow()][0]], // (Panel, Debug: a pick its light's colour, the cell's left as it is)
    sizes = ringFamily(w) === 'klein' && kleinForm().sizes; // (a Klein bottle's shape with sizes to tune)
  debugPanel({
    key: `${theme}|${solo}|${shineNow()}|${sizes && shapeOn('klein')}|${allowed}`, // (its shape's sizes kept as they slide; its tabs as they are greyed)
    tabs,
    title: `Shine › ${SHINES[shineNow()][0]}`, // (the mode whose numbers it shows)
    showsDrawer: true,
    numbers: lights,
    shown: shineLightOf(SHINES[shineNow()][0]),
    shared: ['shineBody', 'shineSky', 'shineDarkInk'], // (every lit mode's)
    signed: ['debugMiddle'], // (below 0: its middle dark)
    onNumbers: rebuildGpuView,
    colours: [ALIVE_FIRST[theme], '#ffffff', ...LIFE_COLOURS],
    picked: lightColour ? lights[lightColour] : PALETTES[theme].alive,
    onPick: !solo
      ? null
      : lightColour
        ? (c) => {
            lights[lightColour] = c;
            rebuildGpuView();
          }
        : (c) => {
            PALETTES[theme].alive = c;
            paletteChanged();
          },
    controls: [trials],
    note: !solo
      ? 'The battles’ colours, the teams’'
      : `A colour: ${lightColour ? 'its light' : 'the live cell’s'}, till the page is opened again`,
    more: sizes && { title: `Klein bottle › ${KLEIN_SHAPES[shapeOn('klein')][0]}`, numbers: sizes, onNumbers: compute }, // (its shape's sizes, its meshes kept by them: see kleinShapeKey)
  });
}

/* ---- Parts ------------------------------------------------------------------------------------ */
// The panel's Parts: the code that lays the parts of the Start tab shown on the figure shown (Wild's: main.js's wildParts,
// TEAMS.md's tables; the others': its figure's row, see partPlaces), one tab a code, by its name, the figure's on; shown only
const PARTS_CODES = [
  ['faces', "WILD_PARTS: a colour a face, in cellFaces' order (a solid's, its base's: FACE_BASE)"],
  ['points', 'WILD_PARTS: points by their signs, each cell its nearest point’s colour (spotColours)'],
  [
    'blocks',
    'FIGURE_PARTS.blocks: a rectangle, walled or a torus, cut in columns × rows (teamGrid, planeFrame().block)',
  ],
  ['slices', 'FIGURE_PARTS.slices: slices of one angle each round the middle (planeSlices)'],
  ['pieces', 'FIGURE_PARTS.pieces: its first cut’s pieces, a colour each'],
  ['globe', 'FIGURE_PARTS.globe: lunes between meridians, or a Duel’s hemispheres (globeLune, globeHalf)'],
  ['rosette', 'FIGURE_PARTS.rosette: its lunes, or its two discs in lunes (rosetteParts, rosetteHalves)'],
  [
    'sheet',
    'FIGURE_PARTS.sheet: blocks on the sheet, or runs of its tiling’s zones (torusBlocks, faceRuns, kleinLength)',
  ],
  ['strip', 'FIGURE_PARTS.strip: stretches along its loop, 2L / K each'],
  ['projective', 'FIGURE_PARTS.projective: its solid’s colours its centre keeps'],
  ['hull', 'FIGURE_PARTS.hull: a hull solid’s colourings, a colour’s faces its own (hullColourings)'],
  ['solid', 'FIGURE_PARTS.solid: its colouring by its groups, a cell to its nearest spot (colouring, spotColours)'],
  [
    'mixed',
    'Wild with no parts written nor its row: the whole figure’s cells dealt out at random (wildMixed, partPlaces)',
  ],
];
// the code of the figure shown at K colours: Wild's (see wildParts: its written parts first, then its figure's row, else
// Mixed's), the other starts' its figure's row (see partPlaces)
const partsCodeOf = (K) => {
  const written = plane.start === 'wild' && wildWritten(K);
  if (written) return Array.isArray(written) ? 'points' : 'faces';
  return plane.start === 'wild' && wildMixed(K) ? 'mixed' : figureOf(K);
};
function debugPartsTab(tabs) {
  const K = walk.life && walk.variant === tabVariant() ? lifeParts() : 0, // (the walk shown's, built)
    code = K > 1 && partsCodeOf(K),
    start = START_TABS.find(([key]) => key === plane.start)?.[2],
    wild = plane.start === 'wild' && K && wildParts(K),
    whole = !!wild && wild.every((part) => part.every((t) => walk.life.seed[t])), // (All on: every part's cells alive)
    spots = walk.life && walk.variant === tabVariant() && regularSpots();
  debugPanel({
    key: `parts|${walk.variant}|${K}|${code}|${start}|${whole}|${!!spots}`,
    tabs,
    title: `Parts › Start › ${start}`,
    numbers: {},
    onNumbers() {},
    controls: [
      textTabs(
        PARTS_CODES.map(([name, title]) =>
          tile({
            text: name,
            title,
            on: name === code,
            can: name === code,
            greyed: code ? 'Not the code of the figure shown' : 'Solo: the whole figure',
          }),
        ),
      ),
      // where a pattern may lie on the solid shown: its corners, its faces' middles, so many where its grid is the plane's of
      // all (see regularSpots), picked where some are
      textTabs(
        [
          ['Corners', 'corners', "The solid's corners: so many where a pattern may lie, of all"],
          ['Faces', 'faces', "Its faces' middles: so many where a pattern may lie, of all"],
        ].map(([name, key, title]) => {
          const ok = spots ? spots[key].filter((s) => s.ok).length : 0;
          return tile({
            text: spots ? `${name} ${ok}/${spots[key].length}` : name,
            title,
            on: ok > 0,
            can: ok > 0,
            greyed: spots ? 'Its grid not the plane’s there: no pattern' : 'Not on a solid with headings',
          });
        }),
      ),
      // Wild's All: each part laid whole at gen 0, to see the parts (off: its soup again)
      tile({
        row: true,
        pic: icon('zoneAll'),
        text: 'All',
        title: 'Each part whole, to see the parts',
        toggle: true,
        on: whole,
        can: !!wild,
        greyed: wild ? '' : 'Only in Start › Wild, on the Life shown',
        click: () => {
          if (whole) return compute();
          const seed = new Uint8Array(walk.life.seed.length);
          wild.forEach((part, i) => part.forEach((t) => (seed[t] = i + 1)));
          setLifeSeed(seed, { zone: 'wild' });
          debugTuning();
        },
      }),
    ],
  });
}

/* ---- Pose ------------------------------------------------------------------------------------- */
// The panel's Pose (main.js's debugTuning): the shape shown turned round z, then x, then y, in degrees, as its view at first
// shows it so turned (that view turned the other way, its vectors by the turn's transpose: see turnCam), its angles copied
// to give Claude, who then turns the shape's own coordinates so (its group's construction: no turn kept in the app)
const debugPose = { z: 0, x: 0, y: 0 };
function poseView() {
  const rad = (a) => (a * Math.PI) / 180,
    R = matMul(rotX(rad(debugPose.y)), matMul(rotY(rad(debugPose.x)), rotZ(rad(debugPose.z)))); // (S–N tips the shape round the S–N line, y; E–W round the E–W line, x),
  back = (w) => [0, 1, 2].map((j) => R[0][j] * w[0] + R[1][j] * w[1] + R[2][j] * w[2]);
  Object.assign(camera, { r: back(CAMERA_START.r), u: back(CAMERA_START.u), v: back(CAMERA_START.v) });
  rotateView([0, 0, 0]);
  needsFull = true;
}
function debugPoseTab(tabs) {
  const way = (word) =>
    `<b style="color: ${DIRECTION_COLOURS[MASTS.find((m) => word.startsWith(m[0]))[1]]}">${word}</b>`; // (its mast's colour, see main.js's MASTS)
  const rows = [
    ['z', 'Up', 'Down'],
    ['x', 'South', 'North'],
    ['y', 'East', 'West'],
  ].map(([axis, from, to]) => {
    const row = document.createElement('label'),
      words = document.createElement('span'),
      input = document.createElement('input'),
      value = document.createElement('output');
    row.className = 'wide';
    words.innerHTML = `Round ${axis} · ${way(from)}–${way(to)}`;
    Object.assign(input, { type: 'range', min: -180, max: 180, step: 1, value: debugPose[axis] });
    input.title = `Round ${axis}, from −180° to 180°`;
    value.textContent = `${debugPose[axis]}°`;
    input.addEventListener('input', () => {
      debugPose[axis] = Number(input.value);
      value.textContent = `${input.value}°`;
      poseView();
    });
    row.append(words, value, input);
    return row;
  });
  const copy = debugButton('Copy pose', 'The angles copied, in degrees: round z, then x, then y', (e) =>
      copyFlash(e.currentTarget, `pose: z ${debugPose.z}°, x ${debugPose.x}°, y ${debugPose.y}°`),
    ),
    camera3 = debugButton(
      'Camera',
      'The view’s angle copied, as main.js sets it again: Object.assign(camera, …)',
      (e) =>
        copyFlash(
          e.currentTarget,
          `Object.assign(camera, ${JSON.stringify({ r: camera.r, u: camera.u, v: camera.v }, (k, x) => (typeof x === 'number' ? +x.toFixed(4) : x))})`,
        ),
    ); // (the solid turns not: a drag or a spin turns the camera round it, see rotateView)
  debugPanel({ key: 'pose', tabs, title: 'Pose', numbers: {}, onNumbers() {}, controls: [...rows, copy, camera3] }); // (the view turned by a slider only: a hand's turn kept)
}
// A button a link points at (point=Battle, or point=Hunt›Battle: its section's title first, where its name is not alone):
// the menu scrolled to it and the button highlighted, as the enablers are (Claude's links show the button they mean; main.js
// loaded after this script: its first figure waited for once the page is read)
addEventListener('DOMContentLoaded', () => whenBuilt().then(pointAtLinked));
function pointAtLinked() {
  const [section, name] = linked?.point?.includes('›') ? linked.point.split('›') : [null, linked?.point],
    el =
      name &&
      [...document.querySelectorAll('button, label')].find(
        (b) =>
          b.offsetParent &&
          b.textContent.trim() === name &&
          (!section || b.closest('section')?.querySelector('h2')?.textContent.trim() === section),
      );
  el?.scrollIntoView({ block: 'center' });
  if (el) highlight(el);
}
