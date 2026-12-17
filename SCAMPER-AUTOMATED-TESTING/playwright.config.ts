import { defineConfig, devices } from '@playwright/test';

/**
 * Read environment variables from file.
 * https://github.com/motdotla/dotenv
 */
// import dotenv from 'dotenv';
// import path from 'path';
// dotenv.config({ path: path.resolve(__dirname, '.env') });

/**
 * Default load state for page navigation.
 * Options: 'load' | 'domcontentloaded' | 'networkidle' | 'commit'
 */
export const LOADSTATE: 'load' | 'domcontentloaded' | 'networkidle' | 'commit' = 'load';

/**
 * Application URLs - Can be imported and used in page objects and tests
 */
export const APP_URLS = {
    superAdminURL: 'https://stage.scamper.education/signIn',
    adminURL: 'https://stage.scamper.education/signIn', // Alias for backward compatibility
    schoolAdminURL: 'https://mapleleafacademy.scamper.education/signIn',
    teacherURL: 'https://stage-teacher.scamper.education/signIn',
    websiteURL: 'https://website.scamper.education/',
} as const;

/**
 * See https://playwright.dev/docs/test-configuration.
 */
export default defineConfig({
  testDir: './tests',
  /* Run tests in files in parallel */
  fullyParallel: true,
  /* Fail the build on CI if you accidentally left test.only in the source code. */
  forbidOnly: !!process.env.CI,
  /* Retry on CI only */
  retries: process.env.CI ? 2 : 0,
  /* Opt out of parallel tests on CI. */
  workers: process.env.CI ? 1 : undefined,
  /* Reporter to use. See https://playwright.dev/docs/test-reporters */
  reporter: [
    ['html', { open: 'never' }],
    ['allure-playwright', {
      detail: true,
      outputFolder: 'allure-results',
      suiteTitle: false,
      categories: [
        {
          name: 'Broken tests',
          matchedStatuses: ['broken']
        },
        {
          name: 'Failed tests',
          matchedStatuses: ['failed']
        }
      ],
      environmentInfo: {
        framework: 'Playwright',
        node_version: process.version,
        os: process.platform
      }
    }]
  ],
  
  /* Shared settings for all the projects below. See https://playwright.dev/docs/api/class-testoptions. */
  use: {
    /* Base URL to use in actions like `await page.goto('')`. */
    // baseURL: 'http://localhost:3000',

    /* Collect trace when retrying the failed test. See https://playwright.dev/docs/trace-viewer */
    trace: 'on-first-retry',
    headless: false,
    screenshot: 'on',
    video: 'on',
    navigationTimeout: 10000,
    superAdminURL: APP_URLS.superAdminURL,
    adminURL: APP_URLS.adminURL, // Alias for backward compatibility
    schoolAdminURL: APP_URLS.schoolAdminURL,
    teacherURL: APP_URLS.teacherURL,
    websiteURL: APP_URLS.websiteURL,
    } as any,

  /* Configure projects for major browsers */
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
      superAdminURL: APP_URLS.superAdminURL,
      adminURL: APP_URLS.adminURL,
      schoolAdminURL: APP_URLS.schoolAdminURL,
      teacherURL: APP_URLS.teacherURL,
      websiteURL: APP_URLS.websiteURL,
    } as any,
  //   {
  //     name: 'firefox',
  //     use: { ...devices['Desktop Firefox'] },
  //   },

  //   {
  //     name: 'webkit',
  //     use: { ...devices['Desktop Safari'] },
  //   },

    /* Test against mobile viewports. */
    // {
    //   name: 'Mobile Chrome',
    //   use: { ...devices['Pixel 5'] },
    // },
    // {
    //   name: 'Mobile Safari',
    //   use: { ...devices['iPhone 12'] },
    // },

    /* Test against branded browsers. */
    // {
    //   name: 'Microsoft Edge',
    //   use: { ...devices['Desktop Edge'], channel: 'msedge' },
    // },
    // {
    //   name: 'Google Chrome',
    //   use: { ...devices['Desktop Chrome'], channel: 'chrome' },
    // },
  ],

  /* Run your local dev server before starting the tests */
  // webServer: {
  //   command: 'npm run start',
  //   url: 'http://localhost:3000',
  //   reuseExistingServer: !process.env.CI,
  // },
});
