import { describe, expect, it } from 'vitest';
import { fresh, migrate, recordRun, SAVE_VERSION } from '../../src/core/save';

describe('save', () => {
  it('fresh save has the current version', () => {
    expect(fresh().version).toBe(SAVE_VERSION);
  });
  it('empty and broken data give a fresh save', () => {
    for (const raw of [null, undefined, 42, 'x', [], {}]) expect(migrate(raw)).toEqual(fresh());
  });
  it('keeps valid values and repairs broken ones', () => {
    const s = migrate({ version: 1, runs: 3, totalKills: 'many', bestTime: -5, bestKills: 12 });
    expect(s).toEqual({ ...fresh(), runs: 3, bestKills: 12 });
  });
  it('round trip through JSON keeps everything', () => {
    const s = fresh();
    recordRun(s, 95, 40);
    expect(migrate(JSON.parse(JSON.stringify(s)))).toEqual(s);
  });
  it('a run never lowers a best value', () => {
    const s = fresh();
    expect(recordRun(s, 100, 50)).toBe(true);
    expect(recordRun(s, 60, 10)).toBe(false);
    expect(s).toMatchObject({ runs: 2, totalKills: 60, bestTime: 100, bestKills: 50 });
  });
});
