// Screenshots from the built game for look reviews: npm run build, npm run preview, then
// npm run look -- [folder]. Phone portrait and desktop, title and a run after 20 seconds.
import { mkdirSync } from 'node:fs';
import { chromium } from '@playwright/test';

const out = process.argv[2] || 'shots';
const url = process.env.LOOK_URL || 'http://localhost:__PREVIEW_PORT__/';
mkdirSync(out, { recursive: true });
const browser = await chromium.launch();
for (const [name, viewport] of [
  ['phone', { width: 390, height: 844 }],
  ['desktop', { width: 1280, height: 800 }],
]) {
  const page = await browser.newPage({ viewport, deviceScaleFactor: 2 });
  await page.goto(`${url}?seed=7&bot`);
  await page.waitForSelector('.screen button');
  await page.screenshot({ path: `${out}/${name}-title.png` });
  await page.click('.screen button.primary');
  await page.waitForTimeout(500);
  await page.evaluate(() => window.__GAME_ID__.fast(20));
  await page.waitForTimeout(300);
  await page.screenshot({ path: `${out}/${name}-run.png` });
  await page.close();
}
await browser.close();
console.log(`pictures in ${out}/`);
