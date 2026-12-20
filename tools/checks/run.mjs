#!/usr/bin/env node
// Repository checks for the rulebook (AGENTS.md). Run: node tools/checks/run.mjs
// Fails on: emojis, the sharp s, oversized rule files, missing German box, broken relative
// links, invalid JSON, skills without name/description, version mismatch, e-mail addresses.
import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';

const SELF = 'tools/checks/run.mjs';
const EMOJI = /\p{Extended_Pictographic}|\u{FE0F}/u;
// Built from its code point so that formatters cannot turn it into the literal character.
const SHARP_S = new RegExp(String.fromCharCode(0xdf));
const EMAIL = /[\w.+-]+@[\w-]+\.[\w.]+/;
const LINK = /\]\(([^)\s]+)\)/g;
const RULES = 'plugins/gamedev/rules/';
const LIMITS = { [`${RULES}CORE.md`]: 100 };
const DEFAULT_LIMIT = 200;

const files = execFileSync('git', ['ls-files', '--cached', '--others', '--exclude-standard'], {
  encoding: 'utf8',
})
  .split('\n')
  .filter(Boolean)
  .filter((file) => existsSync(file));

const problems = [];
const report = (file, line, message) => problems.push(`${file}${line ? `:${line}` : ''}  ${message}`);

for (const file of files) {
  if (!/\.(md|json|mjs|js|yml|yaml)$/.test(file)) continue;
  const text = readFileSync(file, 'utf8');
  const lines = text.split('\n');

  if (file !== SELF) {
    lines.forEach((line, i) => {
      if (EMOJI.test(line)) report(file, i + 1, 'emoji (not allowed)');
      if (SHARP_S.test(line)) report(file, i + 1, 'sharp s, write "ss"');
      if (EMAIL.test(line.replace(/noreply@anthropic\.com/g, ''))) report(file, i + 1, 'e-mail address (public repository)');
    });
  }

  if (file.endsWith('.json')) {
    try {
      JSON.parse(text);
    } catch (error) {
      report(file, 0, `invalid JSON: ${error.message}`);
    }
  }

  if (file.endsWith('.md')) {
    const limit = LIMITS[file] ?? DEFAULT_LIMIT;
    if (file.startsWith('plugins/') && lines.length > limit) {
      report(file, 0, `${lines.length} lines, limit is ${limit}; split the file`);
    }
    for (const match of text.matchAll(LINK)) {
      const target = match[1].split('#')[0];
      if (!target || /^[a-z]+:/.test(target)) continue;
      if (!existsSync(join(dirname(file), target))) report(file, 0, `broken link: ${match[1]}`);
    }
  }

  if (file.startsWith(RULES) && file.endsWith('.md') && !file.endsWith('CORE.md')) {
    if (!/^> \*\*Kurz \(Deutsch\):\*\*/m.test(text)) report(file, 0, 'missing German box "> **Kurz (Deutsch):**"');
  }

  if (file.endsWith('/SKILL.md')) {
    const front = text.match(/^---\n([\s\S]*?)\n---/);
    if (!front) report(file, 0, 'skill without frontmatter');
    else {
      if (!/^name: \S+/m.test(front[1])) report(file, 0, 'skill frontmatter without name');
      if (!/^description: .{20,}/m.test(front[1])) report(file, 0, 'skill frontmatter without description');
    }
  }
}

const plugin = JSON.parse(readFileSync('plugins/gamedev/.claude-plugin/plugin.json', 'utf8'));
const market = JSON.parse(readFileSync('.claude-plugin/marketplace.json', 'utf8'));
const entry = market.plugins.find((p) => p.name === plugin.name);
if (!entry) report('.claude-plugin/marketplace.json', 0, `plugin ${plugin.name} not listed`);
else if (entry.version !== plugin.version) {
  report('.claude-plugin/marketplace.json', 0, `version ${entry.version} differs from plugin.json ${plugin.version}`);
}

if (problems.length > 0) {
  console.error(`Rulebook checks failed (${problems.length}):\n${problems.join('\n')}`);
  process.exit(1);
}
console.log(`Rulebook checks passed (${files.length} files).`);
