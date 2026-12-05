// Core tables: origins, ranks, rivals, income. Text lives in src/lang/*.
export const TOTAL_TURNS = 48;
export const DEBUT_DEADLINE = 12;
export const RENEWAL_TURN = 25;
export const HARD_UNLOCK = 6;
export const EVENT_EVERY = 2;
export const STATS = ['pop', 'image', 'visual', 'skill', 'savvy', 'trust', 'health', 'heat'];
export const STAT_CAP = { pop: 150 };

const base = { pop: 10, image: 15, visual: 22, skill: 20, savvy: 14, trust: 15, health: 80, heat: 0 };
export const ORIGINS = {
  legacy: { icon: '🌟', money: [65, 95], stats: { ...base, trust: 32 } },
  rich: { icon: '💎', money: [160, 240], stats: { ...base, visual: 26, skill: 15, heat: 12 } },
  artkid: { icon: '🎻', money: [25, 35], stats: { ...base, skill: 32, image: 25 } },
  street: { icon: '🚌', money: [15, 25], stats: { ...base, savvy: 26, health: 100, skill: 18, trust: 12 } },
  fansite: { icon: '📷', money: [40, 60], stats: { ...base, savvy: 30, pop: 14, skill: 16 } },
  dancer: { icon: '🕺', money: [20, 35], stats: { ...base, skill: 30, health: 92, image: 8 } },
  childactor: { icon: '🎬', money: [70, 100], stats: { ...base, pop: 18, visual: 27, skill: 14, heat: 10 } },
  returnee: { icon: '✈️', money: [50, 80], stats: { ...base, savvy: 22, visual: 24, trust: 8 } },
};

// Requirement to reach each rank (index = rank).
export const RANKS = [
  {},
  { pop: 15 },
  { pop: 25, skill: 30 },
  { pop: 40, image: 15 },
  { pop: 55, image: 25 },
  { pop: 70, image: 35 },
  { pop: 85, image: 45 },
  { pop: 100, image: 60 },
  { pop: 120, image: 75, flag: 'titleTrack' },
];
export const DEBUT_RANK = 2;
export const INCOME = [0, 0, 10, 20, 30, 45, 60, 80, 100];

export const RIVALS = [
  { id: 'queen', icon: '👑', host: 20 },
  { id: 'ace', icon: '🔥', host: 35 },
  { id: 'friend', icon: '🤝', host: 5 },
  { id: 'reporter', icon: '📰', host: 10 },
  { id: 'junior', icon: '🌱', host: 0, fromRank: 4 },
];
export const SCHEMES = {
  rumor: { image: -6, heat: 8 },
  sabotage: { health: -10 },
  steal: { pop: -6 },
};
