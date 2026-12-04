# Teams: each figure's parts

Each Life figure and the code in Start › Wild that gives each colour its part (`wildParts`). The figures are grouped
by that code, with one table for each Grid tab: 2D boxed, 2D circles, 3D solids.

- **Every start uses these parts.** Wild fills each part with a soup. Seed, Icons and Patterns lay their start at the
  part's middle (`partPlaces`, `FIGURE_PARTS`).
- **One exception: a flat torus.** Wild's colours take its rectangle's blocks. The other starts take the torus's lattice
  (`TORUS_CUTS`, shown in Teams).
- **Solo** gives the whole figure, everywhere.
- **A Duel's halves** come from Up / Down | Left / Right under Start's tabs (`DUEL_CUTS`, `duelUpDown`). They are used
  only where the table's Duel column says so; elsewhere the tabs are greyed.
- **The counts** are those a part can be alike in (`FIGURE_PARTS`' `fits`, or the keys of `WILD_PARTS`). The Teams
  tiles grey any other count.

The research this page held until v0.5.1206 (the group rule, measured counts, the plan of 2026-11-19, the placements of
v0.5.422) is in its history: `git show v0.5.1206:TEAMS.md`.

<p align="center"><br>* * *</p>

## 2D boxed

| Wild's code | figures | counts | Duel |
|---|---|---|---|
| **Blocks** (`FIGURE_PARTS.blocks`: `teamGrid`, `planeFrame().block`): the rectangle cut into columns × rows (`TEAM_GRID`) | Every tile (Squares, Triangles, Hexagons, Cairo, Kites, Rhombille, Rhombitri, Florets, Snub, Tetrakis, Pythagoras, Elongated, Prismatic, Capital 𝙸, Kis checker, Kisrhombille, Type 9, 10, 11, 13, 14, 15, Trihex, Twisted, Octagons, Snub square, Dodecagons, Big rhombitri, Dual 16, 56, 314, Demi 2, 10, 13, 20), in a walled rectangle or on a torus | Walled: 2, and 4 in 2 × 2. Torus: 2 to 7 in blocks of 1 × 2 to 7 × 1. Any count must fit the tile's turns (`wallFits`) | Up / Down 1 × 2, Left / Right 2 × 1 |
| **Slices** (`FIGURE_PARTS.slices`: `planeSlices`): slices of one angle each round the middle | The same tiles, walled in a hexagon or a disc, or walled in a rectangle in 3, 5, 6, 7 or 8 colours (`wallSlices`) | K divides the tile's turns n, or K = 2n where it mirrors (`wallFits`) | — (its own two slices) |

<p align="center"><br>* * *</p>

## 2D circles

| Wild's code | figures | counts | Duel |
|---|---|---|---|
| **Slices** (`FIGURE_PARTS.slices`: `planeSlices`): slices of one angle each round the disc's middle. A tiling with no turn gives each slice as many cells | Hats, Penrose, Kites & darts, Tübingen, Pinwheel, Spectre, Ammann, Rhombs 12, Rhombs 14; Flower 3 to 12; Mirror 3 to 12; Hexa 4 to 12; Ring 7 to 12 | K divides its turns, or K = 2 × its turns where it mirrors; any count with no turn (Hats, Spectre, Pinwheel) (`wallFits`) | — (its own two slices) |
| **Pieces** (`FIGURE_PARTS.pieces`): its first cut's pieces, one colour each | Pinwheel triangle | 5 (`APERIODIC.pinwheelTriangle.pieces`) | — |

<p align="center"><br>* * *</p>

## 3D solids

| Wild's code | figures | counts | Duel |
|---|---|---|---|
| **Faces** (`WILD_PARTS`, a string: one colour per face, in `cellFaces`' order; every tiling of a solid shares it, `FACE_BASE`) | [Cube](http://localhost:8321/#mode=life&shape=cube&tiling=squares&teams=2&popStart=wild) (Squares, Tetrakis, Pinwheel), Pits, Bumps (Squares, Tetrakis); Frame and Sponge in Tetrakis (the cube's) | 2, 3, 6 | 3 faces each, in turn |
| | Tetrahedron, Octahedron, Stella octangula (Triangles, Kites, Hexagons) | 2, 4 | Tetrahedron: 2 faces each; Octahedron, Stella: 4 faces each |
| | Dodecahedron and Dode sph (Penrose sphere, Kites & darts sphere, Kites, Hexagons) | 4, 6 | — |
| | Rhombic dodecahedron (Squares, Tetrakis, Triangles, Pinwheel) | 2, 3, 4, 6 | two halves (drawn by hand) |
| | Rhombic triacontahedron (Squares, Tetrakis, Triangles, Pinwheel) | 2 | two halves (drawn by hand) |
| | Cuboctahedron | 2, 3, 6 | two opposite squares and the triangles in turn; its belt's squares no one's |
| | Rhombicuboctahedron | 2, 3, 4, 6 | a left half and a right half |
| | Square orthobicupola | 2, 4 | its top and bottom cupolas |
| | Square pyramid | 2, 4, 5 | its square, and its 4 triangles |
| **Points** (`WILD_PARTS`, a list of points by their signs; each cell takes the colour of its nearest point, `spotColours`) | Sponge, Frame (Squares) | 2, 3, 4, 6 | two opposite faces' middles |
| **Globe** (`FIGURE_PARTS.globe`: `globeLune`, `globeHalf`): K lunes between meridians; its caps no one's | [Globe](http://localhost:8321/#mode=life&shape=globe&gridSize=96&playRule=B3/S23&teams=2&popStart=wild&popWildCut=1) | any (each band a multiple of K, `globeBands`) | Up / Down its hemispheres, Left / Right two lunes |
| **Rosette** (`FIGURE_PARTS.rosette`: `rosetteParts`, `rosetteHalves`): its lunes, or its two discs cut into lunes | Rosettes: Flower 6 to 12, Mirror 5 to 12, Hexa 5 to 12, Ring 12 spheres | K divides its turns (lunes), or K even with K / 2 dividing them (each disc in halves) | Up / Down its two discs, Left / Right two lunes (when its turns are even) |
| **Sheet** (`FIGURE_PARTS.sheet`: `torusBlocks`, `faceRuns`, `kleinLength`): blocks on the sheet, or runs of a tiling's own zones | Torus (35 tilings), Klein bottle (29 tilings) | blocks that fit (`teamBlocksFit`); a Klein bottle's slices along it, each one square | its blocks (no cut) |
| **Strip** (`FIGURE_PARTS.strip`): K stretches, each 2L / K long, along the loop | Möbius strip (29 tilings) | any | — |
| **Projective** (`FIGURE_PARTS.projective`): its solid's colours that its centre keeps | Boy's surface (Squares, Triangles, Hexagons, Kites, Tetrakis) | its solid's Opposite counts (`oppositeAllowed`) | — |
| **None** (Solo only: no parts written; Wild greyed with `WILD_WHERE` for 2 or more) | Sphere (Icosa, Hexsphere, Twisted, Icosa Kites) | 1 | — |
