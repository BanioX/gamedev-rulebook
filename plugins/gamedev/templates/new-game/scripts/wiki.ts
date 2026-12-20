/**
 * Writes the player wiki from the game data: German in wiki/, English in wiki/en/, all values in
 * docs/DESIGN.md. Names come from src/i18n, numbers from src/data. After every data change: npm run wiki.
 * --check writes nothing and fails when a file is stale (CI).
 */
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { ENEMIES } from '../src/data/enemies';
import { ARENA, PLAYER, SPAWN } from '../src/data/tuning';
import { WEAPONS } from '../src/data/weapons';
import { setLang, t, type Lang } from '../src/i18n';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const files = new Map<string, string>();

const table = (head: string[], rows: (string | number)[][]): string =>
  [`| ${head.join(' | ')} |`, `|${head.map(() => '---').join('|')}|`, ...rows.map((r) => `| ${r.join(' | ')} |`)].join('\n');

function page(lang: Lang): string {
  setLang(lang);
  return [
    `# ${t('game.title')}`,
    '',
    t('wiki.intro'),
    '',
    `## ${t('wiki.player')}`,
    '',
    table([t('wiki.col.hp'), t('wiki.col.speed')], [[PLAYER.hp, PLAYER.speed]]),
    '',
    `## ${t('wiki.weapons')}`,
    '',
    table(
      [t('wiki.col.name'), t('wiki.col.desc'), t('wiki.col.damage'), t('wiki.col.rate'), t('wiki.col.range')],
      WEAPONS.map((w) => [t(`weapon.${w.id}.name`), t(`weapon.${w.id}.desc`), w.damage, w.rate, w.range]),
    ),
    '',
    `## ${t('wiki.enemies')}`,
    '',
    table(
      [t('wiki.col.name'), t('wiki.col.desc'), t('wiki.col.hp'), t('wiki.col.speed'), t('wiki.col.from')],
      ENEMIES.map((e) => [t(`enemy.${e.id}.name`), t(`enemy.${e.id}.desc`), e.hp, e.speed, e.from]),
    ),
    '',
  ].join('\n');
}

function design(): string {
  const json = (v: unknown) => '```json\n' + JSON.stringify(v, null, 2) + '\n```';
  return [
    '# Design values',
    '',
    'Generated from src/data by npm run wiki. Do not edit by hand.',
    '',
    '## Arena and player',
    '',
    json({ ARENA, PLAYER, SPAWN }),
    '',
    '## Weapons',
    '',
    json(WEAPONS),
    '',
    '## Enemies',
    '',
    json(ENEMIES),
    '',
  ].join('\n');
}

files.set('wiki/README.md', page('de'));
files.set('wiki/en/README.md', page('en'));
files.set('docs/DESIGN.md', design());

const stale: string[] = [];
for (const [rel, text] of files) {
  const path = join(root, rel);
  const old = existsSync(path) ? readFileSync(path, 'utf8') : null;
  if (old === text) continue;
  stale.push(rel);
  if (!process.argv.includes('--check')) {
    mkdirSync(dirname(path), { recursive: true });
    writeFileSync(path, text);
  }
}
if (process.argv.includes('--check') && stale.length) {
  console.error(`Wiki is stale, run npm run wiki and commit:\n  ${stale.join('\n  ')}`);
  process.exit(1);
}
console.log(stale.length ? `written: ${stale.join(', ')}` : 'wiki up to date');
