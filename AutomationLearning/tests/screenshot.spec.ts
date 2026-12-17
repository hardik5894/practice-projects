import { test, expect } from '@playwright/test';

test('Screenshot Capture', async ({ page }) => {
    await page.goto("https://www.agileinfoways.com/who-we-serve/startup/");

    //Element Screenshot
    await page.locator(".mainBanner-module--banner_info--4cd7e").screenshot({ path: './screenshots/element-screenshot.png' });

    //Page Screenshot
    await page.screenshot({ path: './screenshots/page-screenshot.png' });

    //Full Page Screenshot with gradual scrolling
    await page.waitForLoadState('load');
    
    // Get page height
    const pageHeight = await page.evaluate(() => document.documentElement.scrollHeight);
    const viewportHeight = await page.evaluate(() => window.innerHeight);
    
    // Scroll gradually
    for (let scrollPosition = 0; scrollPosition < pageHeight; scrollPosition += viewportHeight) {
        await page.evaluate((position) => window.scrollTo(0, position), scrollPosition);
        await page.waitForTimeout(1000); // Wait for content to load
    }
    
    // Scroll back to top
    await page.evaluate(() => window.scrollTo(0, 0));
    
    // Take full page screenshot
    await page.screenshot({ path: './screenshots/fullpage-screenshot.png', fullPage: true });
});