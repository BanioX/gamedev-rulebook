/**
 * The save: versioned, with migration, no storage API (src/platform/storage.ts reads and writes).
 * New field: default in fresh(). Changed shape: raise SAVE_VERSION, one step in migrate(),
 * one test in tests/unit/save.test.ts. Never take anything away from the player.
 * Device settings (language, FPS overlay) are not part of the save.
 */
export const SAVE_VERSION = 1;

export interface SaveData {
  version: number;
  runs: number;
  totalKills: number;
  bestTime: number;
  bestKills: number;
}

export function fresh(): SaveData {
  return { version: SAVE_VERSION, runs: 0, totalKills: 0, bestTime: 0, bestKills: 0 };
}

const num = (v: unknown, fallback: number): number => (typeof v === 'number' && Number.isFinite(v) && v >= 0 ? v : fallback);

/** Takes anything (empty, broken, old) and returns a valid current save. Never throws. */
export function migrate(raw: unknown): SaveData {
  const base = fresh();
  if (!raw || typeof raw !== 'object') return base;
  const s = { ...(raw as Record<string, unknown>) };
  // Steps go here, oldest first, for example:
  // if (v < 2) { s.coins = s.gold; delete s.gold; v = 2; }
  return {
    version: SAVE_VERSION,
    runs: num(s.runs, base.runs),
    totalKills: num(s.totalKills, base.totalKills),
    bestTime: num(s.bestTime, base.bestTime),
    bestKills: num(s.bestKills, base.bestKills),
  };
}

/** Book a finished run. Returns true when it set a new best time. */
export function recordRun(save: SaveData, time: number, kills: number): boolean {
  save.runs++;
  save.totalKills += kills;
  save.bestKills = Math.max(save.bestKills, kills);
  const record = time > save.bestTime;
  if (record) save.bestTime = time;
  return record;
}
