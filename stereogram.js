// A stereogram's texture (Grids › Colouring › Stereogram, see gpuStereogram in main.js), painted in a worker: one tile of it,
// repeating both ways. After Frank Force's stereogram maker (https://github.com/KilledByAPixel/stereogram, MIT: see
// THIRD-PARTY-NOTICES.txt), its patterns.js painted here on a tile instead of on a picture's threads.
/* ---- The tile --------------------------------------------------------------------------------- */
// { texture, seed, colours (hexadecimal, any order), figure (Mini Objects': its heights, 0 none, on a square of side) }, width and
// height in pixels: its pixels' colours, 4 bytes each. One function, all its own within: a worker's code is what it names (see
// workerParts)
function stereogramTile({ texture, seed, colours, figure, width, height }) {
  const clamp = (v, min = 0, max = 1) => (v < min ? min : v > max ? max : v),
    mod = (a, b) => ((a % b) + b) % b,
    mix = (a, b, t) => a + (b - a) * t,
    length = (x, y) => Math.sqrt(x * x + y * y), // (Math.hypot is slow)
    smooth = (a, b, v) => {
      const t = clamp((v - a) / (b - a));
      return t * t * (3 - 2 * t);
    };
  // numbers drawn from a seed (mulberry32): from b to a
  const drawnFrom = (seed) => {
    let s = seed | 0;
    return (a = 1, b = 0) => {
      s = (s + 0x6d2b79f5) | 0;
      let t = Math.imul(s ^ (s >>> 15), 1 | s);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return b + ((a - b) * ((t ^ (t >>> 14)) >>> 0)) / 4294967296;
    };
  };
  const random = drawnFrom(seed * 31 + 5);
  const shuffled = (count) => {
    const list = Uint32Array.from({ length: count }, (_, i) => i);
    for (let i = count - 1; i > 0; i--) {
      const j = Math.floor(random(i + 1));
      [list[i], list[j]] = [list[j], list[i]];
    }
    return list;
  };

  // the palette's colours from dark to light, mixed in OKLab: SHADES + 1 of them, 3 numbers each
  const SHADES = 256;
  const labOf = (hex) => {
    const [r, g, b] = [1, 3, 5]
      .map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
      .map((c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
    const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b),
      m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b),
      s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
    return [
      0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s,
      1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s,
      0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s,
    ];
  };
  const rgbOfLab = ([L, a, b]) => {
    const l = (L + 0.3963377774 * a + 0.2158037573 * b) ** 3,
      m = (L - 0.1055613458 * a - 0.0638541728 * b) ** 3,
      s = (L - 0.0894841775 * a - 1.291485548 * b) ** 3;
    return [
      4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
      -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
      -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s,
    ]
      .map((c) => clamp(c))
      .map((c) => (c <= 0.0031308 ? c * 12.92 : 1.055 * c ** (1 / 2.4) - 0.055));
  };
  const labs = colours.map(labOf).sort((a, b) => a[0] - b[0]),
    shades = new Float32Array(3 * (SHADES + 1));
  for (let i = 0; i <= SHADES; i++) {
    const at = (i / SHADES) * (labs.length - 1),
      k = Math.min(labs.length - 2, Math.floor(at));
    shades.set(rgbOfLab(labs[k].map((v, c) => mix(v, labs[k + 1][c], at - k))), 3 * i);
  }
  const shadeAt = (t) => 3 * Math.round(clamp(t) * SHADES); // (its place in shades, t from dark, 0, to light, 1)

  // the picture painted: several samples a pixel each way where it has edges, its places wrapping round both ways
  const FIELDS = {
      silk: {
        cells: 2,
        emboss: 0.9,
        cycles: 2,
        value(noise, x, y) {
          const a = octaves(noise, x, y, 2),
            b = octaves(noise, x + 11.3, y + 5.7, 2),
            c = octaves(noise, x + 1.3 * a, y + 1.3 * b, 3),
            d = octaves(noise, x + b + 4, y + c + 9, 3);
          return octaves(noise, x + 1.1 * c, y + 1.1 * d, 4);
        },
      }, // (folds: noise bent by noise bent by noise)
      gradient: { cells: 10, emboss: 0.3, cycles: 1, value: (noise, x, y) => octaves(noise, x, y, 3) },
      warped: { cells: 6, emboss: 0.4, cycles: 3, value: (noise, x, y) => noise(x + 9, y + 2.5 * noise(x, y, 1), 1) },
    }, // (cells: the noise's across the tile; cycles: times back and forth through the colours)
    samples = FIELDS[texture] ? 1 : 2,
    W = samples * width,
    H = samples * height,
    cell = W / 10, // (a thing's usual size)
    data = new Float32Array(3 * W * H),
    placeOf = (x, y) => mod(y, H) * W + mod(x, W);

  /* ---- Smooth fields -------------------------------------------------------------------------- */
  // gradient noise, about −1 to 1, repeating every nx by ny of its cells (as many times more, f times finer)
  function noiseOf(nx, ny) {
    const drawn = drawnFrom(seed + 1),
      table = new Uint16Array(1024),
      ways = Array.from({ length: 512 }, () => drawn(2 * Math.PI)),
      gx = Float32Array.from(ways, (a) => 1.5 * Math.cos(a)),
      gy = Float32Array.from(ways, (a) => 1.5 * Math.sin(a));
    for (let i = 0; i < 512; i++) table[i] = i;
    for (let i = 511; i > 0; i--) {
      const j = Math.floor(drawn(i + 1));
      [table[i], table[j]] = [table[j], table[i]];
    }
    for (let i = 0; i < 512; i++) table[i + 512] = table[i];
    const ease = (t) => t * t * t * (t * (t * 6 - 15) + 10);
    return (x, y, f) => {
      const xi = Math.floor(x),
        yi = Math.floor(y),
        fx = x - xi,
        fy = y - yi,
        [x0, x1] = [mod(xi, nx * f), mod(xi + 1, nx * f)],
        [y0, y1] = [table[mod(yi, ny * f) & 511], table[mod(yi + 1, ny * f) & 511]],
        at = (a, b, dx, dy) => {
          const k = table[(a + b) & 1023];
          return gx[k] * dx + gy[k] * dy;
        },
        u = ease(fx);
      return mix(
        mix(at(x0, y0, fx, fy), at(x1, y0, fx - 1, fy), u),
        mix(at(x0, y1, fx, fy - 1), at(x1, y1, fx - 1, fy - 1), u),
        ease(fy),
      );
    };
  }
  // so many octaves of it, each twice as fine and half as strong
  function octaves(noise, x, y, count) {
    let sum = 0;
    for (let i = 0; i < count; i++) sum += (0.6 / 2 ** i) * noise(x * 2 ** i + 7 * i, y * 2 ** i + 3 * i, 2 ** i);
    return sum;
  }
  // values replaced by their rank, 0 to 1: every colour an equal area
  function equalize(field) {
    const bins = new Uint32Array(4097);
    let lo = Infinity,
      hi = -Infinity;
    for (const v of field) {
      lo = Math.min(lo, v);
      hi = Math.max(hi, v);
    }
    const scale = 4095 / (hi - lo || 1);
    for (const v of field) bins[Math.floor((v - lo) * scale) + 1]++;
    for (let i = 1; i < bins.length; i++) bins[i] += bins[i - 1];
    return field.map((v) => {
      const at = (v - lo) * scale,
        k = Math.floor(at);
      return mix(bins[k], bins[k + 1], at - k) / field.length;
    });
  }
  function paintField({ cells, emboss, cycles, value }) {
    const unit = W / cells,
      noise = noiseOf(cells, Math.round(H / unit)),
      field = equalize(
        Float32Array.from({ length: W * H }, (_, p) =>
          value(noise, ((p % W) + 0.5) / unit, (Math.floor(p / W) + 0.5) / unit),
        ),
      );
    for (let y = 0; y < H; y++)
      for (let x = 0; x < W; x++) {
        const p = placeOf(x, y),
          v = field[p],
          slope = (field[placeOf(x + 1, y)] - v) * 0.6 + (field[placeOf(x, y + 1)] - v) * 0.8,
          gain = 1 + clamp(slope * emboss * cell, -0.5, 0.6),
          i = shadeAt(1 - Math.abs(mod(v * cycles, 2) - 1));
        for (let c = 0; c < 3; c++) data[3 * p + c] = shades[i + c] * gain;
      }
  }

  /* ---- Things laid over one another ----------------------------------------------------------- */
  // each: its [height, tone] at a point of the square from −1 to 1, null outside it (size: its share more of the usual one;
  // spins: laid any way round, else nearly upright)
  const THINGS = {
    subject: {
      size: 1.25,
      at: (x, y) => {
        const { heights, side } = figure,
          h = heights[Math.floor(((y + 1) * side) / 2) * side + Math.floor(((x + 1) * side) / 2)];
        return h ? [0.9 * h, 0.18 * (h - 0.5)] : null;
      },
    }, // (the figure shown)
    leaves: {
      size: 1,
      spins: true,
      at: (x, y) => {
        const v = Math.abs(y) / (0.46 * (1 - x * x) * (1 - 0.35 * x));
        if (!(v < 1) || Math.abs(x) > 1) return null;
        const rib = Math.exp(-((y * 22) ** 2)),
          veins = Math.abs(mod(x * 5 - Math.abs(y) * 5, 1) - 0.5) * 2;
        return [0.42 * Math.sqrt(1 - v * v * 0.9) - 0.1 * rib + 0.05 * veins, 0.14 * rib - 0.1 * v];
      },
    },
    blossoms: {
      size: 1,
      spins: true,
      at: (x, y) => {
        const r = length(x, y);
        if (r < 0.24) return [0.45 + 0.4 * Math.sqrt(1 - (r / 0.24) ** 2), 0.5];
        const petal = Math.abs(Math.cos(Math.atan2(y, x) * 2.5)),
          v = r / (0.5 + 0.5 * Math.sqrt(petal));
        return v > 1
          ? null
          : [0.5 * Math.sqrt(1 - v ** 4) * (0.35 + 0.65 * petal) + 0.2 * v, 0.16 * v - 0.2 * (1 - petal)];
      },
    },
    gems: {
      size: 1,
      spins: true,
      at: (x, y) => {
        const r2 = x * x + y * y;
        return r2 >= 1 ? null : [0.95 * Math.sqrt(1 - r2), -0.12 * r2];
      },
    },
    fish: {
      size: 1.2,
      at: (x, y) => {
        // (to the left, a forked tail, a fin on its back, a stripe or two)
        const bend = y - 0.06 * Math.sin(x * 3),
          t = (x + 0.95) / 1.35,
          half = t > 0 && t < 1 ? 0.4 * Math.sin(Math.PI * t ** 0.75) ** 0.8 + 0.05 * t : 0,
          eye = length(x + 0.62, y + 0.1);
        if (eye < 0.085) return [0.42, eye < 0.05 ? -0.9 : 0.6];
        if (half && Math.abs(bend) < half) {
          const v = bend / half,
            gill = Math.exp(-(((x + 0.36 - 0.12 * v * v) * 24) ** 2)),
            stripe = smooth(0.35, 0.65, 0.5 + 0.5 * Math.sin(x * 11 + 1.2));
          return [0.42 * Math.sqrt(1 - v * v * 0.92) - 0.05 * gill, 0.2 * v + (x > -0.3 ? 0.2 * stripe : 0)];
        }
        const along = (x - 0.3) / 0.62,
          flare = 0.08 + 0.42 * along;
        if (along > 0 && along < 0.72 + (0.28 * Math.abs(bend)) / flare && Math.abs(bend) < flare)
          return [0.14 + 0.04 * Math.cos((bend * 40) / (0.4 + along)), -0.16];
        const top = -0.52 + 0.55 * (x + 0.05) ** 2;
        return x > -0.35 && x < 0.32 && bend < 0 && bend > top ? [0.16 + 0.03 * Math.cos(x * 60), -0.2] : null;
      },
    },
    stars: {
      size: 1,
      spins: true,
      at: (x, y) => {
        const a = mod(Math.atan2(x, y) + Math.PI / 5, Math.PI * 0.4) - Math.PI / 5,
          v = (length(x, y) * (Math.cos(a) * 0.42 + Math.abs(Math.sin(a)) * 0.94)) / 0.42;
        return v >= 1 ? null : [0.55 * (1 - v), 0.1 * (1 - v)];
      },
    },
    hearts: {
      size: 1.2,
      at: (x0, y0) => {
        const x = 1.2 * x0,
          y = 0.12 - 1.2 * y0,
          f = (x * x + y * y - 1) ** 3 - x * x * y * y * y * 1.35;
        return f >= 0 ? null : [0.5 * Math.sqrt(1 - Math.exp(f * 5)), 0.1 * y];
      },
    },
    snowflakes: {
      size: 1.2,
      spins: true,
      at: (x, y) => {
        // (a frosted disc, a crystal of six arms raised on it, their branches at 60°)
        const r = length(x, y);
        if (r >= 1) return null;
        const a = mod(Math.atan2(y, x) + Math.PI / 6, Math.PI / 3) - Math.PI / 6,
          along = r * Math.cos(a),
          off = Math.abs(r * Math.sin(a));
        let d = along < 0.86 ? off - 0.055 : 1;
        for (const at of [0.34, 0.6]) {
          const p = (along - at) * 0.5 + off * 0.866;
          if (p > 0 && p < 0.27) d = Math.min(d, Math.abs((along - at) * 0.866 - off * 0.5) - 0.045);
        }
        const flake = 1 - smooth(-0.02, 0.03, d);
        return [0.35 * Math.sqrt(1 - r * r) + 0.12 * flake, -0.22 + 0.75 * flake];
      },
    },
  };
  // laid from the front to the back, each lit and casting its shadow on those behind
  function paintThings({ size, spins, at }) {
    const count = W * H,
      base = cell * 1.7 * size,
      filled = new Uint8Array(count),
      shadow = new Float32Array(count).fill(1),
      BAKED = 512,
      baked = new Float32Array(4 * BAKED * BAKED); // (its height, −1 outside, its tone and its slopes, point by point)
    for (let j = 0, q = 0; j < BAKED; j++)
      for (let i = 0; i < BAKED; i++, q += 4) {
        const e = 0.7 / base,
          x = ((i + 0.5) * 2) / BAKED - 1,
          y = ((j + 0.5) * 2) / BAKED - 1,
          hit = at(x, y);
        if (!hit) {
          baked[q] = -1;
          continue;
        }
        const slopeTo = (other) => ((other ? other[0] : -0.25) - hit[0]) / e;
        baked[q] = hit[0];
        baked[q + 1] = hit[1];
        baked[q + 2] = slopeTo(x + e < 1 ? at(x + e, y) : null);
        baked[q + 3] = slopeTo(y + e < 1 ? at(x, y + e) : null);
      }
    const bakedAt = (x, y) => {
      if (Math.abs(x) >= 1 || Math.abs(y) >= 1) return -1;
      const q = 4 * (Math.floor(((y + 1) * BAKED) / 2) * BAKED + Math.floor(((x + 1) * BAKED) / 2));
      return baked[q] < 0 ? -1 : q;
    };
    let empty = count,
      tone = random();
    const lay = (cx, cy, radius, shade) => {
      const angle = spins ? random(2 * Math.PI) : random(0.5, -0.5),
        cos = Math.cos(angle),
        sin = Math.sin(angle),
        reach = radius * 1.42,
        turned = (x, y) => bakedAt(x * cos + y * sin, y * cos - x * sin);
      tone = (tone + random(0.62, 0.24)) % 1; // (two after each other never of one colour)
      for (let y = Math.floor(cy - reach); y <= cy + reach * 1.15; y++)
        for (let x = Math.floor(cx - reach); x <= cx + reach * 1.1; x++) {
          const p = placeOf(x, y);
          if (filled[p]) continue;
          const dx = (x + 0.5 - cx) / radius,
            dy = (y + 0.5 - cy) / radius,
            q = turned(dx, dy);
          if (q < 0) {
            for (const far of [0.16, 0.08]) if (turned(dx - far * 0.7, dy - far) >= 0) shadow[p] *= 0.8; // (down, to the right)
            continue;
          }
          filled[p] = 1;
          empty--;
          const gx = baked[q + 2] * cos - baked[q + 3] * sin,
            gy = baked[q + 2] * sin + baked[q + 3] * cos,
            inv = 1 / Math.sqrt(1 + gx * gx + gy * gy),
            lit = Math.max(0, (0.5 * gx + 0.62 * gy + 0.6) * inv),
            gloss = Math.max(0, (0.32 * gx + 0.4 * gy + 0.86) * inv) ** 24 * 0.4,
            i = shadeAt(0.16 + 0.72 * tone + baked[q + 1]),
            dim = Math.max(0.35, shadow[p]);
          for (let c = 0; c < 3; c++) data[3 * p + c] = (shades[i + c] * shade * (0.42 + 0.85 * lit) + gloss) * dim;
        }
    };
    // the front ones, each on the least covered of 24 spots
    const covered = (cx, cy, radius) => {
      let sum = 0;
      for (let j = -2; j <= 2; j++)
        for (let i = -2; i <= 2; i++)
          sum += filled[placeOf(Math.floor(cx + i * radius * 0.42), Math.floor(cy + j * radius * 0.42))];
      return sum / 25;
    };
    const front = (1.1 * count) / (base * base);
    for (let n = 0; n < front; n++) {
      const radius = base * random(1.15, 0.65),
        spots = Array.from({ length: 24 }, () => {
          const [x, y] = [random(W), random(H)];
          return [covered(x, y, radius), x, y];
        }),
        [cover, x, y] = spots.reduce((a, b) => (b[0] < a[0] ? b : a));
      if (cover < 0.8) lay(x, y, radius, 1.06 - (0.12 * n) / front);
    }
    // those behind, each about a place still bare, till none is
    const order = shuffled(count);
    for (let pass = 0; pass < 4 && empty; pass++)
      for (const p of order) {
        if (filled[p]) continue;
        const radius = base * random(1.3, 0.8);
        lay((p % W) + random(0.6, -0.6) * radius, Math.floor(p / W) + random(0.6, -0.6) * radius, radius, 0.8);
      }
  }

  /* ---- Mosaic, squares and dots ----------------------------------------------------------------- */
  // cells round points never too near each other, shaded, dark lead between them
  function paintMosaic() {
    const count = W * H,
      nearest = new Float32Array(count).fill(1e9),
      second = new Float32Array(count).fill(1e9),
      to = new Float32Array(4 * count), // (the way to its point, then to the next nearest)
      owner = new Int32Array(count).fill(-1),
      points = [],
      reach = cell * 2.1;
    for (const p of shuffled(count)) {
      if (nearest[p] < 0.6) continue;
      const point = points.push([random(), random(2 * Math.PI)]) - 1,
        cx = (p % W) + 0.5,
        cy = Math.floor(p / W) + 0.5;
      for (let y = Math.ceil(cy - reach); y <= cy + reach; y++)
        for (let x = Math.ceil(cx - reach); x <= cx + reach; x++) {
          const s = placeOf(x, y),
            dx = (cx - x - 0.5) / cell,
            dy = (cy - y - 0.5) / cell,
            d = dx * dx + dy * dy;
          if (d < nearest[s]) {
            second[s] = nearest[s];
            to[4 * s + 2] = to[4 * s];
            to[4 * s + 3] = to[4 * s + 1];
            nearest[s] = d;
            to[4 * s] = dx;
            to[4 * s + 1] = dy;
            owner[s] = point;
          } else if (d < second[s]) {
            second[s] = d;
            to[4 * s + 2] = dx;
            to[4 * s + 3] = dy;
          }
        }
    }
    for (let s = 0; s < count; s++) {
      const [tone, way] = points[owner[s]],
        [vx, vy] = [to[4 * s], to[4 * s + 1]],
        [ex, ey] = [to[4 * s + 2] - vx, to[4 * s + 3] - vy],
        long = length(ex, ey) || 1,
        edge = (second[s] - nearest[s]) / (2 * long), // (how far their shared edge is)
        lit = 1 - ((1 - smooth(0.04, 0.3, edge)) * 0.55 * (ex * 0.6 + ey * 0.8)) / long,
        sheen = 0.12 * Math.sin((vx * Math.cos(way) + vy * Math.sin(way)) * 7),
        gain = (0.92 * lit + sheen) * mix(0.12, 1, smooth(0.02, 0.09, edge)),
        i = shadeAt(0.12 + 0.88 * tone);
      for (let c = 0; c < 3; c++) data[3 * s + c] = shades[i + c] * gain;
    }
  }
  // a grid of nx squares across the tile, each its colour (its place, of a square of its own drawn number and its 8 neighbours')
  function paintSquares(nx, colourOf) {
    const ny = Math.round((nx * H) / W),
      drawn = Float32Array.from({ length: nx * ny }, () => random()),
      round = (x, y) => {
        let sum = 0;
        for (let j = -1; j <= 1; j++) for (let i = -1; i <= 1; i++) sum += drawn[mod(y + j, ny) * nx + mod(x + i, nx)];
        return sum / 9;
      },
      colours = colourOf(
        drawn,
        drawn.map((_, k) => round(k % nx, Math.floor(k / nx))),
      );
    for (let y = 0, p = 0; y < H; y++)
      for (let x = 0; x < W; x++, p++)
        data.set(colours[Math.floor((y * ny) / H) * nx + Math.floor((x * nx) / W)], 3 * p);
  }
  const shadesOf = (values) => Array.from(values, (v) => shades.slice(shadeAt(v), shadeAt(v) + 3));

  if (FIELDS[texture]) paintField(FIELDS[texture]);
  else if (THINGS[texture]) paintThings(THINGS[texture]);
  else if (texture === 'mosaic') paintMosaic();
  else if (texture === 'dots')
    paintSquares(30, (drawn, round) => Array.from(drawn, (v, k) => (v - round[k] > 0.08 ? [1, 1, 1] : [0, 0, 0])));
  else if (texture === 'snow')
    paintSquares(70, (drawn) => shadesOf(drawn)); // (its colours, each picture's places drawn from them: see stereogramF)
  else paintSquares(10, (drawn, round) => shadesOf(equalize(drawn.map((v, k) => 0.35 * v + round[k])))); // (Pixelated Noise: neighbours near alike)

  // its pixels, their samples' mean; a fine grain, so that the eyes have something to hold everywhere
  const grain = ['dots', 'snow'].includes(texture) ? 0 : 0.15,
    gx = Math.round(width / 1.6),
    gy = Math.round(height / 1.6),
    white = Float32Array.from({ length: gx * gy }, () => random()),
    pixels = new Uint8ClampedArray(4 * width * height);
  for (let y = 0; y < height; y++)
    for (let x = 0; x < width; x++) {
      const i = Math.floor((x * gx) / width),
        j = Math.floor((y * gy) / height),
        near = (a, b) => white[mod(j + b, gy) * gx + mod(i + a, gx)],
        g = grain * (near(0, 0) - (near(-1, 0) + near(1, 0) + near(0, -1) + near(0, 1)) / 4);
      for (let c = 0; c < 3; c++) {
        let sum = 0;
        for (let v = 0; v < samples; v++)
          for (let u = 0; u < samples; u++) sum += data[3 * ((y * samples + v) * W + x * samples + u) + c];
        pixels[4 * (y * width + x) + c] = 255 * ((sum / samples ** 2) * (1 + g) + 0.12 * g);
      }
      pixels[4 * (y * width + x) + 3] = 255;
    }
  return pixels;
}
