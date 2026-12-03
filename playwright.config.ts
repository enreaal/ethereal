import { defineConfig } from '@playwright/test';

const existingPreview = process.env.ETHEREAL_PREVIEW;

export default defineConfig({
  use: {
    baseURL: existingPreview || 'http://127.0.0.1:4379',
    channel: process.env.PLAYWRIGHT_CHANNEL || undefined,
  },
  expect: { timeout: 2500 },
  webServer: existingPreview ? undefined : {
    command: 'bun run preview --host 127.0.0.1 --port 4379',
    port: 4379,
  },
});

