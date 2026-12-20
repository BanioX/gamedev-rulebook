/** Input from keyboard, gamepad and touch, turned into one move direction for the core. */
import type { Move } from '../core/world';

const keys = new Set<string>();
let drag: { x0: number; y0: number; x: number; y: number } | null = null;
let onKey: ((code: string) => void) | null = null;

export function initInput(keyHandler: (code: string) => void): void {
  onKey = keyHandler;
  window.addEventListener('keydown', (e) => {
    keys.add(e.code);
    onKey?.(e.code);
  });
  window.addEventListener('keyup', (e) => keys.delete(e.code));
  window.addEventListener('blur', () => keys.clear());
  const game = document.getElementById('game');
  game?.addEventListener('pointerdown', (e) => (drag = { x0: e.clientX, y0: e.clientY, x: e.clientX, y: e.clientY }));
  window.addEventListener('pointermove', (e) => {
    if (drag) Object.assign(drag, { x: e.clientX, y: e.clientY });
  });
  window.addEventListener('pointerup', () => (drag = null));
}

const held = (...codes: string[]): number => (codes.some((c) => keys.has(c)) ? 1 : 0);

/** Direction of length 0 to 1. */
export function readMove(): Move {
  let x = held('KeyD', 'ArrowRight') - held('KeyA', 'ArrowLeft');
  let y = held('KeyS', 'ArrowDown') - held('KeyW', 'ArrowUp');
  const pad = navigator.getGamepads?.().find((g) => g);
  if (pad && Math.hypot(pad.axes[0], pad.axes[1]) > 0.2) {
    x = pad.axes[0];
    y = pad.axes[1];
  }
  if (drag) {
    const dx = drag.x - drag.x0;
    const dy = drag.y - drag.y0;
    const d = Math.hypot(dx, dy);
    if (d > 8) {
      x = dx / Math.max(d, 48);
      y = dy / Math.max(d, 48);
    }
  }
  return { x, y };
}

/** True while the gamepad's first button is down (start, again). */
export const padConfirm = (): boolean => !!navigator.getGamepads?.().find((g) => g)?.buttons[0]?.pressed;
