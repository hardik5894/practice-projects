// Import playwright module
import { test, expect } from '@playwright/test';

/**
 * Author Testers Talk
 */
test('Multiple browser/tabs in Playwright TypeScript', async ({ page, browser }) => {
    // Go to URL
    await page.goto('https://www.google.com/');

    // Search with keywords
    await page.getByLabel('Search', { exact: true }).fill('playwright full course');
    await page.getByLabel('Search', { exact: true }).press('Enter');

    // Click on playlist
    await page.getByRole('link', { name: 'Top Microsoft Playwright Courses Online - Updated' }).first().click();

    // Validate web page title 
    await expect(page).toHaveTitle('Top Microsoft Playwright Courses Online - Updated[November 2025]');

    // New browser session
    const context2 = await browser.newContext();
    const page2 = await context2.newPage();
    // Go to URL
    await page2.goto('https://www.google.com/');

    // Search with keywords
    await page2.getByLabel('Search', { exact: true }).fill('Facebook');
    await page2.getByLabel('Search', { exact: true }).press('Enter');

    // Click on playlist
    await page2.getByRole('link', { name: 'Facebook - log in or sign up' }).first().click();

    // Validate web page title 
    await expect(page2).toHaveTitle('Facebook - log in or sign up');


    // Create new tabs
    const newTab = await context2.newPage();
    await newTab.goto('https://www.google.com/');

    // Search with keywords
    await newTab.getByLabel('Search', { exact: true }).fill('Facebook');
    await newTab.getByLabel('Search', { exact: true }).press('Enter');
});