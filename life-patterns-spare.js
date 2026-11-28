// Life's patterns for Draw found and checked in the app (tools/catagolue.py, its checkPatterns), not taken in: DRAW_PATTERNS' own
// format (see main.js), a line each, its source after it. Never loaded by the app (no page, no bundle): kept beside it for
// the searches it holds. A pattern is taken in by moving its line to the end of DRAW_PATTERNS (never before others: a Patterns
// link names a rule's patterns by their place).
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
];
