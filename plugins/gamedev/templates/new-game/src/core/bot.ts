/** A simple bot for the balance sim and ?bot: walks away from the enemies, back toward the middle. */
import type { Move, World } from './world';

export function botMove(w: World): Move {
  const p = w.player;
  let x = (w.arena.w / 2 - p.x) / w.arena.w;
  let y = (w.arena.h / 2 - p.y) / w.arena.h;
  for (const e of w.enemies) {
    const dx = p.x - e.x;
    const dy = p.y - e.y;
    const d2 = dx * dx + dy * dy;
    if (d2 < 160 * 160) {
      x += (dx / d2) * 60;
      y += (dy / d2) * 60;
    }
  }
  return { x, y };
}
