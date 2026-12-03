// Spiral: the integers on Vogel's sunflower spiral (n at radius √n, angle n × the golden angle), shown by a tab:
// Prime (n lit if prime), Random (n lit with probability 1 / ln n, Cramér's model of the primes) or Winding (every n
// lit: the arms alone). The link keeps the state.
'use strict';

const GOLDEN_ANGLE = Math.PI * (3 - Math.sqrt(5)); // (≈ 137.5°)
const SHOWS = ['Prime', 'Random', 'Winding'];
const COUNTS = [10000, 100000, 1000000];

const state = { show: 0, count: 1, seed: 1 };
const view = { scale: 0, x: 0, y: 0 }; // (pixels per unit of radius, the centre's offset in pixels; scale 0: fit)

const canvas = document.getElementById('view');
const context = canvas.getContext('2d');

// The primes up to n, by Eratosthenes' sieve: 1 where prime
function sieve(n) {
  const prime = new Uint8Array(n + 1).fill(1);
  prime[0] = prime[1] = 0;
  for (let p = 2; p * p <= n; p++) if (prime[p]) for (let q = p * p; q <= n; q += p) prime[q] = 0;
  return prime;
}

// A seeded random number in [0, 1) (mulberry32)
function randomFrom(seed) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// Which n are lit, 1 to the count (Winding: all, the spiral's arms alone)
function litOf() {
  const n = COUNTS[state.count];
  const lit = new Uint8Array(n + 1);
  if (SHOWS[state.show] === 'Prime') return sieve(n);
  if (SHOWS[state.show] === 'Winding') lit.fill(1, 1);
  if (SHOWS[state.show] === 'Random') {
    const random = randomFrom(state.seed);
    for (let k = 3; k <= n; k++) lit[k] = random() < 1 / Math.log(k) ? 1 : 0;
  }
  return lit;
}

let lit = litOf();

function draw() {
  const ratio = devicePixelRatio || 1;
  canvas.width = canvas.clientWidth * ratio;
  canvas.height = canvas.clientHeight * ratio;
  const n = COUNTS[state.count];
  const width = canvas.width;
  const height = canvas.height;
  const scale = view.scale || Math.hypot(width, height) / 2 / Math.sqrt(n);
  const centreX = width / 2 + view.x * ratio;
  const centreY = height / 2 + view.y * ratio;
  const pointAt = (t) => [
    centreX + Math.sqrt(t) * scale * Math.cos(t * GOLDEN_ANGLE),
    centreY - Math.sqrt(t) * scale * Math.sin(t * GOLDEN_ANGLE),
  ];
  // A point's disc: the spiral's points lie √π apart, a disc a third of that across
  const radius = scale * 0.3;
  context.fillStyle = '#000';
  context.fillRect(0, 0, width, height);
  if (radius < 1) {
    // Discs under a pixel: each point a pixel of the picture (a path of a million discs draws nothing)
    const picture = context.getImageData(0, 0, width, height);
    for (let k = 1; k <= n; k++) {
      const [x, y] = pointAt(k).map(Math.floor);
      if (x < 0 || y < 0 || x >= width || y >= height) continue;
      const shade = lit[k] ? 255 : 58;
      const i = (y * width + x) * 4;
      if (picture.data[i] < shade) picture.data.fill(shade, i, i + 3);
    }
    context.putImageData(picture, 0, 0);
  } else {
    for (const [on, colour] of [[0, '#3a3a3a'], [1, '#fff']]) {
      context.fillStyle = colour;
      context.beginPath();
      for (let k = 1; k <= n; k++) {
        if (lit[k] !== on) continue;
        const [x, y] = pointAt(k);
        if (x < -radius || y < -radius || x > width + radius || y > height + radius) continue;
        context.moveTo(x + radius, y);
        context.arc(x, y, radius, 0, 2 * Math.PI);
      }
      context.fill();
    }
  }
  let litCount = 0;
  for (let k = 1; k <= n; k++) litCount += lit[k];
  document.getElementById('stats').textContent = `${litCount.toLocaleString('en')} lit of ${n.toLocaleString('en')}`;
}

// The link: show, points and seed
function writeLink() {
  history.replaceState(null, '', `#show=${SHOWS[state.show]}&points=${COUNTS[state.count]}&seed=${state.seed}`);
}

function readLink() {
  const fields = new URLSearchParams(location.hash.slice(1));
  if (SHOWS.includes(fields.get('show'))) state.show = SHOWS.indexOf(fields.get('show'));
  if (COUNTS.includes(+fields.get('points'))) state.count = COUNTS.indexOf(+fields.get('points'));
  if (fields.get('seed')) state.seed = +fields.get('seed') || 1;
}

// One choice among several: a tab group, its buttons from their names
function tabs(id, names, key) {
  const group = document.getElementById(id);
  const buttons = names.map((name, i) => {
    const button = document.createElement('button');
    button.className = 'btn';
    button.textContent = name;
    button.onclick = () => {
      state[key] = i;
      refresh();
    };
    group.append(button);
    return button;
  });
  return () => buttons.forEach((button, i) => button.classList.toggle('on', state[key] === i));
}

const showShows = tabs('shows', SHOWS, 'show');
const showCounts = tabs(
  'counts',
  COUNTS.map((n) => n.toLocaleString('en')),
  'count',
);

function refresh() {
  lit = litOf();
  view.scale = 0;
  view.x = view.y = 0;
  showShows();
  showCounts();
  document.getElementById('draw').disabled = SHOWS[state.show] !== 'Random';
  writeLink();
  draw();
}

document.getElementById('draw').onclick = () => {
  state.seed++;
  refresh();
};

// Wheel zooms round the pointer, drag moves
canvas.addEventListener(
  'wheel',
  (event) => {
    event.preventDefault();
    const scale = view.scale || Math.hypot(canvas.width, canvas.height) / 2 / Math.sqrt(COUNTS[state.count]);
    const factor = Math.exp(-event.deltaY * 0.002);
    const box = canvas.getBoundingClientRect();
    const px = event.clientX - box.left - box.width / 2;
    const py = event.clientY - box.top - box.height / 2;
    view.x = px - (px - view.x) * factor;
    view.y = py - (py - view.y) * factor;
    view.scale = scale * factor;
    draw();
  },
  { passive: false },
);
canvas.addEventListener('pointerdown', (event) => {
  canvas.setPointerCapture(event.pointerId);
  const move = (m) => {
    view.x += m.movementX;
    view.y += m.movementY;
    draw();
  };
  canvas.addEventListener('pointermove', move);
  canvas.addEventListener('pointerup', () => canvas.removeEventListener('pointermove', move), { once: true });
});
addEventListener('resize', draw);

readLink();
refresh();
