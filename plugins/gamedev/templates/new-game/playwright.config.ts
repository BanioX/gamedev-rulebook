import { defineConfig } from '@playwright/test';

// Browser test against the built game: npm run build && npm run test:e2e
export default defineConfig({
  testDir: 'tests/e2e',
  use: { baseURL: 'http://localhost:__PREVIEW_PORT__', viewport: { width: 390, height: 844 } },
  webServer: { command: 'npm run preview', port: __PREVIEW_PORT__, reuseExistingServer: true },
});
