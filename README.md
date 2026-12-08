# Tessera

Game of Life on tilings and surfaces · Walking on numbers.

A walk driven by the digits of **π**, other famous numbers, formulas and large primes. The walker moves on square, triangle or hexagon tiles, through a 3D lattice, around the Ulam spiral, or across a torus, a Möbius strip, a cube and other polyhedra. The same digits can also seed a **Game of Life** on those surfaces.

**▶ Live demo: https://vincentbounce.github.io/Tessera/**

π₃ = 10.0102110122220102110021111102212222201112012121212001…

<p align="center"><br>* * *</p>

## Numbers

Every number is a **formula**, computed in the browser with `BigInt` in a Web Worker and written in the base the mode needs. You can get from 1,000 up to 10,000,000 digits. Integers and fractions are exact. Other numbers are computed in fixed point with guard digits, and a warning appears in the rare case where the last digits cannot be certain. The integer part is part of the walk.

The cards fill in the formula field; you can also type your own.

**ℚ (fractions):** 4/3, 16/9, 22/7, 355/113, and the rosettes and late highways found on the walks.

**ℝ (constants):** π, e, φ (golden ratio), γ (Euler–Mascheroni), G (Catalan), E (Erdős–Borwein), and numbers made by a formula: √2, ∛2, the plastic number, ln 2, log₂ 3, e^π, 2^√2, e^γ, π²/6, ζ(3), 6/π², e^(π√163), and the prime constant ρ = Σ 2^(−p) = 0.0110101000101…₂, written in the walk's base.

**ℙ 🎲 (draws and primes)**
- **Random digits:** `random(seed)`, digits drawn at random: ⚄ Digits, under the cards in every tab, draws a new seed; a link gives the same draw again.
- **Mersenne primes 2ᵖ − 1:** the known ones from M₁₂₇ to M₁₃₆₂₇₉₈₄₁. In base 2 or 4 their digits are trivial (111…1 and 1333…3).
- **Primorial primes p# ± 1:** p# is the product of all primes up to p. The values of p come from OEIS A005234 and A006794.
- **Random prime:** a probable prime of 100 to 2,000 decimal digits (sieve, then Miller–Rabin), drawn from a seed so a link gives it back.

**Sequences** (digit streams, used alone)
- **Champernowne:** 1 2 3 4 … written one after another in the walk's base.
- **Prime barcode ρ (Ulam):** digit k is 0 if k is not prime, else k mod b. On the square spiral it draws the Ulam spiral of the primes.
- **Prime gaps Δp:** one digit per gap between consecutive odd primes, (gap / 2) mod b.
- **Dragon (paperfolding):** the folds of a strip folded in two again and again. As turns, it draws the dragon curve on Triangles turtle, Squares turtle and Hexagons turtle.
- **Rudin–Shapiro:** digit k is the parity of the blocks 11 in k written in base 2; on Hexagons turtle, a branching fractal.
- **Kolakoski:** 1 2 2 1 1 2 1 2 2 …, the sequence of its own run lengths, as 0s and 1s.
- **Thue–Morse τ:** digit k is the parity of the 1s of k in base 2, in 0s and 1s in every base (in base 2, the Prouhet–Thue–Morse constant); read by a Pivot walk on triangles, it draws Koch's curve.
- **Fibonacci word F:** 1 → 10, 0 → 1, in 0s and 1s in every base (in base 2, the rabbit constant).
- **Liouville's constant L:** digit k is 1 when k is a factorial (1, 2, 6, 24, 120…), else 0, in every base (in base 10, the first number proved transcendental).
- **Copeland–Erdős constant:** 2 3 5 7 11 13 … written one after another in the walk's base.
- **Self-descriptive:** each base's self-descriptive numbers (1210₄, 2020₄, 21200₅ … 6210001000₁₀ …, digit i counting the i's) written one after another in the walk's base.
- **Kempner number κ:** digit k is 1 when k is a power of 2, else 0, in every base.
- **Moser–de Bruijn sequence MB:** digit k is 1 when k has only 0s and 1s in base 4 (1, 4, 5, 16, 17…), else 0, in every base; on the sphere of hexagons, a chain of clusters that closes.

### How each number is computed

Times are for one computation in the browser's worker, in base 10, on a recent laptop (other bases: see the table by base below). A formula costs the sum of its parts: π² costs about one π.

Binary splitting and Newton's method cost a few multiplications of huge integers, so ten times more digits take about 15 to 25 times longer. A series summed term by term needs one long division per term, so ten times more digits take about a hundred times longer: only ζ(5), ζ(7)… still work that way.

| Formula | Method | 100,000 digits | 1,000,000 digits |
|---|---|--:|--:|
| `pi` | Chudnovsky series, by binary splitting | 0.07 s | 1.3 s |
| `e` | Σ 1/k!, by binary splitting | 0.03 s | 0.5 s |
| `ln(2)` | 18·artanh(1/26) − 2·artanh(1/4801) + 8·artanh(1/8749), by binary splitting | 0.1 s | 2.1 s |
| `phi`, `sqrt(x)` | integer square root, Newton doubling its precision | 0.03 s | 0.6 s |
| `cbrt(x)` | integer cube root, Newton doubling its precision | 0.05 s | 0.9 s |
| `root(x, k)` | integer k-th root, Newton at full precision | 0.3 s | 5.4 s |
| `erdos` | Σ 2^(−k²)·(2^k + 1)/(2^k − 1), about √n terms | 0.07 s | 3.5 s |
| `zeta(3)` | Amdeberhan–Zeilberger series, by binary splitting | 0.2 s | 4.0 s |
| `catalan` | Lupaș series, by binary splitting | 1.2 s | 24 s |
| `gamma` | Brent–McMillan, by binary splitting | 2.0 s | 41 s |
| `ln(3)`, `log(1000, 7)`, `ln(22/7)` | ln of a **small** fraction: k·ln 2 + 2·artanh(r) with a small fraction r, by binary splitting. A fraction with long numbers, like `ln(10^500+1)`, goes to the general ln below | 0.2 s | 3.5 s |
| `exp(2)`, `e^(1/3)` | exp, "bit-burst": the argument in chunks of 32, 32, 64, 128… bits, each series by binary splitting | 0.04 s | 0.7 s |
| `e^pi`, `2^pi`, `x^y` | exp as above (x^y = e^(y·ln x)) | 0.4–0.5 s | 10–12 s |
| `ln(pi)`, `log(pi, 10)` | ln of any value (and of fractions with long numbers): Newton's method on exp, doubling its precision | 0.7 s | 16 s |
| `zeta(5)`, `zeta(7)`… | Borwein's series, term by term | 29 s | too long |
| `22/7` | long division | instant | instant |
| `2^136279841-1` | exact `BigInt`, then its digits (all 41,024,320 of them, whatever the count asked) | 15 s | 15 s |
| `primorial(9562633)+1` | exact `BigInt`, primes multiplied as a balanced tree | 1.3 s | 1.3 s |
| `randprime(size, seed)` | sieve, then Miller–Rabin; the time depends on the size, not on the digits asked | 300 digits: 0.05 s, 1,000: 1.5 s | 2,000 digits: minutes |

**Each card by base.** 50,000 digits of each card of ℝ (Constants, Sequences) and of Random and primes (each prime one setting below its menu's default and one above), in bases 2 to 10, in milliseconds (2026-11-30, a hidden Chrome on a recent laptop). A worker's time counts its start, about 5 ms; the sequences are computed on the page. At the same number of digits, a higher base asks more precision (50,000 digits in base 10 are 166,000 bits, in base 2 50,000): the constants cost 3 to 6 times more in base 10 than in base 2. Only `gamma`, `catalan` and `exp(gamma)` pass 100 ms in base 2; a prime's cost is its menu's setting (a random prime's size, a Mersenne's or a primorial's p), not the base. A row whose bases differ by 2 ms or 25 % at most is one cell, its range. An integer's digits end in 0s (N = N.000…): a walk longer than the number goes on reading 0s.

<table>
<tr><th>Group</th><th>Number</th><th>2</th><th>3</th><th>4</th><th>5</th><th>6</th><th>7</th><th>8</th><th>9</th><th>10</th></tr>
<tr><td>Constants</td><td><code>pi</code></td><td align="right">10</td><td align="right">14</td><td align="right">15</td><td align="right">21</td><td align="right">22</td><td align="right">25</td><td align="right">25</td><td align="right">29</td><td align="right">31</td></tr>
<tr><td>Constants</td><td><code>e</code></td><td align="right">7</td><td align="right">9</td><td align="right">9</td><td align="right">12</td><td align="right">13</td><td align="right">14</td><td align="right">12</td><td align="right">15</td><td align="right">16</td></tr>
<tr><td>Constants</td><td><code>phi</code></td><td align="right">7</td><td align="right">9</td><td align="right">8</td><td align="right">12</td><td align="right">15</td><td align="right">14</td><td align="right">11</td><td align="right">16</td><td align="right">17</td></tr>
<tr><td>Constants</td><td><code>gamma</code></td><td align="right">152</td><td align="right">288</td><td align="right">374</td><td align="right">476</td><td align="right">555</td><td align="right">597</td><td align="right">656</td><td align="right">710</td><td align="right">826</td></tr>
<tr><td>Constants</td><td><code>catalan</code></td><td align="right">102</td><td align="right">186</td><td align="right">247</td><td align="right">290</td><td align="right">358</td><td align="right">390</td><td align="right">429</td><td align="right">461</td><td align="right">485</td></tr>
<tr><td>Constants</td><td><code>erdos</code></td><td align="right">7</td><td align="right">12</td><td align="right">10</td><td align="right">17</td><td align="right">19</td><td align="right">22</td><td align="right">15</td><td align="right">25</td><td align="right">26</td></tr>
<tr><td>Constants</td><td><code>sqrt(2)</code></td><td align="right">6</td><td align="right">9</td><td align="right">9</td><td align="right">13</td><td align="right">13</td><td align="right">16</td><td align="right">14</td><td align="right">16</td><td align="right">19</td></tr>
<tr><td>Constants</td><td><code>cbrt(2)</code></td><td align="right">8</td><td align="right">13</td><td align="right">13</td><td align="right">20</td><td align="right">18</td><td align="right">23</td><td align="right">21</td><td align="right">23</td><td align="right">24</td></tr>
<tr><td>Constants</td><td><code>cbrt((9+sqrt(69))/18)+cbrt((9-sqrt(69))/18)</code></td><td align="right">15</td><td align="right">25</td><td align="right">34</td><td align="right">37</td><td align="right">43</td><td align="right">52</td><td align="right">50</td><td align="right">55</td><td align="right">59</td></tr>
<tr><td>Constants</td><td><code>ln(2)</code></td><td align="right">13</td><td align="right">21</td><td align="right">25</td><td align="right">32</td><td align="right">36</td><td align="right">40</td><td align="right">40</td><td align="right">46</td><td align="right">48</td></tr>
<tr><td>Constants</td><td><code>log(3,2)</code></td><td align="right">19</td><td align="right">33</td><td align="right">42</td><td align="right">52</td><td align="right">59</td><td align="right">66</td><td align="right">77</td><td align="right">83</td><td align="right">82</td></tr>
<tr><td>Constants</td><td><code>e^pi</code></td><td align="right">32</td><td align="right">58</td><td align="right">77</td><td align="right">97</td><td align="right">108</td><td align="right">124</td><td align="right">127</td><td align="right">143</td><td align="right">153</td></tr>
<tr><td>Constants</td><td><code>2^sqrt(2)</code></td><td align="right">37</td><td align="right">70</td><td align="right">89</td><td align="right">114</td><td align="right">126</td><td align="right">146</td><td align="right">151</td><td align="right">167</td><td align="right">182</td></tr>
<tr><td>Constants</td><td><code>exp(gamma)</code></td><td align="right">170</td><td align="right">314</td><td align="right">428</td><td align="right">550</td><td align="right">640</td><td align="right">697</td><td align="right">760</td><td align="right">821</td><td align="right">948</td></tr>
<tr><td>Constants</td><td><code>pi^2/6</code></td><td align="right">10</td><td align="right">15</td><td align="right">16</td><td align="right">24</td><td align="right">28</td><td align="right">30</td><td align="right">24</td><td align="right">32</td><td align="right">36</td></tr>
<tr><td>Constants</td><td><code>zeta(3)</code></td><td align="right">20</td><td align="right">33</td><td align="right">42</td><td align="right">52</td><td align="right">59</td><td align="right">64</td><td align="right">67</td><td align="right">77</td><td align="right">82</td></tr>
<tr><td>Constants</td><td><code>6/pi^2</code></td><td align="right">10</td><td align="right">16</td><td align="right">18</td><td align="right">26</td><td align="right">29</td><td align="right">33</td><td align="right">27</td><td align="right">35</td><td align="right">40</td></tr>
<tr><td>Constants</td><td><code>e^(pi*sqrt(163))</code></td><td align="right">55</td><td align="right">62</td><td align="right">81</td><td align="right">104</td><td align="right">118</td><td align="right">133</td><td align="right">138</td><td align="right">155</td><td align="right">170</td></tr>
<tr><td>Constants</td><td><code>rho</code></td><td align="right">9</td><td align="right">11</td><td align="right">10</td><td align="right">12</td><td align="right">15</td><td align="right">15</td><td align="right">13</td><td align="right">16</td><td align="right">17</td></tr>
<tr><td>Sequences</td><td><code>thuemorse</code></td><td colspan="9" align="center">0.04</td></tr>
<tr><td>Sequences</td><td><code>rabbit</code></td><td colspan="9" align="center">0.04–0.05</td></tr>
<tr><td>Sequences</td><td><code>champernowne</code></td><td colspan="9" align="center">0.38–0.56</td></tr>
<tr><td>Sequences</td><td><code>primebarcode</code></td><td colspan="9" align="center">0.13–0.14</td></tr>
<tr><td>Sequences</td><td><code>primegaps</code></td><td colspan="9" align="center">1.46–1.50</td></tr>
<tr><td>Sequences</td><td><code>dragon</code></td><td colspan="9" align="center">0.18</td></tr>
<tr><td>Sequences</td><td><code>rudinshapiro</code></td><td colspan="9" align="center">0.15–0.16</td></tr>
<tr><td>Sequences</td><td><code>kolakoski</code></td><td colspan="9" align="center">0.19–0.21</td></tr>
<tr><td>Sequences</td><td><code>liouville</code></td><td colspan="9" align="center"><0.01</td></tr>
<tr><td>Sequences</td><td><code>copelanderdos</code></td><td colspan="9" align="center">0.67–0.82</td></tr>
<tr><td>Sequences</td><td><code>kempner</code></td><td colspan="9" align="center"><0.01</td></tr>
<tr><td>Sequences</td><td><code>moserdebruijn</code></td><td colspan="9" align="center">0.31–0.32</td></tr>
<tr><td>Random and primes</td><td><code>random(seed)</code></td><td colspan="9" align="center">0.30–1.30</td></tr>
<tr><td>Random and primes</td><td><code>randprime(200, seed)</code></td><td align="right">9.00</td><td align="right">7.00</td><td align="right">9.00</td><td align="right">11</td><td align="right">11</td><td align="right">16</td><td align="right">11</td><td align="right">12</td><td align="right">12</td></tr>
<tr><td>Random and primes</td><td><code>randprime(300, seed)</code></td><td align="right">7.00</td><td align="right">9.00</td><td align="right">12</td><td align="right">17</td><td align="right">20</td><td align="right">28</td><td align="right">20</td><td align="right">27</td><td align="right">25</td></tr>
<tr><td>Random and primes</td><td><code>randprime(500, seed)</code></td><td align="right">11</td><td align="right">38</td><td align="right">26</td><td align="right">45</td><td align="right">63</td><td align="right">53</td><td align="right">149</td><td align="right">149</td><td align="right">95</td></tr>
<tr><td>Random and primes</td><td><code>2^23209-1</code></td><td colspan="9" align="center">4.00–5.00</td></tr>
<tr><td>Random and primes</td><td><code>2^44497-1</code></td><td colspan="9" align="center">4.00–5.00</td></tr>
<tr><td>Random and primes</td><td><code>2^86243-1</code></td><td colspan="9" align="center">4.00–6.00</td></tr>
<tr><td>Random and primes</td><td><code>primorial(145823)+1</code></td><td align="right">9.00</td><td align="right">14</td><td align="right">9.00</td><td align="right">14</td><td align="right">14</td><td align="right">14</td><td align="right">9.00</td><td align="right">13</td><td align="right">13</td></tr>
<tr><td>Random and primes</td><td><code>primorial(392113)+1</code></td><td align="right">16</td><td align="right">35</td><td align="right">17</td><td align="right">35</td><td align="right">34</td><td align="right">38</td><td align="right">16</td><td align="right">34</td><td align="right">34</td></tr>
<tr><td>Random and primes</td><td><code>primorial(843301)-1</code></td><td align="right">31</td><td align="right">80</td><td align="right">30</td><td align="right">80</td><td align="right">77</td><td align="right">77</td><td align="right">30</td><td align="right">77</td><td align="right">76</td></tr>
</table>

**When one function has two methods.** The choice depends on the formula, never on the number of digits asked:
- **ln of a fraction:** by binary splitting when, once brought between 1/√2 and √2, its gap to 1 has a short numerator (64 bits, about 19 decimal digits): `ln(3)`, `ln(22/7)`, `ln(2^127-1)`. Otherwise every term of the series would carry the long numbers, and the general ln is faster.
- **Powers a^b**, by the exponent: a whole number up to a billion (`2^127`, `pi^2`, `10^-50`) by repeated squaring, exact when a is; a fraction with a small denominator (`8^(1/3)`, `pi^(2/3)`) as a root, exact when it can be; any other exponent (`2^pi`, `pi^pi`) as e^(b·ln a).
- **ζ(k):** ζ(3) has its own fast series; ζ(5), ζ(7)… go through Borwein's series, term by term.
- **ln 2** has its own formula, also used inside every other logarithm.

### Formula language

Names: `pi`, `e`, `phi`, `gamma`, `catalan`, `erdos`.

Functions:
- `sqrt(x)`, `cbrt(x)`, `root(x, k)`;
- `ln(x)`, `exp(x)`, `log(x, b)`;
- `zeta(k)`;
- `primorial(p)`, `randprime(size, seed)`.

Operators: `+ − × ÷ ^ ( )`.

Examples: `22/7`, `2^pi`, `8^(1/3)`, `2^127-1`, `primorial(11)+1`, `ln(3)`.

Digit sequences, used alone: `random(seed)`, `champernowne`, `copelanderdos`, `selfdescriptive`, `primebarcode`, `primegaps`, `dragon`, `thuemorse`, `rabbit`, `rudinshapiro`, `kolakoski`, `liouville`, `kempner`, `moserdebruijn`.

Press Enter to compute.

<p align="center"><br>* * *</p>

## Walk modes

The walker starts at the origin, heading north (up). Each mode sets the base of the digits and the rule that turns a digit into a move. In the relative modes you never step back the way you came.

### 2D walks

| Mode | Base | Rule |
|---|:-:|---|
| Squares turtle | 3 | `0` turn left + step · `1` step forward · `2` turn right + step |
| Squares cardinal | 4 | `0` north · `1` east · `2` south · `3` west |
| Triangles | 2 | Exit the triangle through the edge on your `0` left or `1` right |
| Triangles | 3 | Cross the `0` horizontal · `1` “/” · `2` “\” edge |
| Hexagons | 5 | `0` sharp left · `1` left · `2` straight · `3` right · `4` sharp right |
| Hexagons | 6 | `0` N · `1` NE · `2` SE · `3` S · `4` SW · `5` NW |
| Pivot (squares, triangles, hexagons) | 2 | `0` step forward · `1` turn right on the spot by one notch (90° on squares, 60° on triangles and hexagons), with no step |
| Parity (squares, triangles, hexagons) | 2 | `0` step forward · `1` step forward, then turn by one notch: right at an odd digit (1st, 3rd…), left at an even one |

The Fibonacci word on **Parity** (squares) draws the Fibonacci word fractal. **Pivot** is the turtle of the L-systems: a turn costs no step, so turns pile up (two quarter turns: back the way you came). It exists where a step straight on does: along squares and triangles, on square and hexagon cells.

### Walks on surfaces (the 3D tab)

Each surface is walked **along the grid** (from corner to corner, turning at each corner) or **on cells** (from tile to tile): Grid | Cells, beside the list.

| Surface | Along the grid | On cells |
|---|---|---|
| Square torus | base 3: `0` left · `1` straight · `2` right | base 3: `0` left · `1` straight · `2` right |
| Triangle torus | base 5: `0` sharp left … `4` sharp right | base 2: exit through the `0` left or `1` right edge |
| Hex torus | base 2: `0` left · `1` right | base 5: `0` sharp left … `4` sharp right |
| Cairo torus | — | base 4: out through the `0` sharp left · `1` left · `2` right · `3` sharp right edge |
| Klein bottle (squares, Cairo pentagons, hexagons, triangles) | — | as the torus's walks on cells |
| Möbius strip | squares as the torus; hexagons base 2: `0` left · `1` right; triangles base 5: `0` sharp left … `4` sharp right | squares as the torus; hexagons base 5: `0` sharp left … `4` sharp right; triangles base 2: the `0` left or `1` right edge |
| Cube | base 3: `0` left · `1` straight · `2` right | base 3: `0` left · `1` straight · `2` right |
| Tetrahedron, octahedron, triangle sphere | base 5: `0` sharp left … `4` sharp right (at a corner of the solid, the nearest edge) | base 2: exit through the `0` left or `1` right edge |
| Hexagon sphere | base 2: `0` left · `1` right | base 2: the `0` front left or `1` front right edge |

Most surfaces also have the **Pivot** rule (base 2, `0` step forward, `1` turn right on the spot by one notch) and the **Parity** rule (`1` a step, then a notch right at an odd digit, left at an even one): along the grid on squares and triangles, on cells on squares and hexagons.

- **Torus**, **Möbius strip** and **Sphere** are one entry each in the list, their tiles picked by the tabs under it: for the torus squares, Cairo pentagons, hexagons, hexagons **turned by 30°**, triangles and triangles turned by 30° (turned, their rows go round the tube instead of round the ring), and under them **Rectangle | Square** (for the Möbius strip too): a torus or a strip from a long sheet (the default, its tiles even once rolled up) or from a square one (as many tiles round the ring as round the tube, stretched along the ring once rolled up; not turned); for the Möbius strip squares, Cairo pentagons, hexagons, turned hexagons, triangles and turned triangles (hexagons and turned triangles make its edges zigzag along them); for the sphere hexagons (the default) or triangles (the icosahedron, inflated).
- The **Klein bottle** is a torus whose sheet is glued with its ends turned over, as the Möbius strip's: one-sided and closed. In space it has to cross itself: it is shown as the bottle, its neck going in through its side and opening into its bottom, both sides of its tiles drawn.
- The − / + under the list set the surface's size. Round a torus and along a Möbius strip the length follows from the width (the shape's proportions), rounded to a multiple of 12 so that the blocks of 2, 3, 4, 6 and 12 colours divide it.
- **Starts:** the different walks a surface allows (its rotations turn a start into another one that draws the same walk, turned), numbered alike at every size; hovering the number shows them all.
- **Battles by start:** a walk on a solid offers as battles the counts of walkers (Duel 2, Trio 3 … Septet 7) whose
  starts its turns place alike from the start chosen (see `battleCounts`); the others are greyed. Below, those offered at
  the first three starts and the last three, at each solid's size (Edge: a face's edge in grid edges, as the Size stepper says). Start 1 is the farthest from the solid's corner (its
  list from the farthest to the nearest). 🔴 marks the first complete set (every count the solid's turns allow)
  from the left, 🔵 the first from the right.

  | Mode | Edge | 1 | 2 | 3 | max−2 | max−1 | max |
  |---|:-:|---|---|---|---|---|---|
  | Tetrahedron, cells | 64 | 🔴 2, 3, 4, 12 | 2, 3, 4 | 2, 3, 4, 12 | 2, 3, 4, 12 | 2, 3, 4, 12 | 🔵 2, 3, 4, 12 |
  | Tetrahedron, grid | 64 | 🔴 2, 3, 4, 12 | 2, 3, 4, 12 | 2, 3, 4, 12 | 2, 3, 4, 12 | 🔵 2, 3, 4, 12 | 2, 3, 4 |
  | Cube, cells | 48 | 🔴 2, 3, 4, 6, 8, 12 | 2, 3, 4, 6, 8, 12 | 2, 3, 4, 6, 8, 12 | 2, 3, 4, 6, 8, 12 | 2, 3, 4, 6, 8, 12 | 🔵 2, 3, 4, 6, 8, 12 |
  | Cube, grid | 48 | 2, 3, 4, 6 | 🔴 2, 3, 4, 6, 8, 12 | 2, 3, 4, 6, 8, 12 | 2, 3, 4, 6, 8, 12 | 🔵 2, 3, 4, 6, 8, 12 | 2, 3, 4, 6, 8 |
  | Octahedron, cells | 48 | 🔴 2, 3, 4, 6, 8, 12 | 2, 3, 4, 6, 8, 12 | 2, 3, 4, 6, 8, 12 | 2, 3, 4, 6, 8, 12 | 2, 3, 4, 6, 8, 12 | 🔵 2, 3, 4, 6, 8, 12 |
  | Octahedron, grid | 48 | 🔴 2, 3, 4, 6, 8, 12 | 2, 3, 4, 6, 8, 12 | 2, 3, 4, 6, 8 | 2, 3, 4, 6, 8, 12 | 🔵 2, 3, 4, 6, 8, 12 | 2, 3, 4, 6 |
  | Stella octangula, cells | 24 | 🔴 2, 3, 4, 6, 8, 12 | 2, 3, 4, 6, 8, 12 | 2, 3, 4, 6, 8, 12 | 2, 3, 4, 6, 8, 12 | 2, 3, 4, 6, 8, 12 | 🔵 2, 3, 4, 6, 8, 12 |
  | Stella octangula, grid | 24 | 🔴 2, 3, 4, 6, 8, 12 | 2, 3, 4, 6, 8, 12 | 2, 3, 4, 6, 8, 12 | 2, 3, 4, 6, 8, 12 | 🔵 2, 3, 4, 6, 8, 12 | 2, 3, 4, 6 |
  | Dodecahedron, cells | 16 | 🔴 2, 3, 4, 5, 6, 10, 12 | 2, 3, 4, 5, 6, 10, 12 | 2, 3, 4, 5, 6, 10, 12 | 2, 3, 4, 5, 6, 10, 12 | 2, 3, 4, 5, 6, 10, 12 | 🔵 2, 3, 4, 5, 6, 10, 12 |
  | Dodecahedron, grid | 16 | 🔴 2, 3, 4, 5, 6, 10, 12 | 2, 3, 4, 5, 6, 10, 12 | 2, 3, 4, 5, 6, 10, 12 | 2, 3, 4, 5, 6, 10, 12 | 2, 3, 4, 5, 6, 10, 12 | 🔵 2, 3, 4, 5, 6, 10, 12 |
  | Icosahedron, cells | 24 | 🔴 2, 3, 4, 5, 6, 10, 12 | 2, 3, 4, 5, 6, 10, 12 | 2, 3, 4, 5, 6, 10, 12 | 2, 3, 4, 5, 6, 10, 12 | 2, 3, 4, 5, 6, 10, 12 | 🔵 2, 3, 4, 5, 6, 10, 12 |
  | Icosahedron, grid | 24 | 🔴 2, 3, 4, 5, 6, 10, 12 | 2, 3, 4, 5, 6, 10, 12 | 2, 3, 4, 5, 6, 10, 12 | 2, 3, 4, 5, 6, 10, 12 | 2, 3, 4, 5, 6, 10, 12 | 🔵 2, 3, 4, 5, 6, 10, 12 |
  | Hexagon sphere, cells | 32 | 🔴 2, 3, 4, 5, 6, 10, 12 | 2, 3, 4, 5, 6, 10, 12 | 2, 3, 4, 5, 6, 10, 12 | 2, 3, 4, 5, 6, 10, 12 | 2, 3, 4, 5, 6, 10, 12 | 🔵 2, 3, 4, 5, 6, 10, 12 |
  | Hexagon sphere, grid | 32 | 🔴 2, 3, 4, 5, 6, 10, 12 | 2, 3, 4, 5, 6, 10, 12 | 2, 3, 4, 5, 6, 10, 12 | 2, 3, 4, 5, 6, 10, 12 | 2, 3, 4, 5, 6, 10, 12 | 🔵 2, 3, 4, 5, 6, 10, 12 |

  Start 1 offers every count on 13 solids of 14 (the cube's grid: start 2); the last start on 10.
- **Centred on the faces:** each face's centre is a grid corner (a walk along the grid can start there) or a cell's
  centre (a walk on cells can), by the solid's edge, measured on every size offered:

  | Solid | Grid: edge | Cells: edge | Grid centred at | Cells centred at |
  |---|---|---|---|---|
  | Tetrahedron | multiple of 3 | not a multiple of 3 | 12, 24, 48, 72, 96, 120, 144, 168, 192, 384 | 8, 16, 32, 64, 128, 256, 512 |
  | Octahedron | multiple of 3 | not a multiple of 3 | 6, 12, 24, 48, 72, 96, 120, 144, 168, 192 | 8, 16, 32, 64, 128, 256 |
  | Icosahedron | multiple of 3 | not a multiple of 3 | 6, 12, 24, 48, 72, 96, 120, 144, 168, 192 | 4, 5, 8, 16, 32, 64, 128 |
  | Hexagon sphere | not a multiple of 3 | multiple of 3 | 8, 16, 32, 64, 128, 256 | 6, 12, 24, 48, 72, 96, 120, 144, 168, 192 |
  | Cube | even | odd | every size (8 to 384, all even) | none |
  | Dodecahedron | any | never | every size (3 to 128) | none |
  | Stella octangula | any | never | every size (4 to 192) | none |
- A walk that comes back onto itself stops after its first round (`↻`, see [Regular patterns](#regular-patterns)); on a torus, a fraction's **loops** button finds the sizes where it closes in fewest laps.
- A surface can be shown **flat or round**: the torus and the Möbius strip unroll into their sheet and the polyhedra flatten, and the walk goes on during the morph.
- The **Möbius strip** is walked as a strip of paper: each square has two faces, each with its own cells, and a walker keeps to its face; at the strip's edge it goes round onto the face just behind. Both faces make one surface with no edge (2 starts on squares, 3 on hexagons and triangles); at a hexagon strip's zigzag edge a corner is not flat, and turns there are measured as a share of the way round it.
- **A shape turned by its own coordinates:** each shape is built from coordinates written in its simplest axes (the cube's
  ±1, the icosahedron's 0, ±1, ±φ), and can be laid another way by one rotation R of those coordinates, written once where
  they are declared (one line, `.map(R)`). This keeps three things at once: **constructions with simple coordinates**; the
  shape's **first face** (its tile 0, where a walk's start 1 and Life's one-colour start are) **towards the viewer** in
  the default view; and the **default view itself unmoved against South, East and Up** (the camera never turned: the
  shape is). The shapes that share their coordinates turn together; the debug panel's Pose finds R by eye (three sliders,
  round z Up–Down, x South–North, y East–West, its angles copied).

  | Group (turn together) | Shapes | Where their coordinates are | The easy turn (one line) | Coordinates changed simply (a symmetry: the shape the same, its first face another) |
  |---|---|---|---|---|
  | 1. The cube's family | Cube, Pits, Bumps, Frame, Sponge | `CUBE_FRAMES` + `AXES` | quarter turns only: `CUBE_FRAMES` and `AXES` turned together; their look the same, only the face that comes first changes | yes: `CUBE_FRAMES` and `AXES` rewritten together, a quarter turn (its one way) |
  | 2. Octa and Stella | Octa, Stella | `POLYHEDRA.octa.P` | `.map(R)` on the octahedron's 6 corners, any R: both turn | yes: its 6 corners (±1 on an axis) in another order, its faces' list kept: both change |
  | ↳ Stella alone | Stella | its copy of the octahedron's corners | `.map(R)` on its copy: the octahedron stays | yes: its copy in another order |
  | 3. Ico and Dode | Ico sph, Dode sph | `POLYHEDRA.icosa.P` | `.map(R)` on the icosahedron's 12 corners, any R: both turn | yes: its 12 corners (0, ±1, ±φ) in another order, its faces' list kept: both change |
  | 4. Tetra | Tetra | `POLYHEDRA.tetra.P` | `.map(R)` on its 4 corners, any R | yes: its 4 corners in another order (v0.5.1057: a third turn round Up) |
  | 5. RhDode | RhDode | its generator | `.map(R)` after its generator, any R | yes: its generator's lists in another order (its corners' order, its first face) |
  | 6. RhTria | RhTria | its generator | `.map(R)` after its generator, any R | yes: its generator's lists in another order (the 3-rhombi corners first or the 5's: its tile 0's corner) |
  | 7. Torus | Torus | a formula (a ring round z) | none: its z axis carries its starts, sizes and seams | no |
  | 8. Möbius | Möbius strip | a formula | none, as the torus | no |
  | 9. Klein | Klein bottle | a formula | none, as the torus, and its shapes (Bagel…) | no |

  Each group's tilings (Squares, Triangles, Hex, Kites, Tetrakis, Pinwheel) are built on the same coordinates and turn with it.

### Walks in space (the Lattice tab: a 3D lattice)

| Mode | Base | Rule |
|---|:-:|---|
| Cubes | 5 | Relative to the heading: `0` turn left · `1` up · `2` straight · `3` down · `4` turn right |
| Cubes | 6 | `0` north · `1` east · `2` up · `3` south · `4` west · `5` down |
| Cubes pivot | 3 | `0` step forward · `1` quarter turn right · `2` quarter turn up, both on the spot |

### Game of Life

A cellular automaton on the plane (squares, triangles, hexagons, Cairo pentagons and the other tilings; walls or a torus at its edges; a slanted tiling laid as its straight torus's sheet, a square of it, its tiles as its button's picture; a six-fold one with walls, a hexagon) or on a surface: a torus (squares, hexagons, triangles or Cairo pentagons), a Klein bottle, a Möbius strip (its two faces one surface, over its edge onto the face behind), a cube, a cube with pits, a tetrahedron, an octahedron, a stella octangula, a dodecahedron, the triangle or hexagon sphere. Neighbours share an edge or a corner.

- **Rules** in `B…/S…/C…` notation: Conway's Life, HighLife, Seeds, Brian's Brain, Star Wars, Maze, Day & Night…, rules found by scans that last long on hexagons, triangles and Cairo pentagons, or any rule typed (on hexagons, with Callahan's letters for where 2, 3 or 4 neighbours sit: `o` side by side, `m` one apart, `p` opposite). With C states a cell is `0` dead, `1` alive or `2`… dying: **States** counts them all, so C states are dead, alive and C − 2 dying stages (5 · 3 dying: a cell that fails to survive fades for 3 generations before it is dead, and cannot be born again meanwhile).
- **Teams:** 1 to 7 colours that fight by the same rule, each starting in its part of the grid (see below). A cell keeps its colour while it lives and while it dies.
- **Births in a battle** (under States, *Births by majority colour*, and in the player's description): a dead cell is born only if one colour has more live neighbours than any other, and takes it. On a tie, it takes the one colour missing around it if just one is, else it stays dead. So Life (B3/S23) with 2 colours never meets a tie (3 neighbours split 2 + 1, Immigration), with 4 colours is QuadLife (1 + 1 + 1 gives the 4th colour: the colours never change who lives); a birth on 2 neighbours with 3 colours gives the third on 1 + 1; 1 + 1 + 1 with 3 colours, or 1 + 1 with 2, gives none. Under States, the ties the rule meets with the colours chosen, and what they give.
- **Where the colours start** (each colour its part of the grid; Wild fills the part, the other zones a patch at its middle, Patterns a pattern there):
  - **the plane:** a grid of blocks, 2 × 1, 3 × 1, 2 × 2, 3 × 2 for 2, 3, 4, 6 colours (5 and 7 in a row);
  - **a torus:** blocks as square as can be on the doughnut, its ring 2.5 times its tube; its rows any count (a count of colours greyed where its blocks don't divide them), its columns a whole count of blocks round the ring; each tile in the block its middle is in. On squares, when the blocks can be as many squares round as along with the ring at most 20 % longer or shorter, they are, and the tube follows, its squares always square (12 colours on 48 rows: 144 columns, blocks 24 × 24);
  - **a Klein bottle:** each colour a slice round the ring;
  - **a Möbius strip:** its two faces one strip twice its length, each colour a stretch of it in turn, from the start of the face in view (red first), so that a face holds whole stretches when it can;
  - **a solid** (cube, pits, polyhedra, spheres): fair spots its symmetries swap (faces, corners or edges' middles; the cube with 3 colours, 2 opposite faces each), each cell to the nearest; Realm, a whole face each.
  - The 7 colours come in an order that keeps close hues apart in all these layouts: red, blue, gold, green, violet, cyan, magenta.
- **Start:**
  - **Hunt:** looks for the longest life, the longest death (a start that ends empty) or, in colours, the fairest battle (the longest contact between colours, by their balance). It runs on all the computer's cores until stopped, 1 run in 3 a random start and the others tweaks of the best; the 8 best are listed, a click plays one. Each has a light: in colours how even the battle is, in one colour how far it spreads (its most live cells at once against its cells at the start).
  - **Zones** where the hunt draws its starts, each colour in its part (see above):
    - **Spark … Jungle:** radius 1 to 8 round its part's middle (Spark, Seed, Sprout, Bloom, Grove, Meadow, Forest, Jungle; on an even side, round the middle corner);
    - **Realm:** on a solid, a whole face each; elsewhere, its whole part but its cells next to another colour's, so that the colours start two cells apart whatever the shape of their parts;
    - **Mirror:** on a solid, two opposite faces each (where the colouring pairs them);
    - **Wild:** its whole part, the colours side by side;
    - **Icon, Punk:** a picture (a Pixelarticons icon, a punk drawn from the CryptoPunks sprites, CC0: one of 95,848,704, its number its name), 24 cells or as big as fits, one a colour; **Emoji** (the plane, one colour): as big as the grid;
    - **Patterns, Anywhere:** the rule's known patterns, turned and mirrored, at its part's middle or anywhere in it.

    Each random start is as dense as drawn between 10 and 70 %, each colour at least one cell alive; a zone with at most 20,000 possible starts has them all tried.
  - **Draw:** cells drawn by hand, or the rule's patterns.
  - **Digits:** the number's digits, one per cell, in base C.
- The start is kept in the link, so a found pattern can be shared.
- **Colours on the solids:** the counts of teams each solid takes, by its Teams parts (a part may cut a face) and by whole
  faces (a picture, a pattern on a face of its own: Punk, Icon, Patterns: its colouring's face, else the face at its Teams
  spot), all alike (✅ offered, — none: no symmetry gives such parts or spots):

  | Solid | Duel | Trio | Quartet | Quintet | Sextet | Septet |
  |---|---|---|---|---|---|---|
  | **Teams' parts** | | | | | | |
  | Tetrahedron, Cube, Octahedron, Stella octangula | ✅ | ✅ | ✅ | — | ✅ | — |
  | Dodecahedron sphere, Icosahedron sphere | ✅ | ✅ | ✅ | ✅ | ✅ | — |
  | Rhombic dodecahedron | ✅ | ✅ | ✅ | — | ✅ | — |
  | Rhombic triacontahedron | ✅ | ✅ | ✅ | ✅ | ✅ | — |
  | **Whole faces** | | | | | | |
  | Rhombic dodecahedron | ✅ | ✅ | ✅ | — | ✅ | — |
  | Rhombic triacontahedron | ✅ | ✅ | ✅ | ✅ | — | — |
  | **Irregular polyhedra (parts and whole faces alike)** | | | | | | |
  | Square pyramid | ✅ | — | ✅ | ✅ | — | — |
  | Cuboctahedron | ✅ | ✅ | ✅ | — | ✅ | — |
  | Square orthobicupola | ✅ | — | ✅ | — | — | — |
  | Rhombicuboctahedron | ✅ | ✅ | ✅ | — | ✅ | — |

#### Tilings left out

Of the duals of the k-uniform tilings of pentagons (Wikipedia, *Pentagonal tiling*, dual k-uniform tilings), the app has Dual 16, Dual 56 and Dual 314. These were tried and left out, not to be added again: too like one another, or too drawn out along one side, or all with the same asymmetry (a half turn, no mirror):

- 2-uniform: no. 17
- 3-uniform: no. 53, 55
- 4-uniform: no. 142, 143, 144
- 5-uniform: no. 309, 310, 311, 312, 315 (no. 303 on Wikimedia is no tiling of pentagons: its dual has hexagons)

### 2D spirals

| Mode | Base | Rule |
|---|:-:|---|
| Ulam square spiral | 2 | Follow the Ulam square spiral; `1` draw the step, `0` move without drawing |
| Ulam triangle spiral | 2 | Same, along a spiral of triangles |
| Ulam hexagon spiral | 2 | Same, along a spiral of hexagons |

<p align="center"><br>* * *</p>

## Regular patterns

A fraction's digits repeat, so its walk makes the same moves again and again: it draws regular patterns, and many of them close on themselves, which the app sees (`… digits max ↻`). A few of them:

- **Rosettes** in 2D: [11/604](https://vincentbounce.github.io/Tessera/#mode=walk&shape=triangles&walkKind=turtle&on=edges&walkNumberA=11/604&maxSteps=451) on Triangles turtle, [3/497](https://vincentbounce.github.io/Tessera/#mode=walk&shape=hex&walkKind=turtle&on=edges&walkNumberA=3/497&maxSteps=631) on Hexagons turtle, [2/541](https://vincentbounce.github.io/Tessera/#mode=walk&shape=squares&walkKind=turtle&on=edges&walkNumberA=2/541&maxSteps=541) on Squares turtle.
- **Loops on surfaces**: [96/95](https://vincentbounce.github.io/Tessera/#mode=walk&shape=torus&tiling=squares&walkKind=turtle&on=edges&walkNumberA=96/95&maxSteps=5760&gridSize=64x160) on the square torus, [189/188](https://vincentbounce.github.io/Tessera/#mode=walk&shape=cube&tiling=squares&walkKind=turtle&on=edges&walkNumberA=189/188&maxSteps=6625&gridSize=48) round the cube, [149/148](https://vincentbounce.github.io/Tessera/#mode=walk&shape=icosahedron&tiling=triangles&walkKind=turtle&on=edges&walkNumberA=149/148&maxSteps=8641&gridSize=48) round the triangle sphere.
- **Braids on the sphere of hexagons**: [318/305](https://vincentbounce.github.io/Tessera/#mode=walk&shape=icosahedron&tiling=hex&walkKind=turtle&on=edges&walkNumberA=318/305&maxSteps=10000&gridSize=32&walkStart=3).

**[FINDINGS-WALK.md](FINDINGS-WALK.md)** lists the most striking ones walk by walk, with how they were found ([FINDINGS-LIFE.md](FINDINGS-LIFE.md): Life's rules and patterns); the **Gallery** starts with a curated choice.

<p align="center"><br>* * *</p>

## Discoveries by Vincent Bounce

- **Thue–Morse draws a solid's net:** τ, the Thue–Morse sequence, walked along the edges of the sphere of hexagons draws the net of a pentakis dodecahedron, the same at every size: 60 equal triangles, 5 round each of 12 corners and 6 round each of 20 (each 35 tiles at size 16, 155 at 32, 361 at 48), the walk closing after one round: [τ on the sphere of hexagons, size 16](https://vincentbounce.github.io/Tessera/#mode=walk&shape=icosahedron&tiling=hex&walkKind=turtle&on=edges&walkNumberA=thuemorse&maxSteps=1000000&gridSize=16).
- **Rosette spheres:** a sphere tiled with two rosettes of flowers, one round each pole, their rims crenellated so that the south's teeth fit the north's notches along the equator; Life plays on them as on the plane's rosettes (Life › 3D surfaces › Rosettes): [two punks on Flower 10's](https://vincentbounce.github.io/Tessera/#mode=life&shape=rosettes&tiling=flower10&gridSize=84&playRule=B279/S0345/C5&teams=2&popStart=punk24&popDraw=6932.9226).

<p align="center"><br>* * *</p>

## Features

- **Tabs** (a box floating at the top): the **Gallery**, **Explore**, **Life**, **Walk**, **Ant**, **Rewind**, and in **…** those that do not fit, Replicators, Elementary and **About Tessera** (its version and credits); under them, in the left column, their spaces: Life's and Rewind's 2D boxed, 2D discs, 3D solids and 3D surfaces; Ant's and Walk's 2D infinite, 3D solids, 3D surfaces and, Walk's, Lattice (a 3D lattice). On a phone the view takes the whole screen, the tabs by their pictures, the settings a drawer at its foot.
  - **Gallery** (a box in the middle, the settings beside it): your setups, kept in this browser only, grouped as the tabs, each a card with its thumbnail. The setup in view, while not saved, is the first card of its tab, **In view**: its ☆ saves it. Its band: Open JSON and Save JSON (the Gallery as a file), Select (Shift and a click: every card between), Refresh (their thumbnails taken again), Delete, Import RLE and Paste RLE. On a first visit it holds a curated choice (rosettes, loops on surfaces, classics), yours to delete.
  - A click on a card shows it at once (its thumbnail over the view while it is built) and opens its parameters.
- **Play card** (bottom left): the number, its loop (`↻`) and base, a step slider, ⏮ and ▶︎ play / pause.
  - Hovering opens it: the walk and its rule, a chip per digit with its count, the stats (position, distance, cells or corners visited, or the automaton's lifetime), an **activity curve** (a walk's distance from its start along the whole walk; Life's live cells and its births + deaths per generation: chaos, then calm), the digits being read, one step and ⏭ jump to the end (in Life and Rewind, +10k: 10,000 generations ahead), and the speed between a turtle and a rabbit (6 to 6,000,000 steps per second, 60 by default: steps evenly spread over the frames of a 60 or 120 Hz screen).
- **Display box** (top right, hover to open), with what fits the current tab:
  - **Auto-fit:** the view follows the walk and ends framed on it.
  - **Colours:** rainbow along the walk, rainbow cells, heatmap of visits, one colour per digit, or one colour.
  - **Cells** (2D and on surfaces): square buttons for the cells' look: an ant's states in **Ink** or **Amber**, **Path** (the rainbow line over the cells, faded), **Rainbow** along the walk, **Directions** (a colour per digit: a turn by its family on every tiling, for an ant and for the walks turning relative to their heading: left blue, right pink, a sharp one deeper, straight on gold; the fixed directions by the compass), **Heatmap** of visits.
  - **Area:** Empty, Light (translucent, the default) or Plain: each area the walk closes off is filled when it closes (squares, triangles or hexagons, up to a box of 12 million tile corners: 2 million digits of π fill in 1 to 2 seconds).
  - **Theme:** Light ☀, Dark ☾ or System ◐ (the default, following the system), kept in this browser; the surfaces keep their sky.
  - Grid, sky, auto-rotate (the solid tumbles on three axes), flat / round and perspective.
- **Navigation:** mouse wheel to zoom, drag to pan, double-click (or `F`) to fit.
  - In 3D: drag to rotate (it keeps Auto-fit, stops Auto-rotate), Shift+drag to pan; double-click centres the view, and on a view already centred brings back the starting view (Auto-rotate off).
  - On the surfaces, a walk shown whole is faced at once; while it moves, the camera turns to keep the walker in view, with a small arrow lying on the surface for its heading.
- **Drawing:** the walks, their cells, areas and surfaces are drawn by the graphics card (WebGPU, since v0.4.0; WebGL 2 before), and Life is played there too, so a walk of millions of steps still pans, zooms and turns smoothly. On a Mac, Chrome shows WebGPU with judder on an external screen; Safari there, or Chrome on the built-in screen, are smooth.
- **Links:** a link holds a setup (number, walk, surface, size, start, rule, Life start), never the display settings: Share link copies the setup shown, and a link opened or pasted into the address bar opens it. The address bar itself stays the page's (its setup kept in the tab's history entry: a reload, Back and Forward keep it), so the browser's history never fills with links.

Keyboard: `Space` play/pause · `→` one step · `R` restart · `E` jump to end · `F` centre (again: starting view)

<p align="center"><br>* * *</p>

## Run locally

There are no dependencies and no build step. Open `index.html` in a browser, or serve the folder:

```bash
python3 -m http.server 8000
```

<p align="center"><br>* * *</p>

## Files

- `index.html`: page layout
- `style.css`: styles
- `main.js`: the formula worker, walk modes, surfaces and meshes, Game of Life and hunt, setups and gallery, and canvas rendering. Its header lists its parts.
- `FINDINGS-WALK.md`: the regular patterns of fractions, walk by walk
- `FINDINGS-LIFE.md`: Life's rules searched on each grid and the patterns found
