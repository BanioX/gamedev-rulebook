import { describe, expect, it } from 'vitest';
import { botMove } from '../../src/core/bot';
import { createWorld, step } from '../../src/core/world';
import { ARENA, arenaFor, PLAYER } from '../../src/data/tuning';

const run = (seed: number, seconds: number) => {
  const w = createWorld(seed);
  for (let i = 0; i < seconds * 60 && !w.over; i++) step(w, botMove(w));
  return w;
};

describe('world', () => {
  it('same seed, same run', () => {
    const a = run(5, 60);
    const b = run(5, 60);
    expect([a.time, a.kills, a.player.hp, a.enemies.length]).toEqual([b.time, b.kills, b.player.hp, b.enemies.length]);
  });
  it('the weapon kills enemies', () => {
    expect(run(1, 30).kills).toBeGreaterThan(0);
  });
  it('the player stays inside the arena', () => {
    const w = createWorld(1);
    for (let i = 0; i < 600; i++) step(w, { x: -1, y: -1 });
    expect(w.player.x).toBeGreaterThanOrEqual(PLAYER.radius);
    expect(w.player.y).toBeGreaterThanOrEqual(PLAYER.radius);
    expect(w.player.x).toBeLessThanOrEqual(ARENA.w);
  });
  it('a portrait arena stands upright', () => {
    const w = createWorld(1, arenaFor(390, 844));
    expect(w.arena.h).toBeGreaterThan(w.arena.w);
    expect([w.player.x, w.player.y]).toEqual([w.arena.w / 2, w.arena.h / 2]);
  });
  it('standing still ends the run in time', () => {
    const w = createWorld(2);
    for (let i = 0; i < 60 * 60 * 10 && !w.over; i++) step(w, { x: 0, y: 0 });
    expect(w.over).toBe(true);
  });
});
