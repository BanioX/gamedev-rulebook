/**
 * Start: load the save, pick the language, start Phaser, show the title.
 * Test hooks: ?bot (a bot plays), ?stress (200 enemies), ?seed=<n>, F3 (FPS),
 * window.__GAME_ID__ in the browser console (save, world(), fast(seconds)).
 */
import './ui/style.css';
import { botMove } from './core/bot';
import { recordRun } from './core/save';
import { createWorld, spawnEnemy, step, type World } from './core/world';
import { ENEMIES } from './data/enemies';
import { arenaFor, TICK } from './data/tuning';
import { clock, detectLang, getLang, setLang, t } from './i18n';
import { exportSave, importSave, loadDevice, loadSave, writeDevice, writeSave } from './platform/storage';
import { createGame } from './render/scene';
import { initInput, padConfirm, readMove } from './ui/input';
import { clearHud, showHud, showScreen, updateHud } from './ui/screens';

const params = new URLSearchParams(location.search);
let save = loadSave();
const device = loadDevice();
setLang(device.lang ?? detectLang());

let world: World | null = null;
let showFps = false;
let padWasDown = false;

function title(): void {
  world = null;
  clearHud();
  showScreen(
    t('game.title'),
    [t('game.tagline'), t('menu.best', { t: clock(save.bestTime), n: save.bestKills }), t('help.move')],
    [
      { label: t('menu.play'), run: play, primary: true },
      {
        label: t('menu.lang'),
        run: () => {
          setLang(getLang() === 'de' ? 'en' : 'de');
          writeDevice({ ...device, lang: getLang() });
          title();
        },
      },
      { label: t('menu.export'), run: () => exportSave(save) },
      {
        label: t('menu.import'),
        run: () =>
          void importSave().then((s) => {
            if (s) {
              save = s;
              writeSave(save);
              title();
            }
          }),
      },
    ],
    t('menu.version', { n: __VERSION__ }),
  );
}

function play(): void {
  const seed = Number(params.get('seed')) || Date.now() % 1e9;
  world = createWorld(seed, arenaFor(window.innerWidth, window.innerHeight));
  if (params.has('stress')) for (let i = 0; i < 200; i++) spawnEnemy(world, ENEMIES[i % ENEMIES.length]);
  showHud();
}

function over(w: World): void {
  const record = recordRun(save, w.time, w.kills);
  writeSave(save);
  world = null;
  clearHud();
  showScreen(
    t('over.title'),
    [t('over.time', { t: clock(w.time) }), t('over.kills', { n: w.kills }), ...(record ? [t('over.record')] : [])],
    [
      { label: t('menu.again'), run: play, primary: true },
      { label: t('menu.title'), run: title },
    ],
  );
}

initInput((code) => {
  if (code === 'F3') showFps = !showFps;
});

createGame({
  world: () => world,
  move: () => (world && params.has('bot') ? botMove(world) : readMove()),
  frame: (fps) => {
    const pad = padConfirm();
    if (pad && !padWasDown && !world) (document.activeElement as HTMLElement | null)?.click();
    padWasDown = pad;
    if (!world) return;
    if (world.over) return over(world);
    updateHud(world.time, world.kills, world.player.hp, showFps ? fps : null);
  },
});

title();

Object.assign(window, {
  __GAME_ID__: {
    get save() {
      return save;
    },
    world: () => world,
    /** Fast-forward the running world by some seconds (for tests and screenshots). */
    fast(seconds: number) {
      for (let i = 0; world && !world.over && i < seconds / TICK; i++) step(world, readMove());
    },
  },
});

if ('serviceWorker' in navigator && location.protocol === 'https:') void navigator.serviceWorker.register('./sw.js');
