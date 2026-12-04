# Teams: each figure's parts

Which code gives each colour its part, figure by figure, one table per Grid tab. A code's name is its tab in the debug
panel's Parts, which lights the one in use.

- **Wild** takes its figure's parts below and fills each with a soup (`wildParts`). A count with none is **mixed**.
- **Seed, Icons, Patterns, Digits** take their figure's row (`FIGURE_PARTS`). On a solid that is **hull** or **solid**
  (its colouring by its turns, `colouring`) instead of Wild's faces or points; elsewhere the same parts as Wild's.
- **Solo**: the whole figure.
- **Up / Down | Left / Right** (under Start's tabs) cuts a Duel on blocks, a globe and a rosette sphere; greyed elsewhere.

Its research until v0.5.1206: `git show v0.5.1206:TEAMS.md`.

<p align="center"><br>* * *</p>

## 2D boxed

| code | figures | counts | Duel |
|---|---|---|---|
| **blocks**: columns × rows (`TEAM_GRID`) | every tile, in a walled rectangle or on a torus | walled 2, 4; torus 2 to 7 | Up / Down, Left / Right |
| **slices**: one angle each round the middle | every tile walled in a hexagon or a disc; a rectangle in 3, 5 to 8 | those its turns allow (`wallFits`) | its own |

<p align="center"><br>* * *</p>

## 2D circles

| code | figures | counts | Duel |
|---|---|---|---|
| **slices** | Hats, Penrose, Kites & darts, Tübingen, Pinwheel, Spectre, Ammann, Rhombs 12 and 14, Flower, Mirror, Hexa, Ring | those its turns allow; any with none (Hats, Spectre, Pinwheel) | its own |
| **pieces**: its first cut's pieces | Pinwheel triangle | 5 | — |

<p align="center"><br>* * *</p>

## 3D solids

| code | figures | counts | Duel |
|---|---|---|---|
| **faces**: a colour per face (`WILD_PARTS`), every tiling of a solid alike | Cube, Pits, Bumps; Frame and Sponge in Tetrakis | 2, 3, 6 | faces in turn |
| | Tetra, Octa, Stella | 2, 4 | faces in two sets |
| | Dodeca, Dode sph | 4, 6 | — |
| | RhDode | 2, 3, 4, 6 | two halves |
| | RhTria | 2 | two halves |
| | Cubocta | 2, 3, 6 | two squares and the triangles in turn |
| | Rhombi | 2, 3, 4, 6 | left and right halves |
| | Bicupola | 2, 4 | top and bottom cupolas |
| | Pyramid | 2, 4, 5 | the square, the triangles |
| **points**: each cell its nearest point's colour (`WILD_PARTS`) | Sponge, Frame in Squares | 2, 3, 4, 6 | two opposite faces' middles |
| **globe**: lunes, its caps no one's | Globe | any | Up / Down hemispheres, Left / Right lunes |
| **rosette**: lunes, or its two discs in lunes | Rosettes | its turns' divisors | Up / Down discs, Left / Right lunes |
| **sheet**: blocks, or runs of its tiling's zones | Torus, Klein | blocks that fit | its blocks |
| **strip**: stretches along its loop | Möbius | any | — |
| **projective**: its solid's colours | Boy | its solid's Opposite counts | — |
| **mixed**: every cell dealt out at random (`wildMixed`) | Sphere; any solid at a count not written | any | — |
