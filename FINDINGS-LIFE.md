# Findings: Life

The Game of Life and its cousins on Tessera's grids: the rules searched on each tiling, the patterns found for Draw and
the Patterns zone (spaceships, guns, puffers, methuselahs, oscillators…), long deaths, battles, densities; each with how
it was found, opening the live page. The walks' findings are in [FINDINGS-WALK.md](FINDINGS-WALK.md); the Life patterns
checked but not taken in, in [life-patterns-spare.js](life-patterns-spare.js).

- [🧬 Life on Cairo pentagons: rules with dying states](#-life-on-cairo-pentagons-rules-with-dying-states)
- [🎨 Draw's patterns for the rules of each grid](#-draws-patterns-for-the-rules-of-each-grid)
- [⏳ Long deaths in a box](#-long-deaths-in-a-box)
- [🧭 A glider along the edge of the Möbius strip](#-a-glider-along-the-edge-of-the-möbius-strip)
- [🐝 Hexagonal rules that behave like Life](#-hexagonal-rules-that-behave-like-life)
- [🪁 Life on kites: a search with dying states](#-life-on-kites-a-search-with-dying-states)
- [🎩 Life on hats: the tile that never repeats](#-life-on-hats-the-tile-that-never-repeats)
- [🔭 More patterns for the first rules of each grid](#-more-patterns-for-the-first-rules-of-each-grid)
- [⏱ Methuselahs measured again, as Life counts them](#-methuselahs-measured-again-as-life-counts-them)
- [🧩 Nine more tilings: rules and patterns](#-nine-more-tilings-rules-and-patterns)
- [🌙 A night's search: methuselahs, a ship, tori, battles](#-a-nights-search-methuselahs-a-ship-tori-battles)
- [⬟ The 15th pentagon](#-the-15th-pentagon)
- [🎲 Densities: how full a start should be](#-densities-how-full-a-start-should-be)
- [🕯 Faders: 25 states](#-faders-25-states)
- [☄ Trails: rules with many states on the tilings](#-trails-rules-with-many-states-on-the-tilings)
- [⚔ Battles in a hexagon](#-battles-in-a-hexagon)
- [🌗 The grids that never repeat, searched again in a circle (night of 2026-10-21)](#-the-grids-that-never-repeat-searched-again-in-a-circle-night-of-2026-10-21)
- [⚔ Battles on the natural rhombi, by climbing (night of 2026-10-21)](#-battles-on-the-natural-rhombi-by-climbing-night-of-2026-10-21)
- [◺ The pinwheel (Conway and Radin, 1994)](#-the-pinwheel-conway-and-radin-1994)
- [⚔ Long-lasting war B346/S01458, measured on every grid](#-long-lasting-war-b346s01458-measured-on-every-grid)
- [❄ Rhombs 12: de Bruijn's twelvefold](#-rhombs-12-de-bruijns-twelvefold)
- [✽ The flowers' letters: by a side or by a corner only](#-the-flowers-letters-by-a-side-or-by-a-corner-only)
- [⟐ Stellated blocks: lattice gases (Tim Tyler's cell-auto.com)](#-stellated-blocks-lattice-gases-tim-tylers-cell-autocom)
- [❊ Mirror 7: the mirrored 7-fold rosette](#-mirror-7-the-mirrored-7-fold-rosette)
- [✱ Mirror 8: the mirrored 8-fold rosette](#-mirror-8-the-mirrored-8-fold-rosette)
- [✩ Mirror 5: the mirrored 5-fold rosette](#-mirror-5-the-mirrored-5-fold-rosette)
- [✫ Mirror 6: the mirrored 6-fold rosette](#-mirror-6-the-mirrored-6-fold-rosette)
- [✭ Mirror 9: the mirrored 9-fold rosette](#-mirror-9-the-mirrored-9-fold-rosette)
- [✮ Mirror 10: the mirrored 10-fold rosette](#-mirror-10-the-mirrored-10-fold-rosette)
- [✰ Mirror 11: the mirrored 11-fold rosette](#-mirror-11-the-mirrored-11-fold-rosette)
- [⊛ Mirror 12: the mirrored 12-fold rosette](#-mirror-12-the-mirrored-12-fold-rosette)
- [❍ Twisted: the Trihex twisted](#-twisted-the-trihex-twisted)
- [⎔ Hexa 4 to 12: Sugimoto's rosettes of equilateral hexagons](#-hexa-4-to-12-sugimotos-rosettes-of-equilateral-hexagons)
- [⁕ Five more circles: Flower 11 and 12, Mirror 3 and 4, Ring 11 (2026-11-03)](#-five-more-circles-flower-11-and-12-mirror-3-and-4-ring-11-2026-11-03)
- [🔍 Patterns for the tilings' rules that had none (2026-11-04)](#-patterns-for-the-tilings-rules-that-had-none-2026-11-04)
- [🎯 Patterns at the middle of the new rosettes (2026-11-03)](#-patterns-at-the-middle-of-the-new-rosettes-2026-11-03)
- [▣ Ising (Q2R) and Square-4, on squares (Tim Tyler's cell-auto.com)](#-ising-q2r-and-square-4-on-squares-tim-tylers-cell-autocom)
- [▣ Menger's sponge (3D)](#-mengers-sponge-3d)
- [✽ The flowers and the rings, built without a search](#-the-flowers-and-the-rings-built-without-a-search)
- [❅ Rhombs 14: de Bruijn's fourteenfold](#-rhombs-14-de-bruijns-fourteenfold)
- [✴ Ring 10](#-ring-10)
- [◺ ✽ ❇ Patterns at the middle of the grids that never repeat (night of 2026-10-22)](#---patterns-at-the-middle-of-the-grids-that-never-repeat-night-of-2026-10-22)
- [▣ A cube's frame (3D)](#-a-cubes-frame-3d)
- [✼ ✥ Flowers 9 and 10](#--flowers-9-and-10)
- [⚔ Turnarounds on the other grids (2026-10-24)](#-turnarounds-on-the-other-grids-2026-10-24)
- [⚡ Waking a frozen zone up, on the other grids (2026-10-24)](#-waking-a-frozen-zone-up-on-the-other-grids-2026-10-24)
- [✜ ✬ ✪ ✯ The four 2-uniform tilings (night of 2026-11-01)](#----the-four-2-uniform-tilings-night-of-2026-11-01)
- [◆ ▦ The rules that had no pattern (2026-11-04)](#--the-rules-that-had-no-pattern-2026-11-04)
- [✍ Drawn starts](#-drawn-starts)

<p align="center"><br><br>* * *<br>&nbsp;</p>

## 🧬 Life on Cairo pentagons: rules with dying states

Each pentagon of the Cairo tiling touches 7 others (5 by an edge, 2 by a corner). All the rules B ⊂ {2…7}, S ⊂ {0…6} with 2 to 6 states (40,320 rules) were run on soups 30 % alive (a torus of 32 × 32 squares, 2,048 pentagons, up to 2,000 generations); then the 1,493 that stay lively, or settle late, were given 300 small random starts each (the cells within 2 steps of one) on a 64 torus, looking for spaceships (the same cells again, moved by a whole tile of the tiling) and oscillators. **1,021 of them have spaceships**, most of period 2, as Brian's Brain does on squares.

The best, checked in the app (soups at 30 %, seed 7):

| Rule | States | Soup 64 | Soup 128 | Smallest ship | Try it |
|---|--:|---|---|---|---|
| **B24/S346/C4** | 4 | never settles (8,000+), ~6 % alive | never settles, ~7 % alive | 9 cells, period 2, diagonal | [soup](https://vincentbounce.github.io/Tessera/#mode=life&shape=cairo&playRule=B24/S346/C4&gridSize=64&popStart=random&popDraw=30.7) · [ship](https://vincentbounce.github.io/Tessera/#mode=life&shape=cairo&playRule=B24/S346/C4&gridSize=32&popStart=draw&popCells=32,16:6.$2.AB.A$C.BCAB$2.C!) |
| **B23/S6/C3** | 3 | gen 1,974, period-6 loop | gen 2,934, period-18 loop | 6 cells, period 2 | [soup](https://vincentbounce.github.io/Tessera/#mode=life&shape=cairo&playRule=B23/S6/C3&gridSize=64&popStart=random&popDraw=30.7) · [ship](https://vincentbounce.github.io/Tessera/#mode=life&shape=cairo&playRule=B23/S6/C3&gridSize=32&popStart=draw&popCells=32,16:3.B$A.BA.B$2.A!) |
| **B2347/S35/C3** | 3 | gen 5,592, period-3 loop | gen 3,376, period-90 loop | 8 cells, period 2 | [soup](https://vincentbounce.github.io/Tessera/#mode=life&shape=cairo&playRule=B2347/S35/C3&gridSize=64&popStart=random&popDraw=30.7) · [ship](https://vincentbounce.github.io/Tessera/#mode=life&shape=cairo&playRule=B2347/S35/C3&gridSize=32&popStart=draw&popCells=32,16:8.$2.2A.B.A$A.2B2.B!) |
| **B245/S045/C4** | 4 | settles fast | settles fast | **5 cells**, period 4: the smallest found | [ship](https://vincentbounce.github.io/Tessera/#mode=life&shape=cairo&playRule=B245/S045/C4&gridSize=32&popStart=draw&popCells=32,16:2.AB.B$A2.B!) |
| **B2/S345/C4** (Star Wars) | 4 | gen 462 | | 9 cells, period 2; an oscillator of period 40 (46 cells) | [soup](https://vincentbounce.github.io/Tessera/#mode=life&shape=cairo&playRule=B2/S345/C4&gridSize=64&popStart=random&popDraw=30.7) · [ship](https://vincentbounce.github.io/Tessera/#mode=life&shape=cairo&playRule=B2/S345/C4&gridSize=32&popStart=draw&popCells=32,16:3.A$2A2B.C$B.2C!) |
| B34/S23 (the 2-state default) | 2 | gen 283, period-4 loop | gen 334, period-12 loop | none found | [soup](https://vincentbounce.github.io/Tessera/#mode=life&shape=cairo&playRule=B34/S23&gridSize=64&popStart=random&popDraw=30.7) |

A ship's cells are written as the plane's rows (two pentagons a square, `A` alive, `B` `C` dying), drawn at an even square: the tiling repeats every 2 squares, so a pattern fits every other square only.

<p align="center"><br><br>* * *<br>&nbsp;</p>

## 🎨 Draw's patterns for the rules of each grid

For each rule offered (Life's own patterns on squares come from LifeWiki), 3,000 small random starts (the cells within 2 steps of one, half of them alive) on a 64 × 64 torus (triangles 48 × 48): the smallest spaceships of each speed, the oscillators, and the start lasting longest. Each was then checked in the app, on a 64 × 64 grid: a ship comes back moved after its period, an oscillator in place, and a methuselah's lifetime is the app's. In Draw, a rule shows its own patterns; a rule of your own shows all of its grid's.

### Squares

| Rule | Pattern | What it does | Try it |
|---|---|---|---|
| B3678/S34678 | Oscillator | period 16 · 5 cells | [draw](https://vincentbounce.github.io/Tessera/#mode=life&shape=squares&playRule=B3678/S34678&gridSize=64&popStart=draw&popCells=32,32:.A$.A$2A$A!) |
| B3678/S34678 | Methuselah | loops from generation 219 · 14 cells | [draw](https://vincentbounce.github.io/Tessera/#mode=life&shape=squares&playRule=B3678/S34678&gridSize=64&popStart=draw&popCells=32,32:2.A$2A2.A$2A2.A$A.2A$2A.2A!) |
| B36/S23 | Glider | flies, period 4 · 5 cells | [draw](https://vincentbounce.github.io/Tessera/#mode=life&shape=squares&playRule=B36/S23&gridSize=64&popStart=draw&popCells=32,32:A$A.A$2A!) |
| B36/S23 | Oscillator | period 10 · 12 cells | [draw](https://vincentbounce.github.io/Tessera/#mode=life&shape=squares&playRule=B36/S23&gridSize=64&popStart=draw&popCells=32,32:5.A2.A$2A2.A3.A$2A2.2A.2A!) |
| B36/S23 | Methuselah | loops from generation 2,652 · 12 cells | [draw](https://vincentbounce.github.io/Tessera/#mode=life&shape=squares&playRule=B36/S23&gridSize=64&popStart=draw&popCells=32,32:A.2A$3.2A$2A$3.2A$3A!) |
| B2/S/C3 | Glider | flies, period 1 · 4 cells | [draw](https://vincentbounce.github.io/Tessera/#mode=life&shape=squares&playRule=B2/S/C3&gridSize=64&popStart=draw&popCells=32,32:2A$2B!) |
| B2/S/C3 | Spaceship | flies, period 4 · 6 cells | [draw](https://vincentbounce.github.io/Tessera/#mode=life&shape=squares&playRule=B2/S/C3&gridSize=64&popStart=draw&popCells=32,32:.A$BAB$3.A$2.B!) |
| B2/S/C3 | Methuselah | loops from generation 2,595 · 12 cells | [draw](https://vincentbounce.github.io/Tessera/#mode=life&shape=squares&playRule=B2/S/C3&gridSize=64&popStart=draw&popCells=32,32:3.2A$A$.4A$4.A$3A.A!) |
| B2/S345/C4 | Glider | flies, period 1 · 6 cells | [draw](https://vincentbounce.github.io/Tessera/#mode=life&shape=squares&playRule=B2/S345/C4&gridSize=64&popStart=draw&popCells=32,32:CBA$CBA!) |
| B2/S345/C4 | Methuselah | loops from generation 3,739 · 12 cells | [draw](https://vincentbounce.github.io/Tessera/#mode=life&shape=squares&playRule=B2/S345/C4&gridSize=64&popStart=draw&popCells=32,32:3A$.3A$3.A$3A$2A!) |
| B3/S12345 | Methuselah | settles at generation 430 · 10 cells | [draw](https://vincentbounce.github.io/Tessera/#mode=life&shape=squares&playRule=B3/S12345&gridSize=64&popStart=draw&popCells=32,32:A3.A$2.A$2A$5A!) |
| B2/S | Glider | flies, period 1 · 4 cells | [draw](https://vincentbounce.github.io/Tessera/#mode=life&shape=squares&playRule=B2/S&gridSize=64&popStart=draw&popCells=32,32:A$.A$.A$A!) |

### Hexagons

Their links on the app's rectangle of hexagons (side 64: 34 rows of 118, since v0.1.1400; the 64 × 64 rhombus they were found on is gone): the same oscillators and ships, the methuselahs' lifetimes its own.

| Rule | Pattern | What it does | Try it |
|---|---|---|---|
| B34/S123/C3 | Oscillator | period 8 · 6 cells | [draw](https://vincentbounce.github.io/Tessera/#mode=life&shape=hex&playRule=B34/S123/C3&gridSize=64&popStart=draw&popCells=56,16:3.A$2A.A$A2.A!) |
| B2/S34 | Oscillator | period 48 · 6 cells | [draw](https://vincentbounce.github.io/Tessera/#mode=life&shape=hex&playRule=B2/S34&gridSize=64&popStart=draw&popCells=58,16:A$2A.A$.A.A!) |
| B2/S34 | Methuselah | loops from generation 254 · 10 cells | [draw](https://vincentbounce.github.io/Tessera/#mode=life&shape=hex&playRule=B2/S34&gridSize=64&popStart=draw&popCells=54,16:4.A2.A$.A.3A.A$A.A.A!) |
| B24/S35 | Oscillator | period 6 · 4 cells | [draw](https://vincentbounce.github.io/Tessera/#mode=life&shape=hex&playRule=B24/S35&gridSize=64&popStart=draw&popCells=56,16:5.A$2.2A$A!) |
| B24/S134/C4 | Glider | flies, period 2 · 16 cells | [draw](https://vincentbounce.github.io/Tessera/#mode=life&shape=hex&playRule=B24/S134/C4&gridSize=64&popStart=draw&popCells=54,16:5.A.C$2ABC.ABC.A.C$A.B2.ABC!) |
| B24/S134/C4 | Methuselah | settles at generation 1,358 · 9 cells | [draw](https://vincentbounce.github.io/Tessera/#mode=life&shape=hex&playRule=B24/S134/C4&gridSize=64&popStart=draw&popCells=54,16:7.A$2A3.3A$A4.2A!) |
| B2o/S2m34 | Glider | flies, period 4 · 6 cells | [draw](https://vincentbounce.github.io/Tessera/#mode=life&shape=hex&playRule=B2o/S2m34&gridSize=64&popStart=draw&popCells=54,16:3.A$A2.A5.A$2.A2.A!) |
| B2o/S2m34 | Spaceship | flies, period 48 · 12 cells | [draw](https://vincentbounce.github.io/Tessera/#mode=life&shape=hex&playRule=B2o/S2m34&gridSize=64&popStart=draw&popCells=54,16:2.2A$5.A.A.A$A.A.4A$2.A!) |
| B2o/S2m34 | Oscillator | period 30 · 14 cells | [draw](https://vincentbounce.github.io/Tessera/#mode=life&shape=hex&playRule=B2o/S2m34&gridSize=64&popStart=draw&popCells=53,16:6.A$A.5A.A.A.A$.A2.A2.A2.A!) |
| B2o/S2m34 | Methuselah | loops from generation 500 · 12 cells | [draw](https://vincentbounce.github.io/Tessera/#mode=life&shape=hex&playRule=B2o/S2m34&gridSize=64&popStart=draw&popCells=54,16:3.A.A$4A2.A2.A$A4.3A!) |
| B2/S24/C3 | Glider | flies, period 6 · 10 cells | [draw](https://vincentbounce.github.io/Tessera/#mode=life&shape=hex&playRule=B2/S24/C3&gridSize=64&popStart=draw&popCells=56,16:B.A2.B$3.2AB$2A.A$A!) |
| B2/S24/C3 | Spaceship | flies, period 6 · 10 cells | [draw](https://vincentbounce.github.io/Tessera/#mode=life&shape=hex&playRule=B2/S24/C3&gridSize=64&popStart=draw&popCells=52,16:3.A.B.A$B5.BA$6.A.2A.A!) |
| B2/S24/C3 | Oscillator | period 9 · 15 cells | [draw](https://vincentbounce.github.io/Tessera/#mode=life&shape=hex&playRule=B2/S24/C3&gridSize=64&popStart=draw&popCells=54,16:.A.B.A$BA2.B.2A$B.3A2.B$2.B.A!) |
| B2/S24/C3 | Methuselah | loops from generation 1,089 · 9 cells | [draw](https://vincentbounce.github.io/Tessera/#mode=life&shape=hex&playRule=B2/S24/C3&gridSize=64&popStart=draw&popCells=54,16:7.A$.A.A2.A2.A$A.A.A.A!) |
| B234/S1234 | Methuselah | loops from generation 852 · 12 cells | [draw](https://vincentbounce.github.io/Tessera/#mode=life&shape=hex&playRule=B234/S1234&gridSize=64&popStart=draw&popCells=54,16:3.A.A$3A2.A.A.A$2.3A2.A!) |
| B234/S234 | Methuselah | loops from generation 823 · 8 cells | [draw](https://vincentbounce.github.io/Tessera/#mode=life&shape=hex&playRule=B234/S234&gridSize=64&popStart=draw&popCells=54,16:3.A3.A$A5.A2.A$A.A4.A!) |

### Triangles

Their links on the app's rectangle of triangles (side 64: 24 rows of 168, since v0.1.1400), as the hexagons'.

| Rule | Pattern | What it does | Try it |
|---|---|---|---|
| B3/S23 | Oscillator | period 8 · 4 cells | [draw](https://vincentbounce.github.io/Tessera/#mode=life&shape=triangles&playRule=B3/S23&gridSize=64&popStart=draw&popCells=80,12:A3.2A3.A!) |
| B3/S23 | Methuselah | loops from generation 1,142 · 19 cells | [draw](https://vincentbounce.github.io/Tessera/#mode=life&shape=triangles&playRule=B3/S23&gridSize=64&popStart=draw&popCells=76,11:3.2A6.4A3.A$A3.2A2.A.3A2.3A$9.A3.A!) |
| B34/S2/C4 | Methuselah | settles at generation 1,346 · 20 cells | [draw](https://vincentbounce.github.io/Tessera/#mode=life&shape=triangles&playRule=B34/S2/C4&gridSize=64&popStart=draw&popCells=79,11:A.4A4.A.A2.2A$.A.3A.A.2A4.A$5.A3.2A!) |
| B45/S345/C4 | Oscillator | period 4 · 10 cells | [draw](https://vincentbounce.github.io/Tessera/#mode=life&shape=triangles&playRule=B45/S345/C4&gridSize=64&popStart=draw&popCells=85,11:.C.2A3.2A$3A2.A2.C!) |
| B45/S345/C4 | Methuselah | loops from generation 1,331 · 17 cells | [draw](https://vincentbounce.github.io/Tessera/#mode=life&shape=triangles&playRule=B45/S345/C4&gridSize=64&popStart=draw&popCells=80,11:A.3A4.3A.A.A$A.A.2A4.A2.2A$5.A!) |

### Cairo pentagons

| Rule | Pattern | What it does | Try it |
|---|---|---|---|
| B34/S23 | Oscillator | period 6 · 7 cells | [draw](https://vincentbounce.github.io/Tessera/#mode=life&shape=cairo&playRule=B34/S23&gridSize=64&popStart=draw&popCells=64,32:3.A.A$A2.2A$3.A.A!) |
| B23/S6/C3 | Glider | flies, period 2 · 6 cells | [draw](https://vincentbounce.github.io/Tessera/#mode=life&shape=cairo&playRule=B23/S6/C3&gridSize=64&popStart=draw&popCells=64,32:$3.A$B.AB.A$2.B!) |
| B23/S6/C3 | Oscillator | period 6 · 25 cells | [draw](https://vincentbounce.github.io/Tessera/#mode=life&shape=cairo&playRule=B23/S6/C3&gridSize=64&popStart=draw&popCells=64,32:A.B2.AB2A$B3.BA.ABA$3.2A2B2.A$B2.A.A3B$2.B3.A!) |
| B23/S6/C3 | Methuselah | loops from generation 2,901 · 13 cells | [draw](https://vincentbounce.github.io/Tessera/#mode=life&shape=cairo&playRule=B23/S6/C3&gridSize=64&popStart=draw&popCells=64,32:5.A.A$3.A2.A2.A$A.3A3.A$2.A2.2A!) |
| B24/S346/C4 | Glider | flies, period 2 · 9 cells | [draw](https://vincentbounce.github.io/Tessera/#mode=life&shape=cairo&playRule=B24/S346/C4&gridSize=64&popStart=draw&popCells=64,32:$3.A$BCAB.A$C.BC!) |
| B24/S346/C4 | Spaceship | flies, period 16 · 28 cells | [draw](https://vincentbounce.github.io/Tessera/#mode=life&shape=cairo&playRule=B24/S346/C4&gridSize=64&popStart=draw&popCells=64,32:3.A3.A$8A.A.A$B.ACBABC2A.C$A2.B2.B2.C$2.C$8.C!) |
| B24/S346/C4 | Methuselah | settles at generation 1,338 · 14 cells | [draw](https://vincentbounce.github.io/Tessera/#mode=life&shape=cairo&playRule=B24/S346/C4&gridSize=64&popStart=draw&popCells=64,32:$3.A.A$2.A.A2.A$.3A2.2A$A.3A!) |
| B2347/S35/C3 | Glider | flies, period 2 · 6 cells | [draw](https://vincentbounce.github.io/Tessera/#mode=life&shape=cairo&playRule=B2347/S35/C3&gridSize=64&popStart=draw&popCells=64,32:AB.A$B.AB!) |
| B2347/S35/C3 | Spaceship | flies, period 4 · 19 cells | [draw](https://vincentbounce.github.io/Tessera/#mode=life&shape=cairo&playRule=B2347/S35/C3&gridSize=64&popStart=draw&popCells=64,32:7.A$2.3A2B2A2.B$A.2B2.B2A2.B$6.B.B2.A!) |
| B2347/S35/C3 | Oscillator | period 3 · 8 cells | [draw](https://vincentbounce.github.io/Tessera/#mode=life&shape=cairo&playRule=B2347/S35/C3&gridSize=64&popStart=draw&popCells=64,32:B.2A$A.BA$B.A!) |
| B2347/S35/C3 | Methuselah | loops from generation 3,997 · 13 cells | [draw](https://vincentbounce.github.io/Tessera/#mode=life&shape=cairo&playRule=B2347/S35/C3&gridSize=64&popStart=draw&popCells=64,32:.3A3.A$.2A2.2A$A.4A!) |

<p align="center"><br><br>* * *<br>&nbsp;</p>

## ⏳ Long deaths in a box

Found with the hunt's *Dies out* goal: a start that stays alive very long on a grid with dead edges (Walls), then dies out to the last cell.

| Grid | Rule | Start | Dies out at | Try it |
|---|---|---|--:|---|
| Cairo pentagons, 48 × 48, walls | Cairo Wars B24/S346/C4 | **7 cells** (5 alive, 2 dying), up to 392 alive | **48,318** | [play](https://vincentbounce.github.io/Tessera/#mode=life&shape=cairo&popNumber=random(99148459)&playRule=B24/S346/C4&gridSize=48&gridWalls=1&popStart=random&popDraw=30.828121311&popFound=s4.1qr-2i-1-0_2-0-0-2k_2) |
| Cairo pentagons, 48 × 48, walls | Cairo Wars B24/S346/C4 | 33 cells (14 alive, 19 dying) | **28,079** | [play](https://vincentbounce.github.io/Tessera/#mode=life&shape=cairo&popNumber=random(99148459)&playRule=B24/S346/C4&gridSize=48&gridWalls=1&popStart=random&popDraw=30.828121311&popFound=s4.1la_2-4_3-1-2e-0-3_3-0-1_3-2e-0-1_3-2_3-0_3-0_3-0-2_3-1_3-28-0-0_2-0_3-1-1_2-0_3-1_2-3_3-29-1-0-2_3-1_3-1_3-57) |

Cairo Wars never settles from a soup on a torus (sparks and gliders forever); in a closed box its activity wanders for tens of thousands of generations (86 to 338 cells alive), then wears itself out. On an infinite plane its gliders would fly away, so this is a methuselah of the box, not of the rule alone.

<p align="center"><br><br>* * *<br>&nbsp;</p>

## 🧭 A glider along the edge of the Möbius strip

On the Möbius strip of Cairo pentagons, Cairo Wars (B24/S346/C4) has a glider that lives only **on the strip's edge**, a fold where each pentagon of the edge meets its own other face ([play](https://vincentbounce.github.io/Tessera/#mode=life&shape=mobiusStrip&tiling=cairo&popNumber=random(582644567)&gridSize=12&playRule=B24/S346/C4&teams=3&popStart=random&popDraw=33.496705661&popFound=s4.7h_2-m_2-1_2-0_2-j_2-0_2-0_2-0_2-0_2-1_2-f_2-0_2-1_2-2_2-2_2-a_2-0_2-0_2-0_2-0_2-0_2-0_2-0_2-1_2-0_2-0_2-1_2-1_2-7_2-0_2-0_2-0_2-0_2-2_2-0_2-0_2-5_2-2_2-0_2-0_2-2_2-0_2-1_2-3_2-0_2-3_2-0_2-0_2-2_2-1_2-1_2-0_2-3_2-1_2-0_2-0_2-0_2-0_2-0_2-1_2-2_2-1_2-1_2-0_2-0_2-2_2-2_2-0_2-1_2-0_2-1_2-0_2-0_2-0_2-2_2-0_2-0_2-0_2-0_2-0_2-2_2-1_2-1_2-0_2-0_2-0_2-2_2-4_2-0_2-0_2-0_2-0_2-0_2-0_2-0_2-0_2-4_2-0_2-1_2-2_2-0_2-2_2-0_2-2_2-2_2-9_2-0_2-0_2-0_2-0_2-2_2-0_2-0_2-0_2-0_2-0_2-c_2-0_2-3_2-0_2-0_2-1_2-h_2-1_2-0_2-0_2-0_2-j_2-0_2-ib-n-m-m-0-1-ix_3-0_3-1_3-g_3-0_3-0_3-0_3-0_3-0_3-0_3-0_3-0_3-e_3-0_3-0_3-0_3-1_3-0_3-1_3-0_3-0_3-0_3-0_3-8_3-0_3-0_3-0_3-0_3-2_3-2_3-0_3-b_3-0_3-0_3-0_3-0_3-0_3-2_3-1_3-0_3-0_3-0_3-1_3-3_3-0_3-1_3-1_3-0_3-1_3-0_3-0_3-2_3-0_3-0_3-0_3-4_3-1_3-5_3-0_3-0_3-0_3-0_3-1_3-0_3-0_3-1_3-0_3-1_3-0_3-0_3-0_3-2_3-1_3-0_3-0_3-1_3-2_3-0_3-0_3-1_3-0_3-0_3-0_3-2_3-0_3-0_3-1_3-1_3-0_3-1_3-0_3-0_3-0_3-0_3-0_3-0_3-1_3-0_3-0_3-0_3-1_3-4_3-0_3-0_3-0_3-3_3-1_3-0_3-1_3-0_3-1_3-0_3-0_3-1_3-1_3-0_3-0_3-0_3-0_3-8_3-0_3-0_3-1_3-0_3-0_3-0_3-3_3-0_3-0_3-b_3-2_3-0_3-1_3-0_3-0_3-i_3-1_3-0_3-1_3-0_3-i_3-0_3-0_3-iz_2-m_2-0_2-m_2-m_2-2_2-iw-0-0-0-i-0-1-0-0-0-0-f-1-1-0-0-1-0-0-9-0-0-0-2-2-0-1-0-1-7-1-0-0-0-2-0-0-1-0-0-0-0-1-0-0-3-0-0-0-0-0-1-0-0-0-0-0-2-0-0-0-2-1-0-0-0-2-0-0-2-1-1-2-0-1-1-0-0-1-1-0-0-0-0-3-0-0-1-2-0-0-1-0-1-0-1-0-0-0-0-0-0-0-0-0-2-2-0-3-0-1-0-0-0-0-0-0-0-1-1-0-0-0-8-0-2-0-0-1-0-0-2-0-a-0-0-0-1-0-0-1-0-g-0-0-0-0-0-0-i-1-ib_3-n_3-0_3-l_3-0_3-o_3): a battle of 3 colours whose red ends as this glider, from generation 171).

- **3 cells on each face** (1 alive, 2 dying), the two faces of the same 3 pentagons, mirror images across the fold: 6 cells in all.
- **Period 3**, moving **2 squares of the Cairo grid** along the edge each period (speed 2/3).
- It runs round the edge, a single closed curve twice the strip's length (2 × 109 = 218), so the whole loops with period **327** = 218 × 3 / 2.

The plane's Cairo Wars glider has 9 cells and period 2; this one exists only because a cell of the edge has its twin on the other face as a neighbour, as a mirror would: it is half of a symmetric glider, flying along the mirror. On a plane or a torus it has no edge to run along.

<p align="center"><br><br>* * *<br>&nbsp;</p>

## 🐝 Hexagonal rules that behave like Life

Life (B3/S23 on squares) has two marks: a soup thins out slowly, over hundreds of generations, before it settles into still lifes and blinkers; and a small random start mostly dies, but now and then grows into a cloud many times its size before it calms down. The hexagonal rules offered lack the first: Callahan's Life (B2o/S2m34) settles within ~50 generations where Life takes ~600, and its small starts never grow.

All the 2-state rules B ⊂ {2…6}, S ⊂ {0…6} (3,328), then 2,229 random ones with Callahan's letters (o side by side, m one apart, p opposite), were run on 35 % soups (48 × 48 and 64 × 64 tori, 3 seeds, up to 3,000 generations) and on 40 random 6 × 6 starts (50 %, a 64 torus, 800 generations), then searched for spaceships (3,000 small random starts each). None of the plain ones grows from a small start as Life does; two with letters do:

| Rule | Soup (% alive at gen 10 / 50 / 100 / 300 / 1,000) | Settles | 6 × 6 starts: median life · ≥ 300 gens · ≥ 5× bigger · biggest | Spaceships | Try it |
|---|---|---|---|---|---|
| B3/S23 on squares (Life) | 22 / 11 / 9 / 6 / 6 → 3 % | gen 460–1,530 | 48 · 8/40 · 11/40 · ×23 | glider, period 4 | |
| B2o/S2m34 (Callahan) | 14 / 4 / 4 / 3 / 3 % | gen ~50 | 23 · 6/40 · 0/40 · ×3 | period 4, 6 cells | [soup](https://vincentbounce.github.io/Tessera/#mode=life&shape=hex&playRule=B2o/S2m34&gridSize=64&popStart=random&popDraw=35.7) |
| **B2om5/S2om4o** | 23 / 15 / 14 / 11 / 5 → 3 % | gen 1,900–3,000 | **72 · 6/40 · 9/40 · ×22** | none found | [soup](https://vincentbounce.github.io/Tessera/#mode=life&shape=hex&playRule=B2om5/S2om4o&gridSize=64&popStart=random&popDraw=35.7) |
| **B2op3m/S12mp3p4p5** | 28 / 17 / 13 / 14 / 4 % | never (ships fly on) | 31 · 13/40 · 12/40 · ×41 | period 8, 9 to 16 cells | [soup](https://vincentbounce.github.io/Tessera/#mode=life&shape=hex&playRule=B2op3m/S12mp3p4p5&gridSize=64&popStart=random&popDraw=35.7) |

B2om5/S2om4o is the closest to Life in its figures: a soup that thins out the same way and settles as late, small starts that live as long and blow up as often and as far. B2op3m/S12mp3p4p5 is wilder: its starts last longer and grow more, and it has period-8 spaceships, so a soup on a torus never quite settles.

**With dying states, for gliders.** Life sends gliders out of most messes; on hexagons, Swarm far less. All the rules B ⊂ {2…6}, S ⊂ {0…6} with 3, 4 or 5 states (11,904) were run on 35 % soups (a 32 torus, 600 generations); the 567 that neither filled up nor died fast were given 40 random 8 × 8 starts (40 %, a 64 torus), counting the spaceships (4 live cells or more, the same shape moved) among what is left at generation 200; the best checked again (120 starts, soups on a 64 torus, 3 seeds, 2,000 generations). A family stands out, **B2…/S134/C5** (3 dying stages): more gliders than Life.

| Rule | Spaceships a start | Starts 5× bigger | Soup (% alive at gen 10 / 50 / 100 / 300 / 1,000) | Its spaceships (800 small starts) | Try it |
|---|--:|--:|---|---|---|
| B3/S23 on squares (Life) | 1.23 | 16 % | 22 / 13 / 12 / 6 / 4, settles at gen 470–1,540 | the glider | |
| B2op3m/S12mp3p4p5 (Swarm) | 0.13 | 32 % | 29 / 18 / 17 / 10 / 14, never settles | period 8, 12 to 16 cells | [soup](https://vincentbounce.github.io/Tessera/#mode=life&shape=hex&playRule=B2op3m/S12mp3p4p5&gridSize=64&popStart=random&popDraw=35.7) |
| **B2345/S134/C5** | **2.53** | 27 % | 17 / 10 / 5 / 2 / 0.4, gliders fly on | period 2 (6 live + 6 dying) ×64, period 4 (8 to 10 cells) ×96 | [soup](https://vincentbounce.github.io/Tessera/#mode=life&shape=hex&playRule=B2345/S134/C5&gridSize=64&popStart=random&popDraw=35.7) |
| **B23/S134/C5** | 1.92 | 12 % | 19 / 9 / 4 / 0.6 / 0.6 | the same ships | [soup](https://vincentbounce.github.io/Tessera/#mode=life&shape=hex&playRule=B23/S134/C5&gridSize=64&popStart=random&popDraw=35.7) |
| B23456/S134/C5 | 2.77 | 27 % | 16 / 6 / 2.5 / 3 / 0.2 | the same ships | [soup](https://vincentbounce.github.io/Tessera/#mode=life&shape=hex&playRule=B23456/S134/C5&gridSize=64&popStart=random&popDraw=35.7) |

They send out gliders as often as Life, or more, and their small starts grow as often; but their soups thin out faster (2 % alive at generation 300 where Life keeps 6 %), down to a few gliders flying on for ever.

**A puffer in Comets.** Seen in a battle on the hexagon sphere, then found among 300 random starts: 16 cells, `A.A$A.2A$2.A.A$5A$3.2A$3.2A!`, that fly at half speed (50 cells every 100 generations) leaving a trail of debris behind, as Life's puffer trains do: 146, 320, 438, 576 cells at generations 100 to 400 on a 400 torus, before its front comes round ([play](https://vincentbounce.github.io/Tessera/#mode=life&shape=hex&playRule=B2345/S134/C5&gridSize=128&popStart=draw&popCells=112,33:A2.2A2.A.A$5.3A.3A.A$10.A.2A.A!)).

<p align="center"><br><br>* * *<br>&nbsp;</p>

## 🪁 Life on kites: a search with dying states

Kites (each triangle cut in 3, 9 neighbours: 4 by an edge, 5 by a corner). 27,648 rules were tried: B starting with 2 or 3 and up to 3 digits up to 7, S up to 4 digits, 2 to 5 states (C). Each from a soup at 35 % on a torus of 1,536 kites, up to 1,500 generations; 190 kept, those that left 0.5 to 8 % alive after 250 generations or more. Then 36 small starts each (3 rows × 3 rhombi at 50 %) on a torus of 3,456 kites: what they leave was run alone, a ship if it came back moved, an oscillator if in place. 7 rules sent out ships without exploding; the best checked again with 180 starts on a torus of 6,144 kites.

| Rule | States | Soup (torus of 9,600 kites) | Ships | Notes | Links |
|---|--:|---|---|---|---|
| **B35/S123/C5** (Kite swarm) | 5 | never settles, ~7 % alive at 4,000 | a glider of 9 cells, period 6, the most frequent by far (371 seen) | gliders everywhere, in the 6 directions | [soup](https://vincentbounce.github.io/Tessera/#mode=life&shape=kites&playRule=B35/S123/C5&gridSize=64&popStart=random&popDraw=30.7) · [play](https://vincentbounce.github.io/Tessera/#mode=life&shape=kites&playRule=B35/S123/C5&gridSize=48&popStart=draw&popCells=54,8:4.B3.B2.B$.B.BA.B2A!) |
| **B35/S2356/C4** (Kite drifters) | 4 | settles at 1,000, 1.7 % alive | 9 cells, period 26 (13 seen) | the most Life-like; a methuselah of 9 cells loops from 1,681 | [soup](https://vincentbounce.github.io/Tessera/#mode=life&shape=kites&playRule=B35/S2356/C4&gridSize=64&popStart=random&popDraw=30.7) · [play](https://vincentbounce.github.io/Tessera/#mode=life&shape=kites&playRule=B35/S2356/C4&gridSize=48&popStart=draw&popCells=54,8:10.C3.B2.C$3.A2.A.2A3.BA!) |
| **B36/S1258** (Kite gliders) | 2 | settles at 336, 2.1 % alive | 4 cells, period 16 (22 seen) | the smallest glider | [soup](https://vincentbounce.github.io/Tessera/#mode=life&shape=kites&playRule=B36/S1258&gridSize=64&popStart=random&popDraw=30.7) · [play](https://vincentbounce.github.io/Tessera/#mode=life&shape=kites&playRule=B36/S1258&gridSize=48&popStart=draw&popCells=54,8:11.A$4.A2.A3.A!) |
| B36/S125 | 2 | settles at 425, 1.4 % | 4 to 6 cells, period 16 | as B36/S1258 | |
| B367/S127 | 2 | settles at 227, 1.1 % | 4 cells, period 16 (rare) | | |
| B35/S2368/C4 | 4 | settles at 185, 2.3 % | 13 cells, period 22 | | |
| B247/S578/C4 | 4 | never settles, ~11 % alive | 16 cells, period 4 | too dense | |
| B3/S235/C3 (Kite Life) | 3 | settles at 962, 2.4 % | none in 900 starts | | [soup](https://vincentbounce.github.io/Tessera/#mode=life&shape=kites&playRule=B3/S235/C3&gridSize=64&popStart=random&popDraw=30.7) |

**A second search: a chaos that lasts, as Life's.** Kite drifters has Life's figures (settling time, ash) but not its life: its soups thin out steadily from the start, where Life's drop at once to ~7 % and stay there a long while (a plateau), then end at very different times, with oscillators in their ash. Each soup's live share was followed (tools/kitesearch, traces.js and rank.js): 12 soups of each of 1,870 rules (stage 1's that settle with a little ash) on a torus of 3,456 kites, up to 6,000 generations; scored against Life measured the same way on a 59 × 59 torus (HighLife scores 0.65; the kite rules above, 0 to 0.03). The plateau: the live share at generation 800 over the one at 200. None of the 60 best sends ships, but Kite gliders: on kites, a lasting chaos and ships do not seem to go together.

| Rule (24 soups, a torus of 9,600 kites) | Settles | Spread (sd of log) | Plateau | Alive at 200 | Ash | Ends with oscillators | Links |
|---|---|---|---|---|---|---|---|
| Life (98 × 98 squares) | 417 to 4,974 | 0.62 | 0.59 | 7.2 % | 2.9 % | 100 % | |
| **B346/S0127/C4** (Kite simmer) | 459 to 1,558 | 0.31 | 0.61 | 7.4 % | 4.2 % | 71 % | [soup](https://vincentbounce.github.io/Tessera/#mode=life&shape=kites&playRule=B346/S0127/C4&gridSize=64&popStart=random&popDraw=30.7) · [play](https://vincentbounce.github.io/Tessera/#mode=life&shape=kites&playRule=B346/S0127/C4&gridSize=48&popStart=draw&popCells=54,8:6.A$.A4.A!) (a 3-cell oscillator, period 16) |
| **B34/S0126/C5** (Kite marathon) | 1,398 to over 6,000 | 0.42 | 0.73 | 9.8 % | 4.5 % | 38 % | [soup](https://vincentbounce.github.io/Tessera/#mode=life&shape=kites&playRule=B34/S0126/C5&gridSize=64&popStart=random&popDraw=30.7) · [play](https://vincentbounce.github.io/Tessera/#mode=life&shape=kites&playRule=B34/S0126/C5&gridSize=48&popStart=draw&popCells=54,8:7.A$.A4.A!) (3 cells, period 20) |
| B367/S0128 | 1,042 to 3,701 | 0.34 | 0.53 | 13.3 % | 3.2 % | 8 % | |
| B35/S2356/C4 (Kite drifters) | 667 to 4,304 | 0.35 | 0.21 | 15 % | 1.8 % | 4 % | |

Draw's patterns for the kites' rules, from 720 small starts each (a methuselah: up to 10 cells, its loop on a torus of 13,824 kites); every one checked in the 12 ways it turns and mirrors:

| Rule | Pattern | RLE (6 kites a rhombus) | Does | Link |
|---|---|---|---|---|
| Kite Life B3/S235/C3 | Oscillator | `14.A2.A$3.A2.A.B4A.A$6.A!` | period 12 · 11 cells | [play](https://vincentbounce.github.io/Tessera/#mode=life&shape=kites&playRule=B3/S235/C3&gridSize=48&popStart=draw&popCells=54,8:14.A2.A$3.A2.A.B4A.A$6.A!) |
| | Oscillator | `10.2A$6.A2.B$.A.A2.A!` | period 3 · 7 cells | [play](https://vincentbounce.github.io/Tessera/#mode=life&shape=kites&playRule=B3/S235/C3&gridSize=48&popStart=draw&popCells=54,8:10.2A$6.A2.B$.A.A2.A!) |
| | Methuselah | `.A2.A.A3.2A$.2A2.2A4.A!` | loops from generation 771 · 10 cells | [play](https://vincentbounce.github.io/Tessera/#mode=life&shape=kites&playRule=B3/S235/C3&gridSize=48&popStart=draw&popCells=54,8:.A2.A.A3.2A$.2A2.2A4.A!) |
| Kite gliders B36/S1258 | Glider | `11.A$4.A2.A3.A!` | flies, period 16 · 4 cells | [play](https://vincentbounce.github.io/Tessera/#mode=life&shape=kites&playRule=B36/S1258&gridSize=48&popStart=draw&popCells=54,8:11.A$4.A2.A3.A!) |
| | Oscillator | `3.A.2A$A.A2.A!` | period 6 · 6 cells | [play](https://vincentbounce.github.io/Tessera/#mode=life&shape=kites&playRule=B36/S1258&gridSize=48&popStart=draw&popCells=54,8:3.A.2A$A.A2.A!) |
| | Methuselah | `A.A2.A.A2.2A$2.A3.A2.2A!` | loops from generation 744 · 10 cells | [play](https://vincentbounce.github.io/Tessera/#mode=life&shape=kites&playRule=B36/S1258&gridSize=48&popStart=draw&popCells=54,8:A.A2.A.A2.2A$2.A3.A2.2A!) |
| Kite swarm B35/S123/C5 | Glider | `4.B3.B2.B$.B.BA.B2A!` | flies, period 6 · 9 cells | [play](https://vincentbounce.github.io/Tessera/#mode=life&shape=kites&playRule=B35/S123/C5&gridSize=48&popStart=draw&popCells=54,8:4.B3.B2.B$.B.BA.B2A!) |
| | Oscillator | `4.A3.A$4.A$6.A!` | period 5 · 4 cells | [play](https://vincentbounce.github.io/Tessera/#mode=life&shape=kites&playRule=B35/S123/C5&gridSize=48&popStart=draw&popCells=54,8:4.A3.A$4.A$6.A!) |
| Kite drifters B35/S2356/C4 | Spaceship | `10.C3.B2.C$3.A2.A.2A3.BA!` | flies, period 26 · 9 cells | [play](https://vincentbounce.github.io/Tessera/#mode=life&shape=kites&playRule=B35/S2356/C4&gridSize=48&popStart=draw&popCells=54,8:10.C3.B2.C$3.A2.A.2A3.BA!) |
| | Oscillator | `10.A3.A2.A$4.2A4.2A.2A$A6.A!` | period 4 · 11 cells | [play](https://vincentbounce.github.io/Tessera/#mode=life&shape=kites&playRule=B35/S2356/C4&gridSize=48&popStart=draw&popCells=54,8:10.A3.A2.A$4.2A4.2A.2A$A6.A!) |
| | Methuselah | `A10.A$.5A.A3.A!` | loops from generation 1,681 · 9 cells | [play](https://vincentbounce.github.io/Tessera/#mode=life&shape=kites&playRule=B35/S2356/C4&gridSize=48&popStart=draw&popCells=54,8:A10.A$.5A.A3.A!) |
| Kite simmer B346/S0127/C4 | Oscillator | `6.A$.A4.A!` | period 16 · 3 cells | [play](https://vincentbounce.github.io/Tessera/#mode=life&shape=kites&playRule=B346/S0127/C4&gridSize=48&popStart=draw&popCells=54,8:6.A$.A4.A!) |
| | Oscillator | `8.A2.A$4.A$6.A!` | period 8 · 4 cells | [play](https://vincentbounce.github.io/Tessera/#mode=life&shape=kites&playRule=B346/S0127/C4&gridSize=48&popStart=draw&popCells=54,8:8.A2.A$4.A$6.A!) |
| | Methuselah | `2.A4.A$3A.A5.A!` | loops from generation 321 · 7 cells | [play](https://vincentbounce.github.io/Tessera/#mode=life&shape=kites&playRule=B346/S0127/C4&gridSize=48&popStart=draw&popCells=54,8:2.A4.A$3A.A5.A!) |
| Kite marathon B34/S0126/C5 | Oscillator | `7.A$.A4.A!` | period 20 · 3 cells | [play](https://vincentbounce.github.io/Tessera/#mode=life&shape=kites&playRule=B34/S0126/C5&gridSize=48&popStart=draw&popCells=54,8:7.A$.A4.A!) |
| | Oscillator | `11.A$.A7.A2.A!` | period 10 · 4 cells | [play](https://vincentbounce.github.io/Tessera/#mode=life&shape=kites&playRule=B34/S0126/C5&gridSize=48&popStart=draw&popCells=54,8:11.A$.A7.A2.A!) |
| | Methuselah | `2A5.A$.A.3A3.A!` | loops from generation 454 · 8 cells | [play](https://vincentbounce.github.io/Tessera/#mode=life&shape=kites&playRule=B34/S0126/C5&gridSize=48&popStart=draw&popCells=54,8:2A5.A$.A.3A3.A!) |
| Long kites B3/S1247 | Oscillator | `10.A$6.A.A2.2A$A.A.A!` | period 5 · 8 cells | [play](https://vincentbounce.github.io/Tessera/#mode=life&shape=kites&playRule=B3/S1247&gridSize=48&popStart=draw&popCells=54,8:10.A$6.A.A2.2A$A.A.A!) |
| | Methuselah | `7.A.2A$4.3A!` | loops from generation 157 · 6 cells | [play](https://vincentbounce.github.io/Tessera/#mode=life&shape=kites&playRule=B3/S1247&gridSize=48&popStart=draw&popCells=54,8:7.A.2A$4.3A!) |

**A third search: the flowers' letters on kites** (tools/kitesearch/letters.js). A rule can tell a kite's live neighbours apart: after a count, v and how many of them touch it by a corner only (0 to 3, 3 for 3 or more; a kite has 4 neighbours by a side, 5 by a corner): B3v12 is born with 3 live neighbours of which 1 or 2 by a corner. 60,000 rules with letters drawn at random (B 1 to 3 digits from 2 to 7, S up to 5 from 0 to 8, 2 to 5 states; a tenth of them from the kites' known rules, whose lettered forms mostly die out: letters make births rarer), their soups on a torus of 1,536 kites, 537 Life-like; those followed (12 soups on 3,456 kites) and scored against Life as above; the best 40 tried with 36 small starts for ships. The known rules on the same score: Kite simmer 0.29, Kite marathon 0.04, Kite Life 0.03, the others under 0.01. After a count with letters, a "." before a count 0 to 3 (B2v01.3: 2 with none or one by a corner, then 3).

| Rule | States | Score | Settles (median, range) | Plateau | Alive at 200 | Ash | Ends with oscillators | Ships | Links |
|---|--:|--:|---|---|---|---|---|---|---|
| **B3v1235v23/S123v012/C5** | 5 | 0.33 | 803 (362–2,045) | 0.65 | 7.9 % | 4.3 % | 50 % | p6, 9 to 14 cells (many) | [soup](https://vincentbounce.github.io/Tessera/#mode=life&shape=kites&playRule=B3v1235v23/S123v012/C5&gridSize=64&popStart=random&popDraw=35.7) |
| B3/S123v0257/C5 | 5 | 0.27 | 783 (362–1,652) | 0.50 | 10.5 % | 4.5 % | 42 % | – | [soup](https://vincentbounce.github.io/Tessera/#mode=life&shape=kites&playRule=B3/S123v0257/C5&gridSize=64&popStart=random&popDraw=35.7) |
| B34v1236/S0127/C4 | 4 | 0.25 | 574 (235–1,038) | 0.59 | 7.7 % | 4.1 % | 33 % | – | [soup](https://vincentbounce.github.io/Tessera/#mode=life&shape=kites&playRule=B34v1236/S0127/C4&gridSize=64&popStart=random&popDraw=35.7) |
| **B3v124v01/S0235v28** | 2 | 0.20 | 536 (365–901) | 0.41 | 8.3 % | 2.7 % | 67 % | – | [soup](https://vincentbounce.github.io/Tessera/#mode=life&shape=kites&playRule=B3v124v01/S0235v28&gridSize=64&popStart=random&popDraw=35.7) |
| B3/S23v0124v027/C3 | 3 | 0.18 | 694 (267–2,311) | 0.28 | 11.5 % | 2.3 % | 100 % | – | [soup](https://vincentbounce.github.io/Tessera/#mode=life&shape=kites&playRule=B3/S23v0124v027/C3&gridSize=64&popStart=random&popDraw=35.7) |
| B2v15/S026v2/C4 | 4 | 0.14 | 929 (401–4,131) | 0.52 | 4.3 % | 1.2 % | 25 % | p3, 6 cells (many) | [soup](https://vincentbounce.github.io/Tessera/#mode=life&shape=kites&playRule=B2v15/S026v2/C4&gridSize=64&popStart=random&popDraw=35.7) |

**A fourth search: waking a frozen zone up, as Life does** (tools/kitesearch/revive.js). A soup run till it repeats (its ash), then one of the rule's ships flown at it; how long till it repeats again, free ships taken away. Life on 64 × 64 squares, a glider: median 65 generations, 13 % of them 300 or more. On kites, 161,389 rules (with letters or not), 1,624 Life-like, 542 with ships:

| Rule | Wakes up (median) | 300 or more | Life-like score | Links |
|---|--:|--:|--:|---|
| **B35/S2356/C4** (Kite drifters) | 104 | 13 % | 0 (its soups thin out from the start) | [soup](https://vincentbounce.github.io/Tessera/#mode=life&shape=kites&playRule=B35/S2356/C4&gridSize=64&popStart=random&popDraw=35.7) |
| B3v1235v23/S123v012/C5 (Kite ships) | 30 | 13 % | 0.33 | [soup](https://vincentbounce.github.io/Tessera/#mode=life&shape=kites&playRule=B3v1235v23/S123v012/C5&gridSize=64&popStart=random&popDraw=35.7) |
| B2v01.3v234/S08/C5 | 332 | 50 % | 0.06 | [soup](https://vincentbounce.github.io/Tessera/#mode=life&shape=kites&playRule=B2v01.3v234/S08/C5&gridSize=64&popStart=random&popDraw=35.7) |
| B2v01.37/S0/C5 | 472 | 57 % | 0.02 | [soup](https://vincentbounce.github.io/Tessera/#mode=life&shape=kites&playRule=B2v01.37/S0/C5&gridSize=64&popStart=random&popDraw=35.7) |

The long wakers are sparse worlds (under 1 % alive at the end, surviving with 0 neighbours only), not Life's; the Life-like ones wake up for a few dozen generations: no kite rule found yet does both as Life.

**A fifth search: turnarounds in battles, as Life has them** (tools/kitesearch/turns.js). Battles of 2 colours as the app plays them (a newborn the colour most of its live neighbours have, a tie none), each colour a soup in its half of a torus of 3,456 kites, 10 battles a rule: how often the lead changes hands (by 10 % of the live ones), how low the colour ahead at the end had fallen, how long. 101,418 rules, 1,054 Life-like; 199 turning as Life does (3 to 12 times: more is noise, two colours swinging round a half; at least once in 8 battles of 10; 500 generations or more), ranked by their Life-like score:

| Rule | Turnarounds (median) | At least one | Comeback from | Battle (generations) | Life-like score | Links |
|---|--:|--:|--:|--:|--:|---|
| Life (64 × 64 squares) | 3 | 90 % | 41 % | 1,261 | – |  |
| **B3v012/S0234v3** | 6 | 90 % | 37 % | 558 | 0.40 | [duel](https://vincentbounce.github.io/Tessera/#mode=life&shape=kites&playRule=B3v012/S0234v3&teams=2&gridSize=64&popStart=random&popDraw=35.7) |
| **B3/S12v1.3** | 4 | 90 % | 38 % | 668 | 0.37 | [duel](https://vincentbounce.github.io/Tessera/#mode=life&shape=kites&playRule=B3/S12v1.3&teams=2&gridSize=64&popStart=random&popDraw=35.7) |
| B34v15/S0126v3/C3 | 3 | 90 % | 41 % | 736 | 0.28 | [duel](https://vincentbounce.github.io/Tessera/#mode=life&shape=kites&playRule=B34v15/S0126v3/C3&teams=2&gridSize=64&popStart=random&popDraw=35.7) |
| B3/S23567/C4 | 4 | 90 % | 36 % | 732 | 0.21 | [duel](https://vincentbounce.github.io/Tessera/#mode=life&shape=kites&playRule=B3/S23567/C4&teams=2&gridSize=64&popStart=random&popDraw=35.7) |
| B35/S123/C5 (Kite swarm) | 4 | 90 % | 40 % | 2,205 | 0 |  |
| B35/S2356/C4 (Kite drifters) | 3 | 80 % | 42 % | 772 | 0 |  |
| B2v01.37/S0/C5 (Kite waves) | 0 | 40 % | 61 % | 198 (always won) | 0.02 |  |

B3v012/S0234v3 (2 states, born with 3 of which none to 2 by a corner) is the most Life-like found on kites, and turns battles round twice as often as Life.

<p align="center"><br><br>* * *<br>&nbsp;</p>

## 🎩 Life on hats: the tile that never repeats

The hat (Smith, Myers, Kaplan and Goodman-Strauss, 2023), 8 kites, tiles the plane only without ever repeating; built here by substitution as Craig S. Kaplan's hatviz. A grid of side W is the W² hats nearest the middle (a square), the hats round them its walls; it cannot wrap round. Nearly all corners join 3 hats, so a hat has 6 neighbours on average (Euler): 6 or 7 inside, a few 4 or 5. Life B3/S23 dies at once.

17,604 rules (B: 2 or 3 and up to 2 more digits of 2…7; S: up to 4 of 0…7; 2 to 5 states) from one soup on 1,024 hats; 719 that settle with a little ash followed over 12 soups on 2,304 hats (tools/kitesearch hatsearch.js, traces.js, rank.js), scored against Life on 48 × 48 squares. The ash on hats is thin (under 1 %), but two rules have Life's lasting chaos:

| Rule | Settles | Spread (sd of log) | Plateau | Alive at 200 | Ash | Ends with oscillators | Link |
|---|---|---|---|---|---|---|---|
| Life (48 × 48 squares) | 301 to 2,265 | 0.57 | 0.63 | 8.6 % | 2.9 % | 100 % | |
| **B257/S367** (Hat bats) | 900 to 3,549 | 0.42 | 0.62 | 13.7 % | 0.8 % | 100 % | [soup](https://vincentbounce.github.io/Tessera/#mode=life&shape=hats&playRule=B257/S367&gridSize=48&popStart=random&popDraw=30.7) |
| **B245/S134/C5** (Hat comets) | 521 to 3,699 | 0.70 | 0.77 | 6.3 % | 0.4 % | 44 % | [soup](https://vincentbounce.github.io/Tessera/#mode=life&shape=hats&playRule=B245/S134/C5&gridSize=48&popStart=random&popDraw=30.7) |
| B256/S36 | 375 to 3,420 | 0.68 | 0.59 | 15.8 % | 0.8 % | 100 % | |

No pattern can be moved on hats (no two places alike), so Draw has only single cells there, and Patterns none.

<p align="center"><br><br>* * *<br>&nbsp;</p>

## 🔭 More patterns for the first rules of each grid

A search in the app's own page (tools/patternsearch.js: its rules, Callahan's letters, its neighbours), for the first rules of each grid that had no ship: 1,500 to 2,000 small starts each (3 × 3 at 50 %, 2 × 2 at 40 %) on a torus; what they leave run alone. No new ship turned up for Life, Sparse and Brink on triangles, Life's twin and Long loops on hexagons, Cairo Life. New oscillators and a methuselah, each checked in the ways it turns and mirrors:

| Grid | Rule | Pattern | RLE | Does | Link |
|---|---|---|---|---|---|
| Triangles | Life B3/S23 | Oscillator | `.3A$.2A$3A!` | period 8 · 8 cells | [play](https://vincentbounce.github.io/Tessera/#mode=life&shape=triangles&playRule=B3/S23&gridSize=64&popStart=draw&popCells=83,11:A2.2A$.4A2.A!) |
| Triangles | Life B3/S23 | Methuselah | `3A$.A!` | loops from generation 430 · 4 cells (the same on tori of 96 and 128) | [play](https://vincentbounce.github.io/Tessera/#mode=life&shape=triangles&playRule=B3/S23&gridSize=64&popStart=draw&popCells=80,12:A3.2A.A!) |
| Triangles | Sparse B45/S345/C4 | Oscillator | `3.3A$2.A2B.A$.A.2BA$2.3A!` | period 4 · 14 cells | [play](https://vincentbounce.github.io/Tessera/#mode=life&shape=triangles&playRule=B45/S345/C4&gridSize=64&popStart=draw&popCells=84,11:3AB.AB3.A$.A2.2B2A.2A!) |
| Hexagons | Life's twin B2om5/S2om4o | Oscillator | `2.A$2.A$2A$.A$A!` | period 4 · 6 cells | [play](https://vincentbounce.github.io/Tessera/#mode=life&shape=hex&playRule=B2om5/S2om4o&gridSize=64&popStart=draw&popCells=57,16:2.A$3A$.2A!) |
| Hexagons | Long loops B34/S123/C3 | Oscillator | `.A.A$A2.A$3A$2A!` | period 7 · 9 cells | [play](https://vincentbounce.github.io/Tessera/#mode=life&shape=hex&playRule=B34/S123/C3&gridSize=64&popStart=draw&popCells=54,16:3.A3.A$A2.A.3A$2.A.A!) |
| Cairo | Cairo Life B34/S23 | Oscillator | `3.A.A$A2.2A$3.3A!` | period 4 · 8 cells, the most frequent | [play](https://vincentbounce.github.io/Tessera/#mode=life&shape=cairo&playRule=B34/S23&gridSize=64&popStart=draw&popCells=32,32:3.A.A$A2.2A$3.3A!) |

A lesson for methuselahs: a torus too small lets their debris and ships come round and start the chaos again. A 4-cell start of Life on triangles loops from 3,656 on a torus of 48 but from 430 on tori of 96 and 128; Kite gliders' and Kite drifters' methuselahs (744 and 1,681 on a torus of 48) send out ships, and run to 1,512 and 2,929 on a torus of 96: see below, all the methuselahs measured again.

<p align="center"><br><br>* * *<br>&nbsp;</p>

## ⏱ Methuselahs measured again, as Life counts them

A methuselah's lifetime, as Life's are given (the R-pentomino's 1,103, the Acorn's 5,206): the generation its debris settle, the gliders flying off left out. Measured in the app's page (tools/patternsearch.js, settleStart and settleRun) on large tori (squares 256, hexagons 192, triangles and Cairo 128, kites 64 rhombi), every 10 generations taking off a ship (a small group, run alone, that comes back moved) once it is out of the box of the rest and flying away; a start that reaches the grid's edges keeps spreading (it never settles there). It gives back the R-pentomino's 1,103 with 6 gliders and the Acorn's 5,206 with 13. The values before came from small tori, where ships and debris come round and start the chaos again: many changed, and those that keep spreading are now Seeds.

| Grid | Rule | Pattern | Before | Now |
|---|---|---|---|---|
| Squares | Life | R-pentomino | 1,103 | settles at 1,103, 6 gliders off |
| Squares | Life | Acorn | 5,206 | settles at 5,206, 13 gliders off |
| Squares | Life | Diehard | dies at 130 | dies at 130 |
| Squares | Day & Night | Methuselah | loops from 219 | settles at 219 |
| Squares | HighLife | Methuselah | loops from 2,652 | keeps spreading (the edges of 256 × 256 at 990) |
| Squares | Brian's Brain | Methuselah | loops from 2,595 | keeps spreading |
| Squares | Star Wars | Methuselah | loops from 3,739 | keeps spreading |
| Squares | Maze | Methuselah | settles at 430 | keeps spreading |
| Hexagons | B2/S34 | Methuselah | loops from 254 | settles at 254 |
| Hexagons | Brink | Methuselah | settles at 3,448 | settles at 1,810 |
| Hexagons | Callahan | Methuselah | loops from 352 | keeps spreading |
| Hexagons | Few | Methuselah | settles at 3,795 | keeps spreading |
| Hexagons | B234/S1234 | Methuselah | loops from 2,193 | keeps spreading (fills the grid) |
| Hexagons | B234/S234 | Methuselah | loops from 2,885 | keeps spreading (fills the grid) |
| Hexagons | Swarm | Methuselah | dies at 874 | keeps spreading |
| Hexagons | Comets | Methuselah | dies at 400 | breaks at once into 2 ships |
| Hexagons | Life's twin | Methuselah | loops from 1,217 | keeps spreading |
| Triangles | Life | Methuselah (19 cells) | loops from 1,166 | settles at 1,166 |
| Triangles | Life | Methuselah (4 cells) | loops from 430 | settles at 430 |
| Triangles | Brink | Methuselah | settles at 4,089 | keeps spreading |
| Triangles | Sparse | Methuselah | settles at 1,847 | settles at 733 |
| Cairo | Cairo gliders | Methuselah | loops from 2,901 | keeps spreading |
| Cairo | Cairo Wars | Methuselah | settles at 1,338 | keeps spreading |
| Cairo | Long Cairo | Methuselah | loops from 3,997 | keeps spreading (fills the grid) |
| Kites | Kite gliders | Methuselah | loops from 744 | settles at 110, a glider off |
| Kites | Kite drifters | Methuselah | loops from 1,681 | settles at 799, a ship off |
| Kites | Kite Life, simmer, marathon, Long kites | Methuselahs | 771, 321, 454, 157 | the same |

<p align="center"><br><br>* * *<br>&nbsp;</p>

## 🧩 Nine more tilings: rules and patterns

Nine 2D tilings built from their geometry (tools/tilings/build.js): Archimedean ones from a lattice and its points (edges between points 1 apart, faces by walking round them), the Laves ones as their duals (a cell a vertex, its corners the middles of the faces round it: the rhombille, floret and prismatic pentagons, tetrakis, kisrhombille; the rhombitrihexagonal's dual gives back the kites, 9 neighbours: the check), the Pythagorean and Capital I tilings from unit squares. Each checked: one lattice cell's polygons fill it, edge to edge. Neighbours (edge or corner): rhombille 10, rhombitrihexagonal 6 / 8 / 12 (triangles, squares, hexagons), floret 8, snub trihexagonal 9 / 18, Capital I 6, Pythagorean 4 / 8, prismatic 7, tetrakis 14, kisrhombille 16.

On each, up to 103,448 rules (B: 2, 3 or 4 and up to 2 more digits; S: up to 4 digits; 2 to 5 states; counts up to 9) from one soup on ~1,500 cells; those settling with 0.5 to 8 % alive after 250 generations or more followed over 4, the best 40 over 12 soups on ~3,500 cells (tools/tilings/search.js), scored against Life (1 for Life; HighLife 0.65). Then each rule's patterns from 600 small starts in the app's page (tools/patternsearch.js), its methuselahs measured as Life counts them.

| Tiling | Rule | Score | Settles | Plateau | Alive at 200 | Ash | Ends with oscillators | Patterns | Link |
|---|---|--:|---|--:|--:|--:|--:|---|---|
| Life (59 × 59 squares) | B3/S23 | 1 | 350 to 3,200 | 0.47 | 7.5 % | 3.2 % | 100 % | | |
| Rhombitri | **B279/S069/C4** | 0.565 | 640 to 3,700 | 0.53 | 6.5 % | 1.7 % | 100 % | oscillator period 12 · 3 cells; methuselah 3,210 | [soup](https://vincentbounce.github.io/Tessera/#mode=life&shape=rhombitri&playRule=B279/S069/C4&gridSize=48&popStart=random&popDraw=30.7) |
| Snub | **B38/S1369** | 0.41 | 550 to 1,900 | 0.40 | 6.9 % | 1.6 % | 92 % | methuselah of 12 cells: 2,497 | [soup](https://vincentbounce.github.io/Tessera/#mode=life&shape=snub&playRule=B38/S1369&gridSize=48&popStart=random&popDraw=30.7) |
| Tetrakis | **B37/S1** | 0.38 | 470 to 6,000+ | 0.54 | 6.5 % | 1.3 % | 67 % | methuselah of 10 cells: 4,016 | [soup](https://vincentbounce.github.io/Tessera/#mode=life&shape=tetrakis&playRule=B37/S1&gridSize=48&popStart=random&popDraw=30.7) |
| Prismatic | **B25/S157/C5** | 0.30 | 400 to 3,200 | 0.71 | 5.0 % | 2.1 % | 100 % | a ship of 14 cells at light speed (a cell a generation), very common | [soup](https://vincentbounce.github.io/Tessera/#mode=life&shape=prismatic&playRule=B25/S157/C5&gridSize=48&popStart=random&popDraw=30.7) |
| Florets | **B26/S3578/C3** | 0.30 | 320 to 2,100 | 0.48 | 6.7 % | 0.5 % | 100 % | oscillator period 3 · 4 cells | [soup](https://vincentbounce.github.io/Tessera/#mode=life&shape=florets&playRule=B26/S3578/C3&gridSize=48&popStart=random&popDraw=30.7) |
| Kisrhombille | **B356/S6789/C5** | 0.28 | 180 to 1,430 | 0.59 | 7.5 % | 3.4 % | 100 % | oscillator period 60 · 38 cells | [soup](https://vincentbounce.github.io/Tessera/#mode=life&shape=kisrhombille&playRule=B356/S6789/C5&gridSize=48&popStart=random&popDraw=30.7) |
| Pythagoras | **B28/S28** | 0.13 | 430 to 4,400 | 0.47 | 11.3 % | 0.6 % | 100 % |  | [soup](https://vincentbounce.github.io/Tessera/#mode=life&shape=pythagoras&playRule=B28/S28&gridSize=48&popStart=random&popDraw=30.7) |
| Rhombille | **B367/S015** | 0.11 | 360 to 1,050 | 0.34 | 11.6 % | 3.8 % | 100 % |  | [soup](https://vincentbounce.github.io/Tessera/#mode=life&shape=rhombille&playRule=B367/S015&gridSize=48&popStart=random&popDraw=30.7) |
| Capital I | **B345/S0236** | 0.01 | 180 to 410 | 0.48 | 10.1 % | 4.5 % | 92 % | nothing near Life with 6 neighbours | [soup](https://vincentbounce.github.io/Tessera/#mode=life&shape=capitalI&playRule=B345/S0236&gridSize=48&popStart=random&popDraw=30.7) |

**Penrose's rhombi** (P3, aperiodic: walls only, as the hats; built by cutting Robinson triangles, 7 to 11 neighbours inside), the same search: **B39/S0239** scores 0.50 (settles 250 to 2,200, plateau 0.37, 8.7 % alive at 200, ash 2.4 %), and **B3/S023**, Life with lone cells surviving, 0.44 (settles 170 to 1,460, ash 2.2 %, oscillators in 75 % of the ends) ([soup](https://vincentbounce.github.io/Tessera/#mode=life&shape=penrose&playRule=B3/S023&gridSize=48&popStart=random&popDraw=30.7)). No pattern moves on them: no Patterns. **The Spectre** (aperiodic too, never turned over; built by its supertiles as Kaplan's code; 6 or 7 neighbours inside, as the hats), the same search: **B25/S357** scores 0.12 (settles 370 to 1,750, ash 1 %, oscillators in every end), **B23/S036/C4** 0.05 (a plateau of 0.79 at 5 % alive); Hat comets B245/S134/C5 runs on it from 720 to over 6,000 generations ([soup](https://vincentbounce.github.io/Tessera/#mode=life&shape=spectre&playRule=B25/S357&gridSize=48&popStart=random&popDraw=30.7)).

The second rule of each (Long florets B24/S456/C4 with a ship of 12 cells, period 5; Long prisms B245/S16/C5, the light-speed ship too; Long rhombitri, Snub embers, Pythagoras sparks, Rhombille sparks with a ship, Tetrakis embers, Long kisrhombille) and all their patterns are in Draw and Patterns.

<p align="center"><br><br>* * *<br>&nbsp;</p>

## 🌙 A night's search: methuselahs, a ship, tori, battles

**Methuselahs of the nine tilings**, searched again in Deno (tools/tilings/meths.js): 9,000 small random starts a rule (2 × 2, 3 × 2 and 2 × 3 lattice cells) on a small torus, the 48 longest-lived of 12 cells or fewer measured as Life counts them (tools/kitesearch/engine.js, settle: a big grid, the ships flying off taken away; it gives back the app's own measures to the generation), each checked again in the app's page (tools/patternsearch.js). In Draw and Patterns now:

| Tiling | Rule | Before | Now |
|---|---|---|---|
| Tetrakis | Tetrakis Life B37/S1 | 1,527 · 8 cells | **4,016 · 10 cells** |
| Rhombitri | Rhombitri Life B279/S069/C4 | 529 · 8 cells | **3,210 · 10 cells** |
| Snub | Snub Life B38/S1369 | 1,411 · 10 cells | **2,497 · 12 cells** |
| Rhombitri | Long rhombitri B29/S067/C4 | 310 · 9 cells | **2,369 · 8 cells** |
| Rhombille | Rhombille sparks B358/S0237/C4 | 856 · 5 cells | **1,588 · 8 cells** |
| Florets | Floret Life B26/S3578/C3 | 207 · 10 cells | **1,566 · 9 cells** |
| Tetrakis | Tetrakis embers B3/S278 | none | **710 · 7 cells** |
| Kisrhombille | Long kisrhombille B38/S169/C3 | none | **463 · 9 cells** |
| Snub | Snub embers B359/S0146/C3 | none | **390 · 10 cells** |
| Kisrhombille | Kisrhombille Life B356/S6789/C5 | none | **310 · 12 cells** |

None for the rules with a birth on 2 (Prismatic Life, Long prisms, Long florets, Pythagoras Life and sparks): their small starts that last all keep spreading (to the edges of a 200-cell-wide grid); nor for Rhombille Life and I Life, whose small starts all settle within 100 generations. **Rhombille sparks** has a ship too, the rhombille's first: 28 cells, period 4, two lattice cells a 4 generations along a diagonal (found once in 6,000 starts; flies every way it turns or mirrors). **Pythagoras Life** (B28/S28) has one too, though no small random start on the plane gave it: 5 cells, period 2, a lattice cell every 2 generations, seen flying at generation 349 of a Trio on the [torus](https://vincentbounce.github.io/Tessera/#mode=life&shape=torus&tiling=pythagoras&popNumber=pi&playRule=B28/S28&popStart=digits) (flies every way it turns; in Draw and Patterns).

**Tori of the new tilings** (Life, under Torus, after the kites): rhombille, rhombitri, florets, snub, Pythagoras, prismatic, tetrakis, kisrhombille, each from a cell of its lattice with sides at right angles (the hexagonal ones a rhombus and the next: a and 2b − a), so that its tiles stay even once rolled up. Their neighbours there are the plane's (checked, seams included), and their Patterns lay on them and keep their periods; the ships come round. Capital I is not on one (its I not convex). E.g. [Rhombitri Life on a torus](https://vincentbounce.github.io/Tessera/#mode=life&shape=torus&tiling=rhombitri&popNumber=pi&playRule=B279/S069/C4&popStart=digits), [Kisrhombille Life](https://vincentbounce.github.io/Tessera/#mode=life&shape=torus&tiling=kisrhombille&popNumber=pi&playRule=B356/S6789/C5&popStart=digits). On the sheets, a pattern now lays only on cells of its own shape: before, the kites' Patterns never laid on their torus, Möbius strip or Klein bottle, and a few laid crooked.

**Hunt the longest battle**, ten minutes each in the app (Wild, the hunt's own score: long, close and even):

| Grid | Rule | Colours | Tried | Battle | Link |
|---|---|---|--:|---|---|
| Squares 48 | Life | Duel | 1,548 | 2,569 generations, 1,152 in contact, balance 0.98, no winner | [battle](https://vincentbounce.github.io/Tessera/#mode=life&shape=squares&playRule=B3/S23&teams=2&gridSize=48&popStart=random&popDraw=30.448215084&popFound=3.QFFVEFEVoKAqAAggUQEAUVRFoAKigCgCEQVVBVEAIKKqiqKIBERREUFFgKKqqCCIFFRQBUFRKCqiiAIAQURUFUFEAIgKCoKiERVREBAUqKIioqiiFRURUBEEIIIKogooUABUEAVVqIiqACCKFVQVVVERqiCgqCKoVUEFVRQBgKgIqCAoVURERUABCKqgoIqqBFEEAFERoKgIoKqqVQVQFEUVCCKAoKqKFVFFQEEVIKCAoiioFRRUVABQggqoqogIEBRUABUQogKKAiqAQVUQRVFUCiKIoAKIBUEVRUQAogiggiCoRUFBAUVVIIAoiCiKAERFVBVRoooqCogiQVUAEAVQKoqCIIiAEUEFQUBFigooCCqCBRQQFBAFIIqIAKCoUUFARAQRKqgiqoiABRUVFUAVAqKKIKoKABUUEQFEAqKoAIqqVRUUEBREoKCqioICUFFUAARQgogIKgqiAQVVFRBAqAiqCqiiQEEBVBABKIiIAioqBFRRUBFFKKIqogAiBUVRQVAQqgIKgIAiEVEFQQQRiiAIioAIBVRBARQBqigCqKKKFVVEAVVFogiqiqgARUQVQBEFoCCoKiggBREQUUURgioAIqggFQQFAAVRqgIiqoiqFQRBBVUFoqqKIKoKFEBFQQQBoIAgIoKKEFQQVRRBKiiqoqIiRBUVEVARooICgKIIUQVUUBQQCiqiiKqiRFEVAVBVgioCCIioVRFEEQFQIiigiqKCRQAEFUQEqKCoKgKqVUVABEVBCgioqKgo) |
| Squares 48 | Life | Quartet | 1,452 | 1,561 generations, 1,042 in contact, balance 0.69 | [battle](https://vincentbounce.github.io/Tessera/#mode=life&shape=squares&playRule=B3/S23&teams=4&gridSize=48&popStart=random&popDraw=30.448215084&popFound=5.ERAQAQEREBEREBERAiACIiIiAiACIiACEREAEAAAEQEBEBERIAAiIiAiACAAAgIgAREBABAREAEQABAQICICAiAgAAIgICACEREAEBERABERAAEBAgAgAAAiICIiICICEREBEREBARAREBERAiICAiAAICIgICAgEQABEREQERAAEQERIgIiICIiAiICAiAAAREBEBEQAQAREREQAgIgICIgIiIiIAACEREQEQARAREAAAERIgACIiIgIiIiICIgEREQABAREQAREREBIgIiAiIiAiIiAgICEREAAAEAAQAQERARAiIiAAICAAIgAiAiERARABAAEAEBEQEBIiAiIiIiAiAiAiIiEREBAAERERERERERAAIgIgIgIgICAAIAEQEQEBEAARAQEQABAiIgIgICACIgICIAAQEAEQARAQEBERARACIgACACAAIiAgIiEBEBEREQEREQEREAICACIiACIiIgICIiEQEAEBAREREREBERIiICACIAIAIiIgACEBEREQAREQERARERIiAgIiIiICAiIiAAEBEREQEBABEBEAABICAiAgIgACAAAiIiAREBEAEBERERAREBAAICIiIAIgIiACIgEQEBEQEBEBABAREQACIAIiAgIgIgACIiERERAREBEBAQEQERIiAiIAIiAiIiAiICAQEAEREQEBEQARERACAgICIAIiIiICICEBEREQERAQEREQAQACAgIgIiAiICICAiEAEBEQEQEBEREREAAiIiIiIiIiACIiIiADMzAAAzMDAzAzAARAQEQEREAAAEQEBEMAMwADMzMAMAADAzBEREAEQABAQEBEREMAADADMAMzADMzMAAARERERAREREBARAMzMzAzMwMDAzMAADBARABEAEAERAQEREMzMwMwMwADMAADMARAQERAAAQEQAQEAEAzMzADAwMzMDMDMDREQEBEQEREREREQEMzMwMzAwMzADMAMzQEBERAQERAREAEBAAzMwMzMwMwAzMAMzRERAQAQABABEREREAzMAAAMDMwMzAzMzQAQEQABEBEAEQEREADMzMAMzMAMzMzMwQEAERABERAAAQEREMzMzADMwADMwAzMwRAREBEBEREQEQAQEMDMDMDMwMzMAAzAzAEBEREREQERARAQEMzMDMDMDMwMwADMDRAAEQARAQEAERABEMwMAMDAzMzAAAzMAREREREQEREBEBEQEAzAzMzMAAzAzAwAwAEBEBAQEQAREBARAMwMDAwMzMAMwMzAAQEBEBEQAREQEBEAAMzAzMDMwMzAwADAzAEBAAERERARAAAREMAMDMwMzADAzMzAzQEAEREREREREAEREMzADAzMAAwMwMwMDQEREBEREAEQAQEBEAzAzMDADMzMzMzMDQABAAAREAEBAREBAMzMDMDMwMAMzMwADRAQAQABEAEREREQEAwADAwMwAzAwMwAzBEBEQAQEAEQAQAREMwAzAzMzMzMwMDMzREAAQEBEBEQABEQAMzMDMDAzAwMzAwMzREBEBEQEAEQEREBE) |
| Triangles 34 | Life | Duel | 1,917 | 1,945 generations, 1,065 in contact, balance 0.80 | [battle](https://vincentbounce.github.io/Tessera/#mode=life&shape=triangles&playRule=B3/S23&teams=2&gridSize=48&popStart=random&popDraw=30.448215084&popFound=3.AAFEAFAAAEQlIiACKgCKKIgEQQAARRUBECCCCAKAAAACABBBFFEVEBAEICKAiAgIAoAoFABBAAAUAVAgCAoAICIAgAIFRUUAAABABIEqgiCAAiiIgEAFVAAFEFFEIAAKIAAgigiIQFEAARABAACgiACgKoAggCJRUUBAVEEUBAQACKoAoiAoIARFBEEARUAFhIgAIIAIAAiABEQQAEAAQQGAAgiAAIKAiCBBAFFAAUBABIAgKKoigIAIgEUBBRUQABABIQCIAgqoIIICFREEQBFBAUEgAgCKAiogiAgFBFABUAQUBIEICgAIoCIKCFABQEEEAFAUAAoAKKgCAIAABEBAEAUQFQAFqiAKKAioIKoBQAQBRBEFAAAKKCgoogCIIgFAAEBUEUEABCCqIACCCACAEEVAEQQBARABgAIgiAAogAIAQFAEFAEBACGAIAIgAACCCARRFFUVQEAABQAAIIACCIAIAEQQBUBQAQUAoACKAAAKiIAAABBEAQURUYQICAiIAAAAgAABBRBEAAQFgCqCCoCoCCgABAAEVVEUQAQAAIKIAIIAACAREEAQBVVBRCACAAiiCgKAChAAQAARAQBABCIAAACiKIigAAURRAUEQEQAAgAACigKCAIQUAAAQUREEACAKAACgioKIAEAUBAEFAEAgCAIogiCCAgAEEBAFUQERBAgCIAIAqKAIgJEBEABAAVUBCQAAAAICioAoBQUFAQFRUUAgIACCICgIgoKRBUAFAAEUVAkCKIAIoACAIA) |
| Kites 20 | Kite drifters | Duel | 721 | 1,426 generations, 1,231 in contact, balance 0.90 | [battle](https://vincentbounce.github.io/Tessera/#mode=life&shape=kites&playRule=B35/S2356/C4&teams=2&gridSize=48&popStart=random&popDraw=30.448215084&popFound=3.BBAQABAQAQQAEAARAEBBAAoAAAAAiAgAgAIAAogCAAFVRAQEUAAAAEARAAUAgIgiIAICAACgCoAAAgCgAAUBAAUARVQFAUBQEBAAiAgogAKAAAAAAAgAAIgCEAAEAEAAAQABQAAQAAQACCAAAgAgAAgAiiAIAAoCAQAAUQUAAAAQAABQBAABAIAACAiCKAAgAIIIAAACABEABBQAAARAAUBAABABCgAAKIgIAggCAAACCCCIUBQBEAEBAUAAEQEBQAABCCiCCKIgCAAAAgAAKgqqAQBAQFAAEABEAAAAUAABiIAAoCgKAAAgCCCIIoIAAAAAAEUAVAAAUBEQAAAAAAgggIoCAAAogIACigAAQEAAQQAEEAAAVABEARBAAIACACCACCgiIAIAAqAABAAQEAQEEQQAAQAAAQAQiogAIoAgoKCCgAgIAAAgEAABQQAABBAAABQAFABBAAIoCAIgAAAAiigAoggiAFAEEAAQEAQQAFEAAAEAIAgCICgAAgIggogAAgAAAAABQAARFAQAQAAAAAEFggAAgAiIAIAACIKAgAIIAAEQQAAAEQFAAAAUAQABAggCIAiAICgAAAKAAgAKQBBAAAEBEFEAUAQAAAAUKAAIAggIKAgAoCACIAgiABBQBAUAABUBABAEAUAAAoiogAgAAAgAICAgKAAIAAFAABQBEQERQQRAAARAAoAgAgAAIiAAAAiAKAIAEABBEFAEAAEBAFQAAABQgAggAAAACAiAAKAgCAAARABRAEAQEAABABAAAEAEAAAAKgACKAiACACAAggC) |
| Hexagons 48 | Swarm B2op3m/S12mp3p4p5 | Duel | 398 | 959 generations, red alone from 956 | [battle](https://vincentbounce.github.io/Tessera/#mode=life&shape=hex&playRule=B2op3m/S12mp3p4p5&teams=2&gridSize=48&popStart=random&popDraw=30.448215084&popFound=3.BEBRARUEqoIooiIoEAEEFFQUIIiIgiKqVEAAREQRqICKoCqgQAVRBVFAAgoooCIKFFFUFRUUiAiiCqAiVUUUVEQQgKIoCIiARQUQEBAVKAgCgKiCRBRQAUBVKoACqAoIFEEFRVAAgiIqiKKgVUVREUUBCiKIqigKVBVABBFQoiKioAKoQBBRFVQRgoooqIqCQUEFUFBBCqCCqqqiQEBVQVBBCIoCoqCAUAEBRQRUoKgoKqgKQRVQVRQVIqIIoiKAQFRVEVAFIKiqKKICVBEFEQFAoCIKKqiIUFQFBBAAoqqgqgAKBQVFFUUQqIACAggiEUABQRBUggqAqICoUFFQAUUQiiKqqKKKEFQRBBQQgKKioKCqVURAVBEBKIigoiqAFVQVRQVVKqgCqKoqQBBRQUARoiqgoKCgEERVRAFVKgqAqCCqBVVRRBBQiCqiAAgqRVRERRFFAIqgoIIAVVVAFUFAioiKqCIKVVVQBRAEIIqqoqqCFVRFFVUEgqgKqAoCFBREAUAEqAogKKIIBVEVBEBFgqoAioqCABQQRBVFIgogKKAKFQEERUQAKoigCIIAFVAVFQRVCAAgoKqCRBFAEEERIiIiAqiAEBERQUUVKKqIqIgiAQABRAFEgKgIqIAqFERUREQRCKqgiCAoUEVFQQUBoKiiIACqRVBFEBAAAiIoCACqAUUURFVUoqoigAACFFQUBBBEAgqiqiAKRUVVUBUQqqqgKoqoBVUREARECiqoqICoEFQVBFERgiiAqAqK) |
| Cairo 34 | Cairo Wars B24/S346/C4 | Duel | 582 | 363 generations, red alone from 224 (one of 2,013, but a colour all but gone) | [battle](https://vincentbounce.github.io/Tessera/#mode=life&shape=cairo&playRule=B24/S346/C4&teams=2&gridSize=48&popStart=random&popDraw=30.448215084&popFound=3.QERREQRRFUQkqiiiIIiIAqgBBQQARVVBQQECIKgCqKoqCkQFEFRQAREVACIIIIoqqoggQQQQRAAERAWgIiAiggggqChVVEEUBBQQRSUKiqAqACqAigURFFVRURVVBCqCqqoIIiACAERRBQREUFWlKIqKoAKooIBUQAVREAVBBAWqCACAICgiolFFBRURUEVUBYqqqoqqICAiEFBBREFQVBUkIigKqoqIiKBVQUFVRFQRECEiogIqqoCoohVUBVEVRRRBAICooqIIqoqgRBAVVEUFAFWEgiqqqAqICoJRFVVEUVRBUYSKgKqKKqAKqBQFAVEQRFFBIICiAiKooCKqBQUFUFFQFVWkAoAiKKigiqpFRFUVRRAUAaSAoIIggKoqCBFAQVEAEUBFBQoCKgKiAAqCFRFVQUFUQACFooAoiKIqgKIVQRFRBVEUECWIoKIoAgIKogEBVAUUBBRRAKiiqogioKgKFUUARFVUVRSgiKogKAIqoIBFVRARBRAFRaSKqqCoqoAIgEVBVFVEAAQQAKiCggogKqiCURQUQARVVBGFIggqqKqggqIFFAVERBQRAQWCiogCooKIigERRRQVRUQVoaqAoAigoqAIFVQBBRVUUFQgIiKqqiqKoCpQEVVEVQBFAQQoAiqioiKqglBQQUVARQBQIaiiIIqKiiCgBBEQEUQARUSFqKKIIIKKIqhFREFQURRERCEioqqgqKAqKlVUFFFABVFEgCIIgKoAIqIiAQRVERRAVUChIiqKqKgqCqg) |

<p align="center"><br><br>* * *<br>&nbsp;</p>

## ⬟ The 15th pentagon

The last convex pentagon found to tile the plane (Mann, McLoud-Mann and Von Derau, 2015, by a computer search; Rao's proof in 2017 that there are no more): angles 150°, 60°, 135°, 105°, 90°, sides 1, ½, ½, ½ and (√6 + √2)/4 ≈ 0.97, no freedom left. Built as MathWorks's construction (a block of 3, then 6, then 12 by a half turn; tools/tilings/build.js), checked: no gap nor overlap. It is not edge to edge (a corner can fall in the middle of another's side): those corners are added to the sides they lie on, so that the neighbours by a corner are all there: 6 or 8. Its lattice is a rectangle 4.1 times as long as wide, so the app's cell is 4 of them (48 pentagons, near a square). Patterns turn by a half turn, never mirrored (pgg). On a torus too.

| Rule | Score | Settles | Plateau | Alive at 200 | Ash | Ends with oscillators | Patterns | Link |
|---|--:|---|--:|--:|--:|--:|---|---|
| **Type 15 Life B247/S034/C4** | 0.52 | 270 to 2,600 | 0.64 | 6.6 % | 3.6 % | 83 % | a ship of 7 cells, period 24 (the same turned half way, at 12), common; an oscillator of 3 cells, period 8; a methuselah of 10 cells: 363 (2 ships off) | [soup](https://vincentbounce.github.io/Tessera/#mode=life&shape=type15&playRule=B247/S034/C4&gridSize=48&popStart=random&popDraw=30.7) |
| **Type 15 classic B256/S67** (2 states) | 0.25 | 420 to 1,900 | 0.32 | 9.5 % | 1.3 % | 100 % | an oscillator of 2 cells, period 2; a methuselah of 8 cells: 1,277 | [soup](https://vincentbounce.github.io/Tessera/#mode=life&shape=type15&playRule=B256/S67&gridSize=48&popStart=random&popDraw=30.7) |

Type 15 Life is the second most Life-like of all the tilings' rules, after Rhombitri Life (0.565).

**Stein's pentagon** (type 14, Rolf Stein, 1985: the only other convex pentagon that tiles with no freedom left; A = 90°, 2B + C = 360°, C + E = 180°, 2a = 2c = d = e), built as Jaap Scherphuis's Tiling Viewer builds it (6 a cell, each laid on another by a side; not edge to edge either, its corners on another's side added to it: 5, 6 or 7 neighbours). Its rules are far from Life (the most Life-like scores 0.07: few neighbours, soups settle within a few hundred generations): **Stein sparks B24/S0345/C4** (an oscillator of 4 cells, period 14; a methuselah of 11 cells: 420) and **Stein blinkers B34/S2357** (blinkers of 6 cells, period 2, and of 7, period 4) ([soup](https://vincentbounce.github.io/Tessera/#mode=life&shape=type14&playRule=B24/S0345/C4&gridSize=48&popStart=random&popDraw=30.7)). Its lattice has no small cell with sides at right angles: no torus yet.

**The trihexagonal tiling** (3.6.3.6, the kagome: hexagons and triangles meeting at their corners; 12 neighbours a hexagon, 6 a triangle), the rhombille's dual: **Kagome Life B349/S0134/C5** (5 states: score 0.141, soups settling after 485 to 1,428 generations, 4.21 % alive at the end): an oscillator of 10 cells, period 5 and a methuselah of 6 cells: 355 ([soup](https://vincentbounce.github.io/Tessera/#mode=life&shape=trihex&playRule=B349/S0134/C5&gridSize=48&popStart=random&popDraw=30.7)); **Kagome embers B348/S0134/C5** (5 states: score 0.109, soups settling after 513 to 1,722 generations, 4.24 % alive at the end): an oscillator of 10 cells, period 5 and a methuselah of 9 cells: 498 ([soup](https://vincentbounce.github.io/Tessera/#mode=life&shape=trihex&playRule=B348/S0134/C5&gridSize=48&popStart=random&popDraw=30.7)).
**The truncated square tiling** (4.8.8: octagons and squares; 8 neighbours an octagon, 4 a square), the tetrakis's dual: **Octagon Life B278/S2** (2 states: score 0.13, soups settling after 359 to 5,735 generations, 0.57 % alive at the end): an oscillator of 2 cells, period 2 ([soup](https://vincentbounce.github.io/Tessera/#mode=life&shape=octagons&playRule=B278/S2&gridSize=48&popStart=random&popDraw=30.7)); **Octagon chimes B27/S28** (2 states: score 0.073, soups settling after 473 to 2,464 generations, 0.57 % alive at the end): an oscillator of 2 cells, period 2 ([soup](https://vincentbounce.github.io/Tessera/#mode=life&shape=octagons&playRule=B27/S28&gridSize=48&popStart=random&popDraw=30.7)).
**The snub square tiling** (3.3.4.3.4: squares turned 15° one way and the other, triangles between; 12 neighbours a square, 9 a triangle), Cairo's dual: **Snub square Life B359/S0148/C3** (3 states: score 0.31, soups settling after 265 to 1,638 generations, 4.75 % alive at the end): an oscillator of 4 cells, period 3 and a methuselah of 12 cells: 341 ([soup](https://vincentbounce.github.io/Tessera/#mode=life&shape=snubSquare&playRule=B359/S0148/C3&gridSize=48&popStart=random&popDraw=30.7)); **Snub square fuses B367/S1289/C3** (3 states: score 0.253, soups settling after 350 to 1,924 generations, 2.43 % alive at the end): a methuselah of 12 cells: 1,715 ([soup](https://vincentbounce.github.io/Tessera/#mode=life&shape=snubSquare&playRule=B367/S1289/C3&gridSize=48&popStart=random&popDraw=30.7)).
**The truncated trihexagonal tiling** (4.6.12: dodecagons, hexagons and squares; 12 neighbours a dodecagon, 6 a hexagon, 4 a square), the kisrhombille's dual: **Big rhombitri Life B27/S1389/C3** (3 states: score 0.351, soups settling after 302 to 3,739 generations, 1.13 % alive at the end): a ship of 6 cells, period 4 and an oscillator of 11 cells, period 6 ([soup](https://vincentbounce.github.io/Tessera/#mode=life&shape=bigRhombitri&playRule=B27/S1389/C3&gridSize=48&popStart=random&popDraw=30.7)); **Big rhombitri gliders B245/S2378/C5** (5 states: score 0.273, soups settling after 241 to 3,464 generations, 1.48 % alive at the end): a ship of 25 cells, period 8 and an oscillator of 9 cells, period 12 ([soup](https://vincentbounce.github.io/Tessera/#mode=life&shape=bigRhombitri&playRule=B245/S2378/C5&gridSize=48&popStart=random&popDraw=30.7)).

**The truncated hexagonal tiling** (3.12.12: dodecagons side by side, triangles between; 12 neighbours a dodecagon, 3 a triangle), the triakis triangular's dual: **Dodecagon Life B238/S0457/C5** (5 states: score 0.381, soups settling after 395 to 5,518 generations, 1.12 % alive at the end): an oscillator of 10 cells, period 30 and a methuselah of 7 cells: 699 ([soup](https://vincentbounce.github.io/Tessera/#mode=life&shape=dodecagons&playRule=B238/S0457/C5&gridSize=48&popStart=random&popDraw=30.7)); **Dodecagon sparks B235/S0457/C5** (5 states: score 0.291, soups settling after 243 to 1,249 generations, 1.01 % alive at the end): an oscillator of 10 cells, period 30 and a methuselah of 7 cells: 791 ([soup](https://vincentbounce.github.io/Tessera/#mode=life&shape=dodecagons&playRule=B235/S0457/C5&gridSize=48&popStart=random&popDraw=30.7)).
**Ammann–Beenker's squares and rhombi** (Ammann 1977, Beenker 1982: eightfold, never repeating; built as de Bruijn's tetragrid's dual; 8 to 12 neighbours): **Ammann Life B356/S0345/C4** (4 states: score 0.262, soups settling after 336 to 1,174 generations, 2.56 % alive at the end, oscillators in 25 % of their ash; [soup](https://vincentbounce.github.io/Tessera/#mode=life&shape=ammann&playRule=B356/S0345/C4&gridSize=48&popStart=random&popDraw=30.7)); **Ammann blinkers B38/S013** (2 states: score 0.261, soups settling after 316 to 1,261 generations, 4.83 % alive at the end, oscillators in 100 % of their ash; [soup](https://vincentbounce.github.io/Tessera/#mode=life&shape=ammann&playRule=B38/S013&gridSize=48&popStart=random&popDraw=30.7)). Small starts are not searched on it (no lattice: no patterns yet).
**Hirschhorn's flower** (Hirschhorn and Hunt, 1985: one equilateral pentagon, angles 60°, 160°, 80°, 100°, 140°, six-fold round its middle, never repeating; its middle read off Wikimedia's drawing, 126 tiles, then grown edge to edge six at a time, tools/tilings/flower.js; 7 neighbours a pentagon, 8 for 12 round the middle): **Flower 6 Life B345/S0238** (2 states: score 0.306, soups settling after 311 to 1,397 generations, 4.14 % alive at the end, oscillators in all their ash) ([soup](https://vincentbounce.github.io/Tessera/#mode=life&shape=flower6&playRule=B345/S0238&gridSize=48&popStart=random&popDraw=30.7)); **Flower 6 embers B27/S0345/C5** (5 states: score 0.164, soups settling after 275 to 1,274 generations, 3.3 % alive at the end, oscillators in 75 % of their ash) ([soup](https://vincentbounce.github.io/Tessera/#mode=life&shape=flower6&playRule=B27/S0345/C5&gridSize=48&popStart=random&popDraw=30.7)). No patterns searched: no translation to lay them by (as the hats).
**Rosettes** (Sugimoto's pentagon for n-fold turns, arXiv 2005.08470: A = 180° − 240°/n, B = 360°/n, C = 180° − 120°/n, D = 90° − 60°/n, E = 90° + 60°/n, its sides 1 but DE = 2 sin(B/2); grown from the star of n round their corner B, edge to edge n at a time, tools/tilings/rosette.js, as Hirschhorn's flower, now Flower 6): **Flower 5** (7 neighbours a pentagon, 8 for the 5 round the middle): **Flower 5 Life B368/S3457** (2 states: score 0.246, soups settling after 289 to 3,046 generations, 1.72 % alive at the end, oscillators in all their ash) ([soup](https://vincentbounce.github.io/Tessera/#mode=life&shape=flower5&playRule=B368/S3457&gridSize=48&popStart=random&popDraw=30.7)); **Flower 5 sparks B2/S0345/C5** (5 states: score 0.263, 203 to over 6,000 generations, 3.56 %) ([soup](https://vincentbounce.github.io/Tessera/#mode=life&shape=flower5&playRule=B2/S0345/C5&gridSize=48&popStart=random&popDraw=30.7)). **Flower 7** (7 neighbours, 10 for the 7 round the middle): **Flower 7 Life B36/S3457** (2 states: score 0.426, among the best of all the tilings: soups settling after 420 to 1,864 generations, 1.84 % alive at the end, oscillators in all their ash) ([soup](https://vincentbounce.github.io/Tessera/#mode=life&shape=flower7&playRule=B36/S3457&gridSize=48&popStart=random&popDraw=30.7)); **Flower 7 embers B278/S0345/C5** (5 states: score 0.243, 184 to 1,805 generations, 3.25 %) ([soup](https://vincentbounce.github.io/Tessera/#mode=life&shape=flower7&playRule=B278/S0345/C5&gridSize=48&popStart=random&popDraw=30.7)).
**Ring 12**: **Ring 12 sparks B2/S0345/C5** (5 states: score 0.267, soups settling after 439 to over 6,000 generations (3.71 % alive at the end), oscillators in 58 % of their ash) ([soup](https://vincentbounce.github.io/Tessera/#mode=life&shape=ring12&playRule=B2/S0345/C5&gridSize=48&popStart=random&popDraw=30.7)); **Ring 12 embers B257/S0346/C4** (4 states: score 0.248, soups settling after 355 to 3,188 generations (3.25 % alive at the end), no oscillator in their ash) ([soup](https://vincentbounce.github.io/Tessera/#mode=life&shape=ring12&playRule=B257/S0346/C4&gridSize=48&popStart=random&popDraw=30.7)).
**Ring 9**: **Ring 9 embers B25/S0346/C4** (4 states: score 0.204, soups settling after 272 to 3,741 generations (3.42 % alive at the end), no oscillator in their ash) ([soup](https://vincentbounce.github.io/Tessera/#mode=life&shape=ring9&playRule=B25/S0346/C4&gridSize=48&popStart=random&popDraw=30.7)); **Ring 9 sparks B2/S034/C4** (4 states: score 0.135, soups settling after 305 to 2,929 generations (3.27 % alive at the end), no oscillator in their ash) ([soup](https://vincentbounce.github.io/Tessera/#mode=life&shape=ring9&playRule=B2/S034/C4&gridSize=48&popStart=random&popDraw=30.7)).
**Ring 8**: **Ring 8 embers B267/S0346/C4** (4 states: score 0.195, soups settling after 324 to 1,505 generations (3.13 % alive at the end), no oscillator in their ash) ([soup](https://vincentbounce.github.io/Tessera/#mode=life&shape=ring8&playRule=B267/S0346/C4&gridSize=48&popStart=random&popDraw=30.7)); **Ring 8 sparks B25/S034/C4** (4 states: score 0.147, soups settling after 237 to 3,691 generations (3.13 % alive at the end), no oscillator in their ash) ([soup](https://vincentbounce.github.io/Tessera/#mode=life&shape=ring8&playRule=B25/S034/C4&gridSize=48&popStart=random&popDraw=30.7)).
**Ring 7**: **Ring 7 sparks B2/S0345/C5** (5 states: score 0.178, soups settling after 156 to over 6,000 generations (3.3 % alive at the end), oscillators in 67 % of their ash) ([soup](https://vincentbounce.github.io/Tessera/#mode=life&shape=ring7&playRule=B2/S0345/C5&gridSize=48&popStart=random&popDraw=30.7)); **Ring 7 embers B267/S0346/C4** (4 states: score 0.103, soups settling after 351 to 1,100 generations (3.22 % alive at the end), no oscillator in their ash) ([soup](https://vincentbounce.github.io/Tessera/#mode=life&shape=ring7&playRule=B267/S0346/C4&gridSize=48&popStart=random&popDraw=30.7)).

Since 2026-11-03 (mirror7-sphere branch) a ring's hole is a cell too, its n sides each a tile's (n neighbours: 12 for Ring 12), on the plane as on its sphere; their rules were searched with it a wall, their patterns at the middle found again with it alive (tools/tilings/centred.js): Ring 7's and Ring 12's oscillators of period 5 hold it, it changes state.
**Flower 8**: **Flower 8 Life B345/S0239** (2 states: score 0.185, soups settling after 419 to 1,430 generations (3.56 % alive at the end), oscillators in 58 % of their ash) ([soup](https://vincentbounce.github.io/Tessera/#mode=life&shape=flower8&playRule=B345/S0239&gridSize=48&popStart=random&popDraw=30.7)); **Flower 8 sparks B36/S3457** (2 states: score 0.156, soups settling after 312 to 2,417 generations (1.35 % alive at the end), oscillators in all their ash) ([soup](https://vincentbounce.github.io/Tessera/#mode=life&shape=flower8&playRule=B36/S3457&gridSize=48&popStart=random&popDraw=30.7)).
**Flower 4**: **Flower 4 Life B345/S0457** (2 states: score 0.208, soups settling after 121 to 774 generations (3.02 % alive at the end), oscillators in all their ash) ([soup](https://vincentbounce.github.io/Tessera/#mode=life&shape=flower4&playRule=B345/S0457&gridSize=48&popStart=random&popDraw=30.7)); **Flower 4 embers B257/S034/C4** (4 states: score 0.159, soups settling after 146 to over 6,000 generations (3.27 % alive at the end), no oscillator in their ash) ([soup](https://vincentbounce.github.io/Tessera/#mode=life&shape=flower4&playRule=B257/S034/C4&gridSize=48&popStart=random&popDraw=30.7)).
**Flower 3**: **Flower 3 Life B37/S0345** (2 states: score 0.196, soups settling after 116 to 1,189 generations (3.16 % alive at the end), oscillators in all their ash) ([soup](https://vincentbounce.github.io/Tessera/#mode=life&shape=flower3&playRule=B37/S0345&gridSize=48&popStart=random&popDraw=30.7)); **Flower 3 sparks B345/S023** (2 states: score 0.156, soups settling after 236 to 781 generations (4.25 % alive at the end), oscillators in 83 % of their ash) ([soup](https://vincentbounce.github.io/Tessera/#mode=life&shape=flower3&playRule=B345/S023&gridSize=48&popStart=random&popDraw=30.7)).
**The 16th 2-uniform tiling's dual** (its tiling [3.3.4.3.4; 3.3.3.4.4], snub square and elongated triangular corners, read off Wikimedia's 2-uniform_n16.svg: a square lattice of side 4 cos 15° − 2 sin 15°, 12 corners a cell; its dual 12 pentagons of two kinds a cell, 7 neighbours each, turning by quarter turns, never mirrored): **Dual 16 gliders B236/S046/C4** (4 states: score 0.204, soups settling after 361 to 2,560 generations, 1.56 % alive at the end): ships of 7 cells, period 10, and of 12, period 5 ([soup](https://vincentbounce.github.io/Tessera/#mode=life&shape=dual16&playRule=B236/S046/C4&gridSize=48&popStart=random&popDraw=30.7), [ship](https://vincentbounce.github.io/Tessera/#mode=life&shape=dual16&playRule=B236/S046/C4&gridSize=48&popStart=draw&popCells=72,6:7.AB5.BA2.A3.AB!)); **Dual 16 ships B237/S056/C4** (4 states: score 0.147, soups settling after 407 to 4,433 generations, 1.79 % alive at the end): ships of 7 cells, period 10 ([soup](https://vincentbounce.github.io/Tessera/#mode=life&shape=dual16&playRule=B237/S056/C4&gridSize=48&popStart=random&popDraw=30.7), [ship](https://vincentbounce.github.io/Tessera/#mode=life&shape=dual16&playRule=B237/S056/C4&gridSize=48&popStart=draw&popCells=72,6:.B4.ABA.A3.AB!)). No methuselah: its small starts all end by gen 40, their ships flying off.
**Dual 314** (the dual of the 5-uniform tiling no. 314: pentagons of 5 kinds): **Dual 314 gliders B258/S0456/C4** (4 states: score 0.121, soups settling after 296 to 2,584 generations (2.92 % alive at the end), a ship of 5 cells, period 8 and a methuselah of 9 cells: 190) ([soup](https://vincentbounce.github.io/Tessera/#mode=life&shape=dual314&playRule=B258/S0456/C4&gridSize=48&popStart=random&popDraw=30.7)); **Dual 314 ships B25/S0456/C4** (4 states: score 0.083, soups settling after 296 to 1,721 generations (2.95 % alive at the end), a ship of 5 cells, period 8 and a methuselah of 9 cells: 190) ([soup](https://vincentbounce.github.io/Tessera/#mode=life&shape=dual314&playRule=B25/S0456/C4&gridSize=48&popStart=random&popDraw=30.7)).
**Dual 56** (the dual of the 3-uniform tiling no. 56: pentagons of 3 kinds): **Dual 56 gliders B246/S0467/C5** (5 states: score 0.084, soups settling after 236 to over 6,000 generations (2.24 % alive at the end), a ship of 10 cells, period 10) ([soup](https://vincentbounce.github.io/Tessera/#mode=life&shape=dual56&playRule=B246/S0467/C5&gridSize=48&popStart=random&popDraw=30.7)); **Dual 56 ships B25/S046/C5** (5 states: score 0.069, soups settling after 228 to 3,603 generations (2.32 % alive at the end), a ship of 10 cells, period 10) ([soup](https://vincentbounce.github.io/Tessera/#mode=life&shape=dual56&playRule=B25/S046/C5&gridSize=48&popStart=random&popDraw=30.7)).

<p align="center"><br><br>* * *<br>&nbsp;</p>

## 🎲 Densities: how full a start should be

For each rule offered, 300 random starts at each density in a patch of radius 3 (squares 49 cells, triangles 73, hexagons 37, Cairo 47) on a 64 × 64 torus, up to 4,000 generations: the mean lifetime (generations before the run repeats), and in brackets the longest (4,000: still going at the cap). Dense starts last longer on average; the records often come from sparse ones, which mostly die at once.

| Grid | Rule | 10 % | 20 % | 30 % | 40 % | 50 % | 60 % | 70 % |
|---|---|--:|--:|--:|--:|--:|--:|--:|
| Squares | B2/S | 2,721 (4,000) | 3,920 (4,000) | 3,987 (4,000) | 3,987 (4,000) | 4,000 (4,000) | 3,987 (4,000) | 3,987 (4,000) |
| Squares | B2/S/C3 | 106 (1,633) | 140 (2,532) | 207 (1,935) | 251 (2,718) | 220 (2,273) | 185 (2,131) | 143 (1,740) |
| Squares | B2/S345/C4 | 83 (4,000) | 64 (1,402) | 113 (4,000) | 163 (4,000) | 164 (2,800) | 204 (2,578) | 209 (4,000) |
| Squares | B3/S1234 | 29 (151) | 108 (152) | 132 (156) | 131 (150) | 130 (150) | 129 (144) | 129 (147) |
| Squares | B3/S12345 | 43 (296) | 137 (312) | 163 (338) | 164 (277) | 158 (302) | 157 (326) | 160 (307) |
| Squares | B3/S23 | 3 (324) | 78 (2,791) | 163 (3,348) | 228 (4,000) | 213 (2,533) | 218 (2,900) | 178 (3,153) |
| Squares | B36/S23 | 4 (529) | 62 (1,133) | 112 (1,774) | 128 (1,513) | 147 (2,123) | 150 (1,621) | 162 (1,936) |
| Squares | B3678/S34678 | 2 (8) | 4 (60) | 8 (62) | 14 (78) | 20 (136) | 25 (216) | 32 (123) |
| Triangles | B3/S23 | 134 (4,000) | 299 (4,000) | 350 (4,000) | 410 (4,000) | 392 (4,000) | 251 (3,776) | 196 (3,657) |
| Triangles | B34/S2/C4 | 56 (3,226) | 157 (3,600) | 225 (4,000) | 206 (4,000) | 245 (4,000) | 279 (4,000) | 182 (4,000) |
| Triangles | B45/S345/C4 | 30 (1,947) | 126 (4,000) | 450 (4,000) | 645 (4,000) | 690 (4,000) | 630 (4,000) | 507 (4,000) |
| Hexagons | B1/S0123456 | 39 (63) | 37 (63) | 35 (63) | 33 (63) | 33 (63) | 32 (63) | 31 (56) |
| Hexagons | B2/S24/C3 | 102 (4,000) | 202 (4,000) | 446 (4,000) | 272 (4,000) | 440 (4,000) | 406 (4,000) | 532 (4,000) |
| Hexagons | B2/S34 | 3 (27) | 9 (98) | 14 (62) | 18 (76) | 23 (209) | 26 (75) | 32 (88) |
| Hexagons | B234/S1234 | 541 (1,549) | 821 (4,000) | 841 (1,235) | 846 (1,309) | 846 (1,326) | 846 (1,248) | 835 (1,187) |
| Hexagons | B234/S234 | 345 (2,336) | 960 (2,051) | 1,073 (1,749) | 1,092 (1,947) | 1,103 (1,764) | 1,096 (1,819) | 1,080 (1,723) |
| Hexagons | B24/S134/C4 | 17 (539) | 60 (1,362) | 135 (3,599) | 110 (1,942) | 146 (4,000) | 149 (2,344) | 195 (2,893) |
| Hexagons | B24/S35 | 3 (24) | 8 (47) | 15 (79) | 18 (121) | 22 (80) | 26 (111) | 30 (102) |
| Hexagons | B2o/S2m34 | 2 (7) | 3 (22) | 8 (101) | 12 (84) | 20 (152) | 24 (211) | 33 (207) |
| Hexagons | B34/S123/C3 | 2 (31) | 7 (93) | 16 (84) | 28 (123) | 34 (175) | 36 (150) | 33 (131) |
| Cairo | B23/S6/C3 | 9 (904) | 19 (526) | 55 (1,716) | 108 (2,301) | 142 (4,000) | 142 (4,000) | 141 (3,081) |
| Cairo | B2347/S35/C3 | 164 (4,000) | 999 (4,000) | 2,106 (4,000) | 2,539 (4,000) | 2,686 (4,000) | 2,855 (4,000) | 2,768 (4,000) |
| Cairo | B24/S346/C4 | 6 (70) | 208 (4,000) | 716 (4,000) | 1,276 (4,000) | 1,862 (4,000) | 2,395 (4,000) | 2,966 (4,000) |
| Cairo | B34/S23 | 2 (12) | 5 (56) | 14 (87) | 24 (166) | 28 (148) | 33 (195) | 29 (216) |

<p align="center"><br><br>* * *<br>&nbsp;</p>

## 🕯 Faders: 25 states

The rules may now have up to 25 states (23 dying stages; with colours, as many as a cell's byte holds: 22 for twelve). **Faders** (B2/S2/C25, Rudy Rucker and John Walker's, from MCell's collection; see [LifeWiki's Generations rules](https://conwaylife.com/wiki/OCA:Fireworks)) is on the squares: Life crossed with Brian's Brain, its sparks wandering in long fading trails. On a soup (128 × 128, 30 % alive) it stays lively, about 2 % of the cells alive and 30 % dying, still going after 3,000 generations. [Faders](https://vincentbounce.github.io/Tessera/#mode=life&shape=squares&playRule=B2/S2/C25&gridSize=128).

<p align="center"><br><br>* * *<br>&nbsp;</p>

## ☄ Trails: rules with many states on the tilings

With room for up to 25 states, a search on the tilings (tools/tilings/states.js): every B (2 or 3, and up to one more count) / S (up to two counts) / C (8, 12, 16, 25), one soup each on ~1,500 cells; the lively ones (0.3 to 8 % alive, 300 generations or more) given 150 small random starts (3 × 3 lattice cells) on ~4,000 cells, for the ships they leave. Long dying trails make ships common: a ship's back is shielded by its own fading cells. Six rules, one a tiling, each with its most common ship (the sparsest rules tried again with 120 of them: tetrakis's) (checked in the app: it flies every way its tiling turns or mirrors):

| Tiling | Rule | Its ship | How common | Soups |
|---|---|---|---|---|
| Prismatic | [**Prism trails** B2/S1/C8](https://vincentbounce.github.io/Tessera/#mode=life&shape=prismatic&playRule=B2/S1/C8&gridSize=48&popStart=random&popDraw=30.7) | period 4 · 5 live cells and 18 dying | 412 of the 436 ships of 150 starts | break up into them within a hundred generations |
| Rhombille | [**Rhombille trails** B2/S28/C8](https://vincentbounce.github.io/Tessera/#mode=life&shape=rhombille&playRule=B2/S28/C8&gridSize=48&popStart=random&popDraw=30.7) | period 3 · 3 live and 26 dying (3 kinds) | 125 of 314 | simmer for thousands of generations, then end in ships going round |
| Capital I | [**I trails** B2/S24/C8](https://vincentbounce.github.io/Tessera/#mode=life&shape=capitalI&playRule=B2/S24/C8&gridSize=48&popStart=random&popDraw=30.7) | period 3 · 4 live and 10 dying | 19 of 21 | end in ships within a few dozen generations |
| Pythagoras | [**Pythagoras trails** B23/S13/C8](https://vincentbounce.github.io/Tessera/#mode=life&shape=pythagoras&playRule=B23/S13/C8&gridSize=48&popStart=random&popDraw=30.7) | period 2 · 3 live and 9 dying (13 kinds) | 23 of 102 | end in ships within a few hundred generations |
| Type 15 | [**Type 15 trails** B24/S13/C12](https://vincentbounce.github.io/Tessera/#mode=life&shape=type15&playRule=B24/S13/C12&gridSize=48&popStart=random&popDraw=30.7) | period 14 · 5 live and 24 dying (5 kinds) | 53 of 218 | end in ships within about 150 generations |
| Tetrakis | [**Tetrakis trails** B34/S23/C12](https://vincentbounce.github.io/Tessera/#mode=life&shape=tetrakis&playRule=B34/S23/C12&gridSize=48&popStart=random&popDraw=30.7) | period 3 · 6 live cells and 24 dying (a dozen kinds) | 9 of 26, from the sparsest rules' starts | last thousands of generations: the first ships on tetrakis |

On a small torus their soups end in long loops (periods 68 to 340): their ships going round. None on Penrose's rhombi or the spectres (no lattice: a ship has no copy of itself to come back on), and only rare ones on the florets (B25/S25/C8, period 25), kisrhombille (B34/S13/C8, period 4) and rhombitri (B23/S06/C8, period 38); none so far on the snub and the 14th pentagon.

<p align="center"><br><br>* * *<br>&nbsp;</p>

## ⚔ Battles in a hexagon

Every rule on hexagons with B starting at 2 or 3 (up to 3 digits) and S up to 4 digits (1,782 of them), played as the app plays colours (a newborn takes the colour most of its live neighbours have; on a tie, the one missing, else none) in a hexagon of ⌀ 32 (about 800 cells), soups of 35 % in 3 and in 6 equal slices from its corners, up to 2,000 generations. A battle's length: the generations with two colours or more alive; its balance as the hunt's (1: every colour spreading as much). The chaotic rules (B2…, a quarter of the cells always alive) last and stay even, but boil; kept, those thinly alive (1 to 12 %), then measured again over 8 soups:

| Rule | 3 colours | 6 colours |
|---|---|---|
| [**Hex battle** B346/S2356](https://vincentbounce.github.io/Tessera/#mode=life&shape=hex&playRule=B346/S2356&teams=6&gridSize=32&gridWalls=1&popStart=random&popDraw=35.1) | 600 generations, balance 0.62, 8.5 % alive | 597, 0.49, 5.2 % |
| [**Hex war** B346/S0124](https://vincentbounce.github.io/Tessera/#mode=life&shape=hex&playRule=B346/S0124&teams=6&gridSize=32&gridWalls=1&popStart=random&popDraw=35.1) | 1,486, 0.51, 3.4 % | 1,504, 0.38, 7.7 % |
| B34/S2356 | 657, 0.57, 7.2 % | 587, 0.52, 2.1 % |
| B346/S1245 | 349, 0.66, 6.0 % | 397, 0.63, 2.1 % |
| B346/S1346 | 309, 0.74, 2.8 % | 235, 0.67, 1.4 % |
| Life B3/S23, for comparison | 27, 0.73 | 27, 0.70 |

<p align="center"><br><br>* * *<br>&nbsp;</p>

## 🌗 The grids that never repeat, searched again in a circle (night of 2026-10-21)

Their first searches ran on square patches; the app plays them in a circle now (Ammann in an octagon). The same search again (tools/tilings/search.js, every B / S / C up to their most neighbours, 4 workers; the square patches' logs kept in tools/tilings/out/square-patches), its two best by score against Life beside the two rules in the menu (in the new top 8: its place). Not in the menu yet:

| Grid | In the menu | Best in a circle | Score | Soups settle after | Alive at the end | Oscillators in the ash |
|---|---|---|---|---|---|---|
| Penrose | Penrose Life B3/S023 · Penrose stars B39/S0239 (8th, 0.199) | [B39/S023](https://vincentbounce.github.io/Tessera/#mode=life&shape=penrose&playRule=B39/S023&gridSize=48&popStart=random&popDraw=30.7) | 0.476 | 362–1,361 | 2.18 % | 50 % |
|  |  | [B368/S1245/C5](https://vincentbounce.github.io/Tessera/#mode=life&shape=penrose&playRule=B368/S1245/C5&gridSize=48&popStart=random&popDraw=30.7) | 0.354 | 368–1,670 | 2.84 % | 25 % |
| Spectre | Spectre Life B25/S357 · Spectre sparks B23/S036/C4 | [B25/S356](https://vincentbounce.github.io/Tessera/#mode=life&shape=spectre&playRule=B25/S356&gridSize=48&popStart=random&popDraw=30.7) | 0.152 | 524–1,723 | 1.12 % | all |
|  |  | [B236/S0356/C4](https://vincentbounce.github.io/Tessera/#mode=life&shape=spectre&playRule=B236/S0356/C4&gridSize=48&popStart=random&popDraw=30.7) | 0.122 | 275–2,003 | 3.96 % | none |
| Ammann (octagon) | Ammann Life B356/S0345/C4 · Ammann blinkers B38/S013 (8th, 0.125) | [B456/S2456](https://vincentbounce.github.io/Tessera/#mode=life&shape=ammann&playRule=B456/S2456&gridSize=48&popStart=random&popDraw=30.7) | 0.296 | 274–over 6,000 | 4.25 % | 83 % |
|  |  | [B39/S0138](https://vincentbounce.github.io/Tessera/#mode=life&shape=ammann&playRule=B39/S0138&gridSize=48&popStart=random&popDraw=30.7) | 0.27 | 385–1,486 | 5.11 % | all |
| Hats | Hat comets B245/S134/C5 · Hat bats B257/S367 | [B2/S0345/C4](https://vincentbounce.github.io/Tessera/#mode=life&shape=hats&playRule=B2/S0345/C4&gridSize=48&popStart=random&popDraw=30.7) | 0.294 | 212–2,953 | 3.99 % | 75 % |
|  |  | [B267/S35](https://vincentbounce.github.io/Tessera/#mode=life&shape=hats&playRule=B267/S35&gridSize=48&popStart=random&popDraw=30.7) | 0.157 | 419–1,440 | 0.72 % | all |
| Flower 3 | Flower 3 Life B37/S0345 (8th, 0.096) · Flower 3 sparks B345/S023 | [B267/S0346/C4](https://vincentbounce.github.io/Tessera/#mode=life&shape=flower3&playRule=B267/S0346/C4&gridSize=48&popStart=random&popDraw=30.7) | 0.21 | 313–5,421 | 3.02 % | none |
|  |  | [B2/S034/C4](https://vincentbounce.github.io/Tessera/#mode=life&shape=flower3&playRule=B2/S034/C4&gridSize=48&popStart=random&popDraw=30.7) | 0.142 | 384–4,428 | 3.19 % | none |
| Flower 4 | Flower 4 Life B345/S0457 · Flower 4 embers B257/S034/C4 | [B37/S0345](https://vincentbounce.github.io/Tessera/#mode=life&shape=flower4&playRule=B37/S0345&gridSize=48&popStart=random&popDraw=30.7) | 0.362 | 165–1,067 | 3.33 % | all |
|  |  | [B37/S3457](https://vincentbounce.github.io/Tessera/#mode=life&shape=flower4&playRule=B37/S3457&gridSize=48&popStart=random&popDraw=30.7) | 0.29 | 204–2,120 | 2.41 % | all |
| Flower 5 | Flower 5 Life B368/S3457 · Flower 5 sparks B2/S0345/C5 | [B378/S0345](https://vincentbounce.github.io/Tessera/#mode=life&shape=flower5&playRule=B378/S0345&gridSize=48&popStart=random&popDraw=30.7) | 0.288 | 137–758 | 3.59 % | all |
|  |  | [B27/S0345/C5](https://vincentbounce.github.io/Tessera/#mode=life&shape=flower5&playRule=B27/S0345/C5&gridSize=48&popStart=random&popDraw=30.7) | 0.247 | 199–over 6,000 | 3.36 % | 67 % |
| Flower 6 | Flower 6 Life B345/S0238 (4th, 0.089) · Flower 6 embers B27/S0345/C5 | [B345/S023](https://vincentbounce.github.io/Tessera/#mode=life&shape=flower6&playRule=B345/S023&gridSize=48&popStart=random&popDraw=30.7) | 0.391 | 271–1,190 | 3.76 % | 92 % |
|  |  | [B2/S0345/C5](https://vincentbounce.github.io/Tessera/#mode=life&shape=flower6&playRule=B2/S0345/C5&gridSize=48&popStart=random&popDraw=30.7) | 0.212 | 356–3,177 | 3.42 % | 75 % |
| Flower 7 | Flower 7 Life B36/S3457 · Flower 7 embers B278/S0345/C5 | [B258/S0345/C5](https://vincentbounce.github.io/Tessera/#mode=life&shape=flower7&playRule=B258/S0345/C5&gridSize=48&popStart=random&popDraw=30.7) | 0.149 | 179–over 6,000 | 3.39 % | 58 % |
|  |  | [B345/S0239](https://vincentbounce.github.io/Tessera/#mode=life&shape=flower7&playRule=B345/S0239&gridSize=48&popStart=random&popDraw=30.7) | 0.145 | 446–1,299 | 3.88 % | 83 % |
| Flower 8 | Flower 8 Life B345/S0239 · Flower 8 sparks B36/S3457 | [B346/S0238](https://vincentbounce.github.io/Tessera/#mode=life&shape=flower8&playRule=B346/S0238&gridSize=48&popStart=random&popDraw=30.7) | 0.184 | 317–1,052 | 3.59 % | 42 % |
|  |  | [B25/S0345/C5](https://vincentbounce.github.io/Tessera/#mode=life&shape=flower8&playRule=B25/S0345/C5&gridSize=48&popStart=random&popDraw=30.7) | 0.126 | 244–1,568 | 3.16 % | 33 % |

<p align="center"><br><br>* * *<br>&nbsp;</p>

## ⚔ Battles on the natural rhombi, by climbing (night of 2026-10-21)

From each grid's rules (the menu's, Hex battle's and Hex war's, Life's), in a hexagon of ⌀ 32, 3 and 6 colours as the app plays them (soups of 35 %, 3 each, their median): the 6 best kept, each changed by a digit (one more or one fewer in B or in S), 4 rounds (Rhombitri 470 rules, Kisrhombille 385, Dual 314 266). A battle: the generations with two colours alive, × its balance; thinly alive only (1 to 12 %); counts of 10 and more left out (a digit a count). Not in the menu yet:

| Grid | Rule | 3 colours | 6 colours |
|---|---|---|---|
| Dual 314 | [**B346/S01458**](https://vincentbounce.github.io/Tessera/#mode=life&shape=dual314&playRule=B346/S01458&teams=6&gridSize=32&gridWalls=1&popStart=random&popDraw=35.1) | 1,324 generations, balance 0.64, 1.4 % alive | 978, 0.59, 1.3 % (in the app: 2 colours or more still alive at 1,500) |
| Dual 314 | B3468/S01458 | 1,500 (the cap), 0.53, 9.1 % | 1,013, 0.54, 1.1 % |
| Dual 314 | B37/S23568 | 1,420, 0.51, 7.7 % | 1,001, 0.39, 2.5 % |
| Rhombitri | [**B3/S02358**](https://vincentbounce.github.io/Tessera/#mode=life&shape=rhombitri&playRule=B3/S02358&teams=6&gridSize=32&gridWalls=1&popStart=random&popDraw=35.1) | 465, 0.62, 5.4 % | 397, 0.48, 5.9 % |
| Rhombitri | B3/S02359 | 511, 0.39, 3.6 % | 506, 0.48, 6.4 % |
| Rhombitri | B3459/S23 | 280, 0.69, 9.8 % | 615, 0.40, 10.5 % |
| Kisrhombille | B3/S169 | 142, 0.52, 7.8 % | 254, 0.41, 9.6 % (none long: its 16 neighbours) |

<p align="center"><br><br>* * *<br>&nbsp;</p>

## ◺ The pinwheel (Conway and Radin, 1994)

A right triangle, its legs 1 and 2, cut in 5 of itself √5 smaller (the altitude to its hypotenuse; the larger part's corners at its two ends, and the rectangle between cut along its other diagonal: two of the five the mirror of the others), again and again: it never repeats, its tiles turned ever more ways (round as a disc, in a circle). Not edge to edge: a corner on another's side kept as a corner of that side too (its neighbours by a shared corner, 9 to 17 a tile inside). Searched as the others (tools/tilings/search.js, 103,448 rules, 4 workers): the highest scores against Life of all the grids.

| Rule | Score | Soups settle after | Alive at the end | Oscillators in the ash |
|---|---|---|---|---|
| [**Pinwheel Life B37/S016**](https://vincentbounce.github.io/Tessera/#mode=life&shape=pinwheel&playRule=B37/S016&gridSize=48&popStart=random&popDraw=30.7) | 0.897 | 407–2,016 | 2.41 % | all |
| [**Pinwheel sparks B389/S0168**](https://vincentbounce.github.io/Tessera/#mode=life&shape=pinwheel&playRule=B389/S0168&gridSize=48&popStart=random&popDraw=30.7) | 0.788 | 240–2,567 | 2.36 % | 83 % |
| B379/S0178 | 0.772 | 321–1,387 | 2.53 % | all |
| B389/S0169 | 0.675 | 246–1,656 | 2.5 % | 92 % |

<p align="center"><br><br>* * *<br>&nbsp;</p>

## ⚔ Long-lasting war B346/S01458, measured on every grid

Found on Dual 314, tried on the others in the app itself: walls, ⌀ 32, soups of 35 %, colours as many as fair (3, else 2 or 4; Penrose 5), 3 soups each, up to 2,000 generations. w: one colour left at that generation; p: the colours at peace, frozen side by side, from that one; 2,000+: still at war.

| Grid | Colours: its 3 soups |
|---|---|
| Squares | 2: 2,000+ · 1,326 w · 1,421 w — 4: 1,656 w · 1,643 w · 2,000+ |
| Triangles | 2: 668 w · 983 w · 963 w — 3: 1,526 w · 1,855 w · 1,353 w |
| Kites | 2: 2,000+ · 954 w · 828 w — 3: 1,218 w · 1,352 w · 1,299 w |
| Penrose | 5: 1,388 w · 1,353 w · 1,844 w |
| Ammann | 2: 1,907 w · 1,238 w · 993 w — 4: 1,742 w · 2,000+ · 1,622 w |
| Rhombille | 2: 1,376 w · 1,670 w · 2,000+ — 3: 2,000+ · 1,450 w · 2,000+ |
| Rhombitri | 2: 1,651 w · 1,329 w · 2,000+ — 3: 2,000+ · 2,000+ · 1,294 w |
| Florets | 2: 1,270 w · 1,275 w · 987 w — 3: 1,645 w · 890 w · 763 w |
| Snub | 2 and 3: all 2,000+ |
| Tetrakis | 2: 1,071 w · 1,983 w · 1,560 w — 4: 2,000+ · 2,000+ · 907 w |
| Kisrhombille | 2: 1,916 w · 1,532 w · 2,000+ — 3: 1,456 w · 864 w · 1,036 w |
| Trihex | 2: 1,224 w · 255 w · 990 w — 3: 836 w · 857 w · 1,758 w |
| Snub square | 2: all 2,000+ — 4: 2,000+ · 1,851 w · 2,000+ |
| Dual 56 | 2: 934 w · 1,118 w · 456 w — 3: 637 w · 862 w · 1,052 w |
| Dual 314 | 2: 753 w · 1,030 p · 1,027 p — 3: 1,325 w · 1,327 p · 935 p |
| Cairo, Prismatic, Dodecagons, Dual 16 | at peace after 250 to 560 |
| Big rhombitri | at peace after 32 to 49 |
| Flowers 3 to 8, Rings 7 to 12 | at peace after 150 to 480 |

In the menu where it is a war (the first 15), with these numbers; taken out of the others.

<p align="center"><br><br>* * *<br>&nbsp;</p>

## ❄ Rhombs 12: de Bruijn's twelvefold

De Bruijn's multigrid (1981) with 6 families of lines 30° apart, all moved by ½ (never three through a point; the whole twelvefold round the middle, a star of 12 thin rhombi there): squares and 30° and 60° rhombi, never repeating (Ammann's is the same with 4 families: one function, DEBRUIJN, for both). In a dodecagon, its sides along the tiles'; 12 colours of 152 cells each at ⌀ 48. Searched as the others (103,448 rules):

| Rule | Score | Soups settle after | Alive at the end | Oscillators in the ash |
|---|---|---|---|---|
| [**Rhombs 12 Life B39/S0238**](https://vincentbounce.github.io/Tessera/#mode=life&shape=rhombs12&playRule=B39/S0238&gridSize=48&popStart=random&popDraw=30.7) | 0.371 | 406–1,963 | 2.53 % | 67 % |
| [**Rhombs 12 embers B39/S3457/C4**](https://vincentbounce.github.io/Tessera/#mode=life&shape=rhombs12&playRule=B39/S3457/C4&gridSize=48&popStart=random&popDraw=30.7) | 0.324 | 332–1,430 | 2.13 % | 33 % |
| B38/S023 | 0.254 | 360–1,155 | 2.3 % | 50 % |

<p align="center"><br><br>* * *<br>&nbsp;</p>

## ✽ The flowers' letters: by a side or by a corner only

On the flowers a pentagon's neighbours touch it either by a side or by a corner only. A rule can tell them apart: after a count, `v` and the numbers (0 to 3) of its live neighbours that touch by a corner only (`5v0`: 5 live ones, none of them by a corner only; `6v12`: 6, one or two of them by a corner only; a count without `v`, whatever they are). `v`, not Hensel's letters (a, c… already said where the live ones sit on squares and hexagons). Searched from each flower's best rules, every letter added or taken away one at a time (12 soups each, scored as the others): three flowers gain, Flowers 3, 5 and 6 don't.

| Rule | Score | Without letters | Soups settle after | Alive at the end | Oscillators in the ash |
|---|---|---|---|---|---|
| [**Flower 8 letters B36v129/S3457v2**](https://vincentbounce.github.io/Tessera/#mode=life&shape=flower8&playRule=B36v129/S3457v2&gridSize=48&popStart=random&popDraw=30.7) | 0.472 | B346/S0238 0.184 | 93–1,878 | 2.04 % | 100 % |
| [Flower 4 letters B345/S023v01](https://vincentbounce.github.io/Tessera/#mode=life&shape=flower4&playRule=B345/S023v01&gridSize=48&popStart=random&popDraw=30.7) | 0.444 | B37/S0345 0.362 | 232–918 | 4.17 % | 100 % |
| [**Flower 7 letters B25v08/S0345/C5**](https://vincentbounce.github.io/Tessera/#mode=life&shape=flower7&playRule=B25v08/S0345/C5&gridSize=48&popStart=random&popDraw=30.7) | 0.311 | B258/S0345/C5 0.149 | 124–6,000+ | 4.08 % | 75 % |

<p align="center"><br><br>* * *<br>&nbsp;</p>

## ⟐ Stellated blocks: lattice gases (Tim Tyler's cell-auto.com)

On [cell-auto.com/isometric](https://cell-auto.com/isometric/), Tim Tyler's isometric neighbourhoods: the Margolus one (squares, blocks of 4), the Q*Bert one (hexagons, blocks of 3 round a corner: already the hexagons' blocks here; its rule on his page is **Single rotation**, a lone cell turned a step round its block, the others kept, able to compute anything as the billiard balls) and the stellated ones, where the blocks stay put and each cell is first swapped with the one across its side away from the block's corner (the next block's facing it), then the block's rule: particles flying from block to block. A rule of them ends with `*`.

| Rule | Grid | What it does |
|---|---|---|
| [**FHP gas**](https://vincentbounce.github.io/Tessera/#mode=rewind&shape=triangles&playRule=M0,8,16,24,32,40,48,56,1,18,17,25,33,41,49,57,2,10,36,26,34,21,50,58,3,11,19,27,35,43,51,59,4,12,20,28,9,44,52,60,5,13,42,29,37,45,53,61,6,14,22,30,38,46,54,62,7,15,23,31,39,47,55,63*&gridSize=48) | Triangles, in hexagons of 6 (the Star of David neighbourhood) | Frisch, Hasslacher and Pomeau's (1986): particles fly straight on, two head on turn a sixth of a turn, three a third apart go back where they came from; on a large scale, a fluid (Navier–Stokes) |
| [**HPP gas**](https://vincentbounce.github.io/Tessera/#mode=rewind&shape=tetrakis&playRule=M0,4,8,12,1,10,9,13,2,6,5,14,3,7,11,15*&gridSize=48) | Tetrakis, in squares of 4 (the isometric von Neumann neighbourhood) | Hardy, de Pazzis and Pomeau's (1973): the same on squares, two head on turn a quarter |

Both keep their particles and run back (a permutation of each block's states). Morita and Ueno's universal rules on the isometric von Neumann neighbourhood: their pages are gone (the link on cell-auto.com no longer answers), not added.

<p align="center"><br><br>* * *<br>&nbsp;</p>

## ❊ Mirror 7: the mirrored 7-fold rosette

From Wikimedia's [Pentagonal tiling with 7-fold rotational symmetry](https://commons.wikimedia.org/wiki/File:Pentagonal_tiling_with_7-fold_rotational_symmetry.svg): one pentagon, a house (a 1 × 4 sin(180°/7) rectangle under a triangle of sides 2, its top 360°/7), 7 round the middle, then in 14 cones round it (along the 7 axes through a tile and the 7 between), rows across them, j tiles pointing in then j pointing out, their tops between the next row's; mirrored along each axis, unlike the flowers' spiral. Built from that rule (HOUSES, any n): its 168 tiles as drawn, all found again. Searched as the others (103,448 rules, then their letters): nothing Life-like, its best far below the other flowers'.

| Rule | Score | Soups settle after | Alive at the end | Oscillators in the ash |
|---|---|---|---|---|
| [Mirror 7 embers B248/S0348/C4](https://vincentbounce.github.io/Tessera/#mode=life&shape=mirror7&playRule=B248/S0348/C4&gridSize=48&popStart=random&popDraw=30.7) | 0.023 | 158–668 | 3.45 % | 0 % |
| [Mirror 7 sparks B24/S0346/C4](https://vincentbounce.github.io/Tessera/#mode=life&shape=mirror7&playRule=B24/S0346/C4&gridSize=48&popStart=random&popDraw=30.7) | 0.009 | 226–609 | 3.53 % | 0 % |

<p align="center"><br><br>* * *<br>&nbsp;</p>

## ✱ Mirror 8: the mirrored 8-fold rosette

Mirror 7's construction for 8 (HOUSES(8)): 8 houses round the middle, then 16 cones. Searched as the others (103,448 rules, 1,152 candidates, 8 minutes): three times Mirror 7's best, oscillators in the ash.

| Rule | Score | Soups settle after | Alive at the end | Oscillators in the ash |
|---|---|---|---|---|
| [Mirror 8 embers B26/S0345/C4](https://vincentbounce.github.io/Tessera/#mode=life&shape=mirror8&playRule=B26/S0345/C4&gridSize=48&popStart=random&popDraw=30.7) | 0.069 | 726–2,826 | 3.53 % | 42 % |
| [Mirror 8 sparks B248/S0346/C4](https://vincentbounce.github.io/Tessera/#mode=life&shape=mirror8&playRule=B248/S0346/C4&gridSize=48&popStart=random&popDraw=30.7) | 0.041 | 223–1,489 | 3.39 % | 0 % |

<p align="center"><br><br>* * *<br>&nbsp;</p>

## ✩ Mirror 5: the mirrored 5-fold rosette

Mirror 7's construction for 5 (HOUSES(5)), searched as the others.

| Rule | Score | Soups settle after | Alive at the end | Oscillators in the ash |
|---|---|---|---|---|
| [Mirror 5 embers B245/S0346/C4](https://vincentbounce.github.io/Tessera/#mode=life&shape=mirror5&playRule=B245/S0346/C4&gridSize=48&popStart=random&popDraw=30.7) | 0.1 | 232–3,062 | 3.45 % | 0 % |
| [Mirror 5 Life B347/S0237](https://vincentbounce.github.io/Tessera/#mode=life&shape=mirror5&playRule=B347/S0237&gridSize=48&popStart=random&popDraw=30.7) | 0.059 | 289–6,000+ | 4.48 % | 25 % |

<p align="center"><br><br>* * *<br>&nbsp;</p>

## ✫ Mirror 6: the mirrored 6-fold rosette

Mirror 7's construction for 6 (HOUSES(6)), searched as the others.

| Rule | Score | Soups settle after | Alive at the end | Oscillators in the ash |
|---|---|---|---|---|
| [Mirror 6 embers B245/S0345/C5](https://vincentbounce.github.io/Tessera/#mode=life&shape=mirror6&playRule=B245/S0345/C5&gridSize=48&popStart=random&popDraw=30.7) | 0.115 | 293–933 | 3.25 % | 8 % |
| [Mirror 6 sparks B267/S0345/C4](https://vincentbounce.github.io/Tessera/#mode=life&shape=mirror6&playRule=B267/S0345/C4&gridSize=48&popStart=random&popDraw=30.7) | 0.108 | 623–3,363 | 3.62 % | 42 % |

<p align="center"><br><br>* * *<br>&nbsp;</p>

## ✭ Mirror 9: the mirrored 9-fold rosette

Mirror 7's construction for 9 (HOUSES(9)), searched as the others.

| Rule | Score | Soups settle after | Alive at the end | Oscillators in the ash |
|---|---|---|---|---|
| [Mirror 9 embers B269/S0345/C4](https://vincentbounce.github.io/Tessera/#mode=life&shape=mirror9&playRule=B269/S0345/C4&gridSize=48&popStart=random&popDraw=30.7) | 0.118 | 592–6,000+ | 3.62 % | 25 % |
| [Mirror 9 Life B268/S678](https://vincentbounce.github.io/Tessera/#mode=life&shape=mirror9&playRule=B268/S678&gridSize=48&popStart=random&popDraw=30.7) | 0.038 | 713–6,000+ | 1.29 % | 83 % |

<p align="center"><br><br>* * *<br>&nbsp;</p>

## ✮ Mirror 10: the mirrored 10-fold rosette

Mirror 7's construction for 10 (HOUSES(10)), searched as the others.

| Rule | Score | Soups settle after | Alive at the end | Oscillators in the ash |
|---|---|---|---|---|
| [Mirror 10 Life B278/S](https://vincentbounce.github.io/Tessera/#mode=life&shape=mirror10&playRule=B278/S&gridSize=48&popStart=random&popDraw=30.7) | 0.36 | 306–6,000+ | 1.69 % | 67 % |
| [Mirror 10 embers B24/S0345/C5](https://vincentbounce.github.io/Tessera/#mode=life&shape=mirror10&playRule=B24/S0345/C5&gridSize=48&popStart=random&popDraw=30.7) | 0.299 | 297–1,630 | 3.42 % | 33 % |

<p align="center"><br><br>* * *<br>&nbsp;</p>

## ✰ Mirror 11: the mirrored 11-fold rosette

Mirror 7's construction for 11 (HOUSES(11)), searched as the others.

| Rule | Score | Soups settle after | Alive at the end | Oscillators in the ash |
|---|---|---|---|---|
| [Mirror 11 Life B268/S5](https://vincentbounce.github.io/Tessera/#mode=life&shape=mirror11&playRule=B268/S5&gridSize=48&popStart=random&popDraw=30.7) | 0.424 | 519–6,000+ | 1.49 % | 92 % |
| [Mirror 11 embers B24/S0345/C5](https://vincentbounce.github.io/Tessera/#mode=life&shape=mirror11&playRule=B24/S0345/C5&gridSize=48&popStart=random&popDraw=30.7) | 0.229 | 300–1,050 | 3.5 % | 17 % |

<p align="center"><br><br>* * *<br>&nbsp;</p>

## ⊛ Mirror 12: the mirrored 12-fold rosette

Mirror 7's construction for 12 (HOUSES(12)), searched as the others.

| Rule | Score | Soups settle after | Alive at the end | Oscillators in the ash |
|---|---|---|---|---|
| [Mirror 12 Life B267/S5](https://vincentbounce.github.io/Tessera/#mode=life&shape=mirror12&playRule=B267/S5&gridSize=48&popStart=random&popDraw=30.7) | 0.44 | 351–6,000+ | 1.47 % | 92 % |
| [Mirror 12 sparks B289/S568](https://vincentbounce.github.io/Tessera/#mode=life&shape=mirror12&playRule=B289/S568&gridSize=48&popStart=random&popDraw=30.7) | 0.378 | 497–6,000+ | 1.69 % | 58 % |

<p align="center"><br><br>* * *<br>&nbsp;</p>

## ❍ Twisted: the Trihex twisted

The hexagons' grid, each hexagon turned 15° and shrunk to touch its neighbours along their sides, a triangle in each gap (the kaleidoscope of Adams, Edgar, Hollander and Jacoby, on the plane): a hexagon 6 hexagons and 6 triangles round it, a triangle its 3 hexagons. Searched as the others (103,448 rules, 2,026 candidates).

| Rule | Score | Soups settle after | Alive at the end | Oscillators in the ash |
|---|---|---|---|---|
| [Twisted embers B235/S0457/C5](https://vincentbounce.github.io/Tessera/#mode=life&shape=twisted&playRule=B235/S0457/C5&gridSize=48&popStart=random&popDraw=30.7) | 0.348 | 611–2,403 | 1.04 % | 92 % |
| [Twisted sparks B246/S0348/C5](https://vincentbounce.github.io/Tessera/#mode=life&shape=twisted&playRule=B246/S0348/C5&gridSize=48&popStart=random&popDraw=30.7) | 0.295 | 334–3,025 | 0.95 % | 58 % |

Their patterns (tools/tilings/patterns.js, 2026-11-03; in Patterns, each played again in the app from an empty grid, the same):
- **Twisted sparks** has ships: [a spaceship of 19 cells, period 34](https://vincentbounce.github.io/Tessera/#mode=life&shape=twisted&playRule=B246/S0348/C5&gridSize=96&popCells=24,14:4.C5.2D3.ADC.D.2C$2B2.A.ACB.B2.C2.A2.A!&popStart=draw) (six found, 19 to 26 cells, all of period 34, along three ways, rare: 2 starts each in thousands); [an oscillator of 4 cells, period 12](https://vincentbounce.github.io/Tessera/#mode=life&shape=twisted&playRule=B246/S0348/C5&gridSize=48&popCells=8,7:B.A2.A.B!&popStart=draw).
- **Twisted embers**: [a methuselah of 6 cells, settling at generation 863](https://vincentbounce.github.io/Tessera/#mode=life&shape=twisted&playRule=B235/S0457/C5&gridSize=96&popCells=18,14:15.A$A5.2A6.A5.A!&popStart=draw) (its ash period 10); [an oscillator of 10 cells, period 30](https://vincentbounce.github.io/Tessera/#mode=life&shape=twisted&playRule=B235/S0457/C5&gridSize=48&popCells=10,7:A2.AB.2B.A2.AB$3.A5.A!&popStart=draw); no ship.

<p align="center"><br><br>* * *<br>&nbsp;</p>

## ⎔ Hexa 4 to 12: Sugimoto's rosettes of equilateral hexagons

His hexagon (tips 360°/n, the other corners 180° − 180°/n) in 2n cones of translates (HEXAS): away from its middle the hexagons' grid, so it has that grid's rules (those counting neighbours) as well as its own best, searched as the others.

| Rule | Score | Soups settle after | Alive at the end | Oscillators in the ash |
|---|---|---|---|---|
| [Hexa 4 Life B346/S1246](https://vincentbounce.github.io/Tessera/#mode=life&shape=hexa4&playRule=B346/S1246&gridSize=48&popStart=random&popDraw=30.7) | 0.018 | 192–411 | 2.5 % | 100 % |
| [Hexa 5 Life B34/S2358](https://vincentbounce.github.io/Tessera/#mode=life&shape=hexa5&playRule=B34/S2358&gridSize=48&popStart=random&popDraw=30.7) | 0.028 | 147–414 | 3.53 % | 100 % |
| [Hexa 6 Life B348/S2359](https://vincentbounce.github.io/Tessera/#mode=life&shape=hexa6&playRule=B348/S2359&gridSize=48&popStart=random&popDraw=30.7) | 0.029 | 186–412 | 3.22 % | 92 % |
| [Hexa 7 embers B239/S0456/C5](https://vincentbounce.github.io/Tessera/#mode=life&shape=hexa7&playRule=B239/S0456/C5&gridSize=48&popStart=random&popDraw=30.7) | 0.025 | 121–1,741 | 4.25 % | 25 % |
| [Hexa 8 Life B256/S3467](https://vincentbounce.github.io/Tessera/#mode=life&shape=hexa8&playRule=B256/S3467&gridSize=48&popStart=random&popDraw=30.7) | 0.091 | 196–1,075 | 1.26 % | 100 % |
| [Hexa 9 Life B25/S3467](https://vincentbounce.github.io/Tessera/#mode=life&shape=hexa9&playRule=B25/S3467&gridSize=48&popStart=random&popDraw=30.7) | 0.009 | 143–1,282 | 1.35 % | 100 % |
| [Hexa 10 Life B256/S3467](https://vincentbounce.github.io/Tessera/#mode=life&shape=hexa10&playRule=B256/S3467&gridSize=48&popStart=random&popDraw=30.7) | 0.043 | 208–842 | 1.32 % | 100 % |
| [Hexa 11 Life B34/S2456](https://vincentbounce.github.io/Tessera/#mode=life&shape=hexa11&playRule=B34/S2456&gridSize=48&popStart=random&popDraw=30.7) | 0.28 | 116–6,000+ | 3.02 % | 92 % |
| [Hexa 12 embers B238/S0456/C5](https://vincentbounce.github.io/Tessera/#mode=life&shape=hexa12&playRule=B238/S0456/C5&gridSize=48&popStart=random&popDraw=30.7) | 0.041 | 59–807 | 4.34 % | 17 % |

<p align="center"><br><br>* * *<br>&nbsp;</p>

## ⁕ Five more circles: Flower 11 and 12, Mirror 3 and 4, Ring 11 (2026-11-03)

The circles' families to 12 (Flowers 3 to 12, Mirrors 3 to 12, Rings 7 to 12; Hexa 3 the hexagons' grid itself, a ring's tile a pentagon from 7 only), each searched as the others (tools/tilings/search.js: 103,448 rules on the flowers and the ring, 22,168 on the Mirrors, their few neighbours), its two best kept. Flower 11 and 12 also as spheres (their rims pairing at 15 and 47 sizes); Mirror 3, Mirror 4 and Ring 11 never.

| Rule | Score | Soups settle after | Alive at the end | Oscillators in the ash |
|---|---|---|---|---|
| [Flower 11 embers B24/S038/C4](https://vincentbounce.github.io/Tessera/#mode=life&shape=flower11&playRule=B24/S038/C4&gridSize=48&popStart=random&popDraw=30.7) | 0.15 | 312–3,720 | 3.39 % | 0 % |
| [Flower 11 sparks B245/S037/C4](https://vincentbounce.github.io/Tessera/#mode=life&shape=flower11&playRule=B245/S037/C4&gridSize=48&popStart=random&popDraw=30.7) | 0.148 | 284–1,650 | 3.42 % | 0 % |
| [Flower 12 embers B278/S0345/C5](https://vincentbounce.github.io/Tessera/#mode=life&shape=flower12&playRule=B278/S0345/C5&gridSize=48&popStart=random&popDraw=30.7) | 0.257 | 227–6,000+ | 3.42 % | 42 % |
| [Flower 12 sparks B268/S0345/C5](https://vincentbounce.github.io/Tessera/#mode=life&shape=flower12&playRule=B268/S0345/C5&gridSize=48&popStart=random&popDraw=30.7) | 0.245 | 225–1,871 | 3.25 % | 33 % |
| [Mirror 3 embers B245/S0346/C4](https://vincentbounce.github.io/Tessera/#mode=life&shape=mirror3&playRule=B245/S0346/C4&gridSize=48&popStart=random&popDraw=30.7) | 0.249 | 362–1,608 | 3.36 % | 0 % |
| [Mirror 3 sparks B247/S0346/C4](https://vincentbounce.github.io/Tessera/#mode=life&shape=mirror3&playRule=B247/S0346/C4&gridSize=48&popStart=random&popDraw=30.7) | 0.221 | 384–1,817 | 3.39 % | 0 % |
| [Mirror 4 embers B245/S0346/C4](https://vincentbounce.github.io/Tessera/#mode=life&shape=mirror4&playRule=B245/S0346/C4&gridSize=48&popStart=random&popDraw=30.7) | 0.121 | 191–2,424 | 3.27 % | 0 % |
| [Mirror 4 sparks B246/S0347/C4](https://vincentbounce.github.io/Tessera/#mode=life&shape=mirror4&playRule=B246/S0347/C4&gridSize=48&popStart=random&popDraw=30.7) | 0.112 | 274–1,330 | 3.19 % | 0 % |
| [Ring 11 embers B267/S0346/C4](https://vincentbounce.github.io/Tessera/#mode=life&shape=ring11&playRule=B267/S0346/C4&gridSize=48&popStart=random&popDraw=30.7) | 0.226 | 348–3,790 | 3.39 % | 0 % |
| [Ring 11 sparks B278/S0347/C4](https://vincentbounce.github.io/Tessera/#mode=life&shape=ring11&playRule=B278/S0347/C4&gridSize=48&popStart=random&popDraw=30.7) | 0.177 | 209–1,407 | 3.25 % | 0 % |

<p align="center"><br><br>* * *<br>&nbsp;</p>

## 🔍 Patterns for the tilings' rules that had none (2026-11-04)

tools/tilings/patterns.js on the periodic tilings' rules with no pattern yet (18 rules, B346/S01458's war on ten of them): the smallest ship and oscillator, the longest methuselah; each played again in the app from an empty grid at size 96 and kept only when the same (a ship its cells the same every period, an oscillator its period, a methuselah its generation): 18 kept, 6 left out (four methuselahs counted as Life counts them, their ships flying off, settling otherwise in the app's walls: Rhombitri B2v0145v1236/S08/C3 758 there 392, Rhombitri B246v3/S045/C5 963 there 1,083, Tetrakis B3v12/S1247/C4 1,600 there 229, Tetrakis B2v14v2/S23v238 160 there 339; Prismatic B23v14v0/S0467/C4's oscillator of period 77, 93 there; a Rhombitri ship its cells changing at its 6th period). Nothing found for B346/S01458 on Rhombitri, Snubtri, Tetrakis, Kisrhombille and Snub square, nor for Elongated B24/S0345/C4. Dual 314's two older methuselahs (190) settle at 420 in the app: to measure again.

| Grid | Rule | Patterns |
|---|---|---|
| Rhombille | [B346/S01458](https://vincentbounce.github.io/Tessera/#mode=life&shape=rhombille&playRule=B346/S01458&gridSize=96&popStart=patterns&popPicks=Oscillator:7) | oscillator, period 2 · 4 cells |
| Rhombitri | [B2v0145v1236/S08/C3](https://vincentbounce.github.io/Tessera/#mode=life&shape=rhombitri&playRule=B2v0145v1236/S08/C3&gridSize=96&popStart=patterns&popPicks=Oscillator:7) | oscillator, period 12 · 4 cells |
| Rhombitri | [B246v3/S045/C5](https://vincentbounce.github.io/Tessera/#mode=life&shape=rhombitri&playRule=B246v3/S045/C5&gridSize=96&popStart=patterns&popPicks=Oscillator:7) | oscillator, period 12 · 8 cells |
| Rhombitri | [B3/S02358](https://vincentbounce.github.io/Tessera/#mode=life&shape=rhombitri&playRule=B3/S02358&gridSize=96&popStart=patterns&popPicks=Methuselah:6) | oscillator, period 2 · 3 cells; methuselah, settles at generation 2,188 · 11 cells |
| Florets | [B346/S01458](https://vincentbounce.github.io/Tessera/#mode=life&shape=florets&playRule=B346/S01458&gridSize=96&popStart=patterns&popPicks=Methuselah:1) | oscillator, period 2 · 3 cells; methuselah, settles at generation 467 · 12 cells |
| Tetrakis | [B3v12/S1247/C4](https://vincentbounce.github.io/Tessera/#mode=life&shape=tetrakis&playRule=B3v12/S1247/C4&gridSize=96&popStart=patterns&popPicks=Spaceship:7) | spaceship, flies, period 26 · 10 cells; oscillator, period 4 · 6 cells |
| Tetrakis | [B2v14v2/S23v238](https://vincentbounce.github.io/Tessera/#mode=life&shape=tetrakis&playRule=B2v14v2/S23v238&gridSize=96&popStart=patterns&popPicks=Spaceship:7) | spaceship, flies, period 3 · 5 cells; oscillator, period 3 · 2 cells |
| Tetrakis | [B3v23/S056](https://vincentbounce.github.io/Tessera/#mode=life&shape=tetrakis&playRule=B3v23/S056&gridSize=96&popStart=patterns&popPicks=Methuselah:4) | oscillator, period 2 · 6 cells; methuselah, settles at generation 340 · 6 cells |
| Prismatic | [B23v14v0/S0467/C4](https://vincentbounce.github.io/Tessera/#mode=life&shape=prismatic&playRule=B23v14v0/S0467/C4&gridSize=96&popStart=patterns&popPicks=Spaceship:1) | spaceship, flies, period 1 · 6 cells |
| Trihex | [B346/S01458](https://vincentbounce.github.io/Tessera/#mode=life&shape=trihex&playRule=B346/S01458&gridSize=96&popStart=patterns&popPicks=Spaceship:11) | spaceship, flies, period 9 · 9 cells; oscillator, period 2 · 3 cells |
| Dual 56 | [B346/S01458](https://vincentbounce.github.io/Tessera/#mode=life&shape=dual56&playRule=B346/S01458&gridSize=96&popStart=patterns&popPicks=Oscillator:1) | oscillator, period 2 · 3 cells |
| Dual 314 | [B346/S01458](https://vincentbounce.github.io/Tessera/#mode=life&shape=dual314&playRule=B346/S01458&gridSize=96&popStart=patterns&popPicks=Oscillator:7) | oscillator, period 2 · 3 cells |

<p align="center"><br><br>* * *<br>&nbsp;</p>

## 🎯 Patterns at the middle of the new rosettes (2026-11-03)

tools/tilings/centred.js on Flower 9 and 10, Mirror 5 to 12 and Hexa 4 to 12, their own rules (the Hexas' hexagon rules, ⬡, not searched): 4,800 small starts of the 30 cells nearest the middle, at it (one colour) and 6 from it (colours); kept the smallest oscillator, the longest-lived start, the smallest that keeps spreading; in Patterns (CENTRED, CENTRED_OFF). The Hexas' Life rules (B25/S3467, B256/S3467) give methuselahs of 600 to 1,000 generations on Hexa 8 to 10; Hexa 11's B34/S2456 has an oscillator only off the middle.

| Grid | Rule | At the middle | 6 from it |
|---|---|---|---|
| Flower 9 | [B278/S0345/C5](https://vincentbounce.github.io/Tessera/#mode=life&shape=flower9&playRule=B278/S0345/C5&gridSize=48&popStart=patterns&popPicks=Infinite_growth:5) | spreads from 7 cells | oscillator p5, 14 cells; spreads from 7 cells |
| Flower 9 | [B369/S3457](https://vincentbounce.github.io/Tessera/#mode=life&shape=flower9&playRule=B369/S3457&gridSize=48&popStart=patterns&popPicks=Oscillator:5) | oscillator p2, 4 cells | oscillator p2, 4 cells; spreads from 16 cells |
| Flower 10 | [B279/S0345/C5](https://vincentbounce.github.io/Tessera/#mode=life&shape=flower10&playRule=B279/S0345/C5&gridSize=48&popStart=patterns&popPicks=Infinite_growth:6) | spreads from 7 cells | spreads from 7 cells |
| Flower 10 | [B368/S3457](https://vincentbounce.github.io/Tessera/#mode=life&shape=flower10&playRule=B368/S3457&gridSize=48&popStart=patterns&popPicks=Oscillator:6) | oscillator p2, 4 cells | oscillator p2, 4 cells; **methuselah 274 gens**, 19 cells; spreads from 14 cells |
| Mirror 5 | [B245/S0346/C4](https://vincentbounce.github.io/Tessera/#mode=life&shape=mirror5&playRule=B245/S0346/C4&gridSize=48&popStart=patterns&popPicks=Infinite_growth:3) | spreads from 8 cells | spreads from 8 cells |
| Mirror 5 | [B347/S0237](https://vincentbounce.github.io/Tessera/#mode=life&shape=mirror5&playRule=B347/S0237&gridSize=48&popStart=patterns&popPicks=Oscillator:3) | oscillator p2, 6 cells | oscillator p2, 5 cells |
| Mirror 6 | [B245/S0345/C5](https://vincentbounce.github.io/Tessera/#mode=life&shape=mirror6&playRule=B245/S0345/C5&gridSize=48&popStart=patterns&popPicks=Infinite_growth:3) | spreads from 7 cells | oscillator p5, 11 cells; spreads from 6 cells |
| Mirror 6 | [B267/S0345/C4](https://vincentbounce.github.io/Tessera/#mode=life&shape=mirror6&playRule=B267/S0345/C4&gridSize=48&popStart=patterns&popPicks=Infinite_growth:1) | oscillator p8, 8 cells; spreads from 6 cells | oscillator p4, 10 cells; spreads from 7 cells |
| Mirror 8 | [B26/S0345/C4](https://vincentbounce.github.io/Tessera/#mode=life&shape=mirror8&playRule=B26/S0345/C4&gridSize=48&popStart=patterns&popPicks=Infinite_growth:2) | oscillator p4, 10 cells; spreads from 7 cells | oscillator p4, 14 cells; spreads from 6 cells |
| Mirror 8 | [B248/S0346/C4](https://vincentbounce.github.io/Tessera/#mode=life&shape=mirror8&playRule=B248/S0346/C4&gridSize=48&popStart=patterns&popPicks=Infinite_growth:5) | spreads from 6 cells | spreads from 8 cells |
| Mirror 9 | [B269/S0345/C4](https://vincentbounce.github.io/Tessera/#mode=life&shape=mirror9&playRule=B269/S0345/C4&gridSize=48&popStart=patterns&popPicks=Infinite_growth:2) | oscillator p4, 7 cells; spreads from 7 cells | oscillator p4, 12 cells; spreads from 6 cells |
| Mirror 9 | [B268/S678](https://vincentbounce.github.io/Tessera/#mode=life&shape=mirror9&playRule=B268/S678&gridSize=48&popStart=patterns&popPicks=Infinite_growth:2) | oscillator p2, 2 cells; spreads from 9 cells | oscillator p2, 2 cells; spreads from 8 cells |
| Mirror 10 | [B278/S](https://vincentbounce.github.io/Tessera/#mode=life&shape=mirror10&playRule=B278/S&gridSize=48&popStart=patterns&popPicks=Infinite_growth:2) | oscillator p2, 2 cells; spreads from 13 cells | oscillator p2, 2 cells; spreads from 8 cells |
| Mirror 10 | [B24/S0345/C5](https://vincentbounce.github.io/Tessera/#mode=life&shape=mirror10&playRule=B24/S0345/C5&gridSize=48&popStart=patterns&popPicks=Infinite_growth:6) | spreads from 6 cells | oscillator p5, 12 cells; spreads from 7 cells |
| Mirror 11 | [B268/S5](https://vincentbounce.github.io/Tessera/#mode=life&shape=mirror11&playRule=B268/S5&gridSize=48&popStart=patterns&popPicks=Infinite_growth:2) | oscillator p2, 2 cells; spreads from 12 cells | oscillator p2, 2 cells; spreads from 7 cells |
| Mirror 11 | [B24/S0345/C5](https://vincentbounce.github.io/Tessera/#mode=life&shape=mirror11&playRule=B24/S0345/C5&gridSize=48&popStart=patterns&popPicks=Infinite_growth:2) | oscillator p5, 10 cells; spreads from 6 cells | oscillator p5, 9 cells; spreads from 6 cells |
| Mirror 12 | [B267/S5](https://vincentbounce.github.io/Tessera/#mode=life&shape=mirror12&playRule=B267/S5&gridSize=48&popStart=patterns&popPicks=Infinite_growth:3) | oscillator p2, 2 cells; spreads from 11 cells | oscillator p2, 2 cells; spreads from 8 cells |
| Mirror 12 | [B289/S568](https://vincentbounce.github.io/Tessera/#mode=life&shape=mirror12&playRule=B289/S568&gridSize=48&popStart=patterns&popPicks=Infinite_growth:3) | oscillator p2, 2 cells; spreads from 11 cells | oscillator p2, 2 cells; spreads from 8 cells |
| Hexa 4 | [B346/S1246](https://vincentbounce.github.io/Tessera/#mode=life&shape=hexa4&playRule=B346/S1246&gridSize=48&popStart=patterns&popPicks=Oscillator:2) | oscillator p3, 4 cells | oscillator p2, 4 cells |
| Hexa 5 | [B34/S2358](https://vincentbounce.github.io/Tessera/#mode=life&shape=hexa5&playRule=B34/S2358&gridSize=48&popStart=patterns&popPicks=Oscillator:3) | oscillator p2, 6 cells | oscillator p2, 4 cells |
| Hexa 6 | [B348/S2359](https://vincentbounce.github.io/Tessera/#mode=life&shape=hexa6&playRule=B348/S2359&gridSize=48&popStart=patterns&popPicks=Oscillator:3) | oscillator p2, 4 cells | oscillator p2, 8 cells |
| Hexa 7 | [B239/S0456/C5](https://vincentbounce.github.io/Tessera/#mode=life&shape=hexa7&playRule=B239/S0456/C5&gridSize=48&popStart=patterns&popPicks=Infinite_growth:4) | spreads from 7 cells | spreads from 6 cells |
| Hexa 8 | [B256/S3467](https://vincentbounce.github.io/Tessera/#mode=life&shape=hexa8&playRule=B256/S3467&gridSize=48&popStart=patterns&popPicks=Methuselah:7) | oscillator p2, 2 cells; **methuselah 1,043 gens**, 16 cells; spreads from 7 cells | oscillator p2, 2 cells; **methuselah 968 gens**, 15 cells; spreads from 9 cells |
| Hexa 9 | [B25/S3467](https://vincentbounce.github.io/Tessera/#mode=life&shape=hexa9&playRule=B25/S3467&gridSize=48&popStart=patterns&popPicks=Methuselah:7) | oscillator p2, 2 cells; **methuselah 717 gens**, 18 cells; spreads from 6 cells | oscillator p2, 2 cells; **methuselah 869 gens**, 14 cells; spreads from 6 cells |
| Hexa 10 | [B256/S3467](https://vincentbounce.github.io/Tessera/#mode=life&shape=hexa10&playRule=B256/S3467&gridSize=48&popStart=patterns&popPicks=Methuselah:8) | oscillator p2, 2 cells; **methuselah 667 gens**, 15 cells; spreads from 8 cells | oscillator p2, 2 cells; **methuselah 599 gens**, 13 cells; spreads from 8 cells |
| Hexa 11 | [B34/S2456](https://vincentbounce.github.io/Tessera/#mode=life&shape=hexa11&playRule=B34/S2456&gridSize=48&popStart=random&popDraw=30.1) | — | oscillator p4, 7 cells |
| Hexa 12 | [B238/S0456/C5](https://vincentbounce.github.io/Tessera/#mode=life&shape=hexa12&playRule=B238/S0456/C5&gridSize=48&popStart=patterns&popPicks=Infinite_growth:3) | oscillator p5, 11 cells; spreads from 7 cells | spreads from 6 cells |

<p align="center"><br><br>* * *<br>&nbsp;</p>

## ▣ Ising (Q2R) and Square-4, on squares (Tim Tyler's cell-auto.com)

| Rule | What it does |
|---|---|
| [**Ising** `Q2R`](https://vincentbounce.github.io/Tessera/#mode=rewind&shape=squares&playRule=Q2R&gridSize=48) | The Ising model of a magnet, Vichniac's Q2R (1984), on Tyler's [cell-auto.com/ising](https://cell-auto.com/ising/) (a Java applet, gone): the squares a checkerboard, its two colours in turn, a square turned over when just 2 of its 4 side neighbours are alive. The walls between alive and dead keep their length (its energy), whatever happens: domains that wander and wriggle, and it runs back |
| [**Billiard balls, 4 phases**](https://vincentbounce.github.io/Tessera/#mode=rewind&shape=squares&playRule=M0,4,8,3,1,10,6,7,2,9,5,11,12,13,14,15/4&gridSize=48), **Critters, 4 phases** | Tyler's [Square-4](https://cell-auto.com/neighbourhood/square4/index.html): Margolus's blocks, their 4 sets of corners in turn round a square (Margolus's: 2, a corner and the one across); a rule of them ends with `/4` |

<p align="center"><br><br>* * *<br>&nbsp;</p>

## ▣ Menger's sponge (3D)

[Life on Menger's sponge](https://vincentbounce.github.io/Tessera/#mode=life&shape=cubeMengerSponge&tiling=squares&gridSize=3): its surface, a square per side of a cell kept facing one taken away, its holes down to one square; level 2 (side 9, 1,056 squares) or 3 (side 27, 18,048), 2 × 20^L + 4 × 8^L of them. Never 4 squares on an edge (checked up to level 3), so each square has its 4 sides' neighbours; 8 to 14 neighbours with the corners'. Its colours as the cube's (2, 3, 4, 6, 8, 12).

<p align="center"><br><br>* * *<br>&nbsp;</p>

## ✽ The flowers and the rings, built without a search

Sugimoto's own construction (arXiv 2005.08470, his Figure 4), read off the tilings our search had grown and checked against them: the pentagons go in pairs mirrored on their side DE (his Octa-units); the pairs in wedges of rows of 1, 2, 3… (a pair to the next along DE by e; a row to the next by e/2 along and H across, H the heights of B and C over DE); a wedge's first pair from the one before by the step "to its A mirrored, turned 120°/q". A flower of n turns: 3 wedges from its star (B in the middle), turned n times. A ring of m: the pentagon of a flower of q = m/3 turns, its m wedges round the point that step keeps, its hole a regular m-gon. It gives back, tile for tile, the flowers of 3, 4, 5, 7, 8 and the rings of 7, 8, 9, 12 the search had found; at every corner inside, the angles a whole turn for the flowers of 3 to 20 and the rings of 7 to 20 (Ring 10 too, the search's dead end); about 15 ms instead of a search. Hirschhorn's flower (6) is another tiling: still grown from its middle as drawn.

**Sponge wanderers [B347/S2/C3](https://vincentbounce.github.io/Tessera/#mode=life&shape=cubeMengerSponge&tiling=squares&gridSize=3&playRule=B347/S2/C3&popStart=seed4&popDraw=35.2)**: searched for on the sponge itself from a bloom (tools/tilings/seedgrow.js: 16,896 rules, B3 and up, level 3), the ones that grow at least 3 times, never past 15 %, end under 8 %, moving the longest: the only one moving on after 2,000 generations from all 3 blooms (a bloom of ~65 cells to 1,700–2,260, 6–7 % at the end). A soup falls to 5–6 % and never stops; a seed of a dozen cells dies, as most do in Life. The soup searches' best (B379/S013/C5 and the like) die from a bloom; B3/S23 and the B2 rules fill a third of it.

**Sponge wanderers with letters (night of 2026-10-22)**: Hensel's letters now work on the sponge round its folds; every letter added to or taken from B347/S2/C3 (102 rules, 2 blooms each, 1,500 generations, in the app): none better. A letter more in B1 or B2 fills a third of it, one less in B3 or B4 dies. Without letters, B3478/S2/C3 spread from 2 blooms of 4 where B347/S2/C3 spread from 1: too few to swap them; kept.

<p align="center"><br><br>* * *<br>&nbsp;</p>

## ❅ Rhombs 14: de Bruijn's fourteenfold

DEBRUIJN(7): 7 families of lines, all moved by ½, three kinds of rhombi, a star of 14 thin ones at its middle; in a 14-gon. Searched as the others (103,448 rules):

| Rule | Score | Soups settle after | Alive at the end | Oscillators in the ash |
|---|---|---|---|---|
| [**Rhombs 14 Life B378/S023**](https://vincentbounce.github.io/Tessera/#mode=life&shape=rhombs14&playRule=B378/S023&gridSize=48&popStart=random&popDraw=30.7) | 0.216 | 509–2,221 | 1.75 % | 75 % |
| [**Rhombs 14 embers B389/S1345/C5**](https://vincentbounce.github.io/Tessera/#mode=life&shape=rhombs14&playRule=B389/S1345/C5&gridSize=48&popStart=random&popDraw=30.7) | 0.289 | 276–1,644 | 2.7 % | 25 % |

<p align="center"><br><br>* * *<br>&nbsp;</p>

## ✴ Ring 10

Now that the rings are built as Sugimoto builds them (no search to get stuck), the ring round a decagonal hole. Searched as the others (22,168 rules):

| Rule | Score | Soups settle after | Alive at the end | Oscillators in the ash |
|---|---|---|---|---|
| [**Ring 10 embers B26/S034/C4**](https://vincentbounce.github.io/Tessera/#mode=life&shape=ring10&playRule=B26/S034/C4&gridSize=48&popStart=random&popDraw=30.7) | 0.222 | 235–2,337 | 3.16 % | 0 % |
| [**Ring 10 sparks B27/S0345/C5**](https://vincentbounce.github.io/Tessera/#mode=life&shape=ring10&playRule=B27/S0345/C5&gridSize=48&popStart=random&popDraw=30.7) | 0.218 | 218–6,000+ | 3.27 % | 67 % |

<p align="center"><br><br>* * *<br>&nbsp;</p>

## ◺ ✽ ❇ Patterns at the middle of the grids that never repeat (night of 2026-10-22)

Pinwheel, the flowers, the rings, Mirror 7 and Rhombs 14 had no patterns (Patterns' RLEs say a pattern by its lattice; these grids have none). Now a pattern there is its cells' middles as offsets from the patch's middle, laid at the middle, turned as the figure turns (one colour). Found by tools/tilings/centred.js: for each menu rule, 2,400 small random starts of the 30 cells nearest the middle (half of them alive) on a ⌀ 48 patch, up to 3,000 generations; kept, the smallest oscillator they settle into, the longest-lived start (200 generations at least) and the smallest start that reaches the walls. Each checked in the app (period, last generation, the walls reached).

| Grid | Oscillators | Methuselahs | Spreading |
|---|---|---|---|
| Pinwheel | p2 (3 cells), both rules | — | both rules, 8 cells |
| Flower 3 | p2, p4 | **711 generations** (B345/S023, 16 cells), 201 (B37/S0345) | — |
| Flowers 4 to 8 | p2 to p8 | — | the rules with dying stages |
| Rings 7 to 12 | Ring 7: p4, p5 | — | all, 8 cells |
| Mirror 7 | — | — | both, 8 cells |
| Rhombs 14 | p2 (3 cells), p8 | 259 generations (B378/S023) | both |

Patterns and Centered on these grids are now these (one colour; with colours, none yet). The pinwheel's patch moves with its size: its patterns lay at ⌀ 48 only.

**With colours**: the same search 6 from the middle (centred.js off): a copy a colour, turned 360°/K round the middle, the same cells by the figure's turns (K dividing them: not the pinwheel). Methuselahs there: Flower 6 B345/S0238 1,258 generations, Flower 3 B345/S023 564, Flower 8 B345/S0239 380, Flower 5 B368/S3457 335, Flower 7 B36/S3457 242, Rhombs 14 B378/S023 216. **Sponge bloomers B3478/S2/C3** in the squares' rules (Sponge wanderers born with 8 too).

<p align="center"><br><br>* * *<br>&nbsp;</p>

## ▣ A cube's frame (3D)

[Life on a cube's frame](https://vincentbounce.github.io/Tessera/#mode=life&shape=cubeFrame&tiling=squares&gridSize=9&playRule=B389/S23): Menger's sponge's first step, its 12 edges as wide as its holes, each of the 20 cubes left m × m × m squares (72 m² squares). Life-like, more than any other surface searched (tools/tilings/search.js frame, 103,448 rules): Frame Life B389/S23 0.857, Frame keepers B39/S2389 0.849, B3/S238 0.816 (oscillators in all their ash).

<p align="center"><br><br>* * *<br>&nbsp;</p>

## ✼ ✥ Flowers 9 and 10

Sugimoto's direct construction (see the flowers above), 9- and 10-fold. tools/tilings/search.js: [Flower 9 embers B278/S0345/C5](https://vincentbounce.github.io/Tessera/#mode=life&shape=flower9&gridSize=48&playRule=B278/S0345/C5) 0.502 (Flower 7 embers' rule), Flower 9 Life B369/S3457 0.346; [Flower 10 embers B279/S0345/C5](https://vincentbounce.github.io/Tessera/#mode=life&shape=flower10&gridSize=48&playRule=B279/S0345/C5) 0.286, Flower 10 Life B368/S3457 0.204 (Flower 5 Life's rule).

<p align="center"><br><br>* * *<br>&nbsp;</p>

## ⚔ Turnarounds on the other grids (2026-10-24)

turns.js (tools/kitesearch) on any grid: `deno run --allow-read --allow-write turns.js name 40000` (kite, a tiling of tilings.json, cairo, a flower or ring). Rules drawn with the letters the grid allows (by a corner only: those its cells can have), soups on ~1,500 cells, battles on ~3,500 (tori; the flowers: their two halves), the same filters as on kites; Life on 64 × 64 squares the reference (3 turnarounds, 90 %, from 41 %, 1,261 generations). About 37,000 rules a grid, 330 to 590 Life-like, 13 to 91 turning as Life does. Out: turns-name.json.

| Grid | Rule | Turnarounds | At least one | Comeback from | Battle (generations) | Life-like score | Links |
|---|---|--:|--:|--:|--:|--:|---|
| Cairo | **B2v02.3v1/S156v2** | 3 | 90 % | 36 % | 704 | 0.10 | [duel](https://vincentbounce.github.io/Tessera/#mode=life&shape=cairo&playRule=B2v02.3v1/S156v2&teams=2&gridSize=64&popStart=random&popDraw=35.7) |
| Cairo | **B2v0.3v01/S1v1.2/C3** | 9 | 100 % | 31 % | 976 | 0 | [duel](https://vincentbounce.github.io/Tessera/#mode=life&shape=cairo&playRule=B2v0.3v01/S1v1.2/C3&teams=2&gridSize=64&popStart=random&popDraw=35.7) |
| Rhombitri | **B2v0145v1236/S08/C3** | 4 | 100 % | 39 % | 548 | 0.38 | [duel](https://vincentbounce.github.io/Tessera/#mode=life&shape=rhombitri&playRule=B2v0145v1236/S08/C3&teams=2&gridSize=64&popStart=random&popDraw=35.7) |
| Rhombitri | **B246v3/S045/C5** | 4 | 80 % | 42 % | 514 | 0.38 | [duel](https://vincentbounce.github.io/Tessera/#mode=life&shape=rhombitri&playRule=B246v3/S045/C5&teams=2&gridSize=64&popStart=random&popDraw=35.7) |
| Rhombitri | **B2v14/S03v14v0236v0128v3/C3** | 4 | 90 % | 39 % | 678 | 0.21 | [duel](https://vincentbounce.github.io/Tessera/#mode=life&shape=rhombitri&playRule=B2v14/S03v14v0236v0128v3/C3&teams=2&gridSize=64&popStart=random&popDraw=35.7) |
| Flower | **B2v0256/S235** | 6 | 100 % | 28 % | 1345 | 0.59 | [duel](https://vincentbounce.github.io/Tessera/#mode=life&shape=flower6&playRule=B2v0256/S235&teams=2&gridSize=64&popStart=random&popDraw=35.7) |
| Flower | **B2v0245v123/S2v02.3v0125v3** | 8 | 90 % | 31 % | 673 | 0.06 | [duel](https://vincentbounce.github.io/Tessera/#mode=life&shape=flower6&playRule=B2v0245v123/S2v02.3v0125v3&teams=2&gridSize=64&popStart=random&popDraw=35.7) |
| Flower 5 | **B2v0256/S235** | 6 | 100 % | 36 % | 1744 | 0.07 | [alone](https://vincentbounce.github.io/Tessera/#mode=life&shape=flower5&playRule=B2v0256/S235&gridSize=64) |
| Flower 7 | **B2v0256/S235** | 6 | 100 % | 38 % | 1987 | 0.63 | [alone](https://vincentbounce.github.io/Tessera/#mode=life&shape=flower7&playRule=B2v0256/S235&gridSize=64) |
| Flower 8 | **B2v1.3/S0146/C4** | 3 | 90 % | 41 % | 725 | 0.57 | [duel](https://vincentbounce.github.io/Tessera/#mode=life&shape=flower8&playRule=B2v1.3/S0146/C4&teams=2&gridSize=64&popStart=random&popDraw=35.7) |
| Flower 8 | **B2v0256/S235** | 3 | 100 % | 34 % | 3,000+ | 0.43 | [duel](https://vincentbounce.github.io/Tessera/#mode=life&shape=flower8&playRule=B2v0256/S235&teams=2&gridSize=64&popStart=random&popDraw=35.7) |
| Tetrakis | **B2v14v2/S23v238** | 3 | 90 % | 41 % | 760 | 0.48 | [duel](https://vincentbounce.github.io/Tessera/#mode=life&shape=tetrakis&playRule=B2v14v2/S23v238&teams=2&gridSize=64&popStart=random&popDraw=35.7) |
| Tetrakis | **B3v23/S056** | 3 | 80 % | 27 % | 628 | 0.21 | [duel](https://vincentbounce.github.io/Tessera/#mode=life&shape=tetrakis&playRule=B3v23/S056&teams=2&gridSize=64&popStart=random&popDraw=35.7) |
| Tetrakis | **B3/S23 (Life)** | 4 | 100 % | 43 % | 806 | 0 | [duel](https://vincentbounce.github.io/Tessera/#mode=life&shape=tetrakis&playRule=B3/S23&teams=2&gridSize=64&popStart=random&popDraw=35.7) |

B2v0256/S235 (born with 2, none or both by a corner only, or with 5 or 6; surviving with 2, 3 or 5) comes first on Flower, 5 and 7: 6 turnarounds a battle, twice Life’s, and the most Life-like found on Flower 7 (0.63). Conway’s B3/S23 dies in 50 to 70 generations on Cairo, Rhombitri and the flowers. Flowers 5 and 7 turn as a spiral (no mirror): the app deals them out in 5 or 7 colours, no duel (their halves not alike), so their links play the rule alone.

**The rest of the grids** (same search, 34 more): the best turning as Life does, by Life-like score. Nothing worth keeping on Floret, Capital I, Type 14, Dual 16, Dual 314, the rings 7 to 10, Mirror 7 (Life-like 0.03 or less), little on Rhombille, Pythagoras, Octagons, Dodecagons, Spectre, Flowers 3 and 4 (0.2 at most). Flower 9 and Penrose have no duel in the app (no fair halves): their links play the rule alone.

| Grid | Rule | Turnarounds | At least one | Battle (generations) | Life-like score | Links |
|---|---|--:|--:|--:|--:|---|
| Pinwheel | **B3/S1v0.368** | 4 | 100 % | 977 | 0.76 | [duel](https://vincentbounce.github.io/Tessera/#mode=life&shape=pinwheel&playRule=B3/S1v0.368&teams=2&gridSize=64&popStart=random&popDraw=35.7) |
| Pinwheel | **B3v023/S014v135v26v27** | 3 | 80 % | 1461 | 0.63 | [duel](https://vincentbounce.github.io/Tessera/#mode=life&shape=pinwheel&playRule=B3v023/S014v135v26v27&teams=2&gridSize=64&popStart=random&popDraw=35.7) |
| Flower 10 | **B2v1.3/S0146/C4** | 3 | 90 % | 595 | 0.67 | [duel](https://vincentbounce.github.io/Tessera/#mode=life&shape=flower10&playRule=B2v1.3/S0146/C4&teams=2&gridSize=64&popStart=random&popDraw=35.7) |
| Ammann | **B2v024v03/S0347** | 4 | 100 % | 583 | 0.50 | [duel](https://vincentbounce.github.io/Tessera/#mode=life&shape=ammann&playRule=B2v024v03/S0347&teams=2&gridSize=64&popStart=random&popDraw=35.7) |
| Ammann | **B2v0.3/S014v17/C3** | 3 | 80 % | 1069 | 0.42 | [duel](https://vincentbounce.github.io/Tessera/#mode=life&shape=ammann&playRule=B2v0.3/S014v17/C3&teams=2&gridSize=64&popStart=random&popDraw=35.7) |
| Rhombs 14 | **B2v1/S01v0.3v1578/C5** | 4 | 80 % | 659 | 0.44 | [duel](https://vincentbounce.github.io/Tessera/#mode=life&shape=rhombs14&playRule=B2v1/S01v0.3v1578/C5&teams=2&gridSize=64&popStart=random&popDraw=35.7) |
| Flower 9 | **B2v01/S4v37v3** | 4 | 100 % | 537 | 0.43 | [alone](https://vincentbounce.github.io/Tessera/#mode=life&shape=flower9&playRule=B2v01/S4v37v3&gridSize=64) |
| Dual 56 | **B2v01/S6v17v38** | 4 | 80 % | 776 | 0.41 | [duel](https://vincentbounce.github.io/Tessera/#mode=life&shape=dual56&playRule=B2v01/S6v17v38&teams=2&gridSize=64&popStart=random&popDraw=35.7) |
| Hat | **B2v02/S02v16** | 4 | 100 % | 592 | 0.40 | [duel](https://vincentbounce.github.io/Tessera/#mode=life&shape=hats&playRule=B2v02/S02v16&teams=2&gridSize=64&popStart=random&popDraw=35.7) |
| Trihex | **B2v0.3/S01367v128v3/C5** | 3 | 80 % | 523 | 0.37 | [duel](https://vincentbounce.github.io/Tessera/#mode=life&shape=trihex&playRule=B2v0.3/S01367v128v3/C5&teams=2&gridSize=64&popStart=random&popDraw=35.7) |
| Kisrhombille | **B2v167/S024v2/C5** | 3 | 90 % | 592 | 0.37 | [duel](https://vincentbounce.github.io/Tessera/#mode=life&shape=kisrhombille&playRule=B2v167/S024v2/C5&teams=2&gridSize=64&popStart=random&popDraw=35.7) |
| Penrose | **B2v17/S2v1.36v28** | 3 | 90 % | 539 | 0.35 | [alone](https://vincentbounce.github.io/Tessera/#mode=life&shape=penrose&playRule=B2v17/S2v1.36v28&gridSize=64) |
| Pent 15 | **B23v36v0/S4v012** | 3 | 90 % | 588 | 0.33 | [duel](https://vincentbounce.github.io/Tessera/#mode=life&shape=type15&playRule=B23v36v0/S4v012&teams=2&gridSize=64&popStart=random&popDraw=35.7) |
| Trunctrihex | **B27/S138/C3** | 4 | 80 % | 716 | 0.32 | [duel](https://vincentbounce.github.io/Tessera/#mode=life&shape=bigRhombitri&playRule=B27/S138/C3&teams=2&gridSize=64&popStart=random&popDraw=35.7) |
| Rhombs 12 | **B3/S23v123567/C4** | 3 | 80 % | 576 | 0.31 | [duel](https://vincentbounce.github.io/Tessera/#mode=life&shape=rhombs12&playRule=B3/S23v123567/C4&teams=2&gridSize=64&popStart=random&popDraw=35.7) |
| Snub square | **B2v014v2/S5v136** | 4 | 100 % | 682 | 0.31 | [duel](https://vincentbounce.github.io/Tessera/#mode=life&shape=snubSquare&playRule=B2v014v2/S5v136&teams=2&gridSize=64&popStart=random&popDraw=35.7) |
| Snub tri | **B356v03/S014/C3** | 3 | 80 % | 681 | 0.26 | [duel](https://vincentbounce.github.io/Tessera/#mode=life&shape=snub&playRule=B356v03/S014/C3&teams=2&gridSize=64&popStart=random&popDraw=35.7) |
| Prismatic | **B25v01/S1/C5** | 3 | 80 % | 614 | 0.26 | [duel](https://vincentbounce.github.io/Tessera/#mode=life&shape=prismatic&playRule=B25v01/S1/C5&teams=2&gridSize=64&popStart=random&popDraw=35.7) |

B3/S1v0.368 on the pinwheel (born with 3; surviving with 1 if it touches by a side, or with 3, 6 or 8) is the most Life-like found by any of these searches (0.76), its battles turning round 4 times (Life: 3).

<p align="center"><br><br>* * *<br>&nbsp;</p>

## ⚡ Waking a frozen zone up, on the other grids (2026-10-24)

revive.js (tools/kitesearch) on any torus grid: `deno run --allow-read --allow-write revive.js name 40000` (cairo, a tiling of tilings.json; the flowers and the grids that never repeat left out: no lattice to fly a ship along). As on kites: rules drawn with the letters the grid allows, their Life-like soups, those with ships, then 8 soups each run till they freeze, 2 of the rule's ships flown at the ash: how long till it freezes again. Life the reference (a glider in its ash, 64 × 64 squares): 65 generations at the median, 109 at the 3rd quarter, 13 % of the wake-ups 300 or more. Ranked by the Life-like score times the wake-up over Life's (at most 2). Out: revive-name.json.

| Grid | Rule | Wake-up (median) | 3rd quarter | ≥ 300 | Runs | Life-like | Links |
|---|---|--:|--:|--:|--:|--:|---|
| Tetrakis | **B3v12/S1247/C4** | 116 | 308 | 31 % | 16 | 0.24 | [soup](https://vincentbounce.github.io/Tessera/#mode=life&shape=tetrakis&playRule=B3v12/S1247/C4&gridSize=64) |
| Prismatic | **B23v14v0/S0467/C4** | 155 | 992 | 31 % | 16 | 0.19 | [soup](https://vincentbounce.github.io/Tessera/#mode=life&shape=prismatic&playRule=B23v14v0/S0467/C4&gridSize=64) |
| Prismatic | **B2v01.3/S034v27/C5** | 220 | 560 | 40 % | 15 | 0.10 | [soup](https://vincentbounce.github.io/Tessera/#mode=life&shape=prismatic&playRule=B2v01.3/S034v27/C5&gridSize=64) |
| Dual 56 | **B2/S03v016/C5** | 577 | 577 | 50 % | 4 | 0.10 | [soup](https://vincentbounce.github.io/Tessera/#mode=life&shape=dual56&playRule=B2/S03v016/C5&gridSize=64) |
| Kisrhombille | **B2v1/S026/C5** | 84 | 212 | 17 % | 12 | 0.09 | [soup](https://vincentbounce.github.io/Tessera/#mode=life&shape=kisrhombille&playRule=B2v1/S026/C5&gridSize=64) |
| Dual 16 | **B23/S04v06v1/C4** | 116 | 284 | 13 % | 8 | 0.06 | [soup](https://vincentbounce.github.io/Tessera/#mode=life&shape=dual16&playRule=B23/S04v06v1/C4&gridSize=64) |
| Cairo | **B23/S045v16/C5** | 226 | 533 | 38 % | 16 | 0.05 | [soup](https://vincentbounce.github.io/Tessera/#mode=life&shape=cairo&playRule=B23/S045v16/C5&gridSize=64) |

Tetrakis's B3v12/S1247/C4 (born with 3, one or two by a corner only; surviving with 1, 2, 4 or 7; 4 states) wakes its ash up for twice as long as Life, often past 300 generations, and is the most Life-like of these. Few grids have any: on Rhombitri, Snub, Pythagoras, Capital I, Type 14 and the octagons, the rules that wake up long are not Life-like at all (or have no ships: Type 14). Runs: the wake-ups measured, of 8 soups × 2 ships (fewer: some soups never froze, or a ship found nothing); under 8, a lead only.

<p align="center"><br><br>* * *<br>&nbsp;</p>

## ✜ ✬ ✪ ✯ The four 2-uniform tilings (night of 2026-11-01)

Four tilings of two kinds of corners (Wikipedia, *Euclidean tilings by convex regular polygons*, 2-uniform; Wikimedia's numbers): Demi 2 [3.12.12; 3.4.3.12], Demi 10 [3⁶; 3².6²], Demi 13 [3⁶; 3².4.12], Demi 20 [3⁶; 3⁴.6]₂. Each searched over 103,448 rules (tools/tilings/search.js), the three best of each, then twelve more, for ships, oscillators and methuselahs (patterns.js, meths.js); every pattern below played again in the app (Patterns, its start in the middle), the same generation each.

| Grid | Rule | Score | Soups settle | Pattern |
|---|---|---|---|---|
| Demi 2 | **B23/S1478/C5** (Demi 2 ships) | 0.19 | 482–3,949 | ships of 11 cells, period 3, along both ways; an oscillator of 23 cells, period 52 ([ship](https://vincentbounce.github.io/Tessera/#mode=life&shape=demi2&playRule=B23/S1478/C5&gridSize=48&popStart=patterns&popPicks=Oscillator:3)) |
| Demi 2 | **B35/S0138** (Demi 2 Life) | 0.148 | 278 or more | a methuselah of 10 cells, gen 157 |
| Demi 10 | **B2/S129** (Demi 10 Life) | 0.557 | 295–4,606 | a methuselah of 12 cells, gen 3,424, its ash period 12 ([meth](https://vincentbounce.github.io/Tessera/#mode=life&shape=demi10&playRule=B2/S129&gridSize=96&popStart=patterns&popPicks=Methuselah:7)) |
| Demi 10 | **B29/S168** (Demi 10 ships) | 0.36 | 337–4,436 | ships of 8 cells, period 24, both ways; a methuselah of 12 cells, gen 926 ([ship](https://vincentbounce.github.io/Tessera/#mode=life&shape=demi10&playRule=B29/S168&gridSize=96&popStart=patterns&popPicks=Methuselah:3)) |
| Demi 10 | **B2/S0179** (Demi 10 long) | 0.389 | 284–3,448 | a methuselah of 12 cells, gen 3,139, its ash period 40 |
| Demi 13 | **B357/S0345** (Demi 13 Life) | 0.841 | 366–2,253 | a methuselah of **5 cells**, gen 1,255 ([meth](https://vincentbounce.github.io/Tessera/#mode=life&shape=demi13&playRule=B357/S0345&gridSize=96&popStart=patterns&popPicks=Methuselah:7)) |
| Demi 13 | **B369/S3458** (Demi 13 clocks) | 0.727 | 325 or more | an oscillator of 5 cells, period 22 |
| Demi 20 | **B348/S135/C5** (Demi 20 ships) | 0.105 | 273–1,655 | ships of 17 and 31 cells, period 14, rare (2 soups in thousands) ([ship](https://vincentbounce.github.io/Tessera/#mode=life&shape=demi20&playRule=B348/S135/C5&gridSize=96&popStart=patterns&popPicks=Big_ship:1)) |
| Demi 20 | **B379/S0237/C4** (Demi 20 embers) | 0.181 | 437–2,252 | a methuselah of **4 cells**, gen 2,146 ([meth](https://vincentbounce.github.io/Tessera/#mode=life&shape=demi20&playRule=B379/S0237/C4&gridSize=96&popStart=patterns&popPicks=Methuselah:3)) |
| Demi 20 | **B367/S023/C4** (Demi 20 sparks) | 0.162 | 321–2,383 | a methuselah of 4 cells, gen 1,590 |

Demi 13's B357/S0345 scores best of the four (0.84). Ships on Demi 2, Demi 10 (B29/S168, B29/S169) and Demi 20 (B348/S135/C5, its 17th rule tried); none on Demi 13 in 23 rules (6 with births on 2).

<p align="center"><br><br>* * *<br>&nbsp;</p>

## ◆ ▦ The rules that had no pattern (2026-11-04)

22 rules of the 2D grids had none in Draw; `tools/tilings/patterns.js`, taught squares, triangles, Cairo and kites as the
app lays them (its finds played in the app by Draw: the same periods, the kites' methuselahs to the same generation),
found some for 14 (17 minutes):

| Grid | Rule | Found |
|---|---|---|
| Cairo | B2v02.3v1/S156v2 | a methuselah of 9 cells, gen 4,359 ([patterns](https://vincentbounce.github.io/Tessera/#mode=life&shape=cairo&playRule=B2v02.3v1/S156v2&gridSize=96&popStart=patterns&popPicks=Methuselah:6)); an oscillator of 4 cells, period 2 |
| Squares | B39/S2389 | the glider; a methuselah of 10 cells, gen 1,243 ([patterns](https://vincentbounce.github.io/Tessera/#mode=life&shape=squares&playRule=B39/S2389&gridSize=96&popStart=patterns&popPicks=Methuselah:2)) |
| Squares | B389/S23 | the glider; a methuselah of 11 cells, gen 1,108 |
| Squares | B346/S01458 | an oscillator of 9 cells, **period 44** ([patterns](https://vincentbounce.github.io/Tessera/#mode=life&shape=squares&playRule=B346/S01458&gridSize=96&popStart=patterns&popPicks=Oscillator:2)) |
| Squares | B347/S2/C3, B3478/S2/C3 | an oscillator of 8 cells (2 dying), period 4 |
| Triangles | B346/S01458 | an oscillator of 3 cells, period 2 |
| Kites | B3/S123v0257/C5 | a methuselah of 10 cells, gen 788; an oscillator of 6 cells, period 5 |
| Kites | B34v1236/S0127/C4 | a methuselah of 9 cells, gen 581; an oscillator of 6 cells, period 8 |
| Kites | B3v012/S0234v3 | a methuselah of 11 cells, gen 544; an oscillator of 3 cells, period 2 |
| Kites | B3/S12v1.3 | a methuselah of 12 cells, gen 432; an oscillator of 4 cells, period 6 |
| Kites | B3v1235v23/S123v012/C5 | a ship of 9 cells, period 6; an oscillator of 6 cells, period 5 |
| Kites | B2v01.3v234/S08/C5, B2v01.37/S0/C5 | a ship of 8 cells, period 3 |

None for B346/S01458 on Rhombitri, Snub tri, Tetrakis, Kisrhombille, Snub square and kites, B24/S0345/C4 on Elongated,
and B2/S2/C25 and B1357/S1357 on squares (their small starts all die or fill the grid).

<p align="center"><br><br>* * *<br>&nbsp;</p>

## ✍ Drawn starts

Starts drawn cell by cell (Start › Draw), kept whole in their links (p=).

| Start | Grid and rule | Live cells | |
|---|---|---|---|
| Barely readable alphabet: A to Z, then 0 to 9, each glyph 2 × 2 squares (a square whole, empty or cut along a diagonal), a square apart, 6 a row | Tetrakis, Tetrakis wake B3v12/S1247/C4, 24 × 24 squares | 374 | [open](https://vincentbounce.github.io/Tessera/#mode=life&shape=tetrakis&playRule=B3v12/S1247/C4&gridSize=48&popCells=12,3:2.3A.A5.5A.A7.4A6.5A.A5.4A.A.A4.6A$2A3.A.A4.5A.A6.A.2A.A5.6A6.4A2.2A4.6A2$6A6.A.A3.2A5.A.3A10.4A4.4A2.2A4.4A$4A2.2A4.2A3.A.A6.3A.A5.A.A.4A4.4A.A.A4.4A2.2A2$A.A3.2A4.A.A.4A4.2A3.A.A4.8A4.2A3.A.A4.8A$8A4.4A.A.A4.A.A3.2A4.4A8.A.A2.A.A4.5A.A2$6A6.8A4.8A4.A.A3.2A4.8A4.A.A.2A$2.6A6.3A.A6.A.3A7.A.3A6.2A3.A.A6.2A.A.A2$A.A3.2A4.2A2.2A6.2A3.A.A6.6A4.2A2.4A4.2A2.4A$2.3A.A7.2A2.2A4.A.A3.2A8.4A6.2A2.2A4.A.A.4A2$A.A.4A4.6A8.4A6.2A2.4A4.4A.A.A4.4A.A.A$4.4A4.A.A.4A4.A.A.4A8.4A4.A.A.4A6.4A!&popStart=draw&version=0.4.953) |
