import { expect, test } from '@playwright/test';

test('title, start, a run without errors', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', (e) => errors.push(e.message));
  await page.goto('/?seed=3&bot');
  await page.locator('.screen button.primary').click();
  await expect(page.locator('.hud')).toBeVisible();
  await page.evaluate(() => window.__GAME_ID__.fast(10));
  await expect(page.locator('canvas')).toBeVisible();
  expect(errors).toEqual([]);
});
