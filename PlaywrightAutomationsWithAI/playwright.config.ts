import { defineConfig, devices } from '@playwright/test';
import { ACTION_TIMEOUT, EXPECT_TIMEOUT, NAVIGATION_TIMEOUT, TEST_TIMEOUT } from './utils/timeout-constants.ts';
import dotenv from 'dotenv';
import path from 'path';
dotenv.config({ path: path.resolve(__dirname, '.env') });

dotenv.config({ path: '.env' });
export const LOADSTATE = 'domcontentloaded';

export default defineConfig({
  testDir: './tests',
  /* Run tests in files in parallel */
  fullyParallel: true,
  /* Fail the build on CI if you accidentally left test.only in the source code. */
  forbidOnly: !!process.env.CI,
  /* Retry on CI only */
  retries: 1,
  /* Opt out of parallel tests on CI. */
  workers: 5,
  timeout: TEST_TIMEOUT,
  expect: {
    timeout: EXPECT_TIMEOUT,
  },
  /* Reporter to use. See https://playwright.dev/docs/test-reporters */
  reporter: [
    ['list'],
    ['html', { open: 'never' }],
    ['allure-playwright',{
      detail: true,
      outputFolder: 'allure-results',
      suiteTitle: false,
      categories: [
        {
          name: 'Broken tests',
          matchedStatuses: ['broken'],
        },
        {
          name: 'Failed tests',
          matchedStatuses: ['failed'],
        }
      ],
      environmentInfo: {
        framework: 'Playwright',
        node_version: process.version,
        os: process.platform,
      }
    }]
  ],
  use: {
    trace: 'off',
    screenshot: 'only-on-failure',
    video: 'on-first-retry',
    actionTimeout: ACTION_TIMEOUT,
    navigationTimeout: NAVIGATION_TIMEOUT,
    headless: true,
    launchOptions: {
      args: [ 'window-size=1920,1080' 
      ],
  },
},
  
projects: [
    {
      name: 'chromium',
      use: { viewport: null, },
    },
  ],
});
