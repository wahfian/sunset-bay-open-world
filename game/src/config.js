// Sunset Bay: every tuning number, colour and story beat in one place.
// Top-down open world, 6400 x 4800 world units; the renderer scales a 1280x720
// logical view to the window, so no rule below depends on the screen size.
// The original bay city (x 0–3200, y 0–2400) is unchanged; the expansion
// adds Frontier Town to the south and a desert frontier east of the river.
export const WORLD = { width: 6400, height: 4800 };
export const VIEW = { width: 1280, height: 720 };
export const STEP = 1 / 60;
export const ROAD_WIDTH = 96;
export const ROADS_X = [200, 600, 1000, 1400, 1800, 2200, 2600, 3000];
export const ROADS_Y = [200, 600, 1000, 1400, 1800, 2200];

// Second town, south of the city (x 0–3200, y 2400–4800).
export const TOWN_ROADS_X = [400, 1000, 1600, 2200, 2800];
export const TOWN_ROADS_Y = [2800, 3400, 4000, 4600];
// Dirt roads out east, past the river: one east–west track and one
// north–south track through the desert.
export const FRONTIER_ROADS = {
  horizontal: { y: 900, x0: 3440, x1: 6400 },
  vertical: { x: 4800, y0: 0, y1: 2400 },
};
// The river that splits the city and town (west) from the desert (east).
// Two bridges cross it: y 1140–1260 and y 3540–3660.
export const RIVER = {
  x0: 3300,
  x1: 3440,
  bridges: [
    { y0: 1140, y1: 1260 },
    { y0: 3540, y1: 3660 },
  ],
};

export const PLAYER = {
  radius: 14,
  walkSpeed: 210,
  runSpeed: 330,
  health: 100,
  punchRange: 34,
  punchDamage: 25,
  shootCooldown: 0.28,
  bulletSpeed: 720,
};

export const CAR = {
  length: 64,
  width: 30,
  accel: 420,
  brake: 620,
  maxSpeed: 520,
  reverseSpeed: 180,
  turnRate: 2.6,
  trafficSpeed: 150,
  policeSpeed: 560,
};

// Horses: faster than running, slower than a car; Shift gallops.
export const HORSE = {
  speed: 420,
  gallopSpeed: 480,
  mountRange: 70,
};

export const WANTED = {
  max: 5,
  decaySeconds: 26,
  policePerStar: 2,
  maxPolice: 8,
};

export const SAVE_KEY = 'sunset-bay.save.v1';
export const BEST_KEY = 'sunset-bay.best';

export const PALETTE = {
  grass: '#3d7a4a',
  grassDark: '#356b40',
  sand: '#d9c27a',
  water: '#2b6cb0',
  road: '#33373d',
  roadEdge: '#4a4f57',
  lane: '#e8d44d',
  sidewalk: '#9aa0a6',
  building: ['#b5654a', '#7a6a9b', '#4a7a9b', '#9b8a4a', '#8a4a5a', '#5a8a6a'],
  roof: '#2f333a',
  park: '#2f6b3a',
  player: '#ffd23f',
  playerCar: '#ffcf3f',
  police: '#2b4acb',
  policeLight: '#ff3b30',
  traffic: ['#c0392b', '#2980b9', '#27ae60', '#8e44ad', '#e67e22', '#ecf0f1', '#16a085'],
  ped: ['#f1c40f', '#e74c3c', '#3498db', '#9b59b6', '#1abc9c', '#fd79a8'],
  horse: ['#8a5a2b', '#6b4423', '#a67c52', '#5a3a1a', '#f5f0e6'],
  horseDark: '#4a2f16',
  dirt: '#b98d4f',
  desert: '#d9b878',
  forestFloor: '#2f6b3a',
  hill: '#8a7a5a',
  cactus: '#2f7a3a',
  fence: '#7a5a30',
  hud: '#10141b',
  text: '#eef1f5',
  muted: '#9aa3b2',
  gold: '#f2c94c',
  danger: '#e5534b',
  mission: '#4fc3f7',
};

export const FONT = 'system-ui, -apple-system, "Segoe UI", sans-serif';

// The story: Mara Voss, a getaway driver new to Sunset Bay, takes jobs from
// fixer Dana Cole. Nine missions, in order; each pays cash and unlocks the next.
// The first five are the original bay jobs; the last four head out west to
// Frontier Town, Dusty Ranch and the desert — on horseback where it counts.
export const MISSIONS = [
  {
    id: 'first-ride',
    title: 'First Ride',
    reward: 150,
    briefing: 'Dana needs a driver. Steal the yellow coupe by the marina and bring it to her garage.',
    steps: [
      { type: 'steal', text: 'Steal the yellow coupe near the marina', x: 2600, y: 2100 },
      { type: 'goto', text: 'Drive the coupe to Dana\u2019s garage', x: 1000, y: 600 },
    ],
  },
  {
    id: 'delivery-run',
    title: 'Delivery Run',
    reward: 250,
    briefing: 'A package for the pier. Pick it up downtown, deliver it in 90 seconds, and stay clean.',
    steps: [
      { type: 'goto', text: 'Pick up the package downtown', x: 1400, y: 1000, onFootOk: true },
      { type: 'deliver', text: 'Deliver the package to the pier', x: 600, y: 2200, time: 90 },
    ],
  },
  {
    id: 'getaway',
    title: 'Getaway',
    reward: 300,
    briefing: 'The cops saw the delivery. Lose a 2-star wanted level — hide, or outrun them.',
    steps: [
      { type: 'wanted', text: 'Reach wanted level 2, then lose the cops', stars: 2 },
    ],
  },
  {
    id: 'the-take',
    title: 'The Take',
    reward: 450,
    briefing: 'Three cash bags are stashed around the bay. Grab them all while the police close in.',
    steps: [
      { type: 'collect', text: 'Collect the cash bags (0/3)', x: 600, y: 600, count: 3 },
    ],
  },
  {
    id: 'sunset-heist',
    title: 'Sunset Heist',
    reward: 800,
    briefing: 'One last job: hit the Bay Bank, grab the loot, and escape to the safehouse with 3 stars on you.',
    steps: [
      { type: 'goto', text: 'Reach the Bay Bank', x: 1800, y: 1400, onFootOk: true },
      { type: 'collect', text: 'Grab the loot (0/1)', x: 1800, y: 1400, count: 1 },
      { type: 'escape', text: 'Escape to the safehouse with the loot', x: 3000, y: 200, stars: 3 },
    ],
  },
  {
    id: 'horse-delivery',
    title: 'Horse Delivery',
    reward: 300,
    briefing: 'Dana has a side job out west: the pinto in Frontier Town belongs at Dusty Ranch. Ride it there — no car, just you and the horse.',
    steps: [
      { type: 'goto', text: 'Find the pinto at the Frontier Town corral', x: 1600, y: 3800, onFootOk: true },
      { type: 'ride', text: 'Ride the pinto to Dusty Ranch', x: 4700, y: 700 },
    ],
  },
  {
    id: 'bandit-chase',
    title: 'Bandit Chase',
    reward: 400,
    briefing: 'A bandit on horseback robbed the Frontier Town bank and fled east into the desert. Run him down — you will need a horse or a car to catch him.',
    steps: [
      { type: 'chase', text: 'Run down the mounted bandit', x: 4200, y: 900 },
    ],
  },
  {
    id: 'frontier-delivery',
    title: 'Frontier Delivery',
    reward: 350,
    briefing: 'A package for Frontier Town. Pick it up downtown, deliver it in 120 seconds.',
    steps: [
      { type: 'goto', text: 'Pick up the package downtown', x: 1400, y: 1000, onFootOk: true },
      { type: 'deliver', text: 'Deliver the package to Frontier Town', x: 1200, y: 3200, time: 120 },
    ],
  },
  {
    id: 'desert-derby',
    title: 'Desert Derby',
    reward: 500,
    briefing: 'The ranch hands bet you cannot beat the desert derby: from the ranch gate to the river bridge on horseback in 15 seconds.',
    steps: [
      { type: 'goto', text: 'Reach the ranch gate', x: 4400, y: 500, onFootOk: true },
      { type: 'ride', text: 'Race to the river bridge on horseback (15s)', x: 3400, y: 1200, time: 15 },
    ],
  },
];

export const DISTRICTS = [
  { name: 'Marina', x: 2400, y: 2000, w: 800, h: 400 },
  { name: 'Downtown', x: 1200, y: 800, w: 800, h: 800 },
  { name: 'Bay Bank', x: 1700, y: 1300, w: 200, h: 200 },
  { name: 'The Pier', x: 400, y: 2000, w: 400, h: 400 },
  { name: 'Safehouse', x: 2900, y: 100, w: 200, h: 200 },
  { name: 'Frontier Town', x: 800, y: 3000, w: 800, h: 600 },
  { name: 'Dusty Ranch', x: 4200, y: 400, w: 500, h: 200 },
  { name: 'Pine Forest', x: 100, y: 3600, w: 800, h: 800 },
];
