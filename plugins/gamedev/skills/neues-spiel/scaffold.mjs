#!/usr/bin/env node
// Creates a new game from templates/new-game (model: Chipstorm).
// Usage: node scaffold.mjs <target-folder> --name "Game Name" [--slug game-name] [--port 5177]
// Refuses to overwrite files; a fresh repository with only README, LICENSE or .git is fine
// (README is replaced, LICENSE and .git stay).
import { copyFileSync, existsSync, mkdirSync, readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { dirname, join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const template = join(here, '..', '..', 'templates', 'new-game');
const args = process.argv.slice(2);
const opt = (name, fallback) => {
  const i = args.indexOf(`--${name}`);
  return i >= 0 ? args[i + 1] : fallback;
};

const target = args.find((a, i) => !a.startsWith('--') && !(i > 0 && args[i - 1].startsWith('--')));
const name = opt('name');
if (!target || !name) {
  console.error('usage: node scaffold.mjs <target-folder> --name "Game Name" [--slug game-name] [--port 5177]');
  process.exit(2);
}
const slug = opt('slug', name.toLowerCase().normalize('NFD').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''));
if (!/^[a-z][a-z0-9-]*$/.test(slug)) {
  console.error(`slug "${slug}" must start with a letter and use only a-z, 0-9 and -`);
  process.exit(2);
}
const port = Number(opt('port', '5177'));
const values = {
  __GAME_NAME__: name,
  __GAME_SLUG__: slug,
  __GAME_ID__: slug.replace(/-([a-z0-9])/g, (_, c) => c.toUpperCase()),
  __DEV_PORT__: String(port),
  __PREVIEW_PORT__: String(port - 1000),
  __DATE__: new Date().toISOString().slice(0, 10),
};

const walk = (dir) =>
  readdirSync(dir).flatMap((f) => (statSync(join(dir, f)).isDirectory() ? walk(join(dir, f)) : [join(dir, f)]));
const files = walk(template).map((f) => relative(template, f));
const replaceable = new Set(['README.md']);
const clashes = files.filter((f) => !replaceable.has(f) && existsSync(join(target, f)));
if (clashes.length) {
  console.error(`would overwrite, stopped:\n  ${clashes.join('\n  ')}`);
  process.exit(1);
}

const TEXT = /\.(ts|mjs|js|json|md|html|css|yml|svg|webmanifest)$|^\.gitignore$/;
for (const rel of files) {
  const from = join(template, rel);
  const to = join(target, rel);
  mkdirSync(dirname(to), { recursive: true });
  if (!TEXT.test(rel.split('/').pop())) {
    copyFileSync(from, to);
    continue;
  }
  let text = readFileSync(from, 'utf8');
  for (const [key, value] of Object.entries(values)) text = text.split(key).join(value);
  writeFileSync(to, text);
}
const left = files.filter((f) => TEXT.test(f.split('/').pop()) && /__(GAME_[A-Z]+|DEV_PORT|PREVIEW_PORT|DATE)__/.test(readFileSync(join(target, f), 'utf8')));
if (left.length) {
  console.error(`placeholders left in:\n  ${left.join('\n  ')}`);
  process.exit(1);
}
console.log(`created ${name} (${slug}) in ${target}: ${files.length} files, dev port ${port}`);
console.log('next: npm install && npm run wiki && npm run sim -- --out docs/BALANCE.md && npm run gate');
