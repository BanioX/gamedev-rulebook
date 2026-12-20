/** Player and arena values. Change here, then run npm run sim and npm run wiki. */
export const TICK = 1 / 60;
/** Arena in landscape; on a portrait screen it turns upright (arenaFor). */
export const ARENA = { w: 960, h: 540 };
export const arenaFor = (viewW: number, viewH: number) => (viewH > viewW ? { w: ARENA.h, h: ARENA.w } : { ...ARENA });

export const PLAYER = {
  radius: 12,
  speed: 190,
  hp: 5,
  /** seconds without damage after a hit */
  invulnerable: 1,
};

export const SPAWN = {
  /** enemies per second at the start and how much it grows per minute */
  rate: 0.8,
  growthPerMinute: 1.2,
  /** never more than this many enemies at once (frame budget on phones) */
  maxAlive: 220,
};
