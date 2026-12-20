/** DOM screens: title, play (HUD), game over. All text through t(). */
import { clock, t } from '../i18n';

const ui = (): HTMLElement => document.getElementById('ui')!;

export interface Action {
  label: string;
  run: () => void;
  primary?: boolean;
}

function button(a: Action): HTMLButtonElement {
  const b = document.createElement('button');
  b.textContent = a.label;
  if (a.primary) b.className = 'primary';
  b.addEventListener('click', a.run);
  return b;
}

function line(text: string, cls = ''): HTMLParagraphElement {
  const p = document.createElement('p');
  p.textContent = text;
  if (cls) p.className = cls;
  return p;
}

/** A full screen with a heading, lines and buttons. The first button gets focus (keyboard, gamepad). */
export function showScreen(title: string, lines: string[], actions: Action[], footer = ''): void {
  const root = ui();
  root.replaceChildren();
  const box = document.createElement('div');
  box.className = 'screen';
  const h = document.createElement('h1');
  h.textContent = title;
  box.append(h, ...lines.map((l) => line(l)), ...actions.map(button));
  if (footer) box.append(line(footer, 'small'));
  root.append(box);
  box.querySelector('button')?.focus();
}

let hud: { time: HTMLElement; kills: HTMLElement; hp: HTMLElement; fps: HTMLElement } | null = null;

export function showHud(): void {
  const root = ui();
  root.replaceChildren();
  const bar = document.createElement('div');
  bar.className = 'hud';
  const [time, kills, hp, fps] = [0, 1, 2, 3].map(() => document.createElement('span'));
  fps.className = 'small';
  bar.append(time, kills, hp, fps);
  root.append(bar);
  hud = { time, kills, hp, fps };
}

export function updateHud(time: number, kills: number, hp: number, fps: number | null): void {
  if (!hud) return;
  hud.time.textContent = t('hud.time', { t: clock(time) });
  hud.kills.textContent = t('hud.kills', { n: kills });
  hud.hp.textContent = t('hud.hp', { n: hp });
  hud.fps.textContent = fps === null ? '' : `${Math.round(fps)} FPS`;
}

export const clearHud = (): void => {
  hud = null;
};
