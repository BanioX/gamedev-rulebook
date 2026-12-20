/** The Phaser view: reads the world and draws it. Game rules stay in src/core. */
import Phaser from 'phaser';
import { arenaFor, PLAYER, TICK } from '../data/tuning';
import { step, type Move, type World } from '../core/world';

export interface SceneHooks {
  world(): World | null;
  move(): Move;
  frame(fps: number): void;
}

export class RunScene extends Phaser.Scene {
  private g!: Phaser.GameObjects.Graphics;
  private acc = 0;

  constructor(private readonly hooks: SceneHooks) {
    super('run');
  }

  create(): void {
    this.g = this.add.graphics();
  }

  update(_time: number, delta: number): void {
    const w = this.hooks.world();
    if (w && !w.over) {
      // Fixed tick: same result at 30, 60 or 120 frames per second
      this.acc = Math.min(this.acc + delta / 1000, 0.25);
      const move = this.hooks.move();
      while (this.acc >= TICK) {
        step(w, move);
        this.acc -= TICK;
      }
    }
    this.draw(w);
    this.hooks.frame(this.game.loop.actualFps);
  }

  private draw(w: World | null): void {
    const g = this.g;
    g.clear();
    const a = w?.arena ?? arenaFor(window.innerWidth, window.innerHeight);
    if (this.scale.width !== a.w || this.scale.height !== a.h) this.scale.setGameSize(a.w, a.h);
    g.fillStyle(0x161a24).fillRect(0, 0, a.w, a.h);
    g.lineStyle(1, 0x222838);
    for (let x = 0; x <= a.w; x += 48) g.lineBetween(x, 0, x, a.h);
    for (let y = 0; y <= a.h; y += 48) g.lineBetween(0, y, a.w, y);
    if (!w) return;
    for (const e of w.enemies) g.fillStyle(e.def.color).fillCircle(e.x, e.y, e.def.radius);
    g.fillStyle(0xf2e6c9);
    for (const s of w.shots) g.fillCircle(s.x, s.y, w.weapon.radius);
    const p = w.player;
    const blink = p.hurt > 0 && Math.floor(p.hurt * 6) % 2 === 0; // 3 blinks per second at most
    g.fillStyle(blink ? 0x2e6e6a : 0x5ec8c0).fillCircle(p.x, p.y, PLAYER.radius);
    g.lineStyle(2, 0xe0a458).strokeCircle(p.x, p.y, PLAYER.radius + 5);
  }
}

export function createGame(hooks: SceneHooks): Phaser.Game {
  return new Phaser.Game({
    type: Phaser.AUTO,
    parent: 'game',
    width: arenaFor(window.innerWidth, window.innerHeight).w,
    height: arenaFor(window.innerWidth, window.innerHeight).h,
    backgroundColor: '#0e1016',
    scale: { mode: Phaser.Scale.FIT, autoCenter: Phaser.Scale.CENTER_BOTH },
    input: { keyboard: false, gamepad: false },
    audio: { noAudio: true },
    banner: false,
    scene: [new RunScene(hooks)],
  });
}
