// Life's patterns for Draw found (tools/catagolue.py, LifeWiki's archive), not taken in: checked in the app (checkPatterns),
// or only classified by a simulation where its line says so (Still_life, Oscillator, Spaceship: play it before taking it
// in). DRAW_PATTERNS' own format (see main.js), a line each, its source after it. Never loaded by the app (no page, no
// bundle): kept beside it for the searches it holds. A pattern is taken in by moving its line to the end of DRAW_PATTERNS
// (never before others: a Patterns link names a rule's patterns by their place).
const LIFE_PATTERNS_SPARE = [
  [
    'b3s23-new-gun',
    'square',
    ['B3/S23'],
    'New gun',
    '25.2A5.2A$25.2A5.2A8$26.A5.A$25.3A3.3A$24.2A.A3.A.2A3$27.A3.A$27.A3.A7$33.A$10.2A22.2A$2A7.A.A21.2A$2A7.A$9.3A4$9.3A$2A7.A17.2A$2A7.A.A15.2A$10.2A!',
    'shoots every 46 gens · 59 cells',
    'Gun',
  ], // (LifeWiki newgun.cells)
  [
    'b3s23-p30-gun-2',
    'square',
    ['B3/S23'],
    'p30 gun 2',
    '12.2A$12.2A3$6.2A3.3A$7.A3.2A.A2.2A$.2A.3A6.2A2.2A$.2A.A8.2A$4.A19.2A$.3A20.A.A$A2.2A3.2A15.2A$2A6.A.A10.A$11.A8.A.A$8.A2.A7.A3.A$11.A8.A.A$8.A.A10.A$8.2A!',
    'shoots every 30 gens · 64 cells',
    'Gun',
  ], // (LifeWiki p30gun2.cells)
  [
    'b3s23-p90-glider-gun',
    'square',
    ['B3/S23'],
    'p90 glider gun',
    '24.A$22.A.A$12.2A6.2A12.2A$11.A3.A4.2A12.2A$2A8.A5.A3.2A$2A8.A3.A.2A4.A.A$10.A5.A7.A$11.A3.A$12.2A4$14.2A$14.2A4$15.A$14.3A$13.2A.2A2$6.A$5.A.A$5.2A3$13.A4.A$11.2A.4A.2A$13.A4.A!',
    'shoots every 90 gens · 65 cells',
    'Gun',
  ], // (LifeWiki period90glidergun2.cells)
  [
    'b3s23-p45-glider-gun',
    'square',
    ['B3/S23'],
    'p45 glider gun',
    '24.A$23.A.A$22.A3.A$22.A3.A$8.A4.A8.A3.A$6.2A.4A.2A6.A3.A$8.A4.A8.A3.A$22.A3.A$23.A.A$2A22.A$A.A$.A28.2A$29.A2.A$8.2A.2A15.A.A.A$9.3A14.3A2.A$10.A$22.A5.2A$23.2A4.A$22.2A$9.2A$9.2A!',
    'shoots every 45 gens · 66 cells',
    'Gun',
  ], // (LifeWiki period45glidergun2.cells)
  [
    'b3s23-p24-glider-gun',
    'square',
    ['B3/S23'],
    'p24 glider gun',
    '.A$.3A13.2A$4.A9.2A2.A$3.2A9.2A.A$17.2A$13.3A.A$3.A3.2A4.3A.A$2.A3.2A4.A3.2A.A$2.A10.2A3.2A$3.A11.2A$4.5A6.A$5.3A9.A$6.A4.2A3.2A$11.A.A$13.A$13.2A2$.3A5.A$3A7.A$8.3A!',
    'shoots every 24 gens · 74 cells',
    'Gun',
  ], // (LifeWiki period24glidergun2022.cells)
  [
    'b3s23-p144-gun',
    'square',
    ['B3/S23'],
    'p144 gun',
    '25.2A$24.A2.A$23.A2.A$23.A6.A$22.A2.A3.A.A$23.3A3.2A2$23.3A3.2A$22.A2.A3.A.A$23.A6.A$23.A2.A$24.A2.A$25.2A$2A$2A$6.A$4.2A$5.2A$6.A$9.2A$9.A$9.A2.A$10.2A4.2A$15.A2.A$18.A$17.2A$21.A$21.2A10.A$22.2A7.A.A$21.A10.2A$2A24.2A$2A24.2A!',
    'shoots every 144 gens · 77 cells',
    'Gun',
  ], // (LifeWiki p144gun.cells)
  [
    'b3s23-p51-glider-gun',
    'square',
    ['B3/S23'],
    'p51 glider gun',
    '3.A12.A$2.2A12.3A$2.A.A7.A6.A$12.3A3.2A$15.A$14.2A10.A$25.A.A$26.A$17.A$16.A.A$15.2A.2A$16.A.A$17.A$25.2A$25.A.A$27.A$27.2A5$2A$.A$.A.A$2.2A$11.A$10.A.A$9.2A.2A$10.A.A$11.A$2.A$.A.A$2.A10.2A$13.A$9.2A3.3A$9.A6.A7.A.A$10.3A12.2A$12.A12.A!',
    'shoots every 51 gens · 80 cells',
    'Gun',
  ], // (LifeWiki period51glidergun2022.cells)
  [
    'b3s23-switch-engine',
    'square',
    ['B3/S23'],
    'Switch engine',
    '.A.A$A$.A2.A$3.3A!',
    'flies, leaving a trail of debris · 8 cells',
    'Puffer',
  ], // (LifeWiki switchengine.cells)
  [
    'b3s23-p112-puffer',
    'square',
    ['B3/S23'],
    'p112 puffer',
    '8.3A3.3A$2.3A2.A2.A3.A2.A$.A2.A5.A3.A$4.A5.A3.A$A3.A4.A5.A.A$4.A3.A$.A.A!',
    'flies, leaving a trail of debris · 29 cells',
    'Puffer',
  ], // (LifeWiki p112puffer20220212.cells)
  [
    'b3s23-blinker-puffer-1',
    'square',
    ['B3/S23'],
    'Blinker puffer 1',
    '3.A$.A3.A$A$A4.A$5A4$.2A$2A.3A$.4A$2.2A2$5.2A$3.A4.A$2.A$2.A5.A$2.6A!',
    'flies, leaving a trail of debris · 37 cells',
    'Puffer',
  ], // (LifeWiki blinkerpuffer1.cells)
  [
    'b3s23-block-laying-switch-engine',
    'square',
    ['B3/S23'],
    'Block-laying switch engine',
    '18.A$.3A8.A5.A$A3.A6.A7.A$.2A9.4A2.2A$3.2A.2A9.3A$5.2A11.A.A$19.A7.2A$19.A7.2A11$7.2A$7.2A7$15.2A$15.2A!',
    'flies, leaving a trail of debris · 43 cells',
    'Puffer',
  ], // (LifeWiki blocklayingswitchengine.cells)
  [
    'b3s23-puffer-1',
    'square',
    ['B3/S23'],
    'Puffer 1',
    '.3A6.A5.A6.3A$A2.A5.3A3.3A5.A2.A$3.A4.2A.A3.A.2A4.A$3.A19.A$3.A2.A13.A2.A$3.A2.2A11.2A2.A$2.A3.2A11.2A3.A!',
    'flies, leaving a trail of debris · 44 cells',
    'Puffer',
  ], // (LifeWiki puffer1.cells)
  [
    'b3s23-pufferfish',
    'square',
    ['B3/S23'],
    'Pufferfish',
    '3.A7.A$2.3A5.3A$.2A2.A3.A2.2A$3.3A3.3A2$4.A5.A$2.A2.A3.A2.A$A5.A.A5.A$2A4.A.A4.2A$6.A.A$3.A.A3.A.A$4.A5.A!',
    'flies, leaving a trail of debris · 44 cells',
    'Puffer',
  ], // (LifeWiki pufferfish.cells)
  [
    'b3s23-coe-block-puffer',
    'square',
    ['B3/S23'],
    'Coe block puffer',
    '13.2A$10.3A.2A$10.5A$11.3A$8.A$7.A.A$19.6A$17.2A5.A$15.2A.A5.A$2A6.2A9.A3.A$2A6.A12.A$21.2A$20.4A$20.2A.2A$22.2A!',
    'flies, leaving a trail of debris · 53 cells',
    'Puffer',
  ], // (LifeWiki coeblockpuffer.cells)
  [
    'b3s23-backrake-1-no-hwss',
    'square',
    ['B3/S23'],
    'Backrake 1 (no HWSS)',
    '5.3A11.3A$4.A3.A9.A3.A$3.2A4.A7.A4.2A$2.A.A.2A.2A5.2A.2A.A.A$.2A.A4.A.2A.2A.A4.A.2A$A4.A3.A2.A.A2.A3.A4.A$12.A.A$2A7.2A.A.A.2A7.2A$12.A.A$6.3A9.3A$6.A3.A9.A$6.A.A$20.2A!',
    'flies, shooting spaceships · 75 cells',
    'Rake',
  ], // (LifeWiki backrake1-no.hwss-puffer.cells)
  [
    'b3s23-backrake-1-and-puffer-2',
    'square',
    ['B3/S23'],
    'Backrake 1 and puffer 2',
    '5.3A11.3A$4.A3.A9.A3.A$3.2A4.A7.A4.2A$2.A.A.2A.2A5.2A.2A.A.A$.2A.A4.A.2A.2A.A4.A.2A$A4.A3.A2.A.A2.A3.A4.A$12.A.A$2A7.2A.A.A.2A7.2A$12.A.A$6.3A9.3A$6.A3.A5.A3.A$6.A.A9.A.A!',
    'flies, shooting spaceships · 76 cells',
    'Rake',
  ], // (LifeWiki backrake1-puffer2.cells)
  [
    'b3s23-mwss-on-mwss-1',
    'square',
    ['B3/S23'],
    'MWSS on MWSS 1',
    '.2A$2A.3A$.5A$2.3A2$2.3A$.5A$2A.3A$.2A!',
    'flies, period 4 · 30 cells',
    'Spaceship',
  ], // (Catagolue xq4_27dee6z4eb776: two spaceships together)
  [
    'b3s23-hwss-on-hwss-1',
    'square',
    ['B3/S23'],
    'HWSS on HWSS 1',
    '.2A$2A.4A$.6A$2.4A2$2.4A$.6A$2A.4A$.2A!',
    'flies, period 4 · 36 cells',
    'Spaceship',
  ], // (Catagolue xq4_27deee6z4eb7776: two spaceships together)
  [
    'b36s23-lwss-on-hwss-3',
    'square',
    ['B36/S23'],
    'LWSS on HWSS 3',
    '.2A$2A.2A$.4A$2.2A3$4.4A$3.6A$2.2A.4A$3.2A!',
    'flies, period 4 · 30 cells',
    'Spaceship',
  ], // (Catagolue xq4_27de6zw8smeeec: two spaceships together)
  ['b3s23-lwss', 'square', ['B3/S23'], 'LWSS', '.A2.A$A$A3.A$4A!', 'flies, period 4 · 9 cells', 'Spaceship'], // (LifeWiki lwss.cells: classified by a simulation, not yet played in the app)
  ['b3s23-mwss', 'square', ['B3/S23'], 'MWSS', '3.A$.A3.A$A$A4.A$5A!', 'flies, period 4 · 11 cells', 'Spaceship'], // (LifeWiki mwss.cells: classified by a simulation, not yet played in the app)
  ['b3s23-hwss', 'square', ['B3/S23'], 'HWSS', '3.2A$.A4.A$A$A5.A$6A!', 'flies, period 4 · 13 cells', 'Spaceship'], // (LifeWiki hwss.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-lwssonhwss2',
    'square',
    ['B3/S23'],
    'lwssonhwss2',
    '2.4A$2.A3.A$2.A$3.A2.A2$.A4.A$A$A5.A$6A!',
    'flies, period 4 · 20 cells',
    'Spaceship',
  ], // (LifeWiki lwssonhwss2.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-lwssonmwss',
    'square',
    ['B3/S23'],
    'lwssonmwss',
    '.A2.A$A$A3.A$4A4$5A$A4.A$A$.A3.A$3.A!',
    'flies, period 4 · 20 cells',
    'Spaceship',
  ], // (LifeWiki lwssonmwss.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-mwssonmwss2',
    'square',
    ['B3/S23'],
    'mwssonmwss2',
    '5A$A4.A$A$.A3.A2$3.A3.A$2.A$2.A4.A$2.5A!',
    'flies, period 4 · 20 cells',
    'Spaceship',
  ], // (LifeWiki mwssonmwss2.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-hwssonhwss2',
    'square',
    ['B3/S23'],
    'hwssonhwss2',
    '6A$A5.A$A$.A4.A2$3.A4.A$2.A$2.A5.A$2.6A!',
    'flies, period 4 · 22 cells',
    'Spaceship',
  ], // (LifeWiki hwssonhwss2.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-lwssonhwss',
    'square',
    ['B3/S23'],
    'lwssonhwss',
    '3.2A$.A4.A$A$A5.A$6A4$4A$A3.A$A$.A2.A!',
    'flies, period 4 · 22 cells',
    'Spaceship',
  ], // (LifeWiki lwssonhwss.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-lwssonhwss3',
    'square',
    ['B3/S23'],
    'lwssonhwss3',
    '4A$A3.A$A$.A2.A2$5.2A$3.A4.A$2.A$2.A5.A$2.6A!',
    'flies, period 4 · 22 cells',
    'Spaceship',
  ], // (LifeWiki lwssonhwss3.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-lwssonhwss4',
    'square',
    ['B3/S23'],
    'lwssonhwss4',
    '4A$A3.A$A$.A2.A2$4.2A$2.A4.A$.A$.A5.A$.6A!',
    'flies, period 4 · 22 cells',
    'Spaceship',
  ], // (LifeWiki lwssonhwss4.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-lwssonhwss5',
    'square',
    ['B3/S23'],
    'lwssonhwss5',
    '4A$A3.A$A$.A2.A2$3.2A$.A4.A$A$A5.A$6A!',
    'flies, period 4 · 22 cells',
    'Spaceship',
  ], // (LifeWiki lwssonhwss5.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-lwssonhwss6',
    'square',
    ['B3/S23'],
    'lwssonhwss6',
    '3.4A$3.A3.A$3.A$4.A2.A2$3.2A$.A4.A$A$A5.A$6A!',
    'flies, period 4 · 22 cells',
    'Spaceship',
  ], // (LifeWiki lwssonhwss6.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-lwssonmwss2',
    'square',
    ['B3/S23'],
    'lwssonmwss2',
    '.5A$.A4.A$.A$2.A3.A$4.A2$2.2A$.4A$2A.2A$.2A!',
    'flies, period 4 · 23 cells',
    'Spaceship',
  ], // (LifeWiki lwssonmwss2.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-lwssonmwss3',
    'square',
    ['B3/S23'],
    'lwssonmwss3',
    '.2A$2A.2A$.4A$2.2A$3.A$.A3.A$A$A4.A$5A!',
    'flies, period 4 · 23 cells',
    'Spaceship',
  ], // (LifeWiki lwssonmwss3.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-lwssonlwss',
    'square',
    ['B3/S23'],
    'lwssonlwss',
    '.2A5.2A$3A5.3A$2A.A3.A.2A$.3A3.3A$2.A5.A!',
    'flies, period 4 · 24 cells',
    'Spaceship',
  ], // (LifeWiki lwssonlwss.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-mwssonhwss',
    'square',
    ['B3/S23'],
    'mwssonhwss',
    '5.2A$3.A4.A$2.A$2.A5.A$2.6A4$5A$A4.A$A$.A3.A$3.A!',
    'flies, period 4 · 24 cells',
    'Spaceship',
  ], // (LifeWiki mwssonhwss.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-mwssonmwss3',
    'square',
    ['B3/S23'],
    'mwssonmwss3',
    '5.3A$4.5A$3.2A.3A$4.2A2$.A$A$A4.A$5A!',
    'flies, period 4 · 24 cells',
    'Spaceship',
  ], // (LifeWiki mwssonmwss3.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-25p3h1v0-2',
    'square',
    ['B3/S23'],
    '25p3h1v0.2',
    '10.A$8.3A.3A$7.2A6.A$2.A3.A2.A3.2A$.4A$A3.A$.A.A2.A$5.A!',
    'flies, period 3 · 25 cells',
    'Spaceship',
  ], // (LifeWiki 25p3h1v0.2.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-lwssonhwss7',
    'square',
    ['B3/S23'],
    'lwssonhwss7',
    '.2A$2A.2A$.4A$2.2A$3.2A$.A4.A$A$A5.A$6A!',
    'flies, period 4 · 25 cells',
    'Spaceship',
  ], // (LifeWiki lwssonhwss7.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-edge-repair-spaceship-1',
    'square',
    ['B3/S23'],
    'Edge-repair spaceship 1',
    '8.A$7.4A$2.A3.A3.2A.2A$.4A5.A2.2A$A3.A7.A2.A$.A.A2.A$5.A!',
    'flies, period 3 · 26 cells',
    'Spaceship',
  ], // (LifeWiki edgerepairspaceship1.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-mwssonmwss4',
    'square',
    ['B3/S23'],
    'mwssonmwss4',
    '.2A$2A.3A$.5A$2.3A2$4.A$2.A3.A$.A$.A4.A$.5A!',
    'flies, period 4 · 26 cells',
    'Spaceship',
  ], // (LifeWiki mwssonmwss4.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-mwssonmwss5',
    'square',
    ['B3/S23'],
    'mwssonmwss5',
    '.2A$2A.3A$.5A$2.3A$3.A$.A3.A$A$A4.A$5A!',
    'flies, period 4 · 26 cells',
    'Spaceship',
  ], // (LifeWiki mwssonmwss5.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-27p4h1v1',
    'square',
    ['B3/S23'],
    '27p4h1v1',
    '7.3A$7.A$8.A$10.2A$9.2A2$8.A$3A5.A2.A$A7.A$.A2.5A.A$3.A$4.2A!',
    'flies, period 4 · 27 cells',
    'Spaceship',
  ], // (LifeWiki 27p4h1v1.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-copperhead',
    'square',
    ['B3/S23'],
    'copperhead',
    '.2A2.2A$3.2A$3.2A$A.A2.A.A$A6.A2$A6.A$.2A2.2A$2.4A2$3.2A$3.2A!',
    'flies, period 10 · 28 cells',
    'Spaceship',
  ], // (LifeWiki copperhead.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-mwssandhwssdraggingblock',
    'square',
    ['B3/S23'],
    'mwssandhwssdraggingblock',
    '3.A$.A3.A$A$A4.A$5A2$5.2A$5.2A2$6.2A$4.A4.A$3.A$3.A5.A$3.6A!',
    'flies, period 4 · 28 cells',
    'Spaceship',
  ], // (LifeWiki mwssandhwssdraggingblock.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-29p3h1v0',
    'square',
    ['B3/S23'],
    '29p3h1v0',
    '5.A$.3A.3A$A6.2A$.2A3.A2.A$11.A$11.3A$9.A3.2A.2A$10.A2.A2.2A$15.A2.A!',
    'flies, period 3 · 29 cells',
    'Spaceship',
  ], // (LifeWiki 29p3h1v0.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-b29',
    'square',
    ['B3/S23'],
    'B29',
    '3.2A$2.2A$4.A$6.2A$5.A2$4.A2.A$.2A.A$2A4.A$2.A.A2.A$7.A$4.A2.A$5.A.A$5.A.A$6.2A$6.A!',
    'flies, period 4 · 29 cells',
    'Spaceship',
  ], // (LifeWiki b29.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-30p5h2v0',
    'square',
    ['B3/S23'],
    '30P5H2V0',
    '4.A$3.3A$2.2A.2A2$.A.A.A.A2.A$2A3.A3.3A$2A3.A6.A$10.A.A$8.A.A$9.A2.A$12.A!',
    'flies, period 5 · 30 cells',
    'Spaceship',
  ], // (LifeWiki 30p5h2v0.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-30p3h1v0',
    'square',
    ['B3/S23'],
    '30p3h1v0',
    '11.A$10.4A$9.A3.2A.2A$7.A5.A2.2A$5.3A7.A2.A$.2A.2A3.A$.2A2.A2.A$A2.A!',
    'flies, period 3 · 30 cells',
    'Spaceship',
  ], // (LifeWiki 30p3h1v0.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-30p4h2v0-4',
    'square',
    ['B3/S23'],
    '30p4h2v0.4',
    '.3A$A2.A6.3A$A4.A4.A2.A$3.A.A2.A4.A$2A4.A.A.A$5.A.A4.2A$3.A4.A$4.A5.A$9.A!',
    'flies, period 4 · 30 cells',
    'Spaceship',
  ], // (LifeWiki 30p4h2v0.4.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-hooknudger1',
    'square',
    ['B3/S23'],
    'hooknudger1',
    '.4A$.A3.A$.A$2.A$5.A.A$5.2A2$.A2.A3.4A$A7.A3.A$A3.A3.A$4A5.A2.A!',
    'flies, period 4 · 30 cells',
    'Spaceship',
  ], // (LifeWiki hooknudger1.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-mwssonmwss1',
    'square',
    ['B3/S23'],
    'mwssonmwss1',
    '.2A$2A.3A$.5A$2.3A2$2.3A$.5A$2A.3A$.2A!',
    'flies, period 4 · 30 cells',
    'Spaceship',
  ], // (LifeWiki mwssonmwss1.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-semix66',
    'square',
    ['B3/S23'],
    'semix66',
    '2.A$2A$A2.3A2.A$A4.3A$.3A2.2A2$3.2A$.A4.A$A$A5.A$6A!',
    'flies, period 4 · 30 cells',
    'Spaceship',
  ], // (LifeWiki semix66.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-31p8h4v0',
    'square',
    ['B3/S23'],
    '31p8h4v0',
    '.5A$.A4.A$.A$2.A4.A$4.A$5.2A2.A$3.A2.A3.A$.A7.A$A5.A2.A$A3.2A$4A2.2A!',
    'flies, period 8 · 31 cells',
    'Spaceship',
  ], // (LifeWiki 31p8h4v0.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-pushalong-1',
    'square',
    ['B3/S23'],
    'Pushalong 1',
    '3.A$.A2.A$A3.A$A3.A$2A.A$5.2A$2.A2.2A$4.A$7.3A$6.5A$5.2A.3A$6.2A!',
    'flies, period 4 · 31 cells',
    'Spaceship',
  ], // (LifeWiki pushalong1.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-hwssonhwss10',
    'square',
    ['B3/S23'],
    'hwssonhwss10',
    '3.4A$2.6A$.2A.4A$2.2A3$3.A2.A$.A4.A$A$A5.A$6A!',
    'flies, period 4 · 31 cells',
    'Spaceship',
  ], // (LifeWiki hwssonhwss10.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-lwsson7wssonlwss1',
    'square',
    ['B3/S23'],
    'lwsson7wssonlwss1',
    '4A$A3.A$A$.A2.A$5.A$.A5.A$A$A6.A$7A4$4A$A3.A$A$.A2.A!',
    'flies, period 4 · 31 cells',
    'Spaceship',
  ], // (LifeWiki lwsson7wssonlwss1.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-lwsson8wssonlwss1',
    'square',
    ['B3/S23'],
    'lwsson8wssonlwss1',
    '2.4A$2.A3.A$2.A$3.A2.A2$.A6.A$A$A7.A$8A4$2.4A$2.A3.A$2.A$3.A2.A!',
    'flies, period 4 · 31 cells',
    'Spaceship',
  ], // (LifeWiki lwsson8wssonlwss1.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-23p4h2v0tagalongonlwss',
    'square',
    ['B3/S23'],
    '23p4h2v0tagalongonlwss',
    '9.A$7.3A$5.2A$5.A2.2A$5.A3.A$6.2A$7.2A$5.2A$5.A2.2A$5.3A2$.A2.A$A$A3.A$4A!',
    'flies, period 4 · 32 cells',
    'Spaceship',
  ], // (LifeWiki 23p4h2v0tagalongonlwss.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-32p4h2v0',
    'square',
    ['B3/S23'],
    '32p4h2v0',
    '5A$A4.A$A$.A3.A$3.A$6.3A$4.2A.2A$3.A4.A$2.2A.A.A$.2A2.A.A$2.2A$5.2A!',
    'flies, period 4 · 32 cells',
    'Spaceship',
  ], // (LifeWiki 32p4h2v0.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-orion-2',
    'square',
    ['B3/S23'],
    'Orion 2',
    '.2A$2A$2.A$4.A4.3A$4.3A4.2A$5.3A.A.A$12.A$5.A.A$4.2A.A$5.A$3.2A.A$6.A$4.2A!',
    'flies, period 4 · 32 cells',
    'Spaceship',
  ], // (LifeWiki orion2.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-biga',
    'square',
    ['B3/S23'],
    'biga',
    '4A$A3.A$A$.A2.A2$5.4A$4.A2.A$4.A2.A$4.A2.A$5.4A2$.A2.A$A$A3.A$4A!',
    'flies, period 4 · 32 cells',
    'Spaceship',
  ], // (LifeWiki biga.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-sidewinder',
    'square',
    ['B3/S23'],
    'sidewinder',
    '3A11.3A$A2.A10.A2.A$A6.3A4.A$A5.A2.A4.A$.A.A2.2A.A5.A.A4$7.A$8.A$6.A2.A$6.A.A!',
    'flies, period 20 · 32 cells',
    'Spaceship',
  ], // (LifeWiki sidewinder.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-twohwssdraggingboat',
    'square',
    ['B3/S23'],
    'twohwssdraggingboat',
    '3.2A$.A4.A$A$A5.A$6A2$5.A.A$4.A2.A$5.A$3.2A2.A$.A5.A$A$A5.A$6A!',
    'flies, period 4 · 32 cells',
    'Spaceship',
  ], // (LifeWiki twohwssdraggingboat.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-33p4h1v1',
    'square',
    ['B3/S23'],
    '33p4h1v1',
    '9.A$8.2A$8.A.A2$11.2A$11.2A$6.2A$6.A2.2A$.A4.A3.A$2A5.2A.A$A.A3.A3.2A$4.A$3.A4.A2.A$3.A2.A!',
    'flies, period 4 · 33 cells',
    'Spaceship',
  ], // (LifeWiki 33p4h1v1.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-34p5h2v0',
    'square',
    ['B3/S23'],
    '34p5h2v0',
    '3.A$2.3A$.A3.A$.2A.2A5.A$11.2A$4A.A5.A.2A$.A2.A2.3A2.A$7.3A$11.A$11.A.2A!',
    'flies, period 5 · 34 cells',
    'Spaceship',
  ], // (LifeWiki 34p5h2v0.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-dart',
    'square',
    ['B3/S23'],
    'Dart',
    '7.A$6.A.A$5.A3.A$6.3A2$4.2A3.2A$2.A3.A.A3.A$.2A3.A.A3.2A$A5.A.A5.A$.A.2A.A.A.2A.A!',
    'flies, period 3 · 34 cells',
    'Spaceship',
  ], // (LifeWiki dart.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-x66',
    'square',
    ['B3/S23'],
    'x66',
    '2.A$2A$A2.3A2.A$A4.3A$.3A2.2A2$.3A2.2A$A4.3A$A2.3A2.A$2A$2.A!',
    'flies, period 4 · 34 cells',
    'Spaceship',
  ], // (LifeWiki x66.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-35p12h6v0',
    'square',
    ['B3/S23'],
    '35p12h6v0',
    '8.3A$8.A2.A2.3A$2.3A3.A5.A2.A$.A2.A3.A5.A$4.A3.A5.A3.A$A2.A4.A2.A2.A3.A$.2A6.2A3.A$15.A.A!',
    'flies, period 12 · 35 cells',
    'Spaceship',
  ], // (LifeWiki 35p12h6v0.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-35p3h1v0',
    'square',
    ['B3/S23'],
    '35p3h1v0',
    '16.A$14.3A.3A$13.2A6.A$8.A3.A2.A3.2A$7.4A$2.A3.A3.A$.4A4.A2.A$A3.A6.A$.A.A2.A$5.A!',
    'flies, period 3 · 35 cells',
    'Spaceship',
  ], // (LifeWiki 35p3h1v0.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-35p4h1v1',
    'square',
    ['B3/S23'],
    '35p4h1v1',
    '11.2A$11.A.A$11.A$14.A$13.A.A$13.A.A$5.3A5.A$5.A7.A$2A6.2A3.A$A.A3.A6.A$A5.2A4.A$3.A4.3A$3.2A!',
    'flies, period 4 · 35 cells',
    'Spaceship',
  ], // (LifeWiki 35p4h1v1.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-36p3h1v0-1',
    'square',
    ['B3/S23'],
    '36p3h1v0.1',
    '14.A$13.4A$8.A3.A3.2A.2A$7.4A5.A2.2A$2.A3.A3.A7.A2.A$.4A4.A2.A$A3.A6.A$.A.A2.A$5.A!',
    'flies, period 3 · 36 cells',
    'Spaceship',
  ], // (LifeWiki 36p3h1v0.1.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-36p3h1v0-2',
    'square',
    ['B3/S23'],
    '36p3h1v0.2',
    '4.A$3.4A$2.A3.2A.2A$2.A3.A2.2A$A7.A2.A$A$2.A.2A$4.2A$4.2A4.2A$7.2A.2A$7.2A3.A$7.2A!',
    'flies, period 3 · 36 cells',
    'Spaceship',
  ], // (LifeWiki 36p3h1v0.2.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-36p3h1v0-3',
    'square',
    ['B3/S23'],
    '36p3h1v0.3',
    '13.2A.A$10.2A.A.2A.3A$10.A2.2A6.A$9.A.A3.A3.2A$7.2A$4.2A.2A$.4A2.2A$A4.A$.2A!',
    'flies, period 3 · 36 cells',
    'Spaceship',
  ], // (LifeWiki 36p3h1v0.3.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-canada-goose',
    'square',
    ['B3/S23'],
    'Canada goose',
    '3A$A9.2A$.A6.3A.A$3.2A2.2A$4.A$8.A$4.2A3.A$3.A.A.2A$3.A.A2.A.2A$2.A4.2A$2.2A$2.2A!',
    'flies, period 4 · 36 cells',
    'Spaceship',
  ], // (LifeWiki canadagoose.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-weekender',
    'square',
    ['B3/S23'],
    'Weekender',
    '.A12.A$.A12.A$A.A10.A.A$.A12.A$.A12.A$2.A3.4A3.A$6.4A$2.4A4.4A2$4.A6.A$5.2A2.2A!',
    'flies, period 7 · 36 cells',
    'Spaceship',
  ], // (LifeWiki weekender.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-hwssonhwss1',
    'square',
    ['B3/S23'],
    'hwssonhwss1',
    '.2A$2A.4A$.6A$2.4A2$2.4A$.6A$2A.4A$.2A!',
    'flies, period 4 · 36 cells',
    'Spaceship',
  ], // (LifeWiki hwssonhwss1.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-mwssbehindcoeship',
    'square',
    ['B3/S23'],
    'mwssbehindcoeship',
    '3.2A4.5A$.A6.A5.A$A6.A$A13.A$8A$5.2A3$.2A$2A.2A$.4A$2.2A!',
    'flies, period 4 · 36 cells',
    'Spaceship',
  ], // (LifeWiki mwssbehindcoeship.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-unnamed7wsssidecarwithforwardlwss',
    'square',
    ['B3/S23'],
    'unnamed7wsssidecarwithforwardlwss',
    '.4A$.A3.A$.A$2.A2.A$6.A$2.A5.A$.A$.A6.A$.7A3$.A2.A$A3.A.2A$A3.A$2A.A2.A2$2.2A!',
    'flies, period 4 · 36 cells',
    'Spaceship',
  ], // (LifeWiki unnamed7wsssidecarwithforwardlwss.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-37p3h1v0-1',
    'square',
    ['B3/S23'],
    '37p3h1v0.1',
    '19.A$17.3A.3A$16.2A6.A$2.A.2A.3A5.A2.A3.2A$.2A.2A4.2A.A$A2.A.A2.A3.2A$.A5.A3.A3.A!',
    'flies, period 3 · 37 cells',
    'Spaceship',
  ], // (LifeWiki 37p3h1v0.1.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-37p3h1v0-2',
    'square',
    ['B3/S23'],
    '37p3h1v0.2',
    '13.A$11.4A$10.2A3.A3.A$8.A2.A5.4A$7.A2.A6.A3.A$5.3A7.A2.A.A$.2A.2A3.A6.A$.2A2.A2.A$A2.A!',
    'flies, period 3 · 37 cells',
    'Spaceship',
  ], // (LifeWiki 37p3h1v0.2.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-37p4h1v0',
    'square',
    ['B3/S23'],
    '37p4h1v0',
    '.A$.A8.A$A.A5.A3.A$8.A3.2A$5.A.2A5.2A$.6A2.A6.A$2.2A6.A3.3A$10.A3.A.2A$13.A$18.A$17.A$17.A!',
    'flies, period 4 · 37 cells',
    'Spaceship',
  ], // (LifeWiki 37p4h1v0.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-37p4h1v1-1',
    'square',
    ['B3/S23'],
    '37p4h1v1.1',
    '11.2A$11.A.A$11.A$14.A$13.A.A$13.A.A$5.3A5.A$5.A7.A$6.A6.A$8.2A3.A$9.A2.A$2A$A.A3.3A$A3.A4.A$3.2A$3.A5.A!',
    'flies, period 4 · 37 cells',
    'Spaceship',
  ], // (LifeWiki 37p4h1v1.1.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-37p4h1v1-2',
    'square',
    ['B3/S23'],
    '37p4h1v1.2',
    '13.2A$13.A.A$13.A$16.A$15.A.A$15.A.A$15.A$15.A$11.A3.A$10.3A.A$9.2A$8.2A$9.A$3A$A8.A$.A2.5A$3.A$4.2A!',
    'flies, period 4 · 37 cells',
    'Spaceship',
  ], // (LifeWiki 37p4h1v1.2.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-38p3h1v0-2',
    'square',
    ['B3/S23'],
    '38p3h1v0.2',
    '19.A$5.A11.3A.3A$.3A.3A8.2A6.A$A6.2A6.A2.A3.2A$.2A3.A2.A3.A$11.3A$11.A3.A$9.A2.A.A$10.A!',
    'flies, period 3 · 38 cells',
    'Spaceship',
  ], // (LifeWiki 38p3h1v0.2.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-38p4h1v1-1',
    'square',
    ['B3/S23'],
    '38p4h1v1.1',
    '12.2A$12.A.A$12.A$15.A$14.A.A$14.A.A$14.A$14.A$10.A3.A$9.3A.A$8.2A$7.2A$2A6.2A$A.A3.A2.A$A3.A3.A$3.2A$3.A3.2A!',
    'flies, period 4 · 38 cells',
    'Spaceship',
  ], // (LifeWiki 38p4h1v1.1.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-39p3h1v0-1',
    'square',
    ['B3/S23'],
    '39p3h1v0.1',
    '7.A11.A$5.4A8.3A.3A$.2A.2A3.A6.2A6.A$.2A2.A5.A3.A2.A3.2A$A2.A7.3A$9.A3.A$10.A.A2.A$14.A!',
    'flies, period 3 · 39 cells',
    'Spaceship',
  ], // (LifeWiki 39p3h1v0.1.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-39p3h1v0-2',
    'square',
    ['B3/S23'],
    '39p3h1v0.2',
    '19.A$17.3A.3A$7.A8.2A6.A$5.4A6.A2.A3.2A$.2A.2A3.A3.A$.2A2.A5.3A$A2.A7.A3.A$9.A2.A.A$10.A!',
    'flies, period 3 · 39 cells',
    'Spaceship',
  ], // (LifeWiki 39p3h1v0.2.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-39p3h1v0-3',
    'square',
    ['B3/S23'],
    '39p3h1v0.3',
    '19.A$17.3A.3A$16.2A6.A$11.A3.A2.A3.2A$10.4A$9.A3.A$7.A4.A2.A$5.3A6.A$.2A.2A3.A$.2A2.A2.A$A2.A!',
    'flies, period 3 · 39 cells',
    'Spaceship',
  ], // (LifeWiki 39p3h1v0.3.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-39p4h1v1',
    'square',
    ['B3/S23'],
    '39p4h1v1',
    '9.3A$9.A$10.A$13.2A$9.3A2.A$8.A$9.A2.A.A$12.A.A$8.A$7.2A.A.A$.A.2A3.A3.A$2A.2A.A.2A$A.A3.A.A$9.A!',
    'flies, period 4 · 39 cells',
    'Spaceship',
  ], // (LifeWiki 39p4h1v1.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-orion',
    'square',
    ['B3/S23'],
    'Orion',
    '3.2A$3.A.A$3.A$2A.A$A4.A$A.2A6.3A$5.3A4.2A$6.3A.A.A$13.A$6.A.A$5.2A.A$6.A$4.2A.A$7.A$5.2A!',
    'flies, period 4 · 39 cells',
    'Spaceship',
  ], // (LifeWiki orion.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-lightweightschickengine',
    'square',
    ['B3/S23'],
    'lightweightschickengine',
    '.A2.A$A$A3.A$4A9.2A$6.3A5.2A$6.2A.2A6.3A$6.3A5.2A$4A9.2A$A3.A$A$.A2.A!',
    'flies, period 12 · 39 cells',
    'Spaceship',
  ], // (LifeWiki lightweightschickengine.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-38p3h1v0-1',
    'square',
    ['B3/S23'],
    '38p3h1v0.1',
    '7.2A$4.2A.2A7.A$.4A2.2A5.3A.3A.2A$A4.A4.2A.2A2.A4.2A$.2A7.2A2.A3.2A.A2.A$12.A!',
    'flies, period 3 · 40 cells',
    'Spaceship',
  ], // (LifeWiki 38p3h1v0.1.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-40p4h1v0-1',
    'square',
    ['B3/S23'],
    '40p4h1v0.1',
    '15.A$.A13.A$.A12.A.A$A.A$9.A3.A$3.A5.5A$3.2A3.A4.A$3.A.A3.A3.A$3.A.2A6.A$4.A.A2.A2.A$12.A$9.2A2$9.2A$10.A2$10.2A!',
    'flies, period 4 · 40 cells',
    'Spaceship',
  ], // (LifeWiki 40p4h1v0.1.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-40p4h1v0-2',
    'square',
    ['B3/S23'],
    '40p4h1v0.2',
    '15.A$.A13.A$.A12.A.A$A.A$9.A3.A$3.A5.5A$3.2A3.A4.A$3.A.A3.A3.A$3.A.2A6.A$4.A.A2.A2.A$12.A$9.2A2$9.2A$9.A2$8.2A!',
    'flies, period 4 · 40 cells',
    'Spaceship',
  ], // (LifeWiki 40p4h1v0.2.cells: classified by a simulation, not yet played in the app)
  ['b3s23-bipole', 'square', ['B3/S23'], 'Bipole', '2A$A.A2$2.A.A$3.2A!', 'period 2 · 8 cells', 'Oscillator'], // (LifeWiki bipole.cells: classified by a simulation, not yet played in the app)
  ['b3s23-tripole', 'square', ['B3/S23'], 'Tripole', '2A$A.A2$2.A.A$5.A$4.2A!', 'period 2 · 9 cells', 'Oscillator'], // (LifeWiki tripole.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-quadpole',
    'square',
    ['B3/S23'],
    'Quadpole',
    '2A$A.A2$2.A.A2$4.A.A$5.2A!',
    'period 2 · 10 cells',
    'Oscillator',
  ], // (LifeWiki quadpole.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-beacononblock',
    'square',
    ['B3/S23'],
    'beacononblock',
    '2.2A.2A$3.A.2A$A$2A!',
    'period 2 · 10 cells',
    'Oscillator',
  ], // (LifeWiki beacononblock.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-pentapole',
    'square',
    ['B3/S23'],
    'Pentapole',
    '2A$A.A2$2.A.A2$4.A.A$7.A$6.2A!',
    'period 2 · 11 cells',
    'Oscillator',
  ], // (LifeWiki pentapole.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-schumann',
    'square',
    ['B3/S23'],
    'schumann',
    '4.A$3.A.A$4.A2$3A2$4.A$3.A.A$4.A!',
    'period 2 · 11 cells',
    'Oscillator',
  ], // (LifeWiki schumann.cells: classified by a simulation, not yet played in the app)
  ['b3s23-caterer', 'square', ['B3/S23'], 'Caterer', '2.A$A3.4A$A3.A$A$3.A$.2A!', 'period 3 · 12 cells', 'Oscillator'], // (LifeWiki caterer.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-cis-beacon-and-table',
    'square',
    ['B3/S23'],
    'Cis-beacon and table',
    '2.2A$3.A$A$2A2$4A$A2.A!',
    'period 2 · 12 cells',
    'Oscillator',
  ], // (LifeWiki cisbeaconandtable.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-figure-eight',
    'square',
    ['B3/S23'],
    'Figure eight',
    '2A$2A.A$4.A$.A$2.A.2A$4.2A!',
    'period 8 · 12 cells',
    'Oscillator',
  ], // (LifeWiki figureeight.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-fox',
    'square',
    ['B3/S23'],
    'Fox',
    '4.A$4.A$2.A2.A$2A$4.A.A$2.A.A.A$6.A!',
    'period 2 · 12 cells',
    'Oscillator',
  ], // (LifeWiki fox.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-hexapole',
    'square',
    ['B3/S23'],
    'Hexapole',
    '2A$A.A2$2.A.A2$4.A.A2$6.A.A$7.2A!',
    'period 2 · 12 cells',
    'Oscillator',
  ], // (LifeWiki hexapole.cells: classified by a simulation, not yet played in the app)
  ['b3s23-killer-toads', 'square', ['B3/S23'], 'Killer toads', '.3A$3A4$3A$.3A!', 'period 2 · 12 cells', 'Oscillator'], // (LifeWiki killertoads.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-mazing',
    'square',
    ['B3/S23'],
    'Mazing',
    '3.2A$.A.A$A5.A$.A3.2A2$3.A.A$4.A!',
    'period 4 · 12 cells',
    'Oscillator',
  ], // (LifeWiki mazing.cells: classified by a simulation, not yet played in the app)
  ['b3s23-mold', 'square', ['B3/S23'], 'Mold', '3.2A$2.A2.A$A2.A.A$4.A$A.2A$.A!', 'period 4 · 12 cells', 'Oscillator'], // (LifeWiki mold.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-pentadecathlon',
    'square',
    ['B3/S23'],
    'Pentadecathlon',
    '2.A4.A$2A.4A.2A$2.A4.A!',
    'period 15 · 12 cells',
    'Oscillator',
  ], // (LifeWiki pentadecathlon.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-phoenix-1',
    'square',
    ['B3/S23'],
    'Phoenix 1',
    '3.A$3.A.A$.A$6.2A$2A$6.A$2.A.A$4.A!',
    'period 2 · 12 cells',
    'Oscillator',
  ], // (LifeWiki phoenix1.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-traffic-light',
    'square',
    ['B3/S23'],
    'Traffic light',
    '2.3A2$A5.A$A5.A$A5.A2$2.3A!',
    'period 2 · 12 cells',
    'Oscillator',
  ], // (LifeWiki trafficlight.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-trans-beacon-and-table',
    'square',
    ['B3/S23'],
    'Trans-beacon and table',
    '4.2A$5.A$2.A$2.2A2$4A$A2.A!',
    'period 2 · 12 cells',
    'Oscillator',
  ], // (LifeWiki transbeaconandtable.cells: classified by a simulation, not yet played in the app)
  ['b3s23-bartok', 'square', ['B3/S23'], 'bartok', '3A7.3A3$6.A$5.A.A$5.A.A$6.A!', 'period 2 · 12 cells', 'Oscillator'], // (LifeWiki bartok.cells: classified by a simulation, not yet played in the app)
  ['b3s23-lei', 'square', ['B3/S23'], 'lei', '4.A$2.A.A.A$A5.A$A5.A$A.A.A$2.A!', 'period 2 · 12 cells', 'Oscillator'], // (LifeWiki lei.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-by-flops',
    'square',
    ['B3/S23'],
    'By flops',
    '3.A$.A.A$5.A$5A$5.A$.A.A$3.A!',
    'period 2 · 13 cells',
    'Oscillator',
  ], // (LifeWiki byflops.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-heptapole',
    'square',
    ['B3/S23'],
    'Heptapole',
    '2A$A.A2$2.A.A2$4.A.A2$6.A.A$9.A$8.2A!',
    'period 2 · 13 cells',
    'Oscillator',
  ], // (LifeWiki heptapole.cells: classified by a simulation, not yet played in the app)
  ['b3s23-jam', 'square', ['B3/S23'], 'Jam', '3.2A$2.A2.A$A2.A.A$A3.A$A$3.A$.2A!', 'period 3 · 13 cells', 'Oscillator'], // (LifeWiki jam.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-bipoleonboat',
    'square',
    ['B3/S23'],
    'bipoleonboat',
    '2A$A.A2$2.A.A$3.2A$5.2A$5.A.A$6.A!',
    'period 2 · 13 cells',
    'Oscillator',
  ], // (LifeWiki bipoleonboat.cells: classified by a simulation, not yet played in the app)
  ['b3s23-14p2-1', 'square', ['B3/S23'], '14p2.1', '2A.3A$A$.A3.A$6.A$.3A.2A!', 'period 2 · 14 cells', 'Oscillator'], // (LifeWiki 14p2.1.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-14p2-3',
    'square',
    ['B3/S23'],
    '14p2.3',
    '3A$5.2A$.2A.A.A2$2.A.A$5.A$4.2A!',
    'period 2 · 14 cells',
    'Oscillator',
  ], // (LifeWiki 14p2.3.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-14p2-4',
    'square',
    ['B3/S23'],
    '14p2.4',
    '.3A2$2A2.A.A$5.A$.A4.2A$3.A$3.A.A!',
    'period 2 · 14 cells',
    'Oscillator',
  ], // (LifeWiki 14p2.4.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-beacon-and-two-tails',
    'square',
    ['B3/S23'],
    'Beacon and two tails',
    '2A$A$3.A.2A$2.2A.A$5.A$2.3A$2.A!',
    'period 2 · 14 cells',
    'Oscillator',
  ], // (LifeWiki beaconandtwotails.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-cis-beacon-and-cap',
    'square',
    ['B3/S23'],
    'Cis-beacon and cap',
    '2.2A$3.A$A$2A2$4A$A2.A$.2A!',
    'period 2 · 14 cells',
    'Oscillator',
  ], // (LifeWiki cisbeaconandcap.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-cis-beacon-up-and-long-hook',
    'square',
    ['B3/S23'],
    'Cis-beacon up and long hook',
    '2.2A$3.A$A$2A2$4A$A3.A$3.2A!',
    'period 2 · 14 cells',
    'Oscillator',
  ], // (LifeWiki cisbeaconupandlonghook.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-eater-plug',
    'square',
    ['B3/S23'],
    'Eater plug',
    '7.A$5.3A$4.A$5.A$2.A2.A$.A.2A$.A$2A!',
    'period 2 · 14 cells',
    'Oscillator',
  ], // (LifeWiki eaterplug.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-test-tube-baby',
    'square',
    ['B3/S23'],
    'Test tube baby',
    '2A4.2A$A.A2.A.A$2.A2.A$2.A2.A$3.2A!',
    'period 2 · 14 cells',
    'Oscillator',
  ], // (LifeWiki testtubebaby.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-two-eaters',
    'square',
    ['B3/S23'],
    'Two_Eaters',
    '2A$.A$.A.A$2.2A$5.2A$5.A.A$7.A$7.2A!',
    'period 3 · 14 cells',
    'Oscillator',
  ], // (LifeWiki twoeaters.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-why-not',
    'square',
    ['B3/S23'],
    'Why not',
    '3.A$3.A.A$.A$A.5A$.A$3.A.A$3.A!',
    'period 2 · 14 cells',
    'Oscillator',
  ], // (LifeWiki whynot.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-bipoletieship',
    'square',
    ['B3/S23'],
    'bipoletieship',
    '2A$A.A$.2A$3.2A$3.A.A2$5.A.A$6.2A!',
    'period 2 · 14 cells',
    'Oscillator',
  ], // (LifeWiki bipoletieship.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-bipoletiesnake',
    'square',
    ['B3/S23'],
    'bipoletiesnake',
    '2A.A$A.2A$4.2A$4.A.A2$6.A.A$7.2A!',
    'period 2 · 14 cells',
    'Oscillator',
  ], // (LifeWiki bipoletiesnake.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-boatontripole',
    'square',
    ['B3/S23'],
    'boatontripole',
    '.A$A.A$.2A$3.2A$3.A.A2$5.A.A$8.A$7.2A!',
    'period 2 · 14 cells',
    'Oscillator',
  ], // (LifeWiki boatontripole.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-carriertiebipole',
    'square',
    ['B3/S23'],
    'carriertiebipole',
    '2A$A2.A$2.2A$4.2A$4.A.A2$6.A.A$7.2A!',
    'period 2 · 14 cells',
    'Oscillator',
  ], // (LifeWiki carriertiebipole.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-cisbeacondownonlongbookend',
    'square',
    ['B3/S23'],
    'cisbeacondownonlongbookend',
    '2A$A$3.A$2.2A2$4A$A3.A$3.2A!',
    'period 2 · 14 cells',
    'Oscillator',
  ], // (LifeWiki cisbeacondownonlongbookend.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-cisbipoleontable',
    'square',
    ['B3/S23'],
    'cisbipoleontable',
    '3.2A$2.A.A2$A.A$2A2$4A$A2.A!',
    'period 2 · 14 cells',
    'Oscillator',
  ], // (LifeWiki cisbipoleontable.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-octapole',
    'square',
    ['B3/S23'],
    'octapole',
    '9.2A$8.A.A2$6.A.A2$4.A.A2$2.A.A2$A.A$2A!',
    'period 2 · 14 cells',
    'Oscillator',
  ], // (LifeWiki octapole.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-transbeaconandcap',
    'square',
    ['B3/S23'],
    'transbeaconandcap',
    '4.2A$5.A$2.A$2.2A2$4A$A2.A$.2A!',
    'period 2 · 14 cells',
    'Oscillator',
  ], // (LifeWiki transbeaconandcap.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-transbeacondownonlongbookend',
    'square',
    ['B3/S23'],
    'transbeacondownonlongbookend',
    '2A$A$3.A$2.2A2$2.4A$2.A3.A$5.2A!',
    'period 2 · 14 cells',
    'Oscillator',
  ], // (LifeWiki transbeacondownonlongbookend.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-transbeaconuponlongbookend',
    'square',
    ['B3/S23'],
    'transbeaconuponlongbookend',
    '4.2A$5.A$2.A$2.2A2$4A$A3.A$3.2A!',
    'period 2 · 14 cells',
    'Oscillator',
  ], // (LifeWiki transbeaconuponlongbookend.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-transbipoleontable',
    'square',
    ['B3/S23'],
    'transbipoleontable',
    '2A$A.A2$2.A.A$3.2A2$3.4A$3.A2.A!',
    'period 2 · 14 cells',
    'Oscillator',
  ], // (LifeWiki transbipoleontable.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-blinkers-bit-pole',
    'square',
    ['B3/S23'],
    'Blinkers bit pole',
    '5.2A$3A.A.A2$.A.A2.A$A4.A$2A3.A!',
    'period 2 · 15 cells',
    'Oscillator',
  ], // (LifeWiki blinkersbitpole.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-blocker',
    'square',
    ['B3/S23'],
    'Blocker',
    '6.A.A$5.A$2A2.A4.A$2A.A2.A.2A$4.2A!',
    'period 8 · 15 cells',
    'Oscillator',
  ], // (LifeWiki blocker.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-boat-on-quadpole',
    'square',
    ['B3/S23'],
    'Boat on quadpole',
    '.A$A.A$.2A$3.2A$3.A.A2$5.A.A2$7.A.A$8.2A!',
    'period 2 · 15 cells',
    'Oscillator',
  ], // (LifeWiki boatonquadpole.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-muttering-moat-1',
    'square',
    ['B3/S23'],
    'Muttering moat 1',
    '2A$A3.2A$.A.A.A2$.2A2.A$3.A2.A$5.2A!',
    'period 2 · 15 cells',
    'Oscillator',
  ], // (LifeWiki mutteringmoat1.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-odd-test-tube-baby',
    'square',
    ['B3/S23'],
    'Odd test tube baby',
    '7.A$2A4.A.A$A.A2.A.A$2.A2.A$2.A2.A$3.2A!',
    'period 2 · 15 cells',
    'Oscillator',
  ], // (LifeWiki oddtesttubebaby.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-pseudo-barberpole',
    'square',
    ['B3/S23'],
    'Pseudo-barberpole',
    '10.2A$11.A$9.A$7.A.A2$5.A.A2$3.A.A2$2.2A$A$2A!',
    'period 5 · 15 cells',
    'Oscillator',
  ], // (LifeWiki pseudobarberpole.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-beethoven',
    'square',
    ['B3/S23'],
    'beethoven',
    '.A5.A$A.A3.A.A$A.A3.A.A$.A5.A2$3.3A!',
    'period 2 · 15 cells',
    'Oscillator',
  ], // (LifeWiki beethoven.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-bipoletieeaterhead-rle',
    'square',
    ['B3/S23'],
    'bipoletieeaterhead.rle',
    '2A$A$.A.A$4.A$3.2A$5.2A$5.A.A$7.A$7.2A!',
    'period 2 · 15 cells',
    'Oscillator',
  ], // (LifeWiki bipoletieeaterhead.rle: classified by a simulation, not yet played in the app)
  [
    'b3s23-bipoletieeatertail-rle',
    'square',
    ['B3/S23'],
    'bipoletieeatertail.rle',
    '3.2A$3.A.A$5.A$5.2A$3.2A$2.A.A2$A.A$2A!',
    'period 2 · 15 cells',
    'Oscillator',
  ], // (LifeWiki bipoletieeatertail.rle: classified by a simulation, not yet played in the app)
  [
    'b3s23-blockongriddle',
    'square',
    ['B3/S23'],
    'blockongriddle',
    '3.A$.A.A$A4.A$6A2$2.2A$2.2A!',
    'period 2 · 15 cells',
    'Oscillator',
  ], // (LifeWiki blockongriddle.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-cistripoleontable-rle',
    'square',
    ['B3/S23'],
    'cistripoleontable.rle',
    '4.2A$5.A$2.A.A2$A.A$2A2$4A$A2.A!',
    'period 2 · 15 cells',
    'Oscillator',
  ], // (LifeWiki cistripoleontable.rle: classified by a simulation, not yet played in the app)
  [
    'b3s23-nonapole',
    'square',
    ['B3/S23'],
    'nonapole',
    '10.2A$9.A.A2$7.A.A2$5.A.A2$3.A.A2$.A.A$A$2A!',
    'period 2 · 15 cells',
    'Oscillator',
  ], // (LifeWiki nonapole.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-phoenixwithcavity',
    'square',
    ['B3/S23'],
    'phoenixwithcavity',
    '3.A$3.A.A$.A5.A$6.A.A$2A6.A$6.2A$2.A.A$4.A!',
    'period 2 · 15 cells',
    'Oscillator',
  ], // (LifeWiki phoenixwithcavity.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-shipontripole',
    'square',
    ['B3/S23'],
    'shipontripole',
    '2A$A.A$.2A$3.2A$3.A.A2$5.A.A$8.A$7.2A!',
    'period 2 · 15 cells',
    'Oscillator',
  ], // (LifeWiki shipontripole.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-transtripoleontable-rle',
    'square',
    ['B3/S23'],
    'transtripoleontable.rle',
    '6.2A$7.A$4.A.A2$2.A.A$2.2A2$4A$A2.A!',
    'period 2 · 15 cells',
    'Oscillator',
  ], // (LifeWiki transtripoleontable.rle: classified by a simulation, not yet played in the app)
  [
    'b3s23-xp2-350k0l51zw32',
    'square',
    ['B3/S23'],
    'xp2_350k0l51zw32',
    '3A3.2A$7.A$.2A.A.A2$2.A.A$5.A$4.2A!',
    'period 2 · 15 cells',
    'Oscillator',
  ], // (LifeWiki xp2_350k0l51zw32.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-xp2-62k0l51z642',
    'square',
    ['B3/S23'],
    'xp2_62k0l51z642',
    '2A3.2A$A5.A$.A.A.A2$3.A.A.A$5.A.A$7.A!',
    'period 2 · 15 cells',
    'Oscillator',
  ], // (LifeWiki xp2_62k0l51z642.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-xp2-g0l1hgl3z11',
    'square',
    ['B3/S23'],
    'xp2_g0l1hgl3z11',
    '2A.3A$A$.A3.A2$.3A.A.A$6.2A!',
    'period 2 · 15 cells',
    'Oscillator',
  ], // (LifeWiki xp2_g0l1hgl3z11.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-xp2-jlg4glj',
    'square',
    ['B3/S23'],
    'xp2_jlg4glj',
    '3A.3A2$.A.A.A$A5.A$2A3.2A!',
    'period 2 · 15 cells',
    'Oscillator',
  ], // (LifeWiki xp2_jlg4glj.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-2-3-3',
    'square',
    ['B3/S23'],
    '2.3.3',
    '.A4.2A$.A5.A$A2.2A.A2$A.A2.3A$2A!',
    'period 2 · 16 cells',
    'Oscillator',
  ], // (LifeWiki 2.3.3.cells: classified by a simulation, not yet played in the app)
  ['b3s23-21p2', 'square', ['B3/S23'], '21P2', '3.A$.3A$A5.A$A.5A$.A$4.A$3.2A!', 'period 2 · 16 cells', 'Oscillator'], // (LifeWiki 21p2.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-bent-keys',
    'square',
    ['B3/S23'],
    'Bent keys',
    '.A8.A$A.A6.A.A$.A.2A2.2A.A$4.A2.A$4.A2.A!',
    'period 3 · 16 cells',
    'Oscillator',
  ], // (LifeWiki bentkeys.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-candlefrobra',
    'square',
    ['B3/S23'],
    'Candlefrobra',
    '5.A$.A.2A.A.2A$A.A3.A.2A$.A4.A$5.2A!',
    'period 3 · 16 cells',
    'Oscillator',
  ], // (LifeWiki candlefrobra.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-cis-beacon-and-dock',
    'square',
    ['B3/S23'],
    'Cis-beacon and dock',
    '3.2A$4.A$.A$.2A2$.4A$A4.A$2A2.2A!',
    'period 2 · 16 cells',
    'Oscillator',
  ], // (LifeWiki cisbeaconanddock.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-octagon-2',
    'square',
    ['B3/S23'],
    'Octagon 2',
    '3.2A$2.A2.A$.A4.A$A6.A$A6.A$.A4.A$2.A2.A$3.2A!',
    'period 5 · 16 cells',
    'Oscillator',
  ], // (LifeWiki octagon2.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-odd-keys',
    'square',
    ['B3/S23'],
    'Odd keys',
    '10.A$.A7.A.A$A.3A2.2A.A$.A2.A2.A$4.A2.A!',
    'period 3 · 16 cells',
    'Oscillator',
  ], // (LifeWiki oddkeys.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-quad',
    'square',
    ['B3/S23'],
    'Quad',
    '2A2.2A$A2.A.A$.A$4.A$A.A2.A$2A2.2A!',
    'period 2 · 16 cells',
    'Oscillator',
  ], // (LifeWiki quad.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-short-keys',
    'square',
    ['B3/S23'],
    'Short keys',
    '.A8.A$A.3A2.3A.A$.A2.A2.A2.A$4.A2.A!',
    'period 3 · 16 cells',
    'Oscillator',
  ], // (LifeWiki shortkeys.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-skewed-quad',
    'square',
    ['B3/S23'],
    'Skewed quad',
    '.2A$.A3.2A$2.A.A.A2$A.A.A$2A3.A$4.2A!',
    'period 2 · 16 cells',
    'Oscillator',
  ], // (LifeWiki skewedquad.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-trans-beacon-and-dock',
    'square',
    ['B3/S23'],
    'Trans-beacon and dock',
    '5.2A$6.A$3.A$3.2A2$.4A$A4.A$2A2.2A!',
    'period 2 · 16 cells',
    'Oscillator',
  ], // (LifeWiki transbeaconanddock.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-trice-tongs',
    'square',
    ['B3/S23'],
    'Trice tongs',
    '2.A$2.3A$2A3.A$.A.A.A$.A$2.2A2.A$5.2A!',
    'period 3 · 16 cells',
    'Oscillator',
  ], // (LifeWiki tricetongs.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-tub-test-tube-baby',
    'square',
    ['B3/S23'],
    'Tub test tube baby',
    '.A6.A$A.A4.A.A$.A.A2.A.A$3.A2.A$3.A2.A$4.2A!',
    'period 2 · 16 cells',
    'Oscillator',
  ], // (LifeWiki tubtesttubebaby.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-tumbler',
    'square',
    ['B3/S23'],
    'Tumbler',
    '.A5.A$A.A3.A.A$A2.A.A2.A$2.A3.A$2.2A.2A!',
    'period 14 · 16 cells',
    'Oscillator',
  ], // (LifeWiki tumbler.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-unix',
    'square',
    ['B3/S23'],
    'Unix',
    '.2A$.2A2$.A$A.A$A2.A2.2A$4.A.2A$2.2A!',
    'period 6 · 16 cells',
    'Oscillator',
  ], // (LifeWiki unix.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-antiphasewhybother',
    'square',
    ['B3/S23'],
    'antiphasewhybother',
    '4.A$2.A.A$.A4.A$A.4A.A$.A4.A$3.A.A$3.A!',
    'period 2 · 16 cells',
    'Oscillator',
  ], // (LifeWiki antiphasewhybother.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-boatongriddle-rle',
    'square',
    ['B3/S23'],
    'boatongriddle.rle',
    '3.A$.A.A$A4.A$6A2$2.2A$.A.A$2.A!',
    'period 2 · 16 cells',
    'Oscillator',
  ], // (LifeWiki boatongriddle.rle: classified by a simulation, not yet played in the app)
  [
    'b3s23-chacha',
    'square',
    ['B3/S23'],
    'chacha',
    '4.A$2.A.A.A$A.A.A.A$.A.A.A.A$.A.A.A$3.A!',
    'period 2 · 16 cells',
    'Oscillator',
  ], // (LifeWiki chacha.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-decapole',
    'square',
    ['B3/S23'],
    'decapole',
    '11.2A$10.A.A2$8.A.A2$6.A.A2$4.A.A2$2.A.A2$A.A$2A!',
    'period 2 · 16 cells',
    'Oscillator',
  ], // (LifeWiki decapole.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-hookstesttubebaby',
    'square',
    ['B3/S23'],
    'hookstesttubebaby',
    'A.A4.A.A$2A.A2.A.2A$3.A2.A$3.A2.A$4.2A!',
    'period 2 · 16 cells',
    'Oscillator',
  ], // (LifeWiki hookstesttubebaby.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-mangled1beacon',
    'square',
    ['B3/S23'],
    'mangled1beacon',
    '3.2A$3.A.A$A5.A$5A.A$5.A$2.A$2.2A!',
    'period 2 · 16 cells',
    'Oscillator',
  ], // (LifeWiki mangled1beacon.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-quadpoletieship',
    'square',
    ['B3/S23'],
    'quadpoletieship',
    '2A$A.A$.2A$3.2A$3.A.A2$5.A.A2$7.A.A$8.2A!',
    'period 2 · 16 cells',
    'Oscillator',
  ], // (LifeWiki quadpoletieship.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-threequarterstrafficlightcatalyst',
    'square',
    ['B3/S23'],
    'threequarterstrafficlightcatalyst',
    '8.A$6.3A$5.A$5.2A4$A5.A$A5.A$A5.A2$2.3A!',
    'period 2 · 16 cells',
    'Oscillator',
  ], // (LifeWiki threequarterstrafficlightcatalyst.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-transblockandlonghookeatingtub',
    'square',
    ['B3/S23'],
    'transblockandlonghookeatingtub',
    '5.A$.A.2A.A$A.A3.A$.A4.A.2A$5.2A.2A!',
    'period 3 · 16 cells',
    'Oscillator',
  ], // (LifeWiki transblockandlonghookeatingtub.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-twocisgriddleswtwotubs',
    'square',
    ['B3/S23'],
    'twocisgriddleswtwotubs',
    '4.A$2.A.A$.A4.A$A.4A.A$.A4.A$2.A.A$4.A!',
    'period 2 · 16 cells',
    'Oscillator',
  ], // (LifeWiki twocisgriddleswtwotubs.cells: classified by a simulation, not yet played in the app)
  ['b3s23-23p2', 'square', ['B3/S23'], '23P2', '5.2A$A2.A2.A$6A2$2.2A$3.A$A$2A!', 'period 2 · 17 cells', 'Oscillator'], // (LifeWiki 23p2.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-almosymmetric',
    'square',
    ['B3/S23'],
    'Almosymmetric',
    '4.A$2A2.A.A$A.A$7.2A$.A$A6.A$2A.A.A$5.A!',
    'period 2 · 17 cells',
    'Oscillator',
  ], // (LifeWiki almosymmetric.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-cis-boat-and-long-hook-eating-tub',
    'square',
    ['B3/S23'],
    'Cis-boat and long hook eating tub',
    '5.A$.A.2A.A.2A$A.A3.A.A.A$.A4.A2.A$5.2A!',
    'period 3 · 17 cells',
    'Oscillator',
  ], // (LifeWiki cisboatandlonghookeatingtub.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-coe-s-p8',
    'square',
    ['B3/S23'],
    "Coe's p8",
    '2A$2A2.2A$5.2A$4.A2.A$7.A2.2A$5.A.A2.2A!',
    'period 8 · 17 cells',
    'Oscillator',
  ], // (LifeWiki coesp8.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-silver-s-p5',
    'square',
    ['B3/S23'],
    "Silver's p5",
    '2A$A$.A2.A$3.2A$3.A3.A.2A$2.A4.2A.A$2.2A!',
    'period 5 · 17 cells',
    'Oscillator',
  ], // (LifeWiki silversp5.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-smiley',
    'square',
    ['B3/S23'],
    'Smiley',
    '3A.3A$.A.A.A2$.A3.A2$A.A.A.A$2.A.A!',
    'period 8 · 17 cells',
    'Oscillator',
  ], // (LifeWiki smiley.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-beehiveongriddle',
    'square',
    ['B3/S23'],
    'beehiveongriddle',
    '3.A$.A.A$A4.A$6A2$2.2A$.A2.A$2.2A!',
    'period 2 · 17 cells',
    'Oscillator',
  ], // (LifeWiki beehiveongriddle.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-beehivetesttubebaby',
    'square',
    ['B3/S23'],
    'beehivetesttubebaby',
    '.2A$A2.A4.2A$.2A.A2.A.A$4.A2.A$4.A2.A$5.2A!',
    'period 2 · 17 cells',
    'Oscillator',
  ], // (LifeWiki beehivetesttubebaby.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-bentkeyandskewedpole',
    'square',
    ['B3/S23'],
    'bentkeyandskewedpole',
    '2A$A9.A$.A.A5.A.A$3.2A2.2A.A$4.A2.A$4.A2.A!',
    'period 3 · 17 cells',
    'Oscillator',
  ], // (LifeWiki bentkeyandskewedpole.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-chopin',
    'square',
    ['B3/S23'],
    'chopin',
    '.2A3.2A$A2.A.A2.A$A.A3.A.A$.A5.A$4.A$4.A$4.A!',
    'period 2 · 17 cells',
    'Oscillator',
  ], // (LifeWiki chopin.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-cisboatuponcandlefrobra',
    'square',
    ['B3/S23'],
    'cisboatuponcandlefrobra',
    '.A$A.A$2A2$4A$A3.A$3.A$3.A$2.A$.A.A$2.A!',
    'period 3 · 17 cells',
    'Oscillator',
  ], // (LifeWiki cisboatuponcandlefrobra.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-griddleandtable',
    'square',
    ['B3/S23'],
    'griddleandtable',
    '3.A$.A.A$A4.A$6A2$4A$A2.A!',
    'period 2 · 17 cells',
    'Oscillator',
  ], // (LifeWiki griddleandtable.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-monoclawtesttubebaby',
    'square',
    ['B3/S23'],
    'monoclawtesttubebaby',
    '2A$A2.A4.2A$.2A.A2.A.A$4.A2.A$4.A2.A$5.2A!',
    'period 2 · 17 cells',
    'Oscillator',
  ], // (LifeWiki monoclawtesttubebaby.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-shortkeyandskewedpole',
    'square',
    ['B3/S23'],
    'shortkeyandskewedpole',
    '2A$A$.A.A6.A$3.2A2.3A.A$4.A2.A2.A$4.A2.A!',
    'period 3 · 17 cells',
    'Oscillator',
  ], // (LifeWiki shortkeyandskewedpole.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-undecapole',
    'square',
    ['B3/S23'],
    'undecapole',
    '12.2A$11.A.A2$9.A.A2$7.A.A2$5.A.A2$3.A.A2$.A.A$A$2A!',
    'period 2 · 17 cells',
    'Oscillator',
  ], // (LifeWiki undecapole.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-1-beacon',
    'square',
    ['B3/S23'],
    '1 beacon',
    '2.2A$.A.A$A2.A.2A$2A.A2.A$.A.A$.A2.A$2.2A!',
    'period 2 · 18 cells',
    'Oscillator',
  ], // (LifeWiki 1beacon.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-18p2-471',
    'square',
    ['B3/S23'],
    '18P2.471',
    '3.A$.5A$A5.A$5A.A$5.A$2.A$2.2A!',
    'period 2 · 18 cells',
    'Oscillator',
  ], // (LifeWiki 18p2.471.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-24p2',
    'square',
    ['B3/S23'],
    '24P2',
    '4.A$2A2.3A$A6.A$.5A.A$6.A$3.A$3.2A!',
    'period 2 · 18 cells',
    'Oscillator',
  ], // (LifeWiki 24p2.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-achim-s-p8',
    'square',
    ['B3/S23'],
    "Achim's p8",
    '.2A$A$.A3.A$.A3.2A$3.A.A$2.2A3.A$3.A3.A$8.A$6.2A!',
    'period 8 · 18 cells',
    'Oscillator',
  ], // (LifeWiki achimsp8.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-beehive-and-long-hook-eating-tub',
    'square',
    ['B3/S23'],
    'Beehive and long hook eating tub',
    '5.A3.A$.A.2A.A.A.A$A.A3.A.A.A$.A4.A2.A$5.2A!',
    'period 3 · 18 cells',
    'Oscillator',
  ], // (LifeWiki beehiveandlonghookeatingtub.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-cuphook',
    'square',
    ['B3/S23'],
    'Cuphook',
    '4.2A$2A.A.A$2A.A$3.A$3.A2.A$4.2A.A$7.A$7.2A!',
    'period 3 · 18 cells',
    'Oscillator',
  ], // (LifeWiki cuphook.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-french-kiss',
    'square',
    ['B3/S23'],
    'French kiss',
    'A$3A$3.A$2.A2.2A$2.A4.A$3.2A2.A$6.A$7.3A$9.A!',
    'period 3 · 18 cells',
    'Oscillator',
  ], // (LifeWiki frenchkiss.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-fumarole',
    'square',
    ['B3/S23'],
    'Fumarole',
    '3.2A$.A4.A$.A4.A$.A4.A$2.A2.A$A.A2.A.A$2A4.2A!',
    'period 5 · 18 cells',
    'Oscillator',
  ], // (LifeWiki fumarole.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-great-on-off',
    'square',
    ['B3/S23'],
    'Great on-off',
    '2.2A$.A2.A$.A.A$2A.A2.A$4.2A.A$7.A$4.3A$4.A!',
    'period 2 · 18 cells',
    'Oscillator',
  ], // (LifeWiki greatonoff.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-interchange',
    'square',
    ['B3/S23'],
    'Interchange',
    '2.3A4.3A2$A12.A$A12.A$A12.A2$2.3A4.3A!',
    'period 2 · 18 cells',
    'Oscillator',
  ], // (LifeWiki interchange.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-monogram',
    'square',
    ['B3/S23'],
    'Monogram',
    '2A3.2A$.A.A.A$.2A.2A$.A.A.A$2A3.2A!',
    'period 4 · 18 cells',
    'Oscillator',
  ], // (LifeWiki monogram.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-pulsar-quadrant',
    'square',
    ['B3/S23'],
    'Pulsar quadrant',
    '5.A$3.3A$2.A3.2A$A2.A2.A$A3.A.A$A4.A2$2.3A!',
    'period 3 · 18 cells',
    'Oscillator',
  ], // (LifeWiki pulsarquadrant.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-spark-coil',
    'square',
    ['B3/S23'],
    'Spark coil',
    '2A4.2A$A.A2.A.A$2.A2.A$A.A2.A.A$2A4.2A!',
    'period 2 · 18 cells',
    'Oscillator',
  ], // (LifeWiki sparkcoil.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-two-pulsar-quadrants',
    'square',
    ['B3/S23'],
    'Two pulsar quadrants',
    '4.A$4.A$3.2A$2.A$A2.A2.3A$A3.A.A$A4.A2$2.3A!',
    'period 3 · 18 cells',
    'Oscillator',
  ], // (LifeWiki twopulsarquadrants.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-boattesttubebaby',
    'square',
    ['B3/S23'],
    'boattesttubebaby',
    '2A6.A$A.A4.A.A$.A.A2.A.2A$3.A2.A$3.A2.A$4.2A!',
    'period 2 · 18 cells',
    'Oscillator',
  ], // (LifeWiki boattesttubebaby.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-cisblockoncuphook',
    'square',
    ['B3/S23'],
    'cisblockoncuphook',
    '3.2A$3.2A2$.4A$A4.A$2A3.A$4.A$5.3A$7.A!',
    'period 3 · 18 cells',
    'Oscillator',
  ], // (LifeWiki cisblockoncuphook.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-cisskewedpoles',
    'square',
    ['B3/S23'],
    'cisskewedpoles',
    '2A8.2A$A10.A$.A.A4.A.A$3.2A2.2A$4.A2.A$4.A2.A!',
    'period 3 · 18 cells',
    'Oscillator',
  ], // (LifeWiki cisskewedpoles.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-duodecapole',
    'square',
    ['B3/S23'],
    'duodecapole',
    '13.2A$12.A.A2$10.A.A2$8.A.A2$6.A.A2$4.A.A2$2.A.A2$A.A$2A!',
    'period 2 · 18 cells',
    'Oscillator',
  ], // (LifeWiki duodecapole.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-foxclock',
    'square',
    ['B3/S23'],
    'foxclock',
    '6.A4.A$2.A.A.A2.A.A$4.A.A3.A.A$2A8.A$2.A2.A$4.A$4.A!',
    'period 2 · 18 cells',
    'Oscillator',
  ], // (LifeWiki foxclock.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-opencuphook',
    'square',
    ['B3/S23'],
    'opencuphook',
    '.2A$.A.A$3.A$3.A.2A$A2.A.2A$2A.A$3.A$3.2A!',
    'period 3 · 18 cells',
    'Oscillator',
  ], // (LifeWiki opencuphook.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-racetrackandorthobeacon',
    'square',
    ['B3/S23'],
    'racetrackandorthobeacon',
    '4.2A$2.3A.A$.A4.A$2.4A2$2.2A$3.A$A$2A!',
    'period 2 · 18 cells',
    'Oscillator',
  ], // (LifeWiki racetrackandorthobeacon.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-transskewedpoles',
    'square',
    ['B3/S23'],
    'transskewedpoles',
    '2A$A$.A.A$3.2A$4.A2.A$4.A2.A$7.2A$8.A.A$11.A$10.2A!',
    'period 3 · 18 cells',
    'Oscillator',
  ], // (LifeWiki transskewedpoles.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-2-2-4-rle',
    'square',
    ['B3/S23'],
    '2.2.4.rle',
    '3.A.A$.A2.A2.A$A.A.A.A.A$A3.A3.A$.2A.A.2A$4.A!',
    'period 2 · 19 cells',
    'Oscillator',
  ], // (LifeWiki 2.2.4.rle: classified by a simulation, not yet played in the app)
  [
    'b3s23-beacon-on-table-tie-eater',
    'square',
    ['B3/S23'],
    'Beacon on table tie eater',
    '.2A.2A$2.A.A$2.A4.A$.2A3.2A$A$3A$3.A$2.2A!',
    'period 2 · 19 cells',
    'Oscillator',
  ], // (LifeWiki beaconontabletieeater.rle: classified by a simulation, not yet played in the app)
  [
    'b3s23-cis-beacon-and-anvil',
    'square',
    ['B3/S23'],
    'Cis-beacon and anvil',
    '3.2A$4.A$.A$.2A2$.4A$A4.A$.3A.A$3.A.2A!',
    'period 2 · 19 cells',
    'Oscillator',
  ], // (LifeWiki cisbeaconandanvil.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-blocksongriddle-rle',
    'square',
    ['B3/S23'],
    'blocksongriddle.rle',
    '3.A$.A.A$A4.A$6A2$2A2.2A$2A2.2A!',
    'period 2 · 19 cells',
    'Oscillator',
  ], // (LifeWiki blocksongriddle.rle: classified by a simulation, not yet played in the app)
  [
    'b3s23-eatereatingpentadecathlon',
    'square',
    ['B3/S23'],
    'eatereatingpentadecathlon',
    '.A$.A$A.A$.A$.A$.A5.2A$.A5.A.A$A.A6.A$.A7.2A$.A!',
    'period 15 · 19 cells',
    'Oscillator',
  ], // (LifeWiki eatereatingpentadecathlon.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-firespitting',
    'square',
    ['B3/S23'],
    'firespitting',
    '5.A$3.2A.A$.2A3.A$4.A.2A$.A2.A$2.A.A2$.A.A$A$2A!',
    'period 3 · 19 cells',
    'Oscillator',
  ], // (LifeWiki firespitting.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-tredecapole',
    'square',
    ['B3/S23'],
    'tredecapole',
    '14.2A$13.A.A2$11.A.A2$9.A.A2$7.A.A2$5.A.A2$3.A.A2$.A.A$A$2A!',
    'period 2 · 19 cells',
    'Oscillator',
  ], // (LifeWiki tredecapole.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-2-3-5-rle',
    'square',
    ['B3/S23'],
    '2.3.5.rle',
    '7.A$.3A3.A$6.A2.A$2A2.A$5.A2.2A$A2.A$2.A3.3A$2.A!',
    'period 2 · 20 cells',
    'Oscillator',
  ], // (LifeWiki 2.3.5.rle: classified by a simulation, not yet played in the app)
  [
    'b3s23-20p3',
    'square',
    ['B3/S23'],
    '20p3',
    '11.A.A$3.3A.A2.A3.A$.A3.A3.A3.A$A3.A2.A.3A$.A.A!',
    'period 3 · 20 cells',
    'Oscillator',
  ], // (LifeWiki 20p3.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-20p4',
    'square',
    ['B3/S23'],
    '20p4',
    '4.A$2.2A.A$2A$.A.2A$2.A2$5.A$3.2A.A$6.2A$2.A.2A$3.A!',
    'period 4 · 20 cells',
    'Oscillator',
  ], // (LifeWiki 20p4.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-22p2',
    'square',
    ['B3/S23'],
    '22P2',
    '2.2A$.A2.A$.A.A$2A.A2.A$3.A.2A$2A.A$A2.A$.2A!',
    'period 2 · 20 cells',
    'Oscillator',
  ], // (LifeWiki 22p2.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-26p2',
    'square',
    ['B3/S23'],
    '26P2',
    '.2A.2A$A.A.A.A$A6.A$.5A.A$6.A$3.A$3.2A!',
    'period 2 · 20 cells',
    'Oscillator',
  ], // (LifeWiki 26p2.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-4-boats',
    'square',
    ['B3/S23'],
    '4 boats',
    '3.A$2.A.A$.A.2A$A.A2.2A$.2A2.A.A$3.2A.A$3.A.A$4.A!',
    'period 2 · 20 cells',
    'Oscillator',
  ], // (LifeWiki 4boats.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-confused-eaters',
    'square',
    ['B3/S23'],
    'Confused eaters',
    'A$3A$3.A$2.A$2.A2.A$5.A$3.A.A$3.2A2.2A$7.A.A$9.A$9.2A!',
    'period 4 · 20 cells',
    'Oscillator',
  ], // (LifeWiki confusedeaters.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-eater-block-frob',
    'square',
    ['B3/S23'],
    'Eater/block frob',
    '.2A$2.A$2.A.A$3.A.A$5.2A.2A$8.2A$2.2A$3.A$3A$A!',
    'period 4 · 20 cells',
    'Oscillator',
  ], // (LifeWiki eaterblockfrob.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-elkies-p5',
    'square',
    ['B3/S23'],
    "Elkies' p5",
    '.A$A2.3A$2.A$3.A.A2.A$2.2A.4A$4.A$4.A.A$5.2A!',
    'period 5 · 20 cells',
    'Oscillator',
  ], // (LifeWiki elkiesp5.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-pentoad',
    'square',
    ['B3/S23'],
    'Pentoad',
    '11.2A$11.A$9.A.A$9.2A$5.2A$6.A$6.A$6.2A$2.2A$.A.A$.A$2A!',
    'period 5 · 20 cells',
    'Oscillator',
  ], // (LifeWiki pentoad.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-beehivestesttubebaby',
    'square',
    ['B3/S23'],
    'beehivestesttubebaby',
    '.2A6.2A$A2.A4.A2.A$.2A.A2.A.2A$4.A2.A$4.A2.A$5.2A!',
    'period 2 · 20 cells',
    'Oscillator',
  ], // (LifeWiki beehivestesttubebaby.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-blonker',
    'square',
    ['B3/S23'],
    'blonker',
    'A2.2A4.A$2A2.A.2A.A$4.A.A$5.2A$7.A$7.A3.A$9.A.A$10.A!',
    'period 6 · 20 cells',
    'Oscillator',
  ], // (LifeWiki blonker.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-cisqueenbeeshuttle',
    'square',
    ['B3/S23'],
    'cisqueenbeeshuttle',
    '9.A$7.A.A$6.A.A$2A3.A2.A11.2A$2A4.A.A11.2A$7.A.A$9.A!',
    'period 30 · 20 cells',
    'Oscillator',
  ], // (LifeWiki cisqueenbeeshuttle.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-clawstesttubebaby',
    'square',
    ['B3/S23'],
    'clawstesttubebaby',
    '2A8.2A$A2.A4.A2.A$.2A.A2.A.2A$4.A2.A$4.A2.A$5.2A!',
    'period 2 · 20 cells',
    'Oscillator',
  ], // (LifeWiki clawstesttubebaby.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-honeycombinatorialsparkcoil',
    'square',
    ['B3/S23'],
    'honeycombinatorialsparkcoil',
    '2.2A4.2A$.A2.A2.A.A$A.A.A2.A$.A2.A2.A.A$2.2A4.2A!',
    'period 2 · 20 cells',
    'Oscillator',
  ], // (LifeWiki honeycombinatorialsparkcoil.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-octominoiiash',
    'square',
    ['B3/S23'],
    'octominoiiash',
    '10.A$10.A$10.A3$6.2A$5.A.A$5.2A4.2A$11.2A2$3A$7.2A$7.2A!',
    'period 2 · 20 cells',
    'Oscillator',
  ], // (LifeWiki octominoiiash.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-quattuordecapole',
    'square',
    ['B3/S23'],
    'quattuordecapole',
    '15.2A$14.A.A2$12.A.A2$10.A.A2$8.A.A2$6.A.A2$4.A.A2$2.A.A2$A.A$2A!',
    'period 2 · 20 cells',
    'Oscillator',
  ], // (LifeWiki quattuordecapole.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-transqueenbeeshuttle',
    'square',
    ['B3/S23'],
    'transqueenbeeshuttle',
    '9.A$7.A.A$6.A.A11.2A$2A3.A2.A11.2A$2A4.A.A$7.A.A$9.A!',
    'period 30 · 20 cells',
    'Oscillator',
  ], // (LifeWiki transqueenbeeshuttle.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-20p2',
    'square',
    ['B3/S23'],
    '20P2',
    '.2A$.A$4.A$3.2A2$.4A$A4.A$2A2.A.A$4.A2.A$5.A.A$6.A!',
    'period 2 · 21 cells',
    'Oscillator',
  ], // (LifeWiki 20p2.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-21p4-1',
    'square',
    ['B3/S23'],
    '21p4.1',
    '5.A$5.A.A$4.A$2.3A3.A$6.A.3A$A2.2A4.A.A$2A8.2A!',
    'period 4 · 21 cells',
    'Oscillator',
  ], // (LifeWiki 21p4.1.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-hooks',
    'square',
    ['B3/S23'],
    'Hooks',
    '6.2A$A.2A.A.A$2A.A.A$4.2A$5.A2$7.2A$7.A$8.3A$10.A!',
    'period 5 · 21 cells',
    'Oscillator',
  ], // (LifeWiki hooks.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-griddleanddock',
    'square',
    ['B3/S23'],
    'griddleanddock',
    '4.A$2.A.A$.A4.A$.6A2$.4A$A4.A$2A2.2A!',
    'period 2 · 21 cells',
    'Oscillator',
  ], // (LifeWiki griddleanddock.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-housegsparkcoil',
    'square',
    ['B3/S23'],
    'housegsparkcoil',
    '8.A$2A4.3A$A.A2.A$2.A2.A.2A$A.A2.A2.A$2A4.2A!',
    'period 2 · 21 cells',
    'Oscillator',
  ], // (LifeWiki housegsparkcoil.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-integraleatingpentadecathlon',
    'square',
    ['B3/S23'],
    'integraleatingpentadecathlon',
    '.A$.A$A.A$.A$.A$.A5.2A$.A5.A.A$A.A6.A$.A7.A.A$.A8.2A!',
    'period 15 · 21 cells',
    'Oscillator',
  ], // (LifeWiki integraleatingpentadecathlon.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-lightbulb2',
    'square',
    ['B3/S23'],
    'lightbulb2',
    '3.A$.3A$A$6A$6.A$2.A3.A$2.2A.A$6.3A$8.A!',
    'period 2 · 21 cells',
    'Oscillator',
  ], // (LifeWiki lightbulb2.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-quindecapole',
    'square',
    ['B3/S23'],
    'quindecapole',
    '16.2A$15.A.A2$13.A.A2$11.A.A2$9.A.A2$7.A.A2$5.A.A2$3.A.A2$.A.A$A$2A!',
    'period 2 · 21 cells',
    'Oscillator',
  ], // (LifeWiki quindecapole.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-robsp16',
    'square',
    ['B3/S23'],
    'robsp16',
    '5.2A$2.A2.2A$.A4.A$.A4.A$6.A$2A.A.A$2A.2A2$5.3A!',
    'period 16 · 21 cells',
    'Oscillator',
  ], // (LifeWiki robsp16.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-runnynose',
    'square',
    ['B3/S23'],
    'runnynose',
    '3.A$2.2A2$A.A2.A$A.A.A.A$A.A.A2.A$2.A$5.A.A$A.A3.A$.A!',
    'period 3 · 21 cells',
    'Oscillator',
  ], // (LifeWiki runnynose.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-22p36',
    'square',
    ['B3/S23'],
    '22P36',
    '2A$.A$.A.A$2.2A$8.A$7.2A$8.A5$5.A$5.2A$5.A$10.2A$10.A.A$12.A$12.2A!',
    'period 36 · 22 cells',
    'Oscillator',
  ], // (LifeWiki 22p36.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-22p4-3',
    'square',
    ['B3/S23'],
    '22p4.3',
    '2.2A$2.A.A$6.2A$3.A2.A$6.2A$.A.A.A2.A$3.2A2.2A$A.2A$.A!',
    'period 4 · 22 cells',
    'Oscillator',
  ], // (LifeWiki 22p4.3.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-loading-dock',
    'square',
    ['B3/S23'],
    'Loading dock',
    '4.A$2.3A$.A3.2A$A.2A3.A$.A3.2A.A$2.2A3.A$4.3A$4.A!',
    'period 3 · 22 cells',
    'Oscillator',
  ], // (LifeWiki loadingdock.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-stillater',
    'square',
    ['B3/S23'],
    'Stillater',
    '3.A$2.A.A.2A$2.A.2A.A$2A$.A.A.2A$.A.A2.A$2.A2.A$3.2A!',
    'period 3 · 22 cells',
    'Oscillator',
  ], // (LifeWiki stillater.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-frutterfly',
    'square',
    ['B3/S23'],
    'frutterfly',
    '3A6.3A$3.2A2.2A2$.10A$5.2A!',
    'period 4 · 22 cells',
    'Oscillator',
  ], // (LifeWiki frutterfly.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-invertedfrutterfly',
    'square',
    ['B3/S23'],
    'invertedfrutterfly',
    '3A$3.2A2$.6A$5.6A2$7.2A$9.3A!',
    'period 4 · 22 cells',
    'Oscillator',
  ], // (LifeWiki invertedfrutterfly.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-loaftesttubebaby',
    'square',
    ['B3/S23'],
    'loaftesttubebaby',
    '10.A$.2A6.A.A$A2.A4.A2.A$A.A.A2.A.2A$.A2.A2.A$4.A2.A$5.2A!',
    'period 2 · 22 cells',
    'Oscillator',
  ], // (LifeWiki loaftesttubebaby.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-pondboundkeys',
    'square',
    ['B3/S23'],
    'pondboundkeys',
    '.2A6.2A$A2.A4.A2.A$3.A4.A$.A3.2A3.A$.A8.A$.A2.A2.A2.A$5.2A!',
    'period 4 · 22 cells',
    'Oscillator',
  ], // (LifeWiki pondboundkeys.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-bipole-bridge-pseudo-barberpole',
    'square',
    ['B3/S23'],
    'Bipole bridge pseudo-barberpole',
    '15.2A$14.A.A2$12.A.A$12.2A$10.2A$11.A$9.A$7.A.A2$5.A.A2$3.A.A2$2.2A$A$2A!',
    'period 10 · 23 cells',
    'Oscillator',
  ], // (LifeWiki bipolebridgepseudobarberpole.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-boat-on-spark-coil',
    'square',
    ['B3/S23'],
    'Boat on spark coil',
    '2A.2A$A3.A$.3A3$.3A$A3.A$2A.2A$5.2A$5.A.A$6.A!',
    'period 2 · 23 cells',
    'Oscillator',
  ], // (LifeWiki boatonsparkcoil.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-buckaroo',
    'square',
    ['B3/S23'],
    'Buckaroo',
    '9.A$7.A.A$6.A.A$2A3.A2.A$2A4.A.A$7.A.A9.2A$9.A9.A.A$21.A$21.2A!',
    'period 30 · 23 cells',
    'Oscillator',
  ], // (LifeWiki buckaroo.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-light-bulb',
    'square',
    ['B3/S23'],
    'Light bulb',
    '.2A.A$.A.2A2$2.3A$.A3.A$.A3.A$2.A.A$A.A.A.A$2A3.2A!',
    'period 2 · 23 cells',
    'Oscillator',
  ], // (LifeWiki lightbulb.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-piston',
    'square',
    ['B3/S23'],
    'Piston',
    '2A7.2A$A.A2.A2.A.A$2.4A2.A$A.A2.A2.A.A$2A7.2A!',
    'period 2 · 23 cells',
    'Oscillator',
  ], // (LifeWiki piston.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-househungrygsparkcoil',
    'square',
    ['B3/S23'],
    'househungrygsparkcoil',
    '8.2A$9.A$2A4.3A$A.A2.A$2.A2.A.2A$A.A2.A2.A$2A4.2A!',
    'period 2 · 23 cells',
    'Oscillator',
  ], // (LifeWiki househungrygsparkcoil.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-24p10',
    'square',
    ['B3/S23'],
    '24P10',
    '7.2A$7.A2.A$3.A4.A3.A$4.2A3.A.2A2$2A.A3.2A$A3.A4.A$2.A2.A$4.2A!',
    'period 10 · 24 cells',
    'Oscillator',
  ], // (LifeWiki 24p10.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-24p4-1',
    'square',
    ['B3/S23'],
    '24p4.1',
    '4.A.A2.A.3A$3.A2.A.A.A.A$3.A$10.A$.A.A.A.A2.A$3A.A2.A.A!',
    'period 4 · 24 cells',
    'Oscillator',
  ], // (LifeWiki 24p4.1.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-caterer-on-figure-eight',
    'square',
    ['B3/S23'],
    'Caterer on figure eight',
    '4.2A6.A$2.A.2A4.A3.4A$.A8.A3.A$4.A5.A$2A.A9.A$2A9.2A!',
    'period 24 · 24 cells',
    'Oscillator',
  ], // (LifeWiki catereronfigureeight.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-fore-and-back',
    'square',
    ['B3/S23'],
    'Fore and back',
    '2A.2A$2A.A.A$6.A$3A.3A$A$.A.A.2A$2.2A.2A!',
    'period 2 · 24 cells',
    'Oscillator',
  ], // (LifeWiki foreandback.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-mold-and-long-hook-eating-tub',
    'square',
    ['B3/S23'],
    'Mold and long hook eating tub',
    '.A.A$A$.A2.A$.A.A.A$2.A2.A$3.2A2$.4A$A3.A$.A$.A$2.A$.A.A$2.A!',
    'period 12 · 24 cells',
    'Oscillator',
  ], // (LifeWiki moldandlonghookeatingtub.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-mold-on-pentadecathlon',
    'square',
    ['B3/S23'],
    'Mold on pentadecathlon',
    '2.A4.A$2A.4A.2A$2.A4.A5$6.A.A$9.A$5.A2.A$4.A.A.A$4.A2.A$5.2A!',
    'period 60 · 24 cells',
    'Oscillator',
  ], // (LifeWiki moldonpentadecathlon.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-pentoad-1h2',
    'square',
    ['B3/S23'],
    'Pentoad 1H2',
    '8.2A$8.A.A2.2A$9.3A.2A2$5.2A$6.A$6.A$6.2A$2.2A$.A.A$.A$2A!',
    'period 5 · 24 cells',
    'Oscillator',
  ], // (LifeWiki pentoad1h2.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-six-ls',
    'square',
    ['B3/S23'],
    'Six Ls',
    '3.A$.3A2.A$A3.3A$3A$4.3A$3A3.A$A2.3A$3.A!',
    'period 3 · 24 cells',
    'Oscillator',
  ], // (LifeWiki sixls.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-star',
    'square',
    ['B3/S23'],
    'Star',
    '4.3A2$2.A.A.A.A2$A.A5.A.A$A9.A$A.A5.A.A2$2.A.A.A.A2$4.3A!',
    'period 3 · 24 cells',
    'Oscillator',
  ], // (LifeWiki star.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-washing-machine',
    'square',
    ['B3/S23'],
    'Washing machine',
    '.2A.2A$A.2A2.A$2A4.A$.A3.A$A4.2A$A2.2A.A$.2A.2A!',
    'period 2 · 24 cells',
    'Oscillator',
  ], // (LifeWiki washingmachine.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-beaconontableisomers',
    'square',
    ['B3/S23'],
    'beaconontableisomers',
    '2.2A9.2A$3.A10.A$A10.A$2A9.2A2$4A5.4A$A2.A5.A2.A!',
    'period 2 · 24 cells',
    'Oscillator',
  ], // (LifeWiki beaconontableisomers.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-bipentadecathlon1',
    'square',
    ['B3/S23'],
    'bipentadecathlon1',
    '.A7.A$.A7.A$A.A5.A.A$.A7.A$.A7.A$.A7.A$.A7.A$A.A5.A.A$.A7.A$.A7.A!',
    'period 15 · 24 cells',
    'Oscillator',
  ], // (LifeWiki bipentadecathlon1.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-cisfigureeightonpentadecathlon',
    'square',
    ['B3/S23'],
    'cisfigureeightonpentadecathlon',
    '.A6.2A$.A6.2A.A$A.A9.A$.A7.A$.A8.A.2A$.A10.2A$.A$A.A$.A$.A!',
    'period 120 · 24 cells',
    'Oscillator',
  ], // (LifeWiki cisfigureeightonpentadecathlon.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-fourblinkersaroundfourblocks',
    'square',
    ['B3/S23'],
    'fourblinkersaroundfourblocks',
    '2.3A2$2.2A2.2A.A$2.A4.A.A$9.A$A$A.A4.A$A.2A2.2A2$5.3A!',
    'period 6 · 24 cells',
    'Oscillator',
  ], // (LifeWiki fourblinkersaroundfourblocks.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-gsparkcoil',
    'square',
    ['B3/S23'],
    'gsparkcoil',
    'A8.A$3A4.3A$3.A2.A$2A.A2.A.2A$A2.A2.A2.A$.2A4.2A!',
    'period 2 · 24 cells',
    'Oscillator',
  ], // (LifeWiki gsparkcoil.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-mangotesttubebaby',
    'square',
    ['B3/S23'],
    'mangotesttubebaby',
    '11.2A$2.2A6.A2.A$.A2.A4.A2.A$A2.A.A2.A.2A$.2A2.A2.A$5.A2.A$6.2A!',
    'period 2 · 24 cells',
    'Oscillator',
  ], // (LifeWiki mangotesttubebaby.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-p6shuttle',
    'square',
    ['B3/S23'],
    'p6shuttle',
    'A$3A$3.A$2.2A2$6.A$5.4A$6.A2.A$7.3A2$10.2A$10.A$11.3A$13.A!',
    'period 6 · 24 cells',
    'Oscillator',
  ], // (LifeWiki p6shuttle.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-tempest',
    'square',
    ['B3/S23'],
    'tempest',
    '5.A$2.A3.2A$.A.2A$2.A.A.2A$2.2A2.2A$A5.A$.A.3A$.A.2A!',
    'period 4 · 24 cells',
    'Oscillator',
  ], // (LifeWiki tempest.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-25p8',
    'square',
    ['B3/S23'],
    '25p8',
    '3A8.3A$.3A2.A3.3A$7.A$7.A$4.A3.A$5.4A2$7.2A$7.2A!',
    'period 8 · 25 cells',
    'Oscillator',
  ], // (LifeWiki 25p8.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-1-2-3',
    'square',
    ['B3/S23'],
    '1-2-3',
    '2.2A$A2.A$2A.A.2A$.A.A2.A$.A4.A.2A$2.3A.A.2A$5.A$4.A$4.2A!',
    'period 3 · 26 cells',
    'Oscillator',
  ], // (LifeWiki 123.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-2-2-5-rle',
    'square',
    ['B3/S23'],
    '2.2.5.rle',
    '2.A3.2A$.2A2.A2.A$.2A3.2A$A.4A$A5.2A$3.A.A2.A$.2A3.2A!',
    'period 2 · 26 cells',
    'Oscillator',
  ], // (LifeWiki 2.2.5.rle: classified by a simulation, not yet played in the app)
  [
    'b3s23-2-3-6-rle',
    'square',
    ['B3/S23'],
    '2.3.6.rle',
    '5.A$5.A$.2A.A2.A$.A.3A.A$3.A3.A$A3.A$A.3A.A$A2.A.2A$2.A$2.A!',
    'period 2 · 26 cells',
    'Oscillator',
  ], // (LifeWiki 2.3.6.rle: classified by a simulation, not yet played in the app)
  [
    'b3s23-26p40',
    'square',
    ['B3/S23'],
    '26P40',
    '2A8.2A$2A7.A$12.A$8.2A.A$8.2A5$7.2A$5.A.2A$4.A$7.A7.2A$5.2A8.2A!',
    'period 40 · 26 cells',
    'Oscillator',
  ], // (LifeWiki 26p40.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-biting-off-more-than-they-can-chew',
    'square',
    ['B3/S23'],
    'Biting off more than they can chew',
    'A$3A$3.A$2.2A$3.2A$4.2A$3.A2.A$3.A2.2A$4.2A.3A$8.A.A$10.A$10.2A!',
    'period 3 · 26 cells',
    'Oscillator',
  ], // (LifeWiki bitingoffmorethantheycanchew.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-gray-counter',
    'square',
    ['B3/S23'],
    'Gray counter',
    '6.A$5.A.A$4.A.A.A$.A2.A3.A2.A$A.A.A3.A.A.A$.A2.A3.A2.A$4.A.A.A$5.A.A$6.A!',
    'period 4 · 26 cells',
    'Oscillator',
  ], // (LifeWiki graycounter.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-heart',
    'square',
    ['B3/S23'],
    'Heart',
    '5.A$4.A2.A$.A2.A2.A$A.A.A.A.2A$.A2.A2.A$4.A5.A$5.5A2$7.A$6.A.A$7.A!',
    'period 5 · 26 cells',
    'Oscillator',
  ], // (LifeWiki heart.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-pentoad-2',
    'square',
    ['B3/S23'],
    'Pentoad 2',
    '.2A$.2A3$.3A$A$A$.A4.2A$3.A4.A$4.2A4.A$11.A$11.A$8.3A3$9.2A$9.2A!',
    'period 5 · 26 cells',
    'Oscillator',
  ], // (LifeWiki pentoad2.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-snake-pit',
    'square',
    ['B3/S23'],
    'Snake pit',
    'A.2A.2A$2A.A.A$6.A$3A.3A$A$.A.A.2A$2A.2A.A!',
    'period 2 · 26 cells',
    'Oscillator',
  ], // (LifeWiki snakepit.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-paperclipatpaperclipp2',
    'square',
    ['B3/S23'],
    'paperclipatpaperclipp2',
    '.2A$A2.A$2A.A$.A.2A$.A$2.2A2.A$4.A.3A$4.A4.A$5.3A.A$7.2A!',
    'period 2 · 26 cells',
    'Oscillator',
  ], // (LifeWiki paperclipatpaperclipp2.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-pentoadwithtwohexominoes',
    'square',
    ['B3/S23'],
    'pentoadwithtwohexominoes',
    '15.2A$15.A$13.A.A$13.2A$9.2A$10.A$10.A$10.2A$5.2A$6.A$6.A$6.2A$2.2A$.A.A$.A$2A!',
    'period 5 · 26 cells',
    'Oscillator',
  ], // (LifeWiki pentoadwithtwohexominoes.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-p16centuryshuttle',
    'square',
    ['B3/S23'],
    'p16centuryshuttle',
    '7.A$6.A.A$3A4.A$.3A2$5.3A$4.A2.A$4.A$5.A$9.3A$5.A4.3A$4.A.A$5.A!',
    'period 16 · 27 cells',
    'Oscillator',
  ], // (LifeWiki p16centuryshuttle.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-p6thumb',
    'square',
    ['B3/S23'],
    'p6thumb',
    '5.A$4.A.A$A2.2A.A$2A2.A2.2A$5.A.A$6A.A$A5.A$3.3A$3.A!',
    'period 6 · 27 cells',
    'Oscillator',
  ], // (LifeWiki p6thumb.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-1-2-3-4',
    'square',
    ['B3/S23'],
    '1-2-3-4',
    '5.A$4.A.A$3.A.A.A$3.A3.A$2A.A.A.A.2A$A.A5.A.A$3.5A2$5.A$4.A.A$5.A!',
    'period 4 · 28 cells',
    'Oscillator',
  ], // (LifeWiki 1234.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-2-2-6-rle',
    'square',
    ['B3/S23'],
    '2.2.6.rle',
    '4.A$3.A.A$2A2.A2.2A$A.2A4.A$2.2A.2A$A4.2A.A$2A2.A2.2A$3.A.A$4.A!',
    'period 2 · 28 cells',
    'Oscillator',
  ], // (LifeWiki 2.2.6.rle: classified by a simulation, not yet played in the app)
  [
    'b3s23-28p7-1',
    'square',
    ['B3/S23'],
    '28P7.1',
    '2.2A$2.A$7.A$6A.A$A$.2A.2A3.2A$2.A.A4.A.A$2.A.A6.A$3.A7.2A!',
    'period 7 · 28 cells',
    'Oscillator',
  ], // (LifeWiki 28p7.1.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-28p7-2',
    'square',
    ['B3/S23'],
    '28P7.2',
    '.2A$2.A$.A$.2A7.2A$3.A4.A2.A$.2A2.2A2.2A$A2.A4.A$2A7.2A$10.A$9.A$9.2A!',
    'period 7 · 28 cells',
    'Oscillator',
  ], // (LifeWiki 28p7.2.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-28p7-3',
    'square',
    ['B3/S23'],
    '28p7.3',
    'A.A$2A.A$3.A2.2A$2A.A.A.A$A2.A2.A$2.A$4.A$2.3A2$6.2A$6.A.A$8.A$8.2A!',
    'period 7 · 28 cells',
    'Oscillator',
  ], // (LifeWiki 28p7.3.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-3blocktwinbeesshuttle',
    'square',
    ['B3/S23'],
    '3blocktwinbeesshuttle',
    '17.2A$2A15.A.A7.2A$2A17.A7.2A$17.3A4$17.3A$2A17.A$2A15.A.A$17.2A!',
    'period 46 · 28 cells',
    'Oscillator',
  ], // (LifeWiki 3blocktwinbeesshuttle.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-5blink',
    'square',
    ['B3/S23'],
    '5blink',
    '5.A$4.A.2A$A3.A3.2A$A8.A$A3.A$3.3A.A3.A$.A.A2.2A2.A.A$A.A8.A$2A!',
    'period 5 · 28 cells',
    'Oscillator',
  ], // (LifeWiki 5blink.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-a-for-all',
    'square',
    ['B3/S23'],
    'A for all',
    '4.2A$3.A2.A$3.4A$.A.A2.A.A$A8.A$A8.A$.A.A2.A.A$3.4A$3.A2.A$4.2A!',
    'period 6 · 28 cells',
    'Oscillator',
  ], // (LifeWiki aforall.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-burloaferimeter',
    'square',
    ['B3/S23'],
    'Burloaferimeter',
    '4.2A$5.A$4.A$3.A.3A$3.A.A2.A$2A.A3.A.A$2A.A4.A$4.4A2$4.2A$4.2A!',
    'period 7 · 28 cells',
    'Oscillator',
  ], // (LifeWiki burloaferimeter.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-candelabra',
    'square',
    ['B3/S23'],
    'Candelabra',
    '4.2A4.2A$.A2.A6.A2.A$A.A.A6.A.A.A$.A2.A.4A.A2.A$4.A.A2.A.A$5.A4.A!',
    'period 3 · 28 cells',
    'Oscillator',
  ], // (LifeWiki candelabra.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-cross',
    'square',
    ['B3/S23'],
    'Cross',
    '2.4A$2.A2.A$3A2.3A$A6.A$A6.A$3A2.3A$2.A2.A$2.4A!',
    'period 3 · 28 cells',
    'Oscillator',
  ], // (LifeWiki cross.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-eureka',
    'square',
    ['B3/S23'],
    'Eureka',
    '.A14.A$A.A4.A7.A.A$.A3.2A.2A6.A$7.A4$7.A$.A3.2A.2A6.A$A.A4.A7.A.A$.A14.A!',
    'period 30 · 28 cells',
    'Oscillator',
  ], // (LifeWiki eureka.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-karel-s-p15',
    'square',
    ['B3/S23'],
    "Karel's p15",
    '2.A4.A$2.6A$2.A4.A4$2.6A$.A6.A$A8.A$.A6.A$2.6A!',
    'period 15 · 28 cells',
    'Oscillator',
  ], // (LifeWiki karelsp15.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-kok-s-galaxy',
    'square',
    ['B3/S23'],
    "Kok's galaxy",
    '2.A2.A.A$2A.A.3A$.A6.A$2A5.A2$.A5.2A$A6.A$.3A.A.2A$.A.A2.A!',
    'period 8 · 28 cells',
    'Oscillator',
  ], // (LifeWiki koksgalaxy.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-mini-pressure-cooker',
    'square',
    ['B3/S23'],
    'Mini pressure cooker',
    '5.A$4.A.A$4.A.A$3.2A.2A$A.A5.A.A$2A.A.A.A.2A$3.A3.A$3.A.A.A$4.A.A$5.A!',
    'period 3 · 28 cells',
    'Oscillator',
  ], // (LifeWiki minipressurecooker.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-pentant',
    'square',
    ['B3/S23'],
    'Pentant',
    '2A$.A$.A.A$2.2A4.2A$9.A$5.4A$5.A$2.A3.3A$2.4A2.A$5.A$4.A$4.2A!',
    'period 5 · 28 cells',
    'Oscillator',
  ], // (LifeWiki pentant.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-scot-s-p5',
    'square',
    ['B3/S23'],
    "Scot's p5",
    '4.A3.A$3.A.A.A.A$2.A7.A2$.3A5.3A$4.2A.2A$3A.2A.2A.3A!',
    'period 5 · 28 cells',
    'Oscillator',
  ], // (LifeWiki scotsp5.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-scrubber',
    'square',
    ['B3/S23'],
    'Scrubber',
    '4.A$2.3A$.A$.A2.3A$2A.A3.A$3.A3.A$3.A3.A.2A$4.3A2.A$9.A$6.3A$6.A!',
    'period 2 · 28 cells',
    'Oscillator',
  ], // (LifeWiki scrubber.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-caposcillator',
    'square',
    ['B3/S23'],
    'caposcillator',
    '3.2A4.2A$3.A6.A$2A.A6.A.2A$A2.A.4A.A2.A$2.2A.A2.A.2A$6.2A!',
    'period 3 · 28 cells',
    'Oscillator',
  ], // (LifeWiki caposcillator.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-charitysp16',
    'square',
    ['B3/S23'],
    'charitysp16',
    '4.3A3.2A$.A2.3A3.2A$A.A2.2A$.A3$6.2A$4.A.2A$3.A$6.A$2.2A.A$2.2A!',
    'period 16 · 28 cells',
    'Oscillator',
  ], // (LifeWiki charitysp16.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-eurekaskewed',
    'square',
    ['B3/S23'],
    'eurekaskewed',
    '15.A$6.A7.A.A$2A2.2A.2A6.A$2A4.A4$8.A$2.A3.2A.2A6.A$.A.A4.A7.A.A$2.A14.A!',
    'period 30 · 28 cells',
    'Oscillator',
  ], // (LifeWiki eurekaskewed.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-longpiston',
    'square',
    ['B3/S23'],
    'longpiston',
    '2A10.2A$A.A2.A2.A2.A.A$2.4A2.4A$A.A2.A2.A2.A.A$2A10.2A!',
    'period 2 · 28 cells',
    'Oscillator',
  ], // (LifeWiki longpiston.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-radialpseudobarberpole',
    'square',
    ['B3/S23'],
    'radialpseudobarberpole',
    '10.2A$2A9.A$A8.A$2.2A3.A.A2$3.A.A.A2$5.A.A.A2$3.A.A3.2A$3.A8.A$.A9.2A$.2A!',
    'period 5 · 28 cells',
    'Oscillator',
  ], // (LifeWiki radialpseudobarberpole.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-tnosedp4smaller',
    'square',
    ['B3/S23'],
    'tnosedp4smaller',
    '4.3A2$3.A3.A2$3.A2.A$2.A2.2A$.A.A.A2.A$.A.3A3.A$2.A.A.A.A$3.A$3A$A!',
    'period 4 · 28 cells',
    'Oscillator',
  ], // (LifeWiki tnosedp4smaller.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-29p9',
    'square',
    ['B3/S23'],
    '29P9',
    '.2A$2.A$2.A.2A$.2A.A.A$7.A$5.3A$2A6.2A$A2.A.2A.A$2.2A.A2.A$6.2A!',
    'period 9 · 29 cells',
    'Oscillator',
  ], // (LifeWiki 29p9.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-new-five',
    'square',
    ['B3/S23'],
    'New five',
    '2.2A$.A2.A$.A.A2.A$2A.A.2A$A$.3A.4A$5.A2.A$A.2A$2A.2A!',
    'period 3 · 29 cells',
    'Oscillator',
  ], // (LifeWiki newfive.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-r2d2',
    'square',
    ['B3/S23'],
    'R2D2',
    '5.A$4.A.A$3.A.A.A$3.A.A.A$2A.A3.A.2A$2A.A3.A.2A$3.A3.A$3.A.A.A$4.A.A$5.A!',
    'period 8 · 29 cells',
    'Oscillator',
  ], // (LifeWiki r2d2.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-p45piheptominohassler3',
    'square',
    ['B3/S23'],
    'p45piheptominohassler3',
    '10.2A$10.2A4$10.A$9.3A$8.2A.2A2$.A$A.A$2A3$8.A4.A$6.2A.4A.2A$8.A4.A!',
    'period 45 · 29 cells',
    'Oscillator',
  ], // (LifeWiki p45piheptominohassler3.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-2-3-4-rle',
    'square',
    ['B3/S23'],
    '2.3.4.rle',
    '2.2A7.A.A$3.A5.A2.A$2A.A.2A3.A.A.2A$3.A.A.A.2A.A$.A.A.A6.A.A$3.A8.2A!',
    'period 2 · 30 cells',
    'Oscillator',
  ], // (LifeWiki 2.3.4.rle: classified by a simulation, not yet played in the app)
  [
    'b3s23-30p25',
    'square',
    ['B3/S23'],
    '30p25',
    'A$3A$3.A$2.A$2.A2.A2$6.2A$7.A$5.A.A$4.2A$14.2A$12.A.A$12.A$12.2A2$14.A2.A$17.A$16.A$17.3A$19.A!',
    'period 25 · 30 cells',
    'Oscillator',
  ], // (LifeWiki 30p25.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-30p3',
    'square',
    ['B3/S23'],
    '30p3',
    '11.2A$2.A9.A$A3.4A.A$A3.A5.5A$A8.A4.A$3.A7.A$.2A7.A.A$7.3A.A!',
    'period 3 · 30 cells',
    'Oscillator',
  ], // (LifeWiki 30p3.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-30p6-1',
    'square',
    ['B3/S23'],
    '30p6.1',
    '6.2A$A.2A.A.A$2A.A.A$4.2A2$6.A4.2A$5.A3.A2.A$5.A4.2A$6.A.A$10.2A$11.A$10.A$10.2A!',
    'period 6 · 30 cells',
    'Oscillator',
  ], // (LifeWiki 30p6.1.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-extremely-impressive',
    'square',
    ['B3/S23'],
    'Extremely impressive',
    '4.2A$3.A.3A$3.A4.A$2A.A3.2A$2A.A5.2A$4.5A2.A$10.2A$6.A$5.A.A$6.A!',
    'period 6 · 30 cells',
    'Oscillator',
  ], // (LifeWiki extremelyimpressive.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-hustler',
    'square',
    ['B3/S23'],
    'Hustler',
    '5.2A$5.2A2$3.4A$A.A4.A$2A.A3.A$3.A3.A.2A$3.A4.A.A$4.4A2$4.2A$4.2A!',
    'period 3 · 30 cells',
    'Oscillator',
  ], // (LifeWiki hustler.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-mold-on-fumarole',
    'square',
    ['B3/S23'],
    'Mold on fumarole',
    '3.2A$2.A2.A$.A.A.A$.A2.A$A$.A.A2$4.2A$2.A4.A$2.A4.A$2.A4.A$3.A2.A$.A.A2.A.A$.2A4.2A!',
    'period 20 · 30 cells',
    'Oscillator',
  ], // (LifeWiki moldonfumarole.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-bitingoffmorethantheycanchewextended',
    'square',
    ['B3/S23'],
    'bitingoffmorethantheycanchewextended',
    '2A$.A$.A.A$2.2A3.A$5.2A.A$5.A.A$6.2A2$8.2A$8.A.A$7.A.2A$8.A3.2A$12.A.A$14.A$14.2A!',
    'period 3 · 30 cells',
    'Oscillator',
  ], // (LifeWiki bitingoffmorethantheycanchewextended.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-cislightweightemulator',
    'square',
    ['B3/S23'],
    'cislightweightemulator',
    '2.2A.A2.A.2A$2.A8.A$3.2A4.2A$3A2.4A2.3A$A2.A6.A2.A$.2A8.2A!',
    'period 4 · 30 cells',
    'Oscillator',
  ], // (LifeWiki cislightweightemulator.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-toadflipper',
    'square',
    ['B3/S23'],
    'toadflipper',
    '.A14.A$.A14.A$A.A12.A.A$.A14.A$.A6.A7.A$.A6.2A6.A$.A6.2A6.A$A.A6.A5.A.A$.A14.A$.A14.A!',
    'period 60 · 30 cells',
    'Oscillator',
  ], // (LifeWiki toadflipper.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-toadsucker',
    'square',
    ['B3/S23'],
    'toadsucker',
    '.A$.A14.A$A.A13.A$.A13.A.A$.A6.A7.A$.A6.2A6.A$.A6.2A6.A$A.A6.A6.A$.A13.A.A$.A14.A$16.A!',
    'period 60 · 30 cells',
    'Oscillator',
  ], // (LifeWiki toadsucker.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-verylongclock',
    'square',
    ['B3/S23'],
    'verylongclock',
    '6.A$4.A.A.A$2.A.A.A.A.A$A.A.A.A.A.A$.A.A.A.A.A.A$.A.A.A.A.A$3.A.A.A$5.A!',
    'period 2 · 30 cells',
    'Oscillator',
  ], // (LifeWiki verylongclock.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-31p5phaseshifter',
    'square',
    ['B3/S23'],
    '31p5phaseshifter',
    '3.A.A$2.A.2A$2.A3.2A$2A.2A3.A$.A.A.3A$A$4A.A$5.A$2.2A$2.A$3.A$2.2A!',
    'period 5 · 31 cells',
    'Oscillator',
  ], // (LifeWiki 31p5phaseshifter.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-germ',
    'square',
    ['B3/S23'],
    'Germ',
    '4.2A$5.A$3.A$2.A.4A$2.A4.A$.2A.A$2.A.A.4A$A.A.A4.A$2A3.3A$7.2A!',
    'period 3 · 31 cells',
    'Oscillator',
  ], // (LifeWiki germ.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-t-nosed-p4',
    'square',
    ['B3/S23'],
    'T-nosed p4',
    '4.3A$5.A2$4.3A$3.A3.A$2.A5.A$2.A.A.A.A$.2A.A.A.2A$A2.2A.2A2.A$2A7.2A!',
    'period 4 · 31 cells',
    'Oscillator',
  ], // (LifeWiki tnosedp4.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-moldonfirespitting',
    'square',
    ['B3/S23'],
    'moldonfirespitting',
    '5.2A$5.A.A2.A.A$.2A6.A2.A$A2.A3.A5.A$A.A2.A3.3A.A$.A12.A$2.2A.A5.3A$4.A6.A!',
    'period 12 · 31 cells',
    'Oscillator',
  ], // (LifeWiki moldonfirespitting.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-r2d2alternatestator',
    'square',
    ['B3/S23'],
    'r2d2alternatestator',
    '3.2A$3.2A2$.6A$A6.A$2A3.3A2$8A$A6.A$3.2A$3.2A!',
    'period 8 · 31 cells',
    'Oscillator',
  ], // (LifeWiki r2d2alternatestator.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-rats',
    'square',
    ['B3/S23'],
    '$rats',
    '5.2A$6.A$4.A$2A.A.4A$2A.A5.A.A$3.A2.3A.2A$3.A4.A$4.3A.A$7.A$6.A$6.2A!',
    'period 6 · 32 cells',
    'Oscillator',
  ], // (LifeWiki rats.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-32p21',
    'square',
    ['B3/S23'],
    '32p21',
    '5.2A$5.2A2$.A$A.A$.A3.3A$9.A$5.A4.A$5.A3.A$6.A3.A$5.A4.A$6.A$8.3A3.A$13.A.A$14.A2$9.2A$9.2A!',
    'period 21 · 32 cells',
    'Oscillator',
  ], // (LifeWiki 32p21.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-4blocktwinbeesshuttle',
    'square',
    ['B3/S23'],
    '4blocktwinbeesshuttle',
    '17.2A$2A15.A.A7.2A$2A17.A7.2A$17.3A4$17.3A$2A17.A7.2A$2A15.A.A7.2A$17.2A!',
    'period 46 · 32 cells',
    'Oscillator',
  ], // (LifeWiki 4blocktwinbeesshuttle.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-achim-s-p16',
    'square',
    ['B3/S23'],
    "Achim's p16",
    '7.2A$7.A.A$2.A4.A.2A$.2A5.A$A2.A$3A2$10.3A$9.A2.A$4.A5.2A$2.2A.A4.A$3.A.A$4.2A!',
    'period 16 · 32 cells',
    'Oscillator',
  ], // (LifeWiki achimsp16.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-cauldron',
    'square',
    ['B3/S23'],
    'Cauldron',
    '5.A$4.A.A$5.A2$3.5A$A.A5.A.A$2A.A3.A.2A$3.A3.A$3.A3.A$4.3A2$4.2A.A$4.A.2A!',
    'period 8 · 32 cells',
    'Oscillator',
  ], // (LifeWiki cauldron.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-cousins',
    'square',
    ['B3/S23'],
    'Cousins',
    '5.A.2A$3.3A.A.A$A.A6.A$2A.2A.2A.A.2A$3.A.A4.A.A$3.A.A.3A$4.2A.A!',
    'period 3 · 32 cells',
    'Oscillator',
  ], // (LifeWiki cousins.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-eureka-32',
    'square',
    ['B3/S23'],
    'Eureka',
    '.A14.A$A.A6.3A3.A.A$.A7.A.A4.A$9.3A4$9.3A$.A7.A.A4.A$A.A6.3A3.A.A$.A14.A!',
    'period 30 · 32 cells',
    'Oscillator',
  ], // (LifeWiki prepulsarshuttle30.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-laputa',
    'square',
    ['B3/S23'],
    'Laputa',
    '3.2A.2A$3.2A.A3.2A$8.A2.A$.6A.3A$A2.A.A$2A3.A.2A$4.2A.2A!',
    'period 2 · 32 cells',
    'Oscillator',
  ], // (LifeWiki laputa.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-revolver',
    'square',
    ['B3/S23'],
    'Revolver',
    'A12.A$3A4.A3.3A$3.A.A.A2.A$2.A6.A.A$2.A.A6.A$3.A2.A.A.A$3A3.A4.3A$A12.A!',
    'period 2 · 32 cells',
    'Oscillator',
  ], // (LifeWiki revolver.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-snake-dance',
    'square',
    ['B3/S23'],
    'Snake dance',
    '3.2A.A$3.A.2A$2A.A$.A2.A.3A$A2.A.A2.A$3A.A2.A$5.A.2A$2.2A.A$2.A.2A!',
    'period 3 · 32 cells',
    'Oscillator',
  ], // (LifeWiki snakedance.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-bumper',
    'square',
    ['B3/S23'],
    'bumper',
    '7.2A$6.A2.A4.2A$6.A.A5.2A$7.A2$2.2A9.3A$3.A9.2A.A2.2A$3A12.2A2.2A$A14.2A!',
    'period 6 · 32 cells',
    'Oscillator',
  ], // (LifeWiki bumper.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-cismiddleweightemulator',
    'square',
    ['B3/S23'],
    'cismiddleweightemulator',
    '7.A$2.2A.A3.A.2A$2.A9.A$3.2A5.2A$3A2.5A2.3A$A2.A7.A2.A$.2A9.2A!',
    'period 4 · 32 cells',
    'Oscillator',
  ], // (LifeWiki cismiddleweightemulator.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-cyclic',
    'square',
    ['B3/S23'],
    'cyclic',
    '4.2A$3.A2.A$3.A.2A$.2A2.A.2A$A5.2A.A$A.2A5.A$.2A.A2.2A$3.2A.A$3.A2.A$4.2A!',
    'period 2 · 32 cells',
    'Oscillator',
  ], // (LifeWiki cyclic.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-killercandlefrobras',
    'square',
    ['B3/S23'],
    'killercandlefrobras',
    '4.A11.A$2A.A.2A.A3.A.2A.A.2A$2A.A3.A.A.A.A3.A.2A$3.A4.A3.A4.A$3.2A11.2A!',
    'period 3 · 32 cells',
    'Oscillator',
  ], // (LifeWiki killercandlefrobras.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-33p3-1',
    'square',
    ['B3/S23'],
    '33p3.1',
    '4.A$3.A.A3.A$3.A.A2.A.A$4.A3.A.A$9.A$5.4A2$4.3A$7.A$2A3.A.A$A2.A.A.A.A$.2A5.2A!',
    'period 3 · 33 cells',
    'Oscillator',
  ], // (LifeWiki 33p3.1.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-dinner-table',
    'square',
    ['B3/S23'],
    'Dinner table',
    '.A$.3A7.2A$4.A6.A$3.2A4.A.A$9.2A$6.A$4.2A.A2$2.A3.A2.A$.A.2A4.A$.A6.A$2A7.3A$11.A!',
    'period 12 · 33 cells',
    'Oscillator',
  ], // (LifeWiki dinnertable.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-pressure-cooker',
    'square',
    ['B3/S23'],
    'Pressure cooker',
    '5.A$4.A.A$4.A.A$3.2A.2A$A.A5.A.A$2A.A.A.A.2A$3.A3.A$3.A3.A$4.3A2$3.A.2A$3.2A.A!',
    'period 3 · 33 cells',
    'Oscillator',
  ], // (LifeWiki pressurecooker.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-technician',
    'square',
    ['B3/S23'],
    'Technician',
    '5.A$4.A.A$4.2A$2.2A$.A3.3A$A2.2A3.A.A$.2A4.A.2A$3.A.A.A$3.A3.A$4.3A$6.A.A$7.2A!',
    'period 5 · 33 cells',
    'Oscillator',
  ], // (LifeWiki technician.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-diamondback',
    'square',
    ['B3/S23'],
    'diamondback',
    'A$3A$3.A$2.2A$12.A$10.3A$5.2A2.A$5.A4.A$5.A.4A$2.A2.A$.A.A3.2A$2.A5.A$8.A.A$9.2A!',
    'period 11 · 33 cells',
    'Oscillator',
  ], // (LifeWiki diamondback.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-heartmonomer',
    'square',
    ['B3/S23'],
    'heartmonomer',
    '4.A$2A.A2.A$2A.A2.A$3.A.A.2A$2A.A2.A$2A.A5.A$4.5A2$6.3A$5.A2.A$6.2A!',
    'period 5 · 33 cells',
    'Oscillator',
  ], // (LifeWiki heartmonomer.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-p3pipsquirter',
    'square',
    ['B3/S23'],
    'p3pipsquirter',
    '9.A2.A$2A2.3A2.A2.A$A7.2A2.2A.A$.3A.A.A6.A.A$5.2A.A6.A$A.2A$2A.2A!',
    'period 3 · 33 cells',
    'Oscillator',
  ], // (LifeWiki p3pipsquirter.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-rattlesnake',
    'square',
    ['B3/S23'],
    'rattlesnake',
    '8.2A$8.A$9.A$8.2A4$5.A$5.2A$2A.A.A.3A$A.2A.A.A.A$6.A2.3A$7.2A3.A$9.3A$9.A!',
    'period 11 · 33 cells',
    'Oscillator',
  ], // (LifeWiki rattlesnake.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-34p13',
    'square',
    ['B3/S23'],
    '34P13',
    '4.3A2$6.A$6.2A$5.A$8.A$4.A3.A$9.2A$2A2.3A5.A$2A5.A4.2A.A$7.A3.A3.A$7.A.A5.A3$6.2A$6.2A!',
    'period 13 · 34 cells',
    'Oscillator',
  ], // (LifeWiki 34p13.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-34p64',
    'square',
    ['B3/S23'],
    '34P64',
    '5.2A$5.2A3$8.2A$9.2A8.2A$19.2A2$10.A.A$9.A3.A$8.A3.A$7.A3.A$8.A.A2$2A$2A8.2A$11.2A3$14.2A$14.2A!',
    'period 64 · 34 cells',
    'Oscillator',
  ], // (LifeWiki 34p64.rle: classified by a simulation, not yet played in the app)
  [
    'b3s23-34p14shuttle',
    'square',
    ['B3/S23'],
    '34p14shuttle',
    '5.2A$2A2.2A.A5.2A$2A3.A.A5.2A$7.A$9.A2$9.A$7.A$2A3.A.A5.2A$2A2.2A.A5.2A$5.2A!',
    'period 14 · 34 cells',
    'Oscillator',
  ], // (LifeWiki 34p14shuttle.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-34p20',
    'square',
    ['B3/S23'],
    '34p20',
    '4.2A$4.2A3$2A3.A$2A2.A.A2.3A$5.A3.A2.A$8.A3.A$7.A.A3.A$5.2A.A.A.A$5.A3.A$5.A$6.2A.A$8.A!',
    'period 20 · 34 cells',
    'Oscillator',
  ], // (LifeWiki 34p20.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-34p7',
    'square',
    ['B3/S23'],
    '34p7',
    '.A2.A$5.A$A5.A$2A4.A$5.A$4.A$3.4A.A$3.A3.A$.A3.A$A.4A$4.A$3.A$2.A4.2A$2.A5.A$3.A$4.A2.A!',
    'period 7 · 34 cells',
    'Oscillator',
  ], // (LifeWiki 34p7.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-montana',
    'square',
    ['B3/S23'],
    'Montana',
    '9.2A$8.A2.A$.A7.A.A$A3.A.2A.2A$.A.A.A.2A$3.A2.A2.2A$6.A.A2.A$4.A.A.A.A$3.A.A3.A$3.2A!',
    'period 5 · 34 cells',
    'Oscillator',
  ], // (LifeWiki montana.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-penny-lane',
    'square',
    ['B3/S23'],
    'Penny lane',
    '3.2A5.2A$3.A7.A$2A.A2.A.A2.A.2A$2A.A.A3.A.A.2A$4.A2.A2.A$5.5A2$7.A$6.A.A$7.A!',
    'period 4 · 34 cells',
    'Oscillator',
  ], // (LifeWiki pennylane.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-tumbling-t-tetson',
    'square',
    ['B3/S23'],
    'Tumbling T-tetson',
    '.3A$A18.2A$A3.A12.A.2A$A2.A.A10.A$2.A.A2.A11.A$3.A3.A7.2A.A$7.A7.2A$4.3A4.A$9.2A$11.A!',
    'period 8 · 34 cells',
    'Oscillator',
  ], // (LifeWiki tumblingttetson.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-worker-bee',
    'square',
    ['B3/S23'],
    'Worker bee',
    '2A12.2A$.A12.A$.A.A8.A.A$2.2A8.2A2$5.6A2$2.2A8.2A$.A.A8.A.A$.A12.A$2A12.2A!',
    'period 9 · 34 cells',
    'Oscillator',
  ], // (LifeWiki workerbee.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-cisheavyweightemulator',
    'square',
    ['B3/S23'],
    'cisheavyweightemulator',
    '7.2A$2.2A.A4.A.2A$2.A10.A$3.2A6.2A$3A2.6A2.3A$A2.A8.A2.A$.2A10.2A!',
    'period 4 · 34 cells',
    'Oscillator',
  ], // (LifeWiki cisheavyweightemulator.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-p4winghassler',
    'square',
    ['B3/S23'],
    'p4winghassler',
    '2A13.2A$.A13.A$.A.A9.A.A$2.2A2.2A.2A2.2A$7.A.A$5.2A3.2A$5.A5.A2$4.2A5.2A$4.2A5.2A!',
    'period 4 · 34 cells',
    'Oscillator',
  ], // (LifeWiki p4winghassler.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-richsp16',
    'square',
    ['B3/S23'],
    'richsp16',
    '4.A3.A$2.2A.A.A.2A$.A3.A.A3.A$A3.2A.2A3.A$A.A7.A.A$.A9.A2$4.2A.2A$3.A.A.A.A$4.A3.A!',
    'period 16 · 34 cells',
    'Oscillator',
  ], // (LifeWiki richsp16.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-transtumblingttetson',
    'square',
    ['B3/S23'],
    'transtumblingttetson',
    '2A$2A.A$4.A$.A$2.A.2A$4.2A$9.A$10.2A$9.A4.3A$13.A$13.A3.A$13.A2.A.A$15.A.A2.A$16.A3.A$20.A$17.3A!',
    'period 8 · 34 cells',
    'Oscillator',
  ], // (LifeWiki transtumblingttetson.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-35p52',
    'square',
    ['B3/S23'],
    '35P52',
    '2.A$2.3A$5.A9.2A$4.2A9.A$13.A.A$8.2A3.2A$7.A$6.A$7.A.A$7.A2$2.2A$.A.A$.A9.2A$2A9.A$12.3A$14.A!',
    'period 52 · 35 cells',
    'Oscillator',
  ], // (LifeWiki 35p52.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-35p12',
    'square',
    ['B3/S23'],
    '35p12',
    '3.2A$3.A$4.3A$6.A$7.2A$8.A2$3.A2.A3.2A$.3A2.A4.A$A4.A5.A.A$.3A.2A5.2A$3.A.A$3.A.A$4.A!',
    'period 12 · 35 cells',
    'Oscillator',
  ], // (LifeWiki 35p12.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-clock-2',
    'square',
    ['B3/S23'],
    'Clock 2',
    '6.2A$6.2A2$4.4A$2A.A4.A$2A.A2.A.A$3.A2.A.A.2A$3.A.A2.A.2A$4.4A2$4.2A$4.2A!',
    'period 4 · 35 cells',
    'Oscillator',
  ], // (LifeWiki clock2.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-hertz-oscillator',
    'square',
    ['B3/S23'],
    'Hertz oscillator',
    '3.2A.A$3.A.2A2$4.3A$3.A.A.A.2A$3.A3.A.2A$2A.A3.A$2A.A3.A$4.3A2$4.2A.A$4.A.2A!',
    'period 8 · 35 cells',
    'Oscillator',
  ], // (LifeWiki hertzoscillator.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-mathematician',
    'square',
    ['B3/S23'],
    'Mathematician',
    '4.A$3.A.A$3.A.A$2.2A.2A$A7.A$3A3.3A2$9A$A7.A$3.4A$3.A2.2A!',
    'period 5 · 35 cells',
    'Oscillator',
  ], // (LifeWiki mathematician.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-pinwheel',
    'square',
    ['B3/S23'],
    'Pinwheel',
    '6.2A$6.2A2$4.4A$2A.A4.A$2A.A2.A.A$3.A3.2A.2A$3.A.A2.A.2A$4.4A2$4.2A$4.2A!',
    'period 4 · 35 cells',
    'Oscillator',
  ], // (LifeWiki pinwheel.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-36p22',
    'square',
    ['B3/S23'],
    '36P22',
    '2A$.A$.A.A13.3A$2.2A3.A8.A3.A$6.A.2A6.A4.A$5.A4.A6.2A.A$6.A3.A8.A3.2A$7.3A13.A.A$25.A$25.2A!',
    'period 22 · 36 cells',
    'Oscillator',
  ], // (LifeWiki 36p22.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-36p25',
    'square',
    ['B3/S23'],
    '36p25',
    '5.2A16.A$4.A2.A13.3A$7.A12.A$2.A3.A5.A7.2A$.A.2A6.3A$.A8.A2.2A$2A12.A4.2A$19.2A3$13.2A$13.2A!',
    'period 25 · 36 cells',
    'Oscillator',
  ], // (LifeWiki 36p25.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-gabriel-s-p138',
    'square',
    ['B3/S23'],
    "Gabriel's p138",
    '8.3A$7.A2.A$7.A2.A$7.2A4$17.3A$17.A2.A$20.A$3A15.3A$A$A2.A$.3A4$12.2A$10.A2.A$10.A2.A$10.3A!',
    'period 138 · 36 cells',
    'Oscillator',
  ], // (LifeWiki gabrielsp138.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-negentropy',
    'square',
    ['B3/S23'],
    'Negentropy',
    '3.2A.A$3.A.2A2$4.3A$3.A.A.A.2A$3.2A2.A.2A$2A.A3.A$2A.A3.A$4.3A2$4.2A.A$4.A.2A!',
    'period 2 · 36 cells',
    'Oscillator',
  ], // (LifeWiki negentropy.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-snake-pit-2',
    'square',
    ['B3/S23'],
    'Snake pit 2',
    '5.2A$4.A2.A$4.A.2A$.2A.A$A.A.A.4A$A9.A$.4A.A.A.A$6.A.2A$3.2A.A$3.A2.A$4.2A!',
    'period 3 · 36 cells',
    'Oscillator',
  ], // (LifeWiki snakepit2.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-surprise',
    'square',
    ['B3/S23'],
    'Surprise',
    '3.A4.2A$3.3A2.A$.2A3.A.A$A2.2A.A.2A$.A6.A$2A.A.2A2.A$.A.A3.2A$.A2.3A$2A4.A!',
    'period 3 · 36 cells',
    'Oscillator',
  ], // (LifeWiki surprise.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-thumb-1',
    'square',
    ['B3/S23'],
    'Thumb 1',
    '3.2A$3.A.A.2A2.2A$2A.A3.A.A2.A$2A.A3.A.3A$3.A3.A$3.A.A.3A$4.A.A3.A$6.A2.2A$6.2A!',
    'period 9 · 36 cells',
    'Oscillator',
  ], // (LifeWiki thumb1.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-wavefront',
    'square',
    ['B3/S23'],
    'Wavefront',
    '8.2A$8.A$9.A$8.2A$5.2A3.2A$4.A2.3A2.A$4.A5.2A$5.A3.A$2A.A.A3.A$A.2A.A.2A$4.A.A$4.A.A$5.A!',
    'period 4 · 36 cells',
    'Oscillator',
  ], // (LifeWiki wavefront.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-figure8on22p36',
    'square',
    ['B3/S23'],
    'figure8on22p36',
    '18.A$17.A.A$16.A3.A$15.A3.A$2A12.A3.A$.A11.A3.A$.A.A10.A.A$2.2A11.A$8.A$7.2A$8.A5$5.A$5.2A$5.A$10.2A$10.A.A$12.A$12.2A!',
    'period 72 · 36 cells',
    'Oscillator',
  ], // (LifeWiki figure8on22p36.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-honeythieves',
    'square',
    ['B3/S23'],
    'honeythieves',
    '2A$.A$.A.A9.2A$2.A.A8.A$11.A.A$11.2A$5.2A$5.2A.2A$8.2A$2.2A$.A.A$.A8.A.A$2A9.A.A$13.A$13.2A!',
    'period 17 · 36 cells',
    'Oscillator',
  ], // (LifeWiki honeythieves.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-jasonsp6',
    'square',
    ['B3/S23'],
    'jasonsp6',
    '2.2A.2A$5.A$A2.3A$A.A.A4.A$2.2A3.3A$3A3.2A$A4.A.A.A$4.3A2.A$4.A$3.2A.2A!',
    'period 6 · 36 cells',
    'Oscillator',
  ], // (LifeWiki jasonsp6.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-phoenix1extended',
    'square',
    ['B3/S23'],
    'phoenix1extended',
    '3.A7.A$3.A.A5.A.A$.A5.A.A$7.A6.2A$2A$14.A$2.A$12.2A$2.2A$13.A$.A$14.2A$2A6.A$6.A.A5.A$2.A.A5.A.A$4.A7.A!',
    'period 2 · 36 cells',
    'Oscillator',
  ], // (LifeWiki phoenix1extended.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-smallp6pipsquirter',
    'square',
    ['B3/S23'],
    'smallp6pipsquirter',
    '4.A$3.4A$2.A3.A$3.A5.2A$3A2.3A3.A$A2.2A3.A2.A$.2A2.2A3.A$3.A.A5.3A$3.A.A7.A$4.A!',
    'period 6 · 36 cells',
    'Oscillator',
  ], // (LifeWiki smallp6pipsquirter.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-37p10-1',
    'square',
    ['B3/S23'],
    '37P10.1',
    '2.2A5.2A$2.A.A3.A.A$3.A5.A$A5.A5.A$5A3.5A$5.A.A$2.2A5.2A$2.A7.A$3.A5.A$2.2A5.2A!',
    'period 10 · 37 cells',
    'Oscillator',
  ], // (LifeWiki 37p10.1.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-37p7-1',
    'square',
    ['B3/S23'],
    '37P7.1',
    '4.2A$2A3.A$.A3.A.A$.A.2A.A.A.2A$2.A.A.A.2A.A$4.A$2.A5.3A$A9.A$A3.4A.A$.A5.2A!',
    'period 7 · 37 cells',
    'Oscillator',
  ], // (LifeWiki 37p7.1.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-37p10-2',
    'square',
    ['B3/S23'],
    '37p10.2',
    '2.2A$3.A$2.A$2.2A5.2A$4.A3.A.A$4A5.A$A5.A5.A$3.2A3.5A$2.A2.A.A$2.2A5.2A$10.A$9.A$9.2A!',
    'period 10 · 37 cells',
    'Oscillator',
  ], // (LifeWiki 37p10.2.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-bakersdozen2',
    'square',
    ['B3/S23'],
    'bakersdozen2',
    '.3A$5.A$A4.A$4.A$.2A$.A$.A$.A2$4.2A3.2A$2A2.A.A3.A$2A3.A$5.A$9.A$9.A$9.A$8.2A$6.A$5.A4.A$5.A$7.3A!',
    'period 12 · 37 cells',
    'Oscillator',
  ], // (LifeWiki bakersdozen2.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-p11thumb',
    'square',
    ['B3/S23'],
    'p11thumb',
    'A$3A$3.A3.A$2.A5.A$2.A6.A$7.A.A2.A$4.3A2.A.A.A$7.A.A2.A$4.4A.A$3.A4.A$4.4A2$4.2A$4.2A!',
    'period 11 · 37 cells',
    'Oscillator',
  ], // (LifeWiki p11thumb.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-p16biblockhassler',
    'square',
    ['B3/S23'],
    'p16biblockhassler',
    '.2A$.2A2$.A$A.A$A2.A$.A2.A2$.A2.A$.2A3.2A.2A$6.2A.2A3$4.2A$4.3A$4.2A.A$6.A.A$5.A2.A$6.2A!',
    'period 16 · 37 cells',
    'Oscillator',
  ], // (LifeWiki p16biblockhassler.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-38p11-1',
    'square',
    ['B3/S23'],
    '38P11.1',
    '2.2A.2A$3.A.A.A$3.A4.A$2A.A5.A$2A.A6.A$3.A.A5.A$3.A.2A3.2A$4.A$5.7A$11.A$7.2A$7.2A!',
    'period 11 · 38 cells',
    'Oscillator',
  ], // (LifeWiki 38p11.1.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-38p24',
    'square',
    ['B3/S23'],
    '38P24',
    '7.2A$7.2A3$8.A$7.3A$6.A2.A$2A5.2A$2A2$13.2A$5.2A5.A.2A2.2A$6.A5.A.A3.2A$7.2A4.A$8.A4$11.2A$11.2A!',
    'period 24 · 38 cells',
    'Oscillator',
  ], // (LifeWiki 38p24.rle: classified by a simulation, not yet played in the app)
  [
    'b3s23-38p7-2',
    'square',
    ['B3/S23'],
    '38P7.2',
    '4.A3.A$A2.A.A.A.A2.A$A.A2.A.A2.A.A$.A2.2A.2A2.A$5.A.A$2.2A5.2A$2.A7.A$4.A3.A2$.A2.A3.A2.A$2.2A5.2A!',
    'period 7 · 38 cells',
    'Oscillator',
  ], // (LifeWiki 38p7.2.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-38p7-3',
    'square',
    ['B3/S23'],
    '38P7.3',
    '4.A$A2.A.A$A.A2.A2.A$.A2.2A.A.A2.A$5.A.A2.A.A$2.2A3.2A2.A$2.A4.A$4.A4.2A$10.A$.A2.A3.A$2.2A$8.A2.A$9.2A!',
    'period 7 · 38 cells',
    'Oscillator',
  ], // (LifeWiki 38p7.3.rle: classified by a simulation, not yet played in the app)
  [
    'b3s23-bosswithgriddles',
    'square',
    ['B3/S23'],
    'bosswithgriddles',
    '5.A$4.A.A$4.A.A$3.2A.2A$2.A5.A$.A.A.A.A$3.A3.A.2A$2A.A3.A$3.A.A.A.A$2.A5.A$3.2A.2A$4.A.A$4.A.A$5.A!',
    'period 4 · 38 cells',
    'Oscillator',
  ], // (LifeWiki bosswithgriddles.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-meatball',
    'square',
    ['B3/S23'],
    'meatball',
    '8.A$3.2A4.2A$.3A.2A2.2A$A8.A$.A.2A$.A.A3.A.A$6.2A.A$.A8.A$2A2.2A.3A$2A4.2A$2.A!',
    'period 7 · 38 cells',
    'Oscillator',
  ], // (LifeWiki meatball.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-p68centuryhassler',
    'square',
    ['B3/S23'],
    'p68centuryhassler',
    '12.2A$12.2A2$10.4A$10.A2.A4$.A$.3A12.A$4.A12.A$3.2A9.A2.A$14.3A4$2.2A$.A.A$.A$2A$19.2A$19.A$20.3A$22.A!',
    'period 68 · 38 cells',
    'Oscillator',
  ], // (LifeWiki p68centuryhassler.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-p6lumpsofmuckhassler',
    'square',
    ['B3/S23'],
    'p6lumpsofmuckhassler',
    '17.A2.A$17.A$16.A4.A$15.A.A2.2A$13.2A.A3$9.2A2.A2.A$5.2A3.2A3.2A$5.A2.A2.2A3$5.A.2A$2A2.A.A$A4.A$4.A$.A2.A!',
    'period 6 · 38 cells',
    'Oscillator',
  ], // (LifeWiki p6lumpsofmuckhassler.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-thumb2',
    'square',
    ['B3/S23'],
    'thumb2',
    '5.A$.2A3.A$.A5.A$2.3A.A.2A$7.2A.A$6A4.A$A4.5A$3.A$2.A.4A$2.A.A2.A$3.A!',
    'period 4 · 38 cells',
    'Oscillator',
  ], // (LifeWiki thumb2.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-roteightor',
    'square',
    ['B3/S23'],
    'Roteightor',
    '.A$.3A8.2A$4.A7.A$3.2A5.A.A$10.2A2$6.2A$5.2A.A$6.3A$2.2A3.3A$.A.A5.2A$.A7.A$2A8.3A$12.A!',
    'period 8 · 39 cells',
    'Oscillator',
  ], // (LifeWiki roteightor.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-fumaroleonrobsp16',
    'square',
    ['B3/S23'],
    'fumaroleonrobsp16',
    '2A$A2.2A4.3A$.2A.A$5.A6.2A.2A$5.A5.A.A.2A$.2A.A5.A$A2.2A5.A4.A$2A8.A4.A$10.2A2.A$10.2A!',
    'period 80 · 39 cells',
    'Oscillator',
  ], // (LifeWiki fumaroleonrobsp16.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-overweightemulator',
    'square',
    ['B3/S23'],
    'overweightemulator',
    '7.3A2$2.2A.A5.A.2A$2.A11.A$3.2A7.2A$3A2.7A2.3A$A2.A9.A2.A$.2A11.2A$7.3A!',
    'period 4 · 39 cells',
    'Oscillator',
  ], // (LifeWiki overweightemulator.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-achim-s-p4',
    'square',
    ['B3/S23'],
    "Achim's p4",
    '2.2A3.2A$.A2.A.A2.A$.A.2A.2A.A$2A7.2A$2.A.A.A.A$2A7.2A$.A.2A.2A.A$.A2.A.A2.A$2.2A3.2A!',
    'period 4 · 40 cells',
    'Oscillator',
  ], // (LifeWiki achimsp4.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-beacon-on-38p11-1',
    'square',
    ['B3/S23'],
    'Beacon on 38P11.1',
    '.2A$.A$4.A$3.2A$A$7A$7.A$2A3.2A.A$A5.A.A$.A6.A.2A$2.A5.A.2A$3.A4.A$4.A.A.A$5.2A.2A!',
    'period 22 · 40 cells',
    'Oscillator',
  ], // (LifeWiki beaconon38p11.1.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-diamond-ring',
    'square',
    ['B3/S23'],
    'Diamond ring',
    '6.A$5.A.A$4.A.A.A$4.A3.A$2.2A2.A2.2A$.A4.A4.A$A.A.2A.2A.A.A$.A4.A4.A$2.2A2.A2.2A$4.A3.A$4.A.A.A$5.A.A$6.A!',
    'period 3 · 40 cells',
    'Oscillator',
  ], // (LifeWiki diamondring.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-en-retard',
    'square',
    ['B3/S23'],
    'En retard',
    '5.A$4.A.A$2A.A.A.A.2A$.A.A3.A.A$A2.A.A.A2.A$.2A5.2A$3.2A.2A$3.A.A.A$4.A.A$2.A.A.A.A$2.2A3.2A!',
    'period 3 · 40 cells',
    'Oscillator',
  ], // (LifeWiki enretard.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-protein',
    'square',
    ['B3/S23'],
    'Protein',
    '4.2A$4.A$6.A$2.4A.A.2A$.A5.A.A2.A$.A2.2A.A.A.2A$2A.A5.A$3.A2.2A.A$3.A4.A$4.4A2$4.2A$4.2A!',
    'period 3 · 40 cells',
    'Oscillator',
  ], // (LifeWiki protein.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-snacker',
    'square',
    ['B3/S23'],
    'Snacker',
    '2A16.2A$.A16.A$.A.A12.A.A$2.2A12.2A$7.A4.A$5.2A.4A.2A$7.A4.A$2.2A12.2A$.A.A12.A.A$.A16.A$2A16.2A!',
    'period 9 · 40 cells',
    'Oscillator',
  ], // (LifeWiki snacker.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-t-nosed-p6',
    'square',
    ['B3/S23'],
    'T-nosed p6',
    '4.2A3.2A$4.A.A.A.A$5.A3.A2$A3.2A3.2A3.A$A.A.2A3.2A.A.A$A3.2A3.2A3.A2$5.A3.A$4.A.A.A.A$4.2A3.2A!',
    'period 6 · 40 cells',
    'Oscillator',
  ], // (LifeWiki tnosedp6.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-buddleia',
    'square',
    ['B3/S23'],
    'buddleia',
    '13.A4.A$5.2A4.2A.4A.2A$4.2A7.A4.A$4.A2.A$2.2A.2A$.2A.A$.A2.A$3.A4$.A$.A$A.A$.A$.A$.A$.A$A.A$.A$.A!',
    'period 15 · 40 cells',
    'Oscillator',
  ], // (LifeWiki buddleia.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-butter',
    'square',
    ['B3/S23'],
    'butter',
    '8.2A$8.3A$8.2A.A$10.A.A$4.2A3.A2.A$3.A6.2A$4.A2.A$4.A.A.A$2A3.A2.A$3A3.2A$2A.A$2.A.A$.A2.A$2.2A!',
    'period 4 · 40 cells',
    'Oscillator',
  ], // (LifeWiki butter.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-catereron28p7-3',
    'square',
    ['B3/S23'],
    'catereron28p7.3',
    'A.A$2A.A$3.A2.2A$2A.A.A.A2.2A$A2.A2.A5.A$2.A6.A$4.A4.A3.A$2.3A4.A3.4A$11.A$6.2A$6.A.A$8.A$8.2A!',
    'period 21 · 40 cells',
    'Oscillator',
  ], // (LifeWiki catereron28p7.3.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-hustleroriginal',
    'square',
    ['B3/S23'],
    'hustleroriginal',
    '6.A$5.A.A$6.A2$4.5A$2A2.A4.A.2A$.A3.A3.A.A.A$.A.A.A3.A3.A$2.2A.A4.A2.2A$6.5A2$8.A$7.A.A$8.A!',
    'period 3 · 40 cells',
    'Oscillator',
  ], // (LifeWiki hustleroriginal.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-moldonp28p7-1',
    'square',
    ['B3/S23'],
    'moldonp28p7.1',
    '10.A$9.A.2A$2.2A9.A$2.A6.A2.A.A$7.A3.A2.A$6A.A4.2A$A$.2A.2A3.2A$2.A.A4.A.A$2.A.A6.A$3.A7.2A!',
    'period 8 · 40 cells',
    'Oscillator',
  ], // (LifeWiki moldonp28p7.1.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-octagon4',
    'square',
    ['B3/S23'],
    'octagon4',
    '7.2A$7.2A2$6.4A$5.A4.A$4.A6.A$3.A8.A$2A.A8.A.2A$2A.A8.A.2A$3.A8.A$4.A6.A$5.A4.A$6.4A2$7.2A$7.2A!',
    'period 4 · 40 cells',
    'Oscillator',
  ], // (LifeWiki octagon4.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-p10duopletsparker',
    'square',
    ['B3/S23'],
    'p10duopletsparker',
    '2.2A$2.A$3.4A.A$5.2A2.A$.4A$A4.2A$.3A2.A.A.A$3.2A3.A.3A$7.2A4.A$8.A.3A$8.A.A$9.A!',
    'period 10 · 40 cells',
    'Oscillator',
  ], // (LifeWiki p10duopletsparker.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-p2cornerdotsparker',
    'square',
    ['B3/S23'],
    'p2cornerdotsparker',
    '10.2A$7.2A2.A$6.A.A.A$6.A3.2A$4.A.2A2.A$7.2A.A$2.3A2.A.A$.A2.3A$.2A2.A2.A$6.A$A.4A$2A.A!',
    'period 2 · 40 cells',
    'Oscillator',
  ], // (LifeWiki p2cornerdotsparker.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-pyrotechnecium',
    'square',
    ['B3/S23'],
    'pyrotechnecium',
    '7.A$5.5A$4.A5.A$.A2.A.A.2A.A$A.A.A.A4.A2.A$.A2.A4.A.A.A.A$4.A.2A.A.A2.A$5.A5.A$6.5A$8.A!',
    'period 8 · 40 cells',
    'Oscillator',
  ], // (LifeWiki pyrotechnecium.cells: classified by a simulation, not yet played in the app)
  ['b3s23-block', 'square', ['B3/S23'], 'Block', '2A$2A!', 'still · 4 cells', 'Still_life'], // (LifeWiki block.cells: classified by a simulation, not yet played in the app)
  ['b3s23-tub', 'square', ['B3/S23'], 'Tub', '.A$A.A$.A!', 'still · 4 cells', 'Still_life'], // (LifeWiki tub.cells: classified by a simulation, not yet played in the app)
  ['b3s23-boat', 'square', ['B3/S23'], 'Boat', '2A$A.A$.A!', 'still · 5 cells', 'Still_life'], // (LifeWiki boat.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-aircraft-carrier',
    'square',
    ['B3/S23'],
    'Aircraft carrier',
    '2A$A2.A$2.2A!',
    'still · 6 cells',
    'Still_life',
  ], // (LifeWiki aircraftcarrier.cells: classified by a simulation, not yet played in the app)
  ['b3s23-barge', 'square', ['B3/S23'], 'Barge', '.A$A.A$.A.A$2.A!', 'still · 6 cells', 'Still_life'], // (LifeWiki barge.cells: classified by a simulation, not yet played in the app)
  ['b3s23-beehive', 'square', ['B3/S23'], 'Beehive', '.2A$A2.A$.2A!', 'still · 6 cells', 'Still_life'], // (LifeWiki beehive.cells: classified by a simulation, not yet played in the app)
  ['b3s23-ship', 'square', ['B3/S23'], 'Ship', '2A$A.A$.2A!', 'still · 6 cells', 'Still_life'], // (LifeWiki ship.cells: classified by a simulation, not yet played in the app)
  ['b3s23-snake', 'square', ['B3/S23'], 'Snake', '2A.A$A.2A!', 'still · 6 cells', 'Still_life'], // (LifeWiki snake.cells: classified by a simulation, not yet played in the app)
  ['b3s23-eater-1', 'square', ['B3/S23'], 'Eater 1', '2A$A.A$2.A$2.2A!', 'still · 7 cells', 'Still_life'], // (LifeWiki eater1.cells: classified by a simulation, not yet played in the app)
  ['b3s23-loaf', 'square', ['B3/S23'], 'Loaf', '.2A$A2.A$.A.A$2.A!', 'still · 7 cells', 'Still_life'], // (LifeWiki loaf.cells: classified by a simulation, not yet played in the app)
  ['b3s23-long-boat', 'square', ['B3/S23'], 'Long boat', '.A$A.A$.A.A$2.2A!', 'still · 7 cells', 'Still_life'], // (LifeWiki longboat.cells: classified by a simulation, not yet played in the app)
  ['b3s23-long-snake', 'square', ['B3/S23'], 'Long snake', '2A$A.A.A$3.2A!', 'still · 7 cells', 'Still_life'], // (LifeWiki longsnake.cells: classified by a simulation, not yet played in the app)
  ['b3s23-bi-block', 'square', ['B3/S23'], 'Bi-block', '2A.2A$2A.2A!', 'still · 8 cells', 'Still_life'], // (LifeWiki biblock.cells: classified by a simulation, not yet played in the app)
  ['b3s23-canoe', 'square', ['B3/S23'], 'Canoe', '3.2A$4.A$3.A$A.A$2A!', 'still · 8 cells', 'Still_life'], // (LifeWiki canoe.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-hook-with-tail',
    'square',
    ['B3/S23'],
    'Hook with tail',
    '2A$.A$.A.2A$2.A.A!',
    'still · 8 cells',
    'Still_life',
  ], // (LifeWiki hookwithtail.cells: classified by a simulation, not yet played in the app)
  ['b3s23-long-barge', 'square', ['B3/S23'], 'Long barge', '.A$A.A$.A.A$2.A.A$3.A!', 'still · 8 cells', 'Still_life'], // (LifeWiki longbarge.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-long-long-snake',
    'square',
    ['B3/S23'],
    'Long long snake',
    '2A$A.A$3.A.A$4.2A!',
    'still · 8 cells',
    'Still_life',
  ], // (LifeWiki longlongsnake.cells: classified by a simulation, not yet played in the app)
  ['b3s23-long-ship', 'square', ['B3/S23'], 'Long ship', '2A$A.A$.A.A$2.2A!', 'still · 8 cells', 'Still_life'], // (LifeWiki longship.cells: classified by a simulation, not yet played in the app)
  ['b3s23-mango', 'square', ['B3/S23'], 'Mango', '.2A$A2.A$.A2.A$2.2A!', 'still · 8 cells', 'Still_life'], // (LifeWiki mango.cells: classified by a simulation, not yet played in the app)
  ['b3s23-pond', 'square', ['B3/S23'], 'Pond', '.2A$A2.A$A2.A$.2A!', 'still · 8 cells', 'Still_life'], // (LifeWiki pond.cells: classified by a simulation, not yet played in the app)
  ['b3s23-shillelagh', 'square', ['B3/S23'], 'Shillelagh', '2A$A2.2A$.2A.A!', 'still · 8 cells', 'Still_life'], // (LifeWiki shillelagh.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-tub-with-tail',
    'square',
    ['B3/S23'],
    'Tub with tail',
    '.A$A.A$.A.A$3.A$3.2A!',
    'still · 8 cells',
    'Still_life',
  ], // (LifeWiki tubwithtail.cells: classified by a simulation, not yet played in the app)
  ['b3s23-block-on-boat', 'square', ['B3/S23'], 'Block on boat', '2A.2A$2A.A.A$4.A!', 'still · 9 cells', 'Still_life'], // (LifeWiki blockonboat.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-cis-boat-with-tail',
    'square',
    ['B3/S23'],
    'Cis-boat with tail',
    '3.2A$3.A$2A.A$A.A$.A!',
    'still · 9 cells',
    'Still_life',
  ], // (LifeWiki cisboatwithtail.cells: classified by a simulation, not yet played in the app)
  ['b3s23-hat', 'square', ['B3/S23'], 'Hat', '2.A$.A.A$.A.A$2A.2A!', 'still · 9 cells', 'Still_life'], // (LifeWiki hat.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-integral-sign',
    'square',
    ['B3/S23'],
    'Integral sign',
    '3.2A$2.A.A$2.A$A.A$2A!',
    'still · 9 cells',
    'Still_life',
  ], // (LifeWiki integralsign.cells: classified by a simulation, not yet played in the app)
  ['b3s23-long-canoe', 'square', ['B3/S23'], 'Long canoe', '4.2A$5.A$4.A$3.A$A.A$2A!', 'still · 9 cells', 'Still_life'], // (LifeWiki longcanoe.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-long-hook-with-tail',
    'square',
    ['B3/S23'],
    'Long hook with tail',
    '2A$.A2.2A$.A.A.A$2.A!',
    'still · 9 cells',
    'Still_life',
  ], // (LifeWiki longhookwithtail.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-long-long-boat',
    'square',
    ['B3/S23'],
    'Long long boat',
    '.A$A.A$.A.A$2.A.A$3.2A!',
    'still · 9 cells',
    'Still_life',
  ], // (LifeWiki longlongboat.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-long-shillelagh',
    'square',
    ['B3/S23'],
    'Long shillelagh',
    '2A2.2A$A2.A.A$.2A!',
    'still · 9 cells',
    'Still_life',
  ], // (LifeWiki longshillelagh.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-trans-boat-with-tail',
    'square',
    ['B3/S23'],
    'Trans-boat with tail',
    '2A$A.A$.A.A$3.A$3.2A!',
    'still · 9 cells',
    'Still_life',
  ], // (LifeWiki transboatwithtail.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-tub-with-long-tail',
    'square',
    ['B3/S23'],
    'Tub with long tail',
    '.A$A.A$.A.A$3.A$2.A$2.2A!',
    'still · 9 cells',
    'Still_life',
  ], // (LifeWiki tubwithlongtail.cells: classified by a simulation, not yet played in the app)
  ['b3s23-long3snake', 'square', ['B3/S23'], 'long3snake', '2A$A.A$3.A$4.A.A$5.2A!', 'still · 9 cells', 'Still_life'], // (LifeWiki long3snake.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-beehive-with-tail',
    'square',
    ['B3/S23'],
    'Beehive with tail',
    '.2A$A2.A$.2A.A$4.A$4.2A!',
    'still · 10 cells',
    'Still_life',
  ], // (LifeWiki beehivewithtail.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-block-on-table',
    'square',
    ['B3/S23'],
    'Block on table',
    '2.2A$2.2A2$4A$A2.A!',
    'still · 10 cells',
    'Still_life',
  ], // (LifeWiki blockontable.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-boat-with-long-tail',
    'square',
    ['B3/S23'],
    'Boat with long tail',
    '2A$A.A$.A2.2A$2.2A.A!',
    'still · 10 cells',
    'Still_life',
  ], // (LifeWiki boatwithlongtail.cells: classified by a simulation, not yet played in the app)
  ['b3s23-boat-tie', 'square', ['B3/S23'], 'Boat-tie', '.A$A.A$.2A$3.2A$3.A.A$4.A!', 'still · 10 cells', 'Still_life'], // (LifeWiki boattie.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-carrier-siamese-carrier',
    'square',
    ['B3/S23'],
    'Carrier siamese carrier',
    '2A$A2.2A$2.2A2.A$5.2A!',
    'still · 10 cells',
    'Still_life',
  ], // (LifeWiki carriersiamesecarrier.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-cis-barge-with-tail',
    'square',
    ['B3/S23'],
    'Cis-barge with tail',
    '3.A$2.A.A$.A.A.A$.A2.A$2A!',
    'still · 10 cells',
    'Still_life',
  ], // (LifeWiki cisbargewithtail.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-cis-hook-with-tail',
    'square',
    ['B3/S23'],
    'Cis-hook with tail',
    '3.2A$2.A.A$.A$A$.3A$3.A!',
    'still · 10 cells',
    'Still_life',
  ], // (LifeWiki cishookwithtail.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-cis-shillelagh',
    'square',
    ['B3/S23'],
    'Cis-shillelagh',
    '4.2A$5.A$2A2.A$A2.A$.2A!',
    'still · 10 cells',
    'Still_life',
  ], // (LifeWiki cisshillelagh.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-claw-with-tail',
    'square',
    ['B3/S23'],
    'Claw with tail',
    '2A$.A$.A.2A$2.A2.A$4.2A!',
    'still · 10 cells',
    'Still_life',
  ], // (LifeWiki clawwithtail.cells: classified by a simulation, not yet played in the app)
  ['b3s23-conduit-1', 'square', ['B3/S23'], 'Conduit 1', 'A.2A$2A.A2$9.2A$9.2A!', 'still · 10 cells', 'Still_life'], // (LifeWiki conduit1.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-integral-with-hook',
    'square',
    ['B3/S23'],
    'Integral with hook',
    '2A$A.A$2.A$2.A.2A$3.A.A!',
    'still · 10 cells',
    'Still_life',
  ], // (LifeWiki integralwithhook.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-integral-with-tub',
    'square',
    ['B3/S23'],
    'Integral with tub',
    '2A$A.A$2.A$2.A.A$3.A.A$4.A!',
    'still · 10 cells',
    'Still_life',
  ], // (LifeWiki integralwithtub.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-long-integral',
    'square',
    ['B3/S23'],
    'Long integral',
    '2.2A$.A.A$.A$2.A$A.A$2A!',
    'still · 10 cells',
    'Still_life',
  ], // (LifeWiki longintegral.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-long-long-barge',
    'square',
    ['B3/S23'],
    'Long long barge',
    '.A$A.A$.A.A$2.A.A$3.A.A$4.A!',
    'still · 10 cells',
    'Still_life',
  ], // (LifeWiki longlongbarge.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-long-long-canoe',
    'square',
    ['B3/S23'],
    'Long long canoe',
    '5.2A$6.A$5.A$4.A$3.A$A.A$2A!',
    'still · 10 cells',
    'Still_life',
  ], // (LifeWiki longlongcanoe.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-long-long-hook-with-tail',
    'square',
    ['B3/S23'],
    'Long long hook with tail',
    '2A3.2A$.A2.A.A$.A.A$2.A!',
    'still · 10 cells',
    'Still_life',
  ], // (LifeWiki longlonghookwithtail.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-long-long-shillelagh',
    'square',
    ['B3/S23'],
    'Long long shillelagh',
    '5.2A$2A2.A.A$A2.A$.2A!',
    'still · 10 cells',
    'Still_life',
  ], // (LifeWiki longlongshillelagh.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-long-long-ship',
    'square',
    ['B3/S23'],
    'Long long ship',
    '2A$A.A$.A.A$2.A.A$3.2A!',
    'still · 10 cells',
    'Still_life',
  ], // (LifeWiki longlongship.cells: classified by a simulation, not yet played in the app)
  ['b3s23-loop', 'square', ['B3/S23'], 'Loop', '.2A$A2.A$.A.A$2A.2A!', 'still · 10 cells', 'Still_life'], // (LifeWiki loop.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-snake-siamese-snake',
    'square',
    ['B3/S23'],
    'Snake siamese snake',
    '2A.2A.A$A.2A.2A!',
    'still · 10 cells',
    'Still_life',
  ], // (LifeWiki snakesiamesesnake.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-trans-barge-with-tail',
    'square',
    ['B3/S23'],
    'Trans-barge with tail',
    '2A$.A$.A.A$2.A.A$3.A.A$4.A!',
    'still · 10 cells',
    'Still_life',
  ], // (LifeWiki transbargewithtail.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-tub-with-long-long-tail',
    'square',
    ['B3/S23'],
    'Tub with long long tail',
    '.A$A.A$.A.A$3.A$2.A$.A$.2A!',
    'still · 10 cells',
    'Still_life',
  ], // (LifeWiki tubwithlonglongtail.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-bargesiameseloaf',
    'square',
    ['B3/S23'],
    'bargesiameseloaf',
    '2.2A$.A2.A$A.A.A$.A.A$2.A!',
    'still · 10 cells',
    'Still_life',
  ], // (LifeWiki bargesiameseloaf.cells: classified by a simulation, not yet played in the app)
  ['b3s23-biboat', 'square', ['B3/S23'], 'biboat', '.A3.A$A.A.A.A$.2A.2A!', 'still · 10 cells', 'Still_life'], // (LifeWiki biboat.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-brokensnake',
    'square',
    ['B3/S23'],
    'brokensnake',
    '.2A$2.A$.A$.2A$2.A$A$2A!',
    'still · 10 cells',
    'Still_life',
  ], // (LifeWiki brokensnake.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-fusewithtwotails',
    'square',
    ['B3/S23'],
    'fusewithtwotails',
    '2A$.A$.A.A$2.A.A$4.A$4.2A!',
    'still · 10 cells',
    'Still_life',
  ], // (LifeWiki fusewithtwotails.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-long4snake',
    'square',
    ['B3/S23'],
    'long4snake',
    '2A$A.A$3.A$4.A$5.A.A$6.2A!',
    'still · 10 cells',
    'Still_life',
  ], // (LifeWiki long4snake.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-boat-on-aircraft',
    'square',
    ['B3/S23'],
    'Boat on aircraft',
    '.A$A.A$.2A$3.2A$3.A$5.A$4.2A!',
    'still · 11 cells',
    'Still_life',
  ], // (LifeWiki boatonaircraft.rle: classified by a simulation, not yet played in the app)
  [
    'b3s23-boat-ship-tie',
    'square',
    ['B3/S23'],
    'Boat-ship-tie',
    '2A$A.A$.2A$3.2A$3.A.A$4.A!',
    'still · 11 cells',
    'Still_life',
  ], // (LifeWiki boatshiptie.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-cis-boat-and-table',
    'square',
    ['B3/S23'],
    'Cis-boat and table',
    '.A$A.A$2A2$4A$A2.A!',
    'still · 11 cells',
    'Still_life',
  ], // (LifeWiki cisboatandtable.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-cis-loaf-with-tail',
    'square',
    ['B3/S23'],
    'Cis-loaf with tail',
    '3.2A$2.A2.A$.A.A.A$.A2.A$2A!',
    'still · 11 cells',
    'Still_life',
  ], // (LifeWiki cisloafwithtail.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-eleven-loop',
    'square',
    ['B3/S23'],
    'Eleven loop',
    '.A$A.A$A2.A$.A.A$2A.2A!',
    'still · 11 cells',
    'Still_life',
  ], // (LifeWiki elevenloop.cells: classified by a simulation, not yet played in the app)
  ['b3s23-elevener', 'square', ['B3/S23'], 'Elevener', '4.2A$3.A.A$3.A$.3A$A$2A!', 'still · 11 cells', 'Still_life'], // (LifeWiki elevener.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-loaf-siamese-loaf',
    'square',
    ['B3/S23'],
    'Loaf siamese loaf',
    '2.2A$.A2.A$A.A.A$A2.A$.2A!',
    'still · 11 cells',
    'Still_life',
  ], // (LifeWiki loafsiameseloaf.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-trans-boat-and-table',
    'square',
    ['B3/S23'],
    'Trans-boat and table',
    '.A$A.A.2A$.2A.A$4.A$4.2A!',
    'still · 11 cells',
    'Still_life',
  ], // (LifeWiki transboatandtable.rle: classified by a simulation, not yet played in the app)
  [
    'b3s23-trans-boat-with-nine',
    'square',
    ['B3/S23'],
    'Trans-boat with nine',
    '2A$A.A$.A$2.3A$5.A$4.2A!',
    'still · 11 cells',
    'Still_life',
  ], // (LifeWiki transboatwithnine.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-trans-loaf-with-tail',
    'square',
    ['B3/S23'],
    'Trans-loaf with tail',
    '2A$.A$.A.2A$2.A2.A$3.A.A$4.A!',
    'still · 11 cells',
    'Still_life',
  ], // (LifeWiki transloafwithtail.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-amphisbaena',
    'square',
    ['B3/S23'],
    'amphisbaena',
    'A.A$2A.A$3.A$3.A.2A$4.A.A!',
    'still · 11 cells',
    'Still_life',
  ], // (LifeWiki amphisbaena.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-bargewithlongtail',
    'square',
    ['B3/S23'],
    'bargewithlongtail',
    '.A$A.A$.A.A$2.A2.2A$3.2A.A!',
    'still · 11 cells',
    'Still_life',
  ], // (LifeWiki bargewithlongtail.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-boatonsnake',
    'square',
    ['B3/S23'],
    'boatonsnake',
    '.A$A.A$.2A$3.2A.A$3.A.2A!',
    'still · 11 cells',
    'Still_life',
  ], // (LifeWiki boatonsnake.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-boatwithhookedtail',
    'square',
    ['B3/S23'],
    'boatwithhookedtail',
    '2A.2A$.A.A.A$.A2.A$2.2A!',
    'still · 11 cells',
    'Still_life',
  ], // (LifeWiki boatwithhookedtail.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-boatwithverylongtail',
    'square',
    ['B3/S23'],
    'boatwithverylongtail',
    '2A$A.A2.2A$.A2.A.A$2.2A!',
    'still · 11 cells',
    'Still_life',
  ], // (LifeWiki boatwithverylongtail.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-carriersiameseeaterhead',
    'square',
    ['B3/S23'],
    'carriersiameseeaterhead',
    '5.2A$2.2A2.A$.A.2A$.A$2A!',
    'still · 11 cells',
    'Still_life',
  ], // (LifeWiki carriersiameseeaterhead.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-carriersiameseeatertail',
    'square',
    ['B3/S23'],
    'carriersiameseeatertail',
    '2.2A$.A.A$.A$2A$A$2.A$.2A!',
    'still · 11 cells',
    'Still_life',
  ], // (LifeWiki carriersiameseeatertail.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-carriersiameselongsnake',
    'square',
    ['B3/S23'],
    'carriersiameselongsnake',
    '2.2A$3.A$.A$.2A$2.A$.A$A$2A!',
    'still · 11 cells',
    'Still_life',
  ], // (LifeWiki carriersiameselongsnake.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-carrierwithfeather',
    'square',
    ['B3/S23'],
    'carrierwithfeather',
    '2A2.A$A2.A.A$2.2A2.A$5.2A!',
    'still · 11 cells',
    'Still_life',
  ], // (LifeWiki carrierwithfeather.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-cisboatwithnine',
    'square',
    ['B3/S23'],
    'cisboatwithnine',
    '4.A$3.A.A$2.A.2A$2.A$A.A$2A!',
    'still · 11 cells',
    'Still_life',
  ], // (LifeWiki cisboatwithnine.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-cislong3hookwithtail',
    'square',
    ['B3/S23'],
    'cislong3hookwithtail',
    '4.A$3.A.A$2.A2.A$.A3.2A$A$2A!',
    'still · 11 cells',
    'Still_life',
  ], // (LifeWiki cislong3hookwithtail.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-cislongboatwithtail',
    'square',
    ['B3/S23'],
    'cislongboatwithtail',
    '2A$.A2.2A$.A.A.A$2.A.A$3.A!',
    'still · 11 cells',
    'Still_life',
  ], // (LifeWiki cislongboatwithtail.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-cistubwithlong3tail',
    'square',
    ['B3/S23'],
    'cistubwithlong3tail',
    '2A$A4.A$.A2.A.A$2.A2.A$3.2A!',
    'still · 11 cells',
    'Still_life',
  ], // (LifeWiki cistubwithlong3tail.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-clawwithtubwithtail',
    'square',
    ['B3/S23'],
    'clawwithtubwithtail',
    '.A$A.A$.A.A$3.A$2.A$3.3A$5.A!',
    'still · 11 cells',
    'Still_life',
  ], // (LifeWiki clawwithtubwithtail.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-eaterheadsiamesesnake',
    'square',
    ['B3/S23'],
    'eaterheadsiamesesnake',
    '2.2A.2A$.A.2A.A$.A$2A!',
    'still · 11 cells',
    'Still_life',
  ], // (LifeWiki eaterheadsiamesesnake.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-eatertailsiamesesnake',
    'square',
    ['B3/S23'],
    'eatertailsiamesesnake',
    '2.2A$.A.A$.A$2A$A$.A$2A!',
    'still · 11 cells',
    'Still_life',
  ], // (LifeWiki eatertailsiamesesnake.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-eaterwithcape',
    'square',
    ['B3/S23'],
    'eaterwithcape',
    '2A2.2A$A2.A.A$.A.A$2.2A!',
    'still · 11 cells',
    'Still_life',
  ], // (LifeWiki eaterwithcape.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-fusewithtailandlongtail',
    'square',
    ['B3/S23'],
    'fusewithtailandlongtail',
    'A.2A$2A2.A$3.A$4.3A$6.A!',
    'still · 11 cells',
    'Still_life',
  ], // (LifeWiki fusewithtailandlongtail.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-hooklinetub',
    'square',
    ['B3/S23'],
    'hooklinetub',
    'A.A$2A.A$3.A$3.A.A$4.A.A$5.A!',
    'still · 11 cells',
    'Still_life',
  ], // (LifeWiki hooklinetub.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-hungryhat',
    'square',
    ['B3/S23'],
    'hungryhat',
    '4.2A$2A.A.A$.A.A$.A.A$2.A!',
    'still · 11 cells',
    'Still_life',
  ], // (LifeWiki hungryhat.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-integralwithlonghook',
    'square',
    ['B3/S23'],
    'integralwithlonghook',
    '2A$A.A$2.A2.2A$2.A.A.A$3.A!',
    'still · 11 cells',
    'Still_life',
  ], // (LifeWiki integralwithlonghook.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-integralwithtwotubs',
    'square',
    ['B3/S23'],
    'integralwithtwotubs',
    '5.A$4.A.A$5.A$2.3A$.A$A.A$.A!',
    'still · 11 cells',
    'Still_life',
  ], // (LifeWiki integralwithtwotubs.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-long3boat',
    'square',
    ['B3/S23'],
    'long3boat',
    '4.A$3.A.A$2.A.A$.A.A$A.A$2A!',
    'still · 11 cells',
    'Still_life',
  ], // (LifeWiki long3boat.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-long3canoe',
    'square',
    ['B3/S23'],
    'long3canoe',
    '6.2A$5.A.A$4.A$3.A$2.A$.A$A$2A!',
    'still · 11 cells',
    'Still_life',
  ], // (LifeWiki long3canoe.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-long3hookwithtail',
    'square',
    ['B3/S23'],
    'long3hookwithtail',
    '.A$.3A$4.A$3.A$2.A$.A$A$2A!',
    'still · 11 cells',
    'Still_life',
  ], // (LifeWiki long3hookwithtail.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-long3shillelagh',
    'square',
    ['B3/S23'],
    'long3shillelagh',
    '3.2A$4.A$3.A$2.A$.A$A$A.A$.2A!',
    'still · 11 cells',
    'Still_life',
  ], // (LifeWiki long3shillelagh.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-long5snake',
    'square',
    ['B3/S23'],
    'long5snake',
    '5.2A$6.A$5.A$4.A$3.A$2.A$.A$A$2A!',
    'still · 11 cells',
    'Still_life',
  ], // (LifeWiki long5snake.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-longcisshillelagh',
    'square',
    ['B3/S23'],
    'longcisshillelagh',
    '.2A$A.A$A$.A$2.A$3.A.A$4.2A!',
    'still · 11 cells',
    'Still_life',
  ], // (LifeWiki longcisshillelagh.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-longclawwithtail',
    'square',
    ['B3/S23'],
    'longclawwithtail',
    '2A$.A2.2A$.A.A2.A$2.A2.2A!',
    'still · 11 cells',
    'Still_life',
  ], // (LifeWiki longclawwithtail.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-longfusewithtwotails',
    'square',
    ['B3/S23'],
    'longfusewithtwotails',
    '2A$.A2.A$.A.A.A$2.A2.A$5.2A!',
    'still · 11 cells',
    'Still_life',
  ], // (LifeWiki longfusewithtwotails.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-longprodigal',
    'square',
    ['B3/S23'],
    'longprodigal',
    '.A$A.A$.A2.2A$2.2A2.A$5.2A!',
    'still · 11 cells',
    'Still_life',
  ], // (LifeWiki longprodigal.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-pythonsiamesesnake',
    'square',
    ['B3/S23'],
    'pythonsiamesesnake',
    '.2A$2.A$.A$.2A$2.A$.A$A$2A!',
    'still · 11 cells',
    'Still_life',
  ], // (LifeWiki pythonsiamesesnake.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-snakewithfeather',
    'square',
    ['B3/S23'],
    'snakewithfeather',
    '2A$A2.2A.A$.A.A.2A$2.A!',
    'still · 11 cells',
    'Still_life',
  ], // (LifeWiki snakewithfeather.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-translongboatwithtail',
    'square',
    ['B3/S23'],
    'translongboatwithtail',
    '4.2A$3.A.A$2.A.A$3.A$3A$A!',
    'still · 11 cells',
    'Still_life',
  ], // (LifeWiki translongboatwithtail.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-transtubwithlong3tail',
    'square',
    ['B3/S23'],
    'transtubwithlong3tail',
    '.A$A.A$.A.A$3.A$2.A$.A$A$2A!',
    'still · 11 cells',
    'Still_life',
  ], // (LifeWiki transtubwithlong3tail.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-verylongintegral',
    'square',
    ['B3/S23'],
    'verylongintegral',
    '2A2.2A$A2.A2.A$.2A2.2A!',
    'still · 11 cells',
    'Still_life',
  ], // (LifeWiki verylongintegral.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-beehive-and-table',
    'square',
    ['B3/S23'],
    'Beehive and table',
    '2.2A$.A2.A$2.2A2$4A$A2.A!',
    'still · 12 cells',
    'Still_life',
  ], // (LifeWiki beehiveandtable.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-beehive-at-beehive',
    'square',
    ['B3/S23'],
    'Beehive at beehive',
    '4.A$3.A.A$3.A.A$.2A.A$A2.A$.2A!',
    'still · 12 cells',
    'Still_life',
  ], // (LifeWiki beehiveatbeehive.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-beehive-bend-tail',
    'square',
    ['B3/S23'],
    'Beehive bend tail',
    '.2A$A2.A$.2A.A$4.A$.3A$.A!',
    'still · 12 cells',
    'Still_life',
  ], // (LifeWiki beehivebendtail.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-beehive-with-nine',
    'square',
    ['B3/S23'],
    'Beehive with nine',
    '.2A$A2.A$.2A.A$4.A$4.A.A$5.2A!',
    'still · 12 cells',
    'Still_life',
  ], // (LifeWiki beehivewithnine.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-block-and-cap',
    'square',
    ['B3/S23'],
    'Block and cap',
    '.2A$A2.A$4A2$2A$2A!',
    'still · 12 cells',
    'Still_life',
  ], // (LifeWiki blockandcap.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-block-and-two-tails',
    'square',
    ['B3/S23'],
    'Block and two tails',
    '2A.2A$2A.A$3.A$3A$A!',
    'still · 12 cells',
    'Still_life',
  ], // (LifeWiki blockandtwotails.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-cis-fuse-with-two-tails',
    'square',
    ['B3/S23'],
    'Cis-fuse with two tails',
    '3.A$.3A$A3.2A$.A2.A$2.A.A$3.A!',
    'still · 12 cells',
    'Still_life',
  ], // (LifeWiki cisfusewithtwotails.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-eater-5',
    'square',
    ['B3/S23'],
    'Eater 5',
    '7.2A$3.A3.2A$2.A.A$.A.A$.A$2A!',
    'still · 12 cells',
    'Still_life',
  ], // (LifeWiki eater5.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-honeycomb',
    'square',
    ['B3/S23'],
    'Honeycomb',
    '2.2A$.A2.A$A.2A.A$.A2.A$2.2A!',
    'still · 12 cells',
    'Still_life',
  ], // (LifeWiki honeycomb.cells: classified by a simulation, not yet played in the app)
  ['b3s23-ship-tie', 'square', ['B3/S23'], 'Ship-tie', '2A$A.A$.2A$3.2A$3.A.A$4.2A!', 'still · 12 cells', 'Still_life'], // (LifeWiki shiptie.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-snake-bridge-snake',
    'square',
    ['B3/S23'],
    'Snake bridge snake',
    '4.2A$4.A$5.A$4.2A$2A.A$A.2A!',
    'still · 12 cells',
    'Still_life',
  ], // (LifeWiki snakebridgesnake.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-snorkel-loop',
    'square',
    ['B3/S23'],
    'Snorkel loop',
    '2.2A$.A2.A$2.A.A$A.A.2A$2A!',
    'still · 12 cells',
    'Still_life',
  ], // (LifeWiki snorkelloop.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-asymmetricamphisbaena',
    'square',
    ['B3/S23'],
    'asymmetricamphisbaena',
    '2.2A$2.A$3.A$4.A$.3A$A$.A$2A!',
    'still · 12 cells',
    'Still_life',
  ], // (LifeWiki asymmetricamphisbaena.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-bargewithverylongtail',
    'square',
    ['B3/S23'],
    'bargewithverylongtail',
    '.A$A.A$.A.A2.2A$2.A2.A.A$3.2A!',
    'still · 12 cells',
    'Still_life',
  ], // (LifeWiki bargewithverylongtail.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-beehiveatclaw',
    'square',
    ['B3/S23'],
    'beehiveatclaw',
    '3.2A$2.A2.A$.A.2A$2.A$A.A$2A!',
    'still · 12 cells',
    'Still_life',
  ], // (LifeWiki beehiveatclaw.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-boatamphisbaena',
    'square',
    ['B3/S23'],
    'boatamphisbaena',
    '3.2A$3.A.A$4.A$.3A$A$.A$2A!',
    'still · 12 cells',
    'Still_life',
  ], // (LifeWiki boatamphisbaena.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-boatclawwithtail',
    'square',
    ['B3/S23'],
    'boatclawwithtail',
    '2A$A.A$.A.A$3.A$2.A$3.3A$5.A!',
    'still · 12 cells',
    'Still_life',
  ], // (LifeWiki boatclawwithtail.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-boatlinetub',
    'square',
    ['B3/S23'],
    'boatlinetub',
    '5.A$4.A.A$3.A.2A$3.A$.A.A$A.A$.A!',
    'still · 12 cells',
    'Still_life',
  ], // (LifeWiki boatlinetub.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-boatonlongsnake',
    'square',
    ['B3/S23'],
    'boatonlongsnake',
    '2A$A$.A$2.A$.2A$3.2A$3.A.A$4.A!',
    'still · 12 cells',
    'Still_life',
  ], // (LifeWiki boatonlongsnake.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-boattieeaterhead',
    'square',
    ['B3/S23'],
    'boattieeaterhead',
    '.A$A.A$.2A$3.2A$3.A.A$5.A$5.2A!',
    'still · 12 cells',
    'Still_life',
  ], // (LifeWiki boattieeaterhead.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-boattieeatertail',
    'square',
    ['B3/S23'],
    'boattieeatertail',
    '.2A$.A.A$3.A$3.2A$.2A$A.A$.A!',
    'still · 12 cells',
    'Still_life',
  ], // (LifeWiki boattieeatertail.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-boattielongboat',
    'square',
    ['B3/S23'],
    'boattielongboat',
    '5.A$4.A.A$4.2A$2.2A$.A.A$A.A$.A!',
    'still · 12 cells',
    'Still_life',
  ], // (LifeWiki boattielongboat.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-boatwithcistail',
    'square',
    ['B3/S23'],
    'boatwithcistail',
    '2A$A4.2A$.A2.A.A$2.A2.A$3.2A!',
    'still · 12 cells',
    'Still_life',
  ], // (LifeWiki boatwithcistail.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-boatwithlong3tail',
    'square',
    ['B3/S23'],
    'boatwithlong3tail',
    '2A$A.A$.A.A$3.A$2.A$.A$A$2A!',
    'still · 12 cells',
    'Still_life',
  ], // (LifeWiki boatwithlong3tail.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-brokenelevener',
    'square',
    ['B3/S23'],
    'brokenelevener',
    '2A$.A$A$.3A$3.A$3.A.A$4.2A!',
    'still · 12 cells',
    'Still_life',
  ], // (LifeWiki brokenelevener.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-bunwithfeather',
    'square',
    ['B3/S23'],
    'bunwithfeather',
    '3.A$A.A.A$2A.A.A$3.A.A$3.2A!',
    'still · 12 cells',
    'Still_life',
  ], // (LifeWiki bunwithfeather.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-canoesiamesesnake',
    'square',
    ['B3/S23'],
    'canoesiamesesnake',
    '2A.2A$A.2A.A$6.A$7.A$6.2A!',
    'still · 12 cells',
    'Still_life',
  ], // (LifeWiki canoesiamesesnake.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-carrierbridgecarrier',
    'square',
    ['B3/S23'],
    'carrierbridgecarrier',
    '2.2A$A2.A$2A2.2A$5.A$3.A$3.2A!',
    'still · 12 cells',
    'Still_life',
  ], // (LifeWiki carrierbridgecarrier.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-carrierbridgesnake',
    'square',
    ['B3/S23'],
    'carrierbridgesnake',
    '2.2A$2.A2.A$2A2.2A$A$.A$2A!',
    'still · 12 cells',
    'Still_life',
  ], // (LifeWiki carrierbridgesnake.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-carrierbridgetable',
    'square',
    ['B3/S23'],
    'carrierbridgetable',
    'A2.A$4A$4.2A$2.A2.A$2.2A!',
    'still · 12 cells',
    'Still_life',
  ], // (LifeWiki carrierbridgetable.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-carriersiamesecanoe',
    'square',
    ['B3/S23'],
    'carriersiamesecanoe',
    '2A$A$2.A$.2A$.A$2.A$3.A.A$4.2A!',
    'still · 12 cells',
    'Still_life',
  ], // (LifeWiki carriersiamesecanoe.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-carriersiamesehookwithtailhook',
    'square',
    ['B3/S23'],
    'carriersiamesehookwithtailhook',
    '2A$.A4.2A$.A.2A2.A$2.A.2A!',
    'still · 12 cells',
    'Still_life',
  ], // (LifeWiki carriersiamesehookwithtailhook.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-carriersiamesehookwithtailtail',
    'square',
    ['B3/S23'],
    'carriersiamesehookwithtailtail',
    '2A$.A$A4.2A$.3A2.A$3.2A!',
    'still · 12 cells',
    'Still_life',
  ], // (LifeWiki carriersiamesehookwithtailtail.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-carriersiameseshillelagh',
    'square',
    ['B3/S23'],
    'carriersiameseshillelagh',
    '2A$A$2.A$.2A$.A$2.A$A.A$2A!',
    'still · 12 cells',
    'Still_life',
  ], // (LifeWiki carriersiameseshillelagh.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-carriersiamesetubwithtail',
    'square',
    ['B3/S23'],
    'carriersiamesetubwithtail',
    '.A$A.A$.A4.2A$2.3A2.A$4.2A!',
    'still · 12 cells',
    'Still_life',
  ], // (LifeWiki carriersiamesetubwithtail.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-carriersiameseverylongsnake',
    'square',
    ['B3/S23'],
    'carriersiameseverylongsnake',
    '2A$A$2.A$.2A$.A$2.A$3.A$4.A$3.2A!',
    'still · 12 cells',
    'Still_life',
  ], // (LifeWiki carriersiameseverylongsnake.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-carriertieship',
    'square',
    ['B3/S23'],
    'carriertieship',
    '4.2A$3.A.A$3.2A$.2A$2.A$A$2A!',
    'still · 12 cells',
    'Still_life',
  ], // (LifeWiki carriertieship.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-cisbargewithnine',
    'square',
    ['B3/S23'],
    'cisbargewithnine',
    '3.A$2.A.A$3.A.A$4.A$.3A$A$2A!',
    'still · 12 cells',
    'Still_life',
  ], // (LifeWiki cisbargewithnine.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-cisblockonlongbookend',
    'square',
    ['B3/S23'],
    'cisblockonlongbookend',
    '2.2A$2.2A2$4A$A3.A$3.2A!',
    'still · 12 cells',
    'Still_life',
  ], // (LifeWiki cisblockonlongbookend.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-ciscarrierdownontable',
    'square',
    ['B3/S23'],
    'ciscarrierdownontable',
    '4.2A$5.A$2A.A$.A.2A$.A$2A!',
    'still · 12 cells',
    'Still_life',
  ], // (LifeWiki ciscarrierdownontable.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-ciscarriertie',
    'square',
    ['B3/S23'],
    'ciscarriertie',
    '4.2A$5.A$3.A$3.2A$.2A$2.A$A$2A!',
    'still · 12 cells',
    'Still_life',
  ], // (LifeWiki ciscarriertie.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-ciscarriertiesnake',
    'square',
    ['B3/S23'],
    'ciscarriertiesnake',
    '2A.A$A.2A$4.2A$4.A2.A$6.2A!',
    'still · 12 cells',
    'Still_life',
  ], // (LifeWiki ciscarriertiesnake.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-ciscarrierupontable',
    'square',
    ['B3/S23'],
    'ciscarrierupontable',
    '2A2.2A$A3.A$2.A.A$.2A.2A!',
    'still · 12 cells',
    'Still_life',
  ], // (LifeWiki ciscarrierupontable.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-cislong4hookwithtail',
    'square',
    ['B3/S23'],
    'cislong4hookwithtail',
    '5.A$4.A.A$3.A2.A$2.A3.2A$.A$A$2A!',
    'still · 12 cells',
    'Still_life',
  ], // (LifeWiki cislong4hookwithtail.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-cislongbargewithtail',
    'square',
    ['B3/S23'],
    'cislongbargewithtail',
    '2A3.A$.A2.A.A$.A.A.A$2.A.A$3.A!',
    'still · 12 cells',
    'Still_life',
  ], // (LifeWiki cislongbargewithtail.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-cismangowithtail',
    'square',
    ['B3/S23'],
    'cismangowithtail',
    '2A$.A2.2A$.A.A2.A$2.A2.A$3.2A!',
    'still · 12 cells',
    'Still_life',
  ], // (LifeWiki cismangowithtail.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-cisshipontable',
    'square',
    ['B3/S23'],
    'cisshipontable',
    '.2A.2A$A.A.A$2A2.A$4.2A!',
    'still · 12 cells',
    'Still_life',
  ], // (LifeWiki cisshipontable.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-cissnaketie',
    'square',
    ['B3/S23'],
    'cissnaketie',
    '2.2A$3.A$2.A$2.2A$2A$.A$A$2A!',
    'still · 12 cells',
    'Still_life',
  ], // (LifeWiki cissnaketie.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-cistubwithlong4tail',
    'square',
    ['B3/S23'],
    'cistubwithlong4tail',
    '2.A$.A.A$A.A$A$.A$2.A$3.A.A$4.2A!',
    'still · 12 cells',
    'Still_life',
  ], // (LifeWiki cistubwithlong4tail.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-cisverylonghookwithnine',
    'square',
    ['B3/S23'],
    'cisverylonghookwithnine',
    '2A3.2A$A.A3.A$2.A2.A$2.A.A$3.A!',
    'still · 12 cells',
    'Still_life',
  ], // (LifeWiki cisverylonghookwithnine.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-clawatclaw',
    'square',
    ['B3/S23'],
    'clawatclaw',
    '4.2A$2.A2.A$.A.2A$2.A$A.A$2A!',
    'still · 12 cells',
    'Still_life',
  ], // (LifeWiki clawatclaw.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-clawsiamesetubwithcape',
    'square',
    ['B3/S23'],
    'clawsiamesetubwithcape',
    '2A2.2A$A2.A.A$.A.A$2.A.A$3.A!',
    'still · 12 cells',
    'Still_life',
  ], // (LifeWiki clawsiamesetubwithcape.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-clawwithnine',
    'square',
    ['B3/S23'],
    'clawwithnine',
    '4.2A$3.A.A$3.A$4.A$.3A$A$2A!',
    'still · 12 cells',
    'Still_life',
  ], // (LifeWiki clawwithnine.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-doubleclaw',
    'square',
    ['B3/S23'],
    'doubleclaw',
    '.2A$A.A$A$.A2.2A$2.A2.A$3.2A!',
    'still · 12 cells',
    'Still_life',
  ], // (LifeWiki doubleclaw.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-downsnakeontable',
    'square',
    ['B3/S23'],
    'downsnakeontable',
    '2A.A.2A$A.2A.A$5.A$5.2A!',
    'still · 12 cells',
    'Still_life',
  ], // (LifeWiki downsnakeontable.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-eaterheadsiameseeaterhead',
    'square',
    ['B3/S23'],
    'eaterheadsiameseeaterhead',
    'A$3A$3.A$2.2A$2.A$3.3A$5.A!',
    'still · 12 cells',
    'Still_life',
  ], // (LifeWiki eaterheadsiameseeaterhead.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-eaterheadsiameseeatertail',
    'square',
    ['B3/S23'],
    'eaterheadsiameseeatertail',
    '2A3.2A$.A4.A$.A.3A$2.2A!',
    'still · 12 cells',
    'Still_life',
  ], // (LifeWiki eaterheadsiameseeatertail.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-eaterheadsiameselongsnake',
    'square',
    ['B3/S23'],
    'eaterheadsiameselongsnake',
    '4.A$2.3A$.A$.2A$2.A$.A$A$2A!',
    'still · 12 cells',
    'Still_life',
  ], // (LifeWiki eaterheadsiameselongsnake.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-eatertailsiameseeatertail',
    'square',
    ['B3/S23'],
    'eatertailsiameseeatertail',
    '2A$A.A$2.A$2.2A$3.A$3.A.A$4.2A!',
    'still · 12 cells',
    'Still_life',
  ], // (LifeWiki eatertailsiameseeatertail.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-eatertailsiameselongsnake',
    'square',
    ['B3/S23'],
    'eatertailsiameselongsnake',
    '.2A$.A$2.A$3.A$2.2A$2.A$A.A$2A!',
    'still · 12 cells',
    'Still_life',
  ], // (LifeWiki eatertailsiameselongsnake.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-eaterwithheadfeather',
    'square',
    ['B3/S23'],
    'eaterwithheadfeather',
    '2A$.A2.A$.A.A.A$2.2A2.A$5.2A!',
    'still · 12 cells',
    'Still_life',
  ], // (LifeWiki eaterwithheadfeather.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-eaterwithtailfeather',
    'square',
    ['B3/S23'],
    'eaterwithtailfeather',
    '2A$A4.2A$.3A2.A$3.A.A$4.A!',
    'still · 12 cells',
    'Still_life',
  ], // (LifeWiki eaterwithtailfeather.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-egyptianwalk',
    'square',
    ['B3/S23'],
    'egyptianwalk',
    'A.2A$2A.A$3.A.2A$3.2A.A!',
    'still · 12 cells',
    'Still_life',
  ], // (LifeWiki egyptianwalk.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-fusewithtailandintegral',
    'square',
    ['B3/S23'],
    'fusewithtailandintegral',
    '5.2A$4.A.A$4.A$2.A.A$.A.A$.A$2A!',
    'still · 12 cells',
    'Still_life',
  ], // (LifeWiki fusewithtailandintegral.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-fusewithtailandverylongtail',
    'square',
    ['B3/S23'],
    'fusewithtailandverylongtail',
    'A$3A$3.A2.2A$2.A2.A.A$3.2A!',
    'still · 12 cells',
    'Still_life',
  ], // (LifeWiki fusewithtailandverylongtail.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-fusewithtwolongtails',
    'square',
    ['B3/S23'],
    'fusewithtwolongtails',
    '2.2A$2.A$3.A$.A.A$A.A$A$.A$2A!',
    'still · 12 cells',
    'Still_life',
  ], // (LifeWiki fusewithtwolongtails.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-gullwithtub',
    'square',
    ['B3/S23'],
    'gullwithtub',
    '5.A$4.A.A$3.A.A$3.A$.3A$A$2A!',
    'still · 12 cells',
    'Still_life',
  ], // (LifeWiki gullwithtub.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-honeybarge',
    'square',
    ['B3/S23'],
    'honeybarge',
    '2A2.A$A2.A.A$.A.A.A$2.A.A$3.A!',
    'still · 12 cells',
    'Still_life',
  ], // (LifeWiki honeybarge.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-hookwithtailhooksiamesesnake',
    'square',
    ['B3/S23'],
    'hookwithtailhooksiamesesnake',
    '2A$.A$A$2A$.A$A$.3A$3.A!',
    'still · 12 cells',
    'Still_life',
  ], // (LifeWiki hookwithtailhooksiamesesnake.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-hookwithtailtailsiamesesnake',
    'square',
    ['B3/S23'],
    'hookwithtailtailsiamesesnake',
    'A.2A$2A.3A$6.A$5.A$5.2A!',
    'still · 12 cells',
    'Still_life',
  ], // (LifeWiki hookwithtailtailsiamesesnake.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-hookwithtailwithcape',
    'square',
    ['B3/S23'],
    'hookwithtailwithcape',
    'A.A2.2A$2A.A2.A$3.A.A$3.2A!',
    'still · 12 cells',
    'Still_life',
  ], // (LifeWiki hookwithtailwithcape.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-hookwithtwotails',
    'square',
    ['B3/S23'],
    'hookwithtwotails',
    '.2A$2.A$2.A.2A$3.A.A$3A$A!',
    'still · 12 cells',
    'Still_life',
  ], // (LifeWiki hookwithtwotails.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-inflectedlongsnake',
    'square',
    ['B3/S23'],
    'inflectedlongsnake',
    '2.2A$.A.A$A$.2A$2.A$.A$A$2A!',
    'still · 12 cells',
    'Still_life',
  ], // (LifeWiki inflectedlongsnake.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-inflexion',
    'square',
    ['B3/S23'],
    'inflexion',
    '2A2.A$A2.A.A$.A.A2.A$2.A2.2A!',
    'still · 12 cells',
    'Still_life',
  ], // (LifeWiki inflexion.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-integralwithhookandtail',
    'square',
    ['B3/S23'],
    'integralwithhookandtail',
    '4.A.A$2A.A.2A$.A.A$.A.A$2.A!',
    'still · 12 cells',
    'Still_life',
  ], // (LifeWiki integralwithhookandtail.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-integralwithlonghookandtub',
    'square',
    ['B3/S23'],
    'integralwithlonghookandtub',
    '.2A$2.A$.A$A$.3A$4.A$3.A.A$4.A!',
    'still · 12 cells',
    'Still_life',
  ], // (LifeWiki integralwithlonghookandtub.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-integralwithtubandtail',
    'square',
    ['B3/S23'],
    'integralwithtubandtail',
    '2.A$2.3A$5.A$2.3A$.A$A.A$.A!',
    'still · 12 cells',
    'Still_life',
  ], // (LifeWiki integralwithtubandtail.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-integralwithverylonghook',
    'square',
    ['B3/S23'],
    'integralwithverylonghook',
    '2A$A.A3.2A$2.A2.A.A$2.A.A$3.A!',
    'still · 12 cells',
    'Still_life',
  ], // (LifeWiki integralwithverylonghook.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-long3barge',
    'square',
    ['B3/S23'],
    'long3barge',
    '5.A$4.A.A$3.A.A$2.A.A$.A.A$A.A$.A!',
    'still · 12 cells',
    'Still_life',
  ], // (LifeWiki long3barge.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-long3integral',
    'square',
    ['B3/S23'],
    'long3integral',
    '.2A$.A.A$3.A$2.A$.A$A$A.A$.2A!',
    'still · 12 cells',
    'Still_life',
  ], // (LifeWiki long3integral.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-long3ship',
    'square',
    ['B3/S23'],
    'long3ship',
    '2A$A.A$.A.A$2.A.A$3.A.A$4.2A!',
    'still · 12 cells',
    'Still_life',
  ], // (LifeWiki long3ship.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-long4canoe',
    'square',
    ['B3/S23'],
    'long4canoe',
    '7.2A$6.A.A$5.A$4.A$3.A$2.A$.A$A$2A!',
    'still · 12 cells',
    'Still_life',
  ], // (LifeWiki long4canoe.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-long4hookwithtail',
    'square',
    ['B3/S23'],
    'long4hookwithtail',
    '3.A$.3A$A$.A$2.A$3.A$4.A$5.A$4.2A!',
    'still · 12 cells',
    'Still_life',
  ], // (LifeWiki long4hookwithtail.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-long4shillelagh',
    'square',
    ['B3/S23'],
    'long4shillelagh',
    '.2A$A.A$A$.A$2.A$3.A$4.A$5.A$4.2A!',
    'still · 12 cells',
    'Still_life',
  ], // (LifeWiki long4shillelagh.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-long6snake',
    'square',
    ['B3/S23'],
    'long6snake',
    '2A$A$.A$2.A$3.A$4.A$5.A$6.A$7.A$6.2A!',
    'still · 12 cells',
    'Still_life',
  ], // (LifeWiki long6snake.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-longboatwithlongtail',
    'square',
    ['B3/S23'],
    'longboatwithlongtail',
    'A.2A$2A2.A$3.A.A$4.A.A$5.2A!',
    'still · 12 cells',
    'Still_life',
  ], // (LifeWiki longboatwithlongtail.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-longintegralwithboat',
    'square',
    ['B3/S23'],
    'longintegralwithboat',
    '2A$A2.2A$.2A2.A$4.A.A$5.2A!',
    'still · 12 cells',
    'Still_life',
  ], // (LifeWiki longintegralwithboat.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-longsnakesiameselongsnake',
    'square',
    ['B3/S23'],
    'longsnakesiameselongsnake',
    '2.2A$3.A$2.A$.A$.2A$2.A$.A$A$2A!',
    'still · 12 cells',
    'Still_life',
  ], // (LifeWiki longsnakesiameselongsnake.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-longtubclawwithtail',
    'square',
    ['B3/S23'],
    'longtubclawwithtail',
    '2A$.A2.2A$.A.A2.A$2.A2.A.A$6.A!',
    'still · 12 cells',
    'Still_life',
  ], // (LifeWiki longtubclawwithtail.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-mirroredtable',
    'square',
    ['B3/S23'],
    'mirroredtable',
    '2A.2A$.A.A$.A.A$2A.2A!',
    'still · 12 cells',
    'Still_life',
  ], // (LifeWiki mirroredtable.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-rotatedtable',
    'square',
    ['B3/S23'],
    'rotatedtable',
    'A2.A$4A2$2.4A$2.A2.A!',
    'still · 12 cells',
    'Still_life',
  ], // (LifeWiki rotatedtable.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-shillelaghsiamesesnake',
    'square',
    ['B3/S23'],
    'shillelaghsiamesesnake',
    '2A$.A$A$2A$.A$A$A.A$.2A!',
    'still · 12 cells',
    'Still_life',
  ], // (LifeWiki shillelaghsiamesesnake.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-shiponsnake',
    'square',
    ['B3/S23'],
    'shiponsnake',
    '2A.A$A.2A$4.2A$4.A.A$5.2A!',
    'still · 12 cells',
    'Still_life',
  ], // (LifeWiki shiponsnake.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-snakeandtable',
    'square',
    ['B3/S23'],
    'snakeandtable',
    'A.2A.2A$2A.A.A$5.A$5.2A!',
    'still · 12 cells',
    'Still_life',
  ], // (LifeWiki snakeandtable.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-snakesiameseverylongsnake',
    'square',
    ['B3/S23'],
    'snakesiameseverylongsnake',
    '2.2A$3.A$2.A$.A$A$2A$.A$A$2A!',
    'still · 12 cells',
    'Still_life',
  ], // (LifeWiki snakesiameseverylongsnake.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-teardropwithcape',
    'square',
    ['B3/S23'],
    'teardropwithcape',
    '2A$A2.2A$.A.A.A$2.A2.A$3.2A!',
    'still · 12 cells',
    'Still_life',
  ], // (LifeWiki teardropwithcape.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-teardropwithclaw',
    'square',
    ['B3/S23'],
    'teardropwithclaw',
    '2A$A2.2A$.2A2.A$3.A.A$3.2A!',
    'still · 12 cells',
    'Still_life',
  ], // (LifeWiki teardropwithclaw.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-transbargewithnine',
    'square',
    ['B3/S23'],
    'transbargewithnine',
    '5.A$4.A.A$3.A.A$4.A$.3A$A$2A!',
    'still · 12 cells',
    'Still_life',
  ], // (LifeWiki transbargewithnine.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-transblockonlongbookend',
    'square',
    ['B3/S23'],
    'transblockonlongbookend',
    '2A$2A2$4A$A3.A$3.2A!',
    'still · 12 cells',
    'Still_life',
  ], // (LifeWiki transblockonlongbookend.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-transboatamphisbaena',
    'square',
    ['B3/S23'],
    'transboatamphisbaena',
    '4.2A$3.A.A$4.A$.3A$A$.A$2A!',
    'still · 12 cells',
    'Still_life',
  ], // (LifeWiki transboatamphisbaena.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-transboatlinetub',
    'square',
    ['B3/S23'],
    'transboatlinetub',
    '5.A$4.A.A$3.A.A$3.A$.A.A$A.A$2A!',
    'still · 12 cells',
    'Still_life',
  ], // (LifeWiki transboatlinetub.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-transcarrierdownontable',
    'square',
    ['B3/S23'],
    'transcarrierdownontable',
    '2A$A2.A.2A$2.2A.A$5.A$5.2A!',
    'still · 12 cells',
    'Still_life',
  ], // (LifeWiki transcarrierdownontable.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-transcarriertie',
    'square',
    ['B3/S23'],
    'transcarriertie',
    '5.2A$3.A2.A$3.2A$.2A$2.A$A$2A!',
    'still · 12 cells',
    'Still_life',
  ], // (LifeWiki transcarriertie.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-transcarriertiesnake',
    'square',
    ['B3/S23'],
    'transcarriertiesnake',
    '4.2A$2.A2.A$2.2A$2A$.A$A$2A!',
    'still · 12 cells',
    'Still_life',
  ], // (LifeWiki transcarriertiesnake.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-transcarrierupontable',
    'square',
    ['B3/S23'],
    'transcarrierupontable',
    '5.2A$2A3.A$A2.A.A$2.2A.2A!',
    'still · 12 cells',
    'Still_life',
  ], // (LifeWiki transcarrierupontable.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-translongbargewithtail',
    'square',
    ['B3/S23'],
    'translongbargewithtail',
    '5.A$4.A.A$3.A.A$2.A.A$.A.A$.A$2A!',
    'still · 12 cells',
    'Still_life',
  ], // (LifeWiki translongbargewithtail.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-transmangowithtail',
    'square',
    ['B3/S23'],
    'transmangowithtail',
    '.A$A.A$A2.A$.A.A$2.A$3.3A$5.A!',
    'still · 12 cells',
    'Still_life',
  ], // (LifeWiki transmangowithtail.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-transshipontable',
    'square',
    ['B3/S23'],
    'transshipontable',
    '2A$A.A.2A$.2A.A$4.A$4.2A!',
    'still · 12 cells',
    'Still_life',
  ], // (LifeWiki transshipontable.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-transsnaketie',
    'square',
    ['B3/S23'],
    'transsnaketie',
    '2.A.2A$2.2A.A$2A$.A$A$2A!',
    'still · 12 cells',
    'Still_life',
  ], // (LifeWiki transsnaketie.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-transtubwithlong4tail',
    'square',
    ['B3/S23'],
    'transtubwithlong4tail',
    '2.A$.A.A$2.A.A$4.A$3.A$2.A$.A$A$2A!',
    'still · 12 cells',
    'Still_life',
  ], // (LifeWiki transtubwithlong4tail.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-transverylongfusewithtwotails',
    'square',
    ['B3/S23'],
    'transverylongfusewithtwotails',
    '2A3.A$.A2.A.A$.A.A2.A$2.A3.2A!',
    'still · 12 cells',
    'Still_life',
  ], // (LifeWiki transverylongfusewithtwotails.cells: classified by a simulation, not yet played in the app)
  ['b3s23-triblock', 'square', ['B3/S23'], 'triblock', '2A.2A.2A$2A.2A.2A!', 'still · 12 cells', 'Still_life'], // (LifeWiki triblock.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-tubbendlinetub',
    'square',
    ['B3/S23'],
    'tubbendlinetub',
    '.A$A.A$.A.A$3.A$2.A$2.A.A$3.A.A$4.A!',
    'still · 12 cells',
    'Still_life',
  ], // (LifeWiki tubbendlinetub.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-tubwithtailsiamesesnake',
    'square',
    ['B3/S23'],
    'tubwithtailsiamesesnake',
    '.A$A.A$.A$2.3A.2A$4.2A.A!',
    'still · 12 cells',
    'Still_life',
  ], // (LifeWiki tubwithtailsiamesesnake.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-tubwithtailwithcape',
    'square',
    ['B3/S23'],
    'tubwithtailwithcape',
    '.A$A.A2.2A$.A.A2.A$3.A.A$3.2A!',
    'still · 12 cells',
    'Still_life',
  ], // (LifeWiki tubwithtailwithcape.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-tubwithtwodowncistails',
    'square',
    ['B3/S23'],
    'tubwithtwodowncistails',
    '2A3.2A$.A3.A$.A.A.A$2.A.A$3.A!',
    'still · 12 cells',
    'Still_life',
  ], // (LifeWiki tubwithtwodowncistails.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-tubwithtwodowntranstails',
    'square',
    ['B3/S23'],
    'tubwithtwodowntranstails',
    '5.2A$5.A$3.A.A$2.A.A$.A.A$.A$2A!',
    'still · 12 cells',
    'Still_life',
  ], // (LifeWiki tubwithtwodowntranstails.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-tubwithtwoupcistails',
    'square',
    ['B3/S23'],
    'tubwithtwoupcistails',
    '2A4.A$.A2.3A$.A.A$2.A.A$3.A!',
    'still · 12 cells',
    'Still_life',
  ], // (LifeWiki tubwithtwoupcistails.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-tubwithtwouptranstails',
    'square',
    ['B3/S23'],
    'tubwithtwouptranstails',
    '6.A$4.3A$3.A$2.A.A$.A.A$.A$2A!',
    'still · 12 cells',
    'Still_life',
  ], // (LifeWiki tubwithtwouptranstails.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-twelveloop',
    'square',
    ['B3/S23'],
    'twelveloop',
    '2A$A.A.2A$2.A.A$2.A2.A$3.2A!',
    'still · 12 cells',
    'Still_life',
  ], // (LifeWiki twelveloop.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-verylongcisshillelagh',
    'square',
    ['B3/S23'],
    'verylongcisshillelagh',
    '.2A$A.A$A$.A$2.A$3.A$4.A.A$5.2A!',
    'still · 12 cells',
    'Still_life',
  ], // (LifeWiki verylongcisshillelagh.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-verylongclawwithtail',
    'square',
    ['B3/S23'],
    'verylongclawwithtail',
    '2A3.2A$.A2.A2.A$.A.A2.2A$2.A!',
    'still · 12 cells',
    'Still_life',
  ], // (LifeWiki verylongclawwithtail.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-verylongprodigal',
    'square',
    ['B3/S23'],
    'verylongprodigal',
    '.A$A.A2.2A$.A2.A2.A$2.2A2.2A!',
    'still · 12 cells',
    'Still_life',
  ], // (LifeWiki verylongprodigal.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-13loop2',
    'square',
    ['B3/S23'],
    '13loop2',
    '4.2A$2A.A.A$.A.A$.A2.A$2.A.A$3.A!',
    'still · 13 cells',
    'Still_life',
  ], // (LifeWiki 13loop2.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-beehive-at-loaf',
    'square',
    ['B3/S23'],
    'Beehive at loaf',
    '4.A$3.A.A$3.A.A$.2A.A$A2.A$A.A$.A!',
    'still · 13 cells',
    'Still_life',
  ], // (LifeWiki beehiveatloaf.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-r-bee-and-snake',
    'square',
    ['B3/S23'],
    'R-bee and snake',
    '2A.A$A.2A2$.3A$.A2.A$2.2A!',
    'still · 13 cells',
    'Still_life',
  ], // (LifeWiki rbeeandsnake.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-sesquihat',
    'square',
    ['B3/S23'],
    'Sesquihat',
    '4.A$2A.A.A$.A.A.A$.A.A.2A$2.A!',
    'still · 13 cells',
    'Still_life',
  ], // (LifeWiki sesquihat.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-beehivebridgebookend',
    'square',
    ['B3/S23'],
    'beehivebridgebookend',
    '4.2A$3.A.A$3.A$.A.2A$A.A$A.A$.A!',
    'still · 13 cells',
    'Still_life',
  ], // (LifeWiki beehivebridgebookend.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-beehivebridgebun',
    'square',
    ['B3/S23'],
    'beehivebridgebun',
    '4.A$3.A.A$3.A.A$.A.2A$A.A$A.A$.A!',
    'still · 13 cells',
    'Still_life',
  ], // (LifeWiki beehivebridgebun.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-boattielongship',
    'square',
    ['B3/S23'],
    'boattielongship',
    '5.A$4.A.A$4.2A$2.2A$.A.A$A.A$2A!',
    'still · 13 cells',
    'Still_life',
  ], // (LifeWiki boattielongship.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-boatwithhookednine',
    'square',
    ['B3/S23'],
    'boatwithhookednine',
    '2.2A$.A2.A$A.A.A$.2A.A.A$5.2A!',
    'still · 13 cells',
    'Still_life',
  ], // (LifeWiki boatwithhookednine.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-bookendsiameseshillelagh',
    'square',
    ['B3/S23'],
    'bookendsiameseshillelagh',
    '2A2.2A$A2.A.A$.3A$4.A$3.2A!',
    'still · 13 cells',
    'Still_life',
  ], // (LifeWiki bookendsiameseshillelagh.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-cisboatandcap',
    'square',
    ['B3/S23'],
    'cisboatandcap',
    '.2A.2A$A.A.A.A$.A2.A.A$4.2A!',
    'still · 13 cells',
    'Still_life',
  ], // (LifeWiki cisboatandcap.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-cisboatdownonlongbookend',
    'square',
    ['B3/S23'],
    'cisboatdownonlongbookend',
    '.A$A.A$2A2$4A$A3.A$3.2A!',
    'still · 13 cells',
    'Still_life',
  ], // (LifeWiki cisboatdownonlongbookend.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-cisboatuponlongbookend',
    'square',
    ['B3/S23'],
    'cisboatuponlongbookend',
    '2.A$.A.A$2.2A2$4A$A3.A$3.2A!',
    'still · 13 cells',
    'Still_life',
  ], // (LifeWiki cisboatuponlongbookend.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-cisloafontable',
    'square',
    ['B3/S23'],
    'cisloafontable',
    '2.A$.A.A$A2.A$.2A2$.4A$.A2.A!',
    'still · 13 cells',
    'Still_life',
  ], // (LifeWiki cisloafontable.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-cisloafwithnine',
    'square',
    ['B3/S23'],
    'cisloafwithnine',
    '4.2A$3.A2.A$2.A.A.A$2.A2.A$A.A$2A!',
    'still · 13 cells',
    'Still_life',
  ], // (LifeWiki cisloafwithnine.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-cissnakeonbookend',
    'square',
    ['B3/S23'],
    'cissnakeonbookend',
    '2A2.2A$A2.A.A$.A.A$2A.2A!',
    'still · 13 cells',
    'Still_life',
  ], // (LifeWiki cissnakeonbookend.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-cissnakeonbun',
    'square',
    ['B3/S23'],
    'cissnakeonbun',
    '2A2.A$A2.A.A$.A.A.A$2A.2A!',
    'still · 13 cells',
    'Still_life',
  ], // (LifeWiki cissnakeonbun.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-crinklyheptominowithhookedtail',
    'square',
    ['B3/S23'],
    'crinklyheptominowithhookedtail',
    '.2A$A2.A$2A.A$.A.2A$.A$2A!',
    'still · 13 cells',
    'Still_life',
  ], // (LifeWiki crinklyheptominowithhookedtail.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-eatertailtieship',
    'square',
    ['B3/S23'],
    'eatertailtieship',
    '.2A$.A.A$3.A$3.2A$.2A$A.A$2A!',
    'still · 13 cells',
    'Still_life',
  ], // (LifeWiki eatertailtieship.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-hatwithcape',
    'square',
    ['B3/S23'],
    'hatwithcape',
    '2.2A.2A$.A.A.A$A2.A.A$2A2.A!',
    'still · 13 cells',
    'Still_life',
  ], // (LifeWiki hatwithcape.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-hexagonalkey',
    'square',
    ['B3/S23'],
    'hexagonalkey',
    '2.2A$3.A$.A$A.4A$A.A2.A$.A!',
    'still · 13 cells',
    'Still_life',
  ], // (LifeWiki hexagonalkey.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-housesiameseshillelagh',
    'square',
    ['B3/S23'],
    'housesiameseshillelagh',
    '2A.2A$A3.A$.3A$3.A.A$4.2A!',
    'still · 13 cells',
    'Still_life',
  ], // (LifeWiki housesiameseshillelagh.cells: classified by a simulation, not yet played in the app)
  ['b3s23-krake', 'square', ['B3/S23'], 'krake', '2A3.2A$A.A.A.A$2.A.A$2.A.A$3.A!', 'still · 13 cells', 'Still_life'], // (LifeWiki krake.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-long4boat',
    'square',
    ['B3/S23'],
    'long4boat',
    '5.A$4.A.A$3.A.A$2.A.A$.A.A$A.A$2A!',
    'still · 13 cells',
    'Still_life',
  ], // (LifeWiki long4boat.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-long7snake',
    'square',
    ['B3/S23'],
    'long7snake',
    '2A$A.A$3.A$4.A$5.A$6.A$7.A$8.A.A$9.2A!',
    'still · 13 cells',
    'Still_life',
  ], // (LifeWiki long7snake.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-longboattieship',
    'square',
    ['B3/S23'],
    'longboattieship',
    '5.2A$4.A.A$4.2A$2.2A$.A.A$A.A$.A!',
    'still · 13 cells',
    'Still_life',
  ], // (LifeWiki longboattieship.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-shipplusfishhook',
    'square',
    ['B3/S23'],
    'shipplusfishhook',
    '6.A$4.3A$3.A$3.2A2$2A$A.A$.2A!',
    'still · 13 cells',
    'Still_life',
  ], // (LifeWiki shipplusfishhook.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-tapeworm',
    'square',
    ['B3/S23'],
    'tapeworm',
    'A.2A$2A.A$3.A.2A$3.A2.A$4.2A!',
    'still · 13 cells',
    'Still_life',
  ], // (LifeWiki tapeworm.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-transboatdownonlongbookend',
    'square',
    ['B3/S23'],
    'transboatdownonlongbookend',
    '.A$A.A$.2A2$.4A$.A3.A$4.2A!',
    'still · 13 cells',
    'Still_life',
  ], // (LifeWiki transboatdownonlongbookend.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-transboatoncap',
    'square',
    ['B3/S23'],
    'transboatoncap',
    '.A$A.A$.2A2$.4A$.A2.A$2.2A!',
    'still · 13 cells',
    'Still_life',
  ], // (LifeWiki transboatoncap.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-transboatuponlongbookend',
    'square',
    ['B3/S23'],
    'transboatuponlongbookend',
    '3.A$2.A.A$2.2A2$4A$A3.A$3.2A!',
    'still · 13 cells',
    'Still_life',
  ], // (LifeWiki transboatuponlongbookend.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-transboatwithlong4tail',
    'square',
    ['B3/S23'],
    'transboatwithlong4tail',
    '.2A$.A.A$2.A.A$4.A$3.A$2.A$.A$A$2A!',
    'still · 13 cells',
    'Still_life',
  ], // (LifeWiki transboatwithlong4tail.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-transloafontable',
    'square',
    ['B3/S23'],
    'transloafontable',
    '.A$A.A$A2.A$.2A2$.4A$.A2.A!',
    'still · 13 cells',
    'Still_life',
  ], // (LifeWiki transloafontable.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-transloafwithnine',
    'square',
    ['B3/S23'],
    'transloafwithnine',
    '5.A$4.A.A$3.A2.A$2.A.2A$2.A$A.A$2A!',
    'still · 13 cells',
    'Still_life',
  ], // (LifeWiki transloafwithnine.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-translongboatwithnine',
    'square',
    ['B3/S23'],
    'translongboatwithnine',
    '5.2A$4.A.A$3.A.A$2.A.A$2.A$A.A$2A!',
    'still · 13 cells',
    'Still_life',
  ], // (LifeWiki translongboatwithnine.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-transsnakeonbookend',
    'square',
    ['B3/S23'],
    'transsnakeonbookend',
    '2A$A2.2A$.A.A$2A.A.A$4.2A!',
    'still · 13 cells',
    'Still_life',
  ], // (LifeWiki transsnakeonbookend.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-beehive-and-cap',
    'square',
    ['B3/S23'],
    'Beehive and cap',
    '.2A$A2.A$4A2$2.2A$.A2.A$2.2A!',
    'still · 14 cells',
    'Still_life',
  ], // (LifeWiki beehiveandcap.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-bi-loaf-1',
    'square',
    ['B3/S23'],
    'Bi-loaf 1',
    '.A$A.A$A2.A$.2A.A$3.A.A$3.A2.A$4.2A!',
    'still · 14 cells',
    'Still_life',
  ], // (LifeWiki biloaf1.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-bi-loaf-2',
    'square',
    ['B3/S23'],
    'Bi-loaf 2',
    '2.A$.A.A$A2.A$.2A.2A$3.A2.A$3.A.A$4.A!',
    'still · 14 cells',
    'Still_life',
  ], // (LifeWiki biloaf2.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-bi-loaf-4',
    'square',
    ['B3/S23'],
    'Bi-loaf 4',
    '3.2A$2.A2.A$.A.A.A$A.A.A$A2.A$.2A!',
    'still · 14 cells',
    'Still_life',
  ], // (LifeWiki biloaf4.cells: classified by a simulation, not yet played in the app)
  ['b3s23-big-s', 'square', ['B3/S23'], 'Big S', '4.2A$3.A2.A$3.A.2A$2A.A$A2.A$.2A!', 'still · 14 cells', 'Still_life'], // (LifeWiki bigs.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-block-and-dock',
    'square',
    ['B3/S23'],
    'Block and dock',
    '3.2A$3.2A2$.4A$A4.A$2A2.2A!',
    'still · 14 cells',
    'Still_life',
  ], // (LifeWiki blockanddock.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-bookends',
    'square',
    ['B3/S23'],
    'Bookends',
    '2A3.2A$A.A.A.A$2.A.A$.2A.2A!',
    'still · 14 cells',
    'Still_life',
  ], // (LifeWiki bookends.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-fourteener',
    'square',
    ['B3/S23'],
    'Fourteener',
    '4.2A$2A2.A.A$A5.A$.5A$3.A!',
    'still · 14 cells',
    'Still_life',
  ], // (LifeWiki fourteener.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-paperclip',
    'square',
    ['B3/S23'],
    'Paperclip',
    '2.2A$.A2.A$.A.2A$2A.A$A2.A$.2A!',
    'still · 14 cells',
    'Still_life',
  ], // (LifeWiki paperclip.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-sidewalk',
    'square',
    ['B3/S23'],
    'Sidewalk',
    '.2A.2A$2.A.A$.A2.A$.A.A$2A.2A!',
    'still · 14 cells',
    'Still_life',
  ], // (LifeWiki sidewalk.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-beehivewithhookednine',
    'square',
    ['B3/S23'],
    'beehivewithhookednine',
    '2A3.A$A.A.A.A$2.A.A.A$2.A2.A$3.2A!',
    'still · 14 cells',
    'Still_life',
  ], // (LifeWiki beehivewithhookednine.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-bookendbridgebookend',
    'square',
    ['B3/S23'],
    'bookendbridgebookend',
    '3.2A$3.A$2A.A.A$A.A.2A$2.A$.2A!',
    'still · 14 cells',
    'Still_life',
  ], // (LifeWiki bookendbridgebookend.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-bookendbridgebun',
    'square',
    ['B3/S23'],
    'bookendbridgebun',
    '3.2A$3.A.A$2A.A.A$A.A.A$2.A$.2A!',
    'still · 14 cells',
    'Still_life',
  ], // (LifeWiki bookendbridgebun.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-bunbridgebun',
    'square',
    ['B3/S23'],
    'bunbridgebun',
    '3.2A$3.A.A$.A.A.A$A.A.A$A.A$.2A!',
    'still · 14 cells',
    'Still_life',
  ], // (LifeWiki bunbridgebun.cells: classified by a simulation, not yet played in the app)
  ['b3s23-capandtable', 'square', ['B3/S23'], 'capandtable', '.2A$A2.A$4A2$4A$A2.A!', 'still · 14 cells', 'Still_life'], // (LifeWiki capandtable.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-carriersiamesedock',
    'square',
    ['B3/S23'],
    'carriersiamesedock',
    '2A2.2A$A4.A$.4A$3.A$5.A$4.2A!',
    'still · 14 cells',
    'Still_life',
  ], // (LifeWiki carriersiamesedock.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-cisbeehiveonlongbookend',
    'square',
    ['B3/S23'],
    'cisbeehiveonlongbookend',
    '2A3.A$A.A.A.A$2.A.A.A$2.A2.A$.2A!',
    'still · 14 cells',
    'Still_life',
  ], // (LifeWiki cisbeehiveonlongbookend.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-cisbookendandbun',
    'square',
    ['B3/S23'],
    'cisbookendandbun',
    '2A3.A$A.A.A.A$2.A.A.A$.2A.2A!',
    'still · 14 cells',
    'Still_life',
  ], // (LifeWiki cisbookendandbun.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-cismirroredbun',
    'square',
    ['B3/S23'],
    'cismirroredbun',
    '.A3.A$A.A.A.A$A.A.A.A$.2A.2A!',
    'still · 14 cells',
    'Still_life',
  ], // (LifeWiki cismirroredbun.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-cisrotatedbookend',
    'square',
    ['B3/S23'],
    'cisrotatedbookend',
    '4.2A$2A2.A$A.A.A.A$2.A2.2A$.2A!',
    'still · 14 cells',
    'Still_life',
  ], // (LifeWiki cisrotatedbookend.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-cisrotatedbun',
    'square',
    ['B3/S23'],
    'cisrotatedbun',
    '4.2A$.A2.A.A$A.A.A.A$A.A2.A$.2A!',
    'still · 14 cells',
    'Still_life',
  ], // (LifeWiki cisrotatedbun.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-eaterbridgeeater',
    'square',
    ['B3/S23'],
    'eaterbridgeeater',
    '2A$A5.2A$.3A.A.A$3.A.A$4.2A!',
    'still · 14 cells',
    'Still_life',
  ], // (LifeWiki eaterbridgeeater.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-long4barge',
    'square',
    ['B3/S23'],
    'long4barge',
    '6.A$5.A.A$4.A.A$3.A.A$2.A.A$.A.A$A.A$.A!',
    'still · 14 cells',
    'Still_life',
  ], // (LifeWiki long4barge.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-long4ship',
    'square',
    ['B3/S23'],
    'long4ship',
    '5.2A$4.A.A$3.A.A$2.A.A$.A.A$A.A$2A!',
    'still · 14 cells',
    'Still_life',
  ], // (LifeWiki long4ship.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-longclawatlongclaw',
    'square',
    ['B3/S23'],
    'longclawatlongclaw',
    '.A2.2A$A.A2.A$.A.2A$2.A$A.A$2A!',
    'still · 14 cells',
    'Still_life',
  ], // (LifeWiki longclawatlongclaw.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-metabookendandbun',
    'square',
    ['B3/S23'],
    'metabookendandbun',
    '2A$A.A$2.A$.2A.2A$4.A.A$4.A.A$5.A!',
    'still · 14 cells',
    'Still_life',
  ], // (LifeWiki metabookendandbun.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-mozart',
    'square',
    ['B3/S23'],
    'mozart',
    '2A7.2A$2A7.2A2$5.A$4.A.A$4.A.A$5.A!',
    'still · 14 cells',
    'Still_life',
  ], // (LifeWiki mozart.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-orthobookendandbun',
    'square',
    ['B3/S23'],
    'orthobookendandbun',
    '4.2A$2A2.A.A$A.A.A.A$2.A2.A$.2A!',
    'still · 14 cells',
    'Still_life',
  ], // (LifeWiki orthobookendandbun.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-parabookendandbun',
    'square',
    ['B3/S23'],
    'parabookendandbun',
    '5.A$4.A.A$2A2.A.A$A.A.2A$2.A$.2A!',
    'still · 14 cells',
    'Still_life',
  ], // (LifeWiki parabookendandbun.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-shiftbookendandbun',
    'square',
    ['B3/S23'],
    'shiftbookendandbun',
    '2A$A.A$2.A2.A$.2A.A.A$4.A.A$4.2A!',
    'still · 14 cells',
    'Still_life',
  ], // (LifeWiki shiftbookendandbun.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-shiftmirroredbookend',
    'square',
    ['B3/S23'],
    'shiftmirroredbookend',
    '2A$A.A$2.A2.2A$.2A.A.A$4.A$4.2A!',
    'still · 14 cells',
    'Still_life',
  ], // (LifeWiki shiftmirroredbookend.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-shiftmirroredbun',
    'square',
    ['B3/S23'],
    'shiftmirroredbun',
    '.A$A.A$A.A2.A$.2A.A.A$4.A.A$4.2A!',
    'still · 14 cells',
    'Still_life',
  ], // (LifeWiki shiftmirroredbun.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-stravinsky',
    'square',
    ['B3/S23'],
    'stravinsky',
    '2A3.2A$2A3.2A3$3.A$2.A.A$2.A.A$3.A!',
    'still · 14 cells',
    'Still_life',
  ], // (LifeWiki stravinsky.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-teardropwithbeehive',
    'square',
    ['B3/S23'],
    'teardropwithbeehive',
    '4.2A$3.A2.A$3.2A.A$.2A2.A$A2.A$.2A!',
    'still · 14 cells',
    'Still_life',
  ], // (LifeWiki teardropwithbeehive.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-transbookendandbun',
    'square',
    ['B3/S23'],
    'transbookendandbun',
    '2A$A.A.2A$2.A.A.A$.2A.A.A$5.A!',
    'still · 14 cells',
    'Still_life',
  ], // (LifeWiki transbookendandbun.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-transbunbridgeloaf',
    'square',
    ['B3/S23'],
    'transbunbridgeloaf',
    '4.A$3.A.A$3.A2.A$.2A.2A$A.A$A.A$.A!',
    'still · 14 cells',
    'Still_life',
  ], // (LifeWiki transbunbridgeloaf.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-transmirroredbookend',
    'square',
    ['B3/S23'],
    'transmirroredbookend',
    '2A$A.A.2A$2.A.A$.2A.A.A$5.2A!',
    'still · 14 cells',
    'Still_life',
  ], // (LifeWiki transmirroredbookend.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-transmirroredbun',
    'square',
    ['B3/S23'],
    'transmirroredbun',
    '.A$A.A.2A$A.A.A.A$.2A.A.A$5.A!',
    'still · 14 cells',
    'Still_life',
  ], // (LifeWiki transmirroredbun.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-transrotatedbookend',
    'square',
    ['B3/S23'],
    'transrotatedbookend',
    '2A$A.A$2.A$.2A.2A$4.A$4.A.A$5.2A!',
    'still · 14 cells',
    'Still_life',
  ], // (LifeWiki transrotatedbookend.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-transrotatedbun',
    'square',
    ['B3/S23'],
    'transrotatedbun',
    '.A$A.A$A.A$.2A.2A$4.A.A$4.A.A$5.A!',
    'still · 14 cells',
    'Still_life',
  ], // (LifeWiki transrotatedbun.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-xs14-2egu156',
    'square',
    ['B3/S23'],
    'xs14_2egu156',
    '4.2A$2A.A2.A$.A.A.2A$.A.A$2.2A!',
    'still · 14 cells',
    'Still_life',
  ], // (LifeWiki xs14_2egu156.cells: classified by a simulation, not yet played in the app)
  ['b3s23-13loop', 'square', ['B3/S23'], '13loop', '2A$A2.2A$.2A2.A$4.A$.3A$A$2A!', 'still · 15 cells', 'Still_life'], // (LifeWiki 13loop.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-15bentpaperclip',
    'square',
    ['B3/S23'],
    '15bentpaperclip',
    '2.2A$.A.3A$A5.A$.4A.A$3.A.A!',
    'still · 15 cells',
    'Still_life',
  ], // (LifeWiki 15bentpaperclip.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-bee-hat',
    'square',
    ['B3/S23'],
    'Bee hat',
    '.2A$A2.A$.2A.A$2.A.A$A.A.2A$2A!',
    'still · 15 cells',
    'Still_life',
  ], // (LifeWiki beehat.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-cis-boat-and-dock',
    'square',
    ['B3/S23'],
    'Cis-boat and dock',
    '2.A$.A.A$.2A2$.4A$A4.A$2A2.2A!',
    'still · 15 cells',
    'Still_life',
  ], // (LifeWiki cisboatanddock.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-moose-antlers',
    'square',
    ['B3/S23'],
    'Moose antlers',
    '2A5.2A$A7.A$.3A.3A$3.A.A$4.A!',
    'still · 15 cells',
    'Still_life',
  ], // (LifeWiki mooseantlers.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-trans-boat-and-dock',
    'square',
    ['B3/S23'],
    'Trans-boat and dock',
    '.A$A.A$.2A2$.4A$A4.A$2A2.2A!',
    'still · 15 cells',
    'Still_life',
  ], // (LifeWiki transboatanddock.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-bigswithtub',
    'square',
    ['B3/S23'],
    'bigswithtub',
    '4.2A$3.A2.A$3.A.A.A$2A.A2.A$A2.A$.2A!',
    'still · 15 cells',
    'Still_life',
  ], // (LifeWiki bigswithtub.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-cisbookendandwing',
    'square',
    ['B3/S23'],
    'cisbookendandwing',
    '.2A3.2A$A2.A.A.A$.A.A.A$2.2A.2A!',
    'still · 15 cells',
    'Still_life',
  ], // (LifeWiki cisbookendandwing.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-cisbunandwing',
    'square',
    ['B3/S23'],
    'cisbunandwing',
    '.A3.2A$A.A.A2.A$A.A.A.A$.2A.2A!',
    'still · 15 cells',
    'Still_life',
  ], // (LifeWiki cisbunandwing.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-long5boat',
    'square',
    ['B3/S23'],
    'long5boat',
    '6.A$5.A.A$4.A.A$3.A.A$2.A.A$.A.A$A.A$2A!',
    'still · 15 cells',
    'Still_life',
  ], // (LifeWiki long5boat.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-long9snake',
    'square',
    ['B3/S23'],
    'long9snake',
    '2A$A.A$3.A$4.A$5.A$6.A$7.A$8.A$9.A$10.A.A$11.2A!',
    'still · 15 cells',
    'Still_life',
  ], // (LifeWiki long9snake.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-supermango',
    'square',
    ['B3/S23'],
    'supermango',
    '2.A$.A.A$A.A.A$A2.A.A$.A.A.A$2.A.A$3.A!',
    'still · 15 cells',
    'Still_life',
  ], // (LifeWiki supermango.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-transbookendandwing',
    'square',
    ['B3/S23'],
    'transbookendandwing',
    '.2A$A2.A.2A$.A.A.A$2.2A.A.A$6.2A!',
    'still · 15 cells',
    'Still_life',
  ], // (LifeWiki transbookendandwing.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-transbunandwing',
    'square',
    ['B3/S23'],
    'transbunandwing',
    '.A$A.A.2A$A.A.A.A$.2A.A2.A$5.2A!',
    'still · 15 cells',
    'Still_life',
  ], // (LifeWiki transbunandwing.cells: classified by a simulation, not yet played in the app)
  ['b3s23-4blocks', 'square', ['B3/S23'], '4blocks', '2A.2A$2A.2A2$2A.2A$2A.2A!', 'still · 16 cells', 'Still_life'], // (LifeWiki 4blocks.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-4skewedblocks',
    'square',
    ['B3/S23'],
    '4skewedblocks',
    '3.2A$3.2A4$8.2A$2A6.2A$2A4$5.2A$5.2A!',
    'still · 16 cells',
    'Still_life',
  ], // (LifeWiki 4skewedblocks.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-beehive-and-dock',
    'square',
    ['B3/S23'],
    'Beehive and dock',
    '3.2A$2.A2.A$3.2A2$.4A$A4.A$2A2.2A!',
    'still · 16 cells',
    'Still_life',
  ], // (LifeWiki beehiveanddock.cells: classified by a simulation, not yet played in the app)
  ['b3s23-bi-cap', 'square', ['B3/S23'], 'Bi-cap', '.2A$A2.A$4A2$4A$A2.A$.2A!', 'still · 16 cells', 'Still_life'], // (LifeWiki bicap.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-bi-pond',
    'square',
    ['B3/S23'],
    'Bi-pond',
    '.2A$A2.A$A2.A$.2A.2A$3.A2.A$3.A2.A$4.2A!',
    'still · 16 cells',
    'Still_life',
  ], // (LifeWiki bipond.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-blockade',
    'square',
    ['B3/S23'],
    'Blockade',
    '2A$2A3$.2A17.2A$.2A17.2A3$21.2A$21.2A!',
    'still · 16 cells',
    'Still_life',
  ], // (LifeWiki blockade.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-scorpion',
    'square',
    ['B3/S23'],
    'Scorpion',
    '3.A$.3A$A3.2A$A.A.A.A$.2A.A.A$5.A!',
    'still · 16 cells',
    'Still_life',
  ], // (LifeWiki scorpion.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-symmetric-scorpion',
    'square',
    ['B3/S23'],
    'Symmetric scorpion',
    '3.A$.5A$A5.A$A.A.A.A$.2A.2A!',
    'still · 16 cells',
    'Still_life',
  ], // (LifeWiki symmetricscorpion.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-bach',
    'square',
    ['B3/S23'],
    'bach',
    '.A9.A$A.A7.A.A$.2A7.2A2$6.A$5.A.A$5.A.A$6.A!',
    'still · 16 cells',
    'Still_life',
  ], // (LifeWiki bach.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-bookendbridgehouse',
    'square',
    ['B3/S23'],
    'bookendbridgehouse',
    '4.2A$3.A.A$3.A$2A.A.A$A.A.2A$2.A$.2A!',
    'still · 16 cells',
    'Still_life',
  ], // (LifeWiki bookendbridgehouse.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-cisbunanddove',
    'square',
    ['B3/S23'],
    'cisbunanddove',
    '6.A$.A3.A.A$A.A.A2.A$A.A.A.A$.2A.2A!',
    'still · 16 cells',
    'Still_life',
  ], // (LifeWiki cisbunanddove.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-cismirroredlongbookend',
    'square',
    ['B3/S23'],
    'cismirroredlongbookend',
    '2A3.2A$A.A.A.A$2.A.A$2.A.A$.2A.2A!',
    'still · 16 cells',
    'Still_life',
  ], // (LifeWiki cismirroredlongbookend.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-cismirroredwing',
    'square',
    ['B3/S23'],
    'cismirroredwing',
    '.2A3.2A$A2.A.A2.A$.A.A.A.A$2.2A.2A!',
    'still · 16 cells',
    'Still_life',
  ], // (LifeWiki cismirroredwing.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-long5barge',
    'square',
    ['B3/S23'],
    'long5barge',
    '7.A$6.A.A$5.A.A$4.A.A$3.A.A$2.A.A$.A.A$A.A$.A!',
    'still · 16 cells',
    'Still_life',
  ], // (LifeWiki long5barge.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-long5ship',
    'square',
    ['B3/S23'],
    'long5ship',
    '2A$A.A$.A.A$2.A.A$3.A.A$4.A.A$5.A.A$6.2A!',
    'still · 16 cells',
    'Still_life',
  ], // (LifeWiki long5ship.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-metabookendandhouse',
    'square',
    ['B3/S23'],
    'metabookendandhouse',
    '2A3.2A$A.A.A.A$2.A.A$.2A.A.A$5.2A!',
    'still · 16 cells',
    'Still_life',
  ], // (LifeWiki metabookendandhouse.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-metabunandhouse',
    'square',
    ['B3/S23'],
    'metabunandhouse',
    '.A3.2A$A.A.A.A$A.A.A$.2A.A.A$5.2A!',
    'still · 16 cells',
    'Still_life',
  ], // (LifeWiki metabunandhouse.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-orthobookendandhouse',
    'square',
    ['B3/S23'],
    'orthobookendandhouse',
    '2A$A.A$2.A2.2A$.2A.A.A$4.A$4.A.A$5.2A!',
    'still · 16 cells',
    'Still_life',
  ], // (LifeWiki orthobookendandhouse.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-orthobunandhouse',
    'square',
    ['B3/S23'],
    'orthobunandhouse',
    '.A$A.A$A.A2.2A$.2A.A.A$4.A$4.A.A$5.2A!',
    'still · 16 cells',
    'Still_life',
  ], // (LifeWiki orthobunandhouse.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-parabookendandhouse',
    'square',
    ['B3/S23'],
    'parabookendandhouse',
    '5.2A$4.A.A$2A2.A$A.A.A.A$2.A2.2A$.2A!',
    'still · 16 cells',
    'Still_life',
  ], // (LifeWiki parabookendandhouse.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-pondbridgewing',
    'square',
    ['B3/S23'],
    'pondbridgewing',
    '.2A$A2.A$A2.A$.2A.2A$4.A.A$4.A2.A$5.2A!',
    'still · 16 cells',
    'Still_life',
  ], // (LifeWiki pondbridgewing.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-pondoncap',
    'square',
    ['B3/S23'],
    'pondoncap',
    '.2A$A2.A.2A$A2.A.A.A$.2A2.A.A$5.2A!',
    'still · 16 cells',
    'Still_life',
  ], // (LifeWiki pondoncap.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-pondonpond',
    'square',
    ['B3/S23'],
    'pondonpond',
    '.2A3.2A$A2.A.A2.A$A2.A.A2.A$.2A3.2A!',
    'still · 16 cells',
    'Still_life',
  ], // (LifeWiki pondonpond.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-tableanddock',
    'square',
    ['B3/S23'],
    'tableanddock',
    '2A2.2A$A4.A$.4A2$.4A$.A2.A!',
    'still · 16 cells',
    'Still_life',
  ], // (LifeWiki tableanddock.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-transbunanddove',
    'square',
    ['B3/S23'],
    'transbunanddove',
    '.A$A.A.2A$A.A.A.A$.2A.A2.A$5.A.A$6.A!',
    'still · 16 cells',
    'Still_life',
  ], // (LifeWiki transbunanddove.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-transmirroredcap',
    'square',
    ['B3/S23'],
    'transmirroredcap',
    '.2A$A.A$A.A.2A$.2A.A.A$4.A.A$4.2A!',
    'still · 16 cells',
    'Still_life',
  ], // (LifeWiki transmirroredcap.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-transmirroredwing',
    'square',
    ['B3/S23'],
    'transmirroredwing',
    '.2A$A2.A.2A$.A.A.A.A$2.2A.A2.A$6.2A!',
    'still · 16 cells',
    'Still_life',
  ], // (LifeWiki transmirroredwing.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-transshipondock',
    'square',
    ['B3/S23'],
    'transshipondock',
    '2A$A.A$.2A2$.4A$A4.A$2A2.2A!',
    'still · 16 cells',
    'Still_life',
  ], // (LifeWiki transshipondock.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-alternate-eater-5',
    'square',
    ['B3/S23'],
    'Alternate eater 5',
    '3.A3.2A$2.A.A3.A$.A.A3.A$.A4.A$2A5.3A$9.A!',
    'still · 17 cells',
    'Still_life',
  ], // (LifeWiki alternateeater5.rle: classified by a simulation, not yet played in the app)
  [
    'b3s23-twin-hat',
    'square',
    ['B3/S23'],
    'Twin hat',
    '2.A3.A$.A.A.A.A$.A.A.A.A$2A.A.A.2A$4.A!',
    'still · 17 cells',
    'Still_life',
  ], // (LifeWiki twinhat.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-long6boat',
    'square',
    ['B3/S23'],
    'long6boat',
    '7.A$6.A.A$5.A.A$4.A.A$3.A.A$2.A.A$.A.A$A.A$2A!',
    'still · 17 cells',
    'Still_life',
  ], // (LifeWiki long6boat.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-paperclipwithtail',
    'square',
    ['B3/S23'],
    'paperclipwithtail',
    '4.2A$2A.A2.A$.A.A.2A$.A.A.A$2.A2.A$3.2A!',
    'still · 17 cells',
    'Still_life',
  ], // (LifeWiki paperclipwithtail.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-superloaf',
    'square',
    ['B3/S23'],
    'superloaf',
    '2.A$.A.A$A.A.A$A.A2.A$.A.2A.A$2.A2.A$3.2A!',
    'still · 17 cells',
    'Still_life',
  ], // (LifeWiki superloaf.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-3blockswithship',
    'square',
    ['B3/S23'],
    '3blockswithship',
    '2A.2A$2A.2A2$2A.2A$2A.A.A$4.2A!',
    'still · 18 cells',
    'Still_life',
  ], // (LifeWiki 3blockswithship.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-dead-spark-coil',
    'square',
    ['B3/S23'],
    'Dead spark coil',
    '2A3.2A$A.A.A.A$2.A.A$A.A.A.A$2A3.2A!',
    'still · 18 cells',
    'Still_life',
  ], // (LifeWiki deadsparkcoil.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-blockonbuntiebun',
    'square',
    ['B3/S23'],
    'blockonbuntiebun',
    '5.A$.2A.A.A$.2A.A.A$4.2A$.3A$A2.A$.2A!',
    'still · 18 cells',
    'Still_life',
  ], // (LifeWiki blockonbuntiebun.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-capanddock',
    'square',
    ['B3/S23'],
    'capanddock',
    '5.2A$.2A.A.A$A.A.A$A.A.A$.2A.A.A$5.2A!',
    'still · 18 cells',
    'Still_life',
  ], // (LifeWiki capanddock.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-cismirroreddove',
    'square',
    ['B3/S23'],
    'cismirroreddove',
    '.A5.A$A.A3.A.A$A2.A.A2.A$.A.A.A.A$2.2A.2A!',
    'still · 18 cells',
    'Still_life',
  ], // (LifeWiki cismirroreddove.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-housebridgehouse',
    'square',
    ['B3/S23'],
    'housebridgehouse',
    '2A$A.A$2.A$A.A.2A$2A.A.A$3.A$3.A.A$4.2A!',
    'still · 18 cells',
    'Still_life',
  ], // (LifeWiki housebridgehouse.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-loaftieeaterwithtail',
    'square',
    ['B3/S23'],
    'loaftieeaterwithtail',
    '2.A$.A.A2.2A$A2.A3.A$.2A.3A$4.A$.3A$.A!',
    'still · 18 cells',
    'Still_life',
  ], // (LifeWiki loaftieeaterwithtail.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-long6barge',
    'square',
    ['B3/S23'],
    'long6barge',
    '8.A$7.A.A$6.A.A$5.A.A$4.A.A$3.A.A$2.A.A$.A.A$A.A$.A!',
    'still · 18 cells',
    'Still_life',
  ], // (LifeWiki long6barge.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-long6ship',
    'square',
    ['B3/S23'],
    'long6ship',
    '2A$A.A$.A.A$2.A.A$3.A.A$4.A.A$5.A.A$6.A.A$7.2A!',
    'still · 18 cells',
    'Still_life',
  ], // (LifeWiki long6ship.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-longhookanddock',
    'square',
    ['B3/S23'],
    'longhookanddock',
    '2A3.2A$A.A.A.A$2.A.A$2.A.A$.2A.A.A$5.2A!',
    'still · 18 cells',
    'Still_life',
  ], // (LifeWiki longhookanddock.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-meta-bunonhoneycombinator',
    'square',
    ['B3/S23'],
    'meta-bunonhoneycombinator',
    '2.2A3.A$.A2.A.A.A$A.A.A.A.A$.A2.A.2A$2.2A!',
    'still · 18 cells',
    'Still_life',
  ], // (LifeWiki meta-bunonhoneycombinator.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-metadoveandhouse',
    'square',
    ['B3/S23'],
    'metadoveandhouse',
    '.A$A.A3.2A$A2.A.A.A$.A.A.A$2.2A.A.A$6.2A!',
    'still · 18 cells',
    'Still_life',
  ], // (LifeWiki metadoveandhouse.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-pondanddock',
    'square',
    ['B3/S23'],
    'pondanddock',
    '.2A3.2A$A2.A.A.A$A2.A.A$.2A2.A$5.A.A$6.2A!',
    'still · 18 cells',
    'Still_life',
  ], // (LifeWiki pondanddock.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-rotatedc',
    'square',
    ['B3/S23'],
    'rotatedc',
    '2A$A.A$2.A2.2A$A.A.A.A$2A2.A$4.A.A$5.2A!',
    'still · 18 cells',
    'Still_life',
  ], // (LifeWiki rotatedc.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-transsnaketiewithship',
    'square',
    ['B3/S23'],
    'transsnaketiewithship',
    '2A2.2A$A2.A.A$.A.2A$2A$2.2A.A$2.A.2A!',
    'still · 18 cells',
    'Still_life',
  ], // (LifeWiki transsnaketiewithship.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-twolongshillelaghs',
    'square',
    ['B3/S23'],
    'twolongshillelaghs',
    '2A2.2A$A2.A.A$.2A$3.2A$A.A2.A$2A2.2A!',
    'still · 18 cells',
    'Still_life',
  ], // (LifeWiki twolongshillelaghs.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-eater-2',
    'square',
    ['B3/S23'],
    'Eater 2',
    '3.A.2A$.3A.2A$A$.3A.2A$3.A.A$3.A.A$4.A!',
    'still · 19 cells',
    'Still_life',
  ], // (LifeWiki eater2.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-bts',
    'square',
    ['B3/S23'],
    'bts',
    '3.2A$3.A2.A$4.3A2$2A.A.2A$A.2A.A$5.A$5.2A!',
    'still · 19 cells',
    'Still_life',
  ], // (LifeWiki bts.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-eater2variant',
    'square',
    ['B3/S23'],
    'eater2variant',
    '2A$A$2.A.2A$.2A.2A2$.2A.2A$2.A.A$2.A.A$3.A!',
    'still · 19 cells',
    'Still_life',
  ], // (LifeWiki eater2variant.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-eater2variant2',
    'square',
    ['B3/S23'],
    'eater2variant2',
    'A2.A.2A$4A.2A2$2.2A.2A$3.A.A$3.A.A$4.A!',
    'still · 19 cells',
    'Still_life',
  ], // (LifeWiki eater2variant2.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-long7boat',
    'square',
    ['B3/S23'],
    'long7boat',
    '8.A$7.A.A$6.A.A$5.A.A$4.A.A$3.A.A$2.A.A$.A.A$A.A$2A!',
    'still · 19 cells',
    'Still_life',
  ], // (LifeWiki long7boat.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-longhorn',
    'square',
    ['B3/S23'],
    'longhorn',
    '.2A3.2A$A2.A.A2.A$2A.A.A.2A$3.A.A$3.A.A$4.A!',
    'still · 19 cells',
    'Still_life',
  ], // (LifeWiki longhorn.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-mangowithblockondock',
    'square',
    ['B3/S23'],
    'mangowithblockondock',
    '.A$A.A$A2.A$.A.A2.2A$2.A4.A$3.4A2$3.2A$3.2A!',
    'still · 19 cells',
    'Still_life',
  ], // (LifeWiki mangowithblockondock.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-xs19-69bo7pic',
    'square',
    ['B3/S23'],
    'xs19_69bo7pic',
    '.2A.2A$A.A.A.A$A3.A2.A$.3A.A.A$3.A.2A!',
    'still · 19 cells',
    'Still_life',
  ], // (LifeWiki xs19_69bo7pic.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-mirrored-dock',
    'square',
    ['B3/S23'],
    'Mirrored dock',
    '2A2.2A$A4.A$.4A2$.4A$A4.A$2A2.2A!',
    'still · 20 cells',
    'Still_life',
  ], // (LifeWiki mirroreddock.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-small-lake',
    'square',
    ['B3/S23'],
    'Small lake',
    '4.A$3.A.A$3.A.A$.2A3.2A$A7.A$.2A3.2A$3.A.A$3.A.A$4.A!',
    'still · 20 cells',
    'Still_life',
  ], // (LifeWiki smalllake.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-spiral',
    'square',
    ['B3/S23'],
    'Spiral',
    '2A4.A$.A2.3A$.A.A$2.A.A$3.A.A$3A2.A$A4.2A!',
    'still · 20 cells',
    'Still_life',
  ], // (LifeWiki spiral.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-centuryeatersl',
    'square',
    ['B3/S23'],
    'centuryeatersl',
    '3.A.2A$3.2A.A2$.5A$A2.A2.A$2A3.A.A$6.2A!',
    'still · 20 cells',
    'Still_life',
  ], // (LifeWiki centuryeatersl.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-long7ship',
    'square',
    ['B3/S23'],
    'long7ship',
    '2A$A.A$.A.A$2.A.A$3.A.A$4.A.A$5.A.A$6.A.A$7.A.A$8.2A!',
    'still · 20 cells',
    'Still_life',
  ], // (LifeWiki long7ship.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-shuriken',
    'square',
    ['B3/S23'],
    'shuriken',
    '3.2A$.3A.A$A4.A$2A3.2A$.A4.A$.A.3A$2.2A!',
    'still · 20 cells',
    'Still_life',
  ], // (LifeWiki shuriken.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-sidesnagger',
    'square',
    ['B3/S23'],
    'sidesnagger',
    '6.A$5.A.A$4.A2.A3.2A$5.2A4.2A$.A$A.A$2A$6.2A$6.2A!',
    'still · 20 cells',
    'Still_life',
  ], // (LifeWiki sidesnagger.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-long8boat',
    'square',
    ['B3/S23'],
    'long8boat',
    '9.A$8.A.A$7.A.A$6.A.A$5.A.A$4.A.A$3.A.A$2.A.A$.A.A$A.A$2A!',
    'still · 21 cells',
    'Still_life',
  ], // (LifeWiki long8boat.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-triloaf2',
    'square',
    ['B3/S23'],
    'triloaf2',
    '.A$A.A$A2.A$.2A.A$3.A.A$3.A2.A$4.2A.A$6.A.A$6.A2.A$7.2A!',
    'still · 21 cells',
    'Still_life',
  ], // (LifeWiki triloaf2.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-bookendssiamesetables',
    'square',
    ['B3/S23'],
    'bookendssiamesetables',
    '2A3.2A$A.A.A.A$2.A.A$.2A.2A$2.A.A$2.A.A$.2A.2A!',
    'still · 22 cells',
    'Still_life',
  ], // (LifeWiki bookendssiamesetables.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-cismirroredworm',
    'square',
    ['B3/S23'],
    'cismirroredworm',
    '.2A$A.A$A4.A$.5A2$.5A$A4.A$A.A$.2A!',
    'still · 22 cells',
    'Still_life',
  ], // (LifeWiki cismirroredworm.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-long8ship',
    'square',
    ['B3/S23'],
    'long8ship',
    '2A$A.A$.A.A$2.A.A$3.A.A$4.A.A$5.A.A$6.A.A$7.A.A$8.A.A$9.2A!',
    'still · 22 cells',
    'Still_life',
  ], // (LifeWiki long8ship.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-transrotatedbookendsiamesetable',
    'square',
    ['B3/S23'],
    'transrotatedbookendsiamesetable',
    '2A$A2.A2.A$.6A2$3.6A$3.A2.A2.A$8.2A!',
    'still · 22 cells',
    'Still_life',
  ], // (LifeWiki transrotatedbookendsiamesetable.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-chucklebait',
    'square',
    ['B3/S23'],
    'chucklebait',
    '6.A$5.A.A$.2A.A.A$A.A.A.A.A$A4.A.2A$.3A.A$3.A.A$4.A!',
    'still · 23 cells',
    'Still_life',
  ], // (LifeWiki chucklebait.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-long9boat',
    'square',
    ['B3/S23'],
    'long9boat',
    '10.A$9.A.A$8.A.A$7.A.A$6.A.A$5.A.A$4.A.A$3.A.A$2.A.A$.A.A$A.A$2A!',
    'still · 23 cells',
    'Still_life',
  ], // (LifeWiki long9boat.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-unnamedsmalllakerelative',
    'square',
    ['B3/S23'],
    'unnamedsmalllakerelative',
    '4.A$3.A.A$3.A.A$.2A.A.2A$A3.A3.A$.2A.A.2A$3.A.A$3.A.A$4.A!',
    'still · 23 cells',
    'Still_life',
  ], // (LifeWiki unnamedsmalllakerelative.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-2by3groupofblocks',
    'square',
    ['B3/S23'],
    '2by3groupofblocks',
    '2A.2A.2A$2A.2A.2A2$2A.2A.2A$2A.2A.2A!',
    'still · 24 cells',
    'Still_life',
  ], // (LifeWiki 2by3groupofblocks.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-fleet',
    'square',
    ['B3/S23'],
    'Fleet',
    '4.2A$3.A.A$3.2A$.2A$A.A5.2A$2A5.A.A$7.2A$5.2A$4.A.A$4.2A!',
    'still · 24 cells',
    'Still_life',
  ], // (LifeWiki fleet.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-honey-farm',
    'square',
    ['B3/S23'],
    'Honey farm',
    '6.A$5.A.A$5.A.A$6.A2$.2A7.2A$A2.A5.A2.A$.2A7.2A2$6.A$5.A.A$5.A.A$6.A!',
    'still · 24 cells',
    'Still_life',
  ], // (LifeWiki honeyfarm.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-lake-2',
    'square',
    ['B3/S23'],
    'Lake 2',
    '4.2A$3.A2.A$3.A2.A$.2A4.2A$A8.A$A8.A$.2A4.2A$3.A2.A$3.A2.A$4.2A!',
    'still · 24 cells',
    'Still_life',
  ], // (LifeWiki lake2.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-foursiamesehats',
    'square',
    ['B3/S23'],
    'foursiamesehats',
    '4.A$3.A.A$3.A.A$.3A.3A$A7.A$.3A.3A$3.A.A$3.A.A$4.A!',
    'still · 24 cells',
    'Still_life',
  ], // (LifeWiki foursiamesehats.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-long9ship',
    'square',
    ['B3/S23'],
    'long9ship',
    '2A$A.A$.A.A$2.A.A$3.A.A$4.A.A$5.A.A$6.A.A$7.A.A$8.A.A$9.A.A$10.2A!',
    'still · 24 cells',
    'Still_life',
  ], // (LifeWiki long9ship.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-superpond',
    'square',
    ['B3/S23'],
    'superpond',
    '3.2A$2.A2.A$.A.2A.A$A.A2.A.A$A.A2.A.A$.A.2A.A$2.A2.A$3.2A!',
    'still · 24 cells',
    'Still_life',
  ], // (LifeWiki superpond.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-long10boat',
    'square',
    ['B3/S23'],
    'long10boat',
    '11.A$10.A.A$9.A.A$8.A.A$7.A.A$6.A.A$5.A.A$4.A.A$3.A.A$2.A.A$.A.A$A.A$2A!',
    'still · 25 cells',
    'Still_life',
  ], // (LifeWiki long10boat.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-mickey-mouse',
    'square',
    ['B3/S23'],
    'Mickey Mouse',
    '.2A4.2A$A2.A2.A2.A$A2.4A2.A$.2A4.2A$3.4A$3.A2.A$4.2A!',
    'still · 26 cells',
    'Still_life',
  ], // (LifeWiki mickeymouse.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-long10ship',
    'square',
    ['B3/S23'],
    'long10ship',
    '11.2A$10.A.A$9.A.A$8.A.A$7.A.A$6.A.A$5.A.A$4.A.A$3.A.A$2.A.A$.A.A$A.A$2A!',
    'still · 26 cells',
    'Still_life',
  ], // (LifeWiki long10ship.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-r49catalyst',
    'square',
    ['B3/S23'],
    'r49catalyst',
    '13.A$11.3A$3.2A5.A$.3A.A4.2A$A4.A$.3A.A.2A$3.A.A2.A$6.2A!',
    'still · 26 cells',
    'Still_life',
  ], // (LifeWiki r49catalyst.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-7by9eater',
    'square',
    ['B3/S23'],
    '7by9eater',
    '.A3.2A$A.A3.A$2A3.A$4.A$5A.A$A4.2A$.3A$3.A.2A$4.A.A!',
    'still · 27 cells',
    'Still_life',
  ], // (LifeWiki 7by9eater.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-hatsiamesevase',
    'square',
    ['B3/S23'],
    'hatsiamesevase',
    '.2A3.2A$A2.A.A2.A$2A.A.A.2A$3.A.A$3.A.A$2.2A.2A$3.A.A$3.A.A$4.A!',
    'still · 27 cells',
    'Still_life',
  ], // (LifeWiki hatsiamesevase.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-4eaters',
    'square',
    ['B3/S23'],
    '4eaters',
    '3.A7.A$.3A7.3A$A13.A$2A11.2A8$2A11.2A$A13.A$.3A7.3A$3.A7.A!',
    'still · 28 cells',
    'Still_life',
  ], // (LifeWiki 4eaters.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-7x7maxdensity',
    'square',
    ['B3/S23'],
    '7x7maxdensity',
    'A.2A.2A$2A.A.A$3.A2.A$3A.3A$A2.A$.A.A.2A$2A.2A.A!',
    'still · 28 cells',
    'Still_life',
  ], // (LifeWiki 7x7maxdensity.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-bakery',
    'square',
    ['B3/S23'],
    'Bakery',
    '4.2A$3.A2.A$3.A.A$.2A.A3.A$A2.A3.A.A$A.A3.A2.A$.A3.A.2A$4.A.A$3.A2.A$4.2A!',
    'still · 28 cells',
    'Still_life',
  ], // (LifeWiki bakery.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-foursnakesaroundblock',
    'square',
    ['B3/S23'],
    'foursnakesaroundblock',
    '2.2A.A$2.A.2A$2A4.2A$.A.2A2.A$A2.2A.A$2A4.2A$2.2A.A$2.A.2A!',
    'still · 28 cells',
    'Still_life',
  ], // (LifeWiki foursnakesaroundblock.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-oquadloaf',
    'square',
    ['B3/S23'],
    'oquadloaf',
    '5.A$4.A.A$3.A2.A$2.A.2A.2A$.A.A2.A2.A$A2.A2.A.A$.2A.2A.A$3.A2.A$3.A.A$4.A!',
    'still · 28 cells',
    'Still_life',
  ], // (LifeWiki oquadloaf.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-zquadloaf',
    'square',
    ['B3/S23'],
    'zquadloaf',
    '5.A$4.A.A$3.A2.A$2.A.2A$.A.A$A2.A$.2A.2A$3.A2.A$3.A.A$.2A.A$A2.A$A.A$.A!',
    'still · 28 cells',
    'Still_life',
  ], // (LifeWiki zquadloaf.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-29bitstilllifeno1',
    'square',
    ['B3/S23'],
    '29bitstilllifeno1',
    '5.A$4.A.A$2A.A.A.A$2A.A.A.A$3.A.2A$2A.A$2A.A$3.A.2A$3.A2.A$4.2A!',
    'still · 29 cells',
    'Still_life',
  ], // (LifeWiki 29bitstilllifeno1.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-driftyeater3variant',
    'square',
    ['B3/S23'],
    'driftyeater3variant',
    '7.2A$2.2A2.A.A$2.A3.A$3.3A.4A$5.A.A2.A$.3A.A.A$A2.A.2A$2A!',
    'still · 29 cells',
    'Still_life',
  ], // (LifeWiki driftyeater3variant.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-clips',
    'square',
    ['B3/S23'],
    'clips',
    '.2A3.2A$A2.A.A2.A$2A.A.A.2A$3.A.A$2A.A.A.2A$A2.A.A2.A$.2A3.2A!',
    'still · 30 cells',
    'Still_life',
  ], // (LifeWiki clips.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-31-4',
    'square',
    ['B3/S23'],
    '31.4',
    '2.2A$2.A.A$4.A4.2A$4A.2A2.A2.A$A2.A.A.A.A.2A$3.A.A.A.A$4.2A.A.A$8.A!',
    'still · 31 cells',
    'Still_life',
  ], // (LifeWiki 31.4.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-eater-3',
    'square',
    ['B3/S23'],
    'Eater 3',
    '9.2A$4.2A2.A2.A$.A2.A4.A.A$A.A.A5.A$.A2.A.2A$4.A2.A$5.A4.A$6.5A2$8.A$7.A.A$8.A!',
    'still · 31 cells',
    'Still_life',
  ], // (LifeWiki eater3.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-ariesbetwixttwoblocks',
    'square',
    ['B3/S23'],
    'ariesbetwixttwoblocks',
    '.2A3.2A$A2.A.A2.A$2A.A.A.2A$3.A.A$3.A.A$2A.A.A.2A$2A.A.A.2A$4.A!',
    'still · 31 cells',
    'Still_life',
  ], // (LifeWiki ariesbetwixttwoblocks.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-triple-pseudo-still-life',
    'square',
    ['B3/S23'],
    'Triple pseudo still life',
    '6.2A$2.A.A2.A$.A.2A.A$.A4.2A$2A.2A$3.2A.2A$2A4.A$.A.2A.A$A2.A.A$2A!',
    'still · 32 cells',
    'Still_life',
  ], // (LifeWiki triplepseudostilllife.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-inflected30greatsym',
    'square',
    ['B3/S23'],
    'inflected30greatsym',
    '2.A3.A$.A.A.A.A$A2.A.A2.A$2A.A.A.2A$3.A.A$2A.A.A.2A$A2.A.A2.A$.2A3.2A!',
    'still · 32 cells',
    'Still_life',
  ], // (LifeWiki inflected30greatsym.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-landoflakes',
    'square',
    ['B3/S23'],
    'landoflakes',
    '8.2A$7.A2.A$7.A2.A$8.2A.2A$10.A2.A$10.A2.A$11.2A$.2A$A2.A$A2.A$.2A.2A$3.A2.A$3.A2.A$4.2A!',
    'still · 32 cells',
    'Still_life',
  ], // (LifeWiki landoflakes.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-quad-pseudo-still-life',
    'square',
    ['B3/S23'],
    'Quad pseudo still life',
    '8.2A$3.2A.A2.A$3.A.2A.A$8.2A$3.A.2A3.A$.3A.2A.2A$A7.A$.3A.2A.A$3.A.A.A!',
    'still · 34 cells',
    'Still_life',
  ], // (LifeWiki quadpseudostilllife.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-cismirroredelfshoe',
    'square',
    ['B3/S23'],
    'cismirroredelfshoe',
    '2.2A.2A$.A.A.A.A$.A.A.A.A$2A.A.A.2A$3.A.A$2A.A.A.2A$A2.A.A2.A$.2A3.2A!',
    'still · 34 cells',
    'Still_life',
  ], // (LifeWiki cismirroredelfshoe.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-houseonhousesiamesetableontableweldhatsiamesehat',
    'square',
    ['B3/S23'],
    'houseonhousesiamesetableontableweldhatsiamesehat',
    '.2A.2A$.A3.A$2.3A2$2.3A$.A3.A$.2A.2A$2.A.A$2.A.A$.2A.2A$A5.A$.5A$3.A!',
    'still · 34 cells',
    'Still_life',
  ], // (LifeWiki houseonhousesiamesetableontableweldhatsiamesehat.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-9blocks',
    'square',
    ['B3/S23'],
    '9blocks',
    '2A.2A.2A$2A.2A.2A2$2A.2A.2A$2A.2A.2A2$2A.2A.2A$2A.2A.2A!',
    'still · 36 cells',
    'Still_life',
  ], // (LifeWiki 9blocks.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-symmetricalsynapse',
    'square',
    ['B3/S23'],
    'symmetricalsynapse',
    '.A.A.A.A$A.2A.2A.A$A7.A$.7A2$.7A$A7.A$A.2A.2A.A$.A.A.A.A!',
    'still · 38 cells',
    'Still_life',
  ], // (LifeWiki symmetricalsynapse.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-eater-4',
    'square',
    ['B3/S23'],
    'Eater 4',
    '3.2A$3.A$2A.A$A2.2A$.2A4.A$3.5A$3.A4.2A$4.2A2.A$6.A.A$6.A.A.A2.A$7.2A.4A$9.A$9.A.A$10.2A!',
    'still · 40 cells',
    'Still_life',
  ], // (LifeWiki eater4.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-cismirroredwormsiamesecismirroredworm',
    'square',
    ['B3/S23'],
    'cismirroredwormsiamesecismirroredworm',
    '.2A5.2A$A.A5.A.A$A4.A4.A$.9A2$.9A$A4.A4.A$A.A5.A.A$.2A5.2A!',
    'still · 40 cells',
    'Still_life',
  ], // (LifeWiki cismirroredwormsiamesecismirroredworm.cells: classified by a simulation, not yet played in the app)
  [
    'b3s23-omnibus',
    'square',
    ['B3/S23'],
    'omnibus',
    '.2A3.2A$.A.A.A.A$3.A.A$3.A.A$2A.A.A.2A$2A.A.A.2A$3.A.A$2A.A.A.2A$A2.A.A2.A$.2A3.2A!',
    'still · 40 cells',
    'Still_life',
  ], // (LifeWiki omnibus.cells: classified by a simulation, not yet played in the app)
  ['b36s23-p7', 'square', ['B36/S23'], 'P7', '2A.A$.A$5.A$3.A.2A!', 'period 7 · 8 cells', 'Oscillator'], // (Catagolue xp7_13090c8)
  ['b36s23-oscillator', 'square', ['B36/S23'], 'Oscillator', '3.A.A$4A.A$3.A.A!', 'period 2 · 9 cells', 'Oscillator'], // (Catagolue xp2_222707)
  [
    'b2s345c4-oscillator-21',
    'square',
    ['B2/S345/C4'],
    'Oscillator',
    '.BA$ACA.C$B.3AB$ACA.C$.BA!',
    'period 4 · 21 cells',
    'Oscillator',
  ], // (Catagolue xp4_a0v44_4rwa4_4hx4)
  [
    'b2s345c4-oscillator-24',
    'square',
    ['B2/S345/C4'],
    'Oscillator',
    '.BC.A$A.3A.C$.2A.2AB$C.3A.A$.B.A$2.A!',
    'period 4 · 24 cells',
    'Oscillator',
  ], // (Catagolue xp4_24eqf48zw1_8h1x6_0hy04)
  ['b3s2i34q-bipole', 'square', ['B3/S2-i34q'], 'Bipole', '2A$A.A2$2.A.A$3.2A!', 'period 2 · 8 cells', 'Oscillator'], // (Catagolue xp2_31ago)
  [
    'b3s2i34q-oscillator',
    'square',
    ['B3/S2-i34q'],
    'Oscillator',
    'A3.A$.A.2A$.2A.A$.A3.A!',
    'period 6 · 10 cells',
    'Oscillator',
  ], // (Catagolue xp6_1e4278)
  [
    'b2i34cs2i3-cap-oscillator',
    'square',
    ['B2i34c/S2-i3'],
    'Cap oscillator',
    '.2A$A.A$A.A$.2A!',
    'period 4 · 8 cells',
    'Oscillator',
  ], // (Catagolue xp4_69f)
  [
    'b2i34cs2i3-oscillator-12',
    'square',
    ['B2i34c/S2-i3'],
    'Oscillator',
    '.2A$2.2A$4A$2.2A$.2A!',
    'period 10 · 12 cells',
    'Oscillator',
  ], // (Catagolue xp10_4lve)
  ['hexclassic-xp2-13', 'hex', ['B2/S34'], 'P2', '.A$2A!', 'period 2 · 3 cells', 'Oscillator'], // (Catagolue xp2_13, on hexagons)
  ['hexclassic-xp2-145', 'hex', ['B2/S34'], 'P2', '2.A2$A.A$.A!', 'period 2 · 4 cells', 'Oscillator'], // (Catagolue xp2_145, on hexagons)
  ['hexclassic-xp4-14g', 'hex', ['B2/S34'], 'P4', 'A$.A$2.A!', 'period 4 · 3 cells', 'Oscillator'], // (Catagolue xp4_14g, on hexagons)
  ['hexclassic-xp4-md', 'hex', ['B2/S34'], 'P4', '.A2$2A$2A2$A!', 'period 4 · 6 cells', 'Oscillator'], // (Catagolue xp4_md, on hexagons)
  ['hexlife-xp2-145', 'hex', ['B24/S35'], 'P2', '2.A2$A.A$.A!', 'period 2 · 4 cells', 'Oscillator'], // (Catagolue xp2_145, on hexagons)
  ['hexlife-xp2-13', 'hex', ['B24/S35'], 'P2', '.A$2A!', 'period 2 · 3 cells', 'Oscillator'], // (Catagolue xp2_13, on hexagons)
  ['hexlife-xp2-33', 'hex', ['B24/S35'], 'P2', '.A$2A$A!', 'period 2 · 4 cells', 'Oscillator'], // (Catagolue xp2_33, on hexagons)
  ['hexlife-xp4-1f', 'hex', ['B24/S35'], 'P4', '.A$2A$.A$.A!', 'period 4 · 5 cells', 'Oscillator'], // (Catagolue xp4_1f, on hexagons)
];
