import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { ENEMIES } from '../../src/data/enemies';
import { WEAPONS } from '../../src/data/weapons';
import { allKeys } from '../../src/i18n';

const files = (dir: string): string[] =>
  readdirSync(dir).flatMap((f) => (statSync(join(dir, f)).isDirectory() ? files(join(dir, f)) : [join(dir, f)]));

describe('i18n', () => {
  it('German and English have the same keys', () => {
    expect(allKeys('en').sort()).toEqual(allKeys('de').sort());
  });
  it('every t() key in the code exists', () => {
    const de = new Set(allKeys('de'));
    const used = files('src')
      .filter((f) => f.endsWith('.ts'))
      .flatMap((f) => [...readFileSync(f, 'utf8').matchAll(/\bt\('([^']+)'/g)].map((m) => m[1]));
    expect(used.filter((k) => !de.has(k))).toEqual([]);
  });
  it('every data entry has a name and a description', () => {
    const de = new Set(allKeys('de'));
    const needed = [...ENEMIES.map((e) => `enemy.${e.id}`), ...WEAPONS.map((w) => `weapon.${w.id}`)].flatMap((k) => [`${k}.name`, `${k}.desc`]);
    expect(needed.filter((k) => !de.has(k))).toEqual([]);
  });
});
