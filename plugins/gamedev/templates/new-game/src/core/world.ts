/**
 * The game world without Phaser or DOM: state in, state out. The view only reads it.
 * Fixed tick (TICK), seeded random: the same seed and inputs give the same run.
 */
import { ENEMIES, type EnemyDef } from '../data/enemies';
import { ARENA, PLAYER, SPAWN, TICK } from '../data/tuning';
import { WEAPONS, type WeaponDef } from '../data/weapons';
import { createRng, type Rng } from './rng';

export interface Enemy {
  def: EnemyDef;
  x: number;
  y: number;
  hp: number;
}
export interface Shot {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  damage: number;
}
export interface Move {
  x: number;
  y: number;
}
export interface World {
  time: number;
  arena: { w: number; h: number };
  rng: Rng;
  player: { x: number; y: number; hp: number; hurt: number; cooldown: number };
  weapon: WeaponDef;
  enemies: Enemy[];
  shots: Shot[];
  kills: number;
  spawnAcc: number;
  over: boolean;
}

export function createWorld(seed: number, arena = ARENA): World {
  return {
    time: 0,
    arena: { ...arena },
    rng: createRng(seed),
    player: { x: arena.w / 2, y: arena.h / 2, hp: PLAYER.hp, hurt: 0, cooldown: 0 },
    weapon: WEAPONS[0],
    enemies: [],
    shots: [],
    kills: 0,
    spawnAcc: 0,
    over: false,
  };
}

/** Enemies per second at a given time. */
export const spawnRate = (time: number): number => SPAWN.rate + (SPAWN.growthPerMinute * time) / 60;

function pickEnemy(w: World): EnemyDef {
  const minute = w.time / 60;
  const pool = ENEMIES.filter((e) => e.from <= minute);
  let roll = w.rng.next() * pool.reduce((sum, e) => sum + e.weight, 0);
  for (const e of pool) {
    roll -= e.weight;
    if (roll <= 0) return e;
  }
  return pool[0];
}

export function spawnEnemy(w: World, def = pickEnemy(w)): void {
  // On a random edge of the arena
  const side = Math.floor(w.rng.next() * 4);
  const along = w.rng.next();
  const { w: aw, h: ah } = w.arena;
  const x = side === 0 ? 0 : side === 1 ? aw : along * aw;
  const y = side === 2 ? 0 : side === 3 ? ah : along * ah;
  w.enemies.push({ def, x, y, hp: def.hp });
}

function nearest(w: World): Enemy | null {
  let best: Enemy | null = null;
  let bestD = Infinity;
  for (const e of w.enemies) {
    const d = (e.x - w.player.x) ** 2 + (e.y - w.player.y) ** 2;
    if (d < bestD) {
      bestD = d;
      best = e;
    }
  }
  return best && bestD <= w.weapon.range ** 2 ? best : null;
}

/** Advance the world by one tick. `move` is the wanted direction, length 0 to 1. */
export function step(w: World, move: Move): void {
  if (w.over) return;
  const p = w.player;
  w.time += TICK;

  // Move the player inside the arena
  const len = Math.hypot(move.x, move.y);
  if (len > 0) {
    const k = Math.min(1, len) / len;
    p.x = Math.max(PLAYER.radius, Math.min(w.arena.w - PLAYER.radius, p.x + move.x * k * PLAYER.speed * TICK));
    p.y = Math.max(PLAYER.radius, Math.min(w.arena.h - PLAYER.radius, p.y + move.y * k * PLAYER.speed * TICK));
  }

  // Spawn
  w.spawnAcc += spawnRate(w.time) * TICK;
  while (w.spawnAcc >= 1) {
    w.spawnAcc -= 1;
    if (w.enemies.length < SPAWN.maxAlive) spawnEnemy(w);
  }

  // Fire at the nearest enemy
  p.cooldown -= TICK;
  const target = p.cooldown <= 0 ? nearest(w) : null;
  if (target) {
    const d = Math.hypot(target.x - p.x, target.y - p.y) || 1;
    const sp = w.weapon.speed;
    w.shots.push({ x: p.x, y: p.y, vx: ((target.x - p.x) / d) * sp, vy: ((target.y - p.y) / d) * sp, life: w.weapon.range / sp, damage: w.weapon.damage });
    p.cooldown = 1 / w.weapon.rate;
  }

  // Shots fly and hit (swap-remove keeps the arrays short without new allocations)
  for (let i = w.shots.length - 1; i >= 0; i--) {
    const s = w.shots[i];
    s.x += s.vx * TICK;
    s.y += s.vy * TICK;
    s.life -= TICK;
    let hit = false;
    for (const e of w.enemies) {
      if ((e.x - s.x) ** 2 + (e.y - s.y) ** 2 <= (e.def.radius + w.weapon.radius) ** 2) {
        e.hp -= s.damage;
        hit = true;
        break;
      }
    }
    if (hit || s.life <= 0) {
      w.shots[i] = w.shots[w.shots.length - 1];
      w.shots.pop();
    }
  }

  // Enemies chase, die, and hurt on contact
  p.hurt = Math.max(0, p.hurt - TICK);
  for (let i = w.enemies.length - 1; i >= 0; i--) {
    const e = w.enemies[i];
    if (e.hp <= 0) {
      w.kills++;
      w.enemies[i] = w.enemies[w.enemies.length - 1];
      w.enemies.pop();
      continue;
    }
    const dx = p.x - e.x;
    const dy = p.y - e.y;
    const d = Math.hypot(dx, dy) || 1;
    e.x += (dx / d) * e.def.speed * TICK;
    e.y += (dy / d) * e.def.speed * TICK;
    if (d <= e.def.radius + PLAYER.radius && p.hurt <= 0) {
      p.hp--;
      p.hurt = PLAYER.invulnerable;
      if (p.hp <= 0) w.over = true;
    }
  }
}
