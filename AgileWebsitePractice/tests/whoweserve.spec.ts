import { test, expect } from '@playwright/test';
import { WhoWeServeObjects } from '../pages/WhoWeServeObjects';

// Increase timeout for the entire test since we're visiting multiple pages
test.setTimeout(180000); // 3 minutes

test('Test all Who We Serve menu links', async ({ page }) => {
    // Get all target menu links from a single homepage visit
    await page.goto('https://www.agileinfoways.com/', {
        waitUntil: 'domcontentloaded',
        timeout: 30000
    });
    await page.waitForSelector("text=Who we serve", {
        state: 'visible',
        timeout: 10000
    });

    const whoWeServe = new WhoWeServeObjects(page);
    console.log('Getting target menu links...');
    const menuLinks = await whoWeServe.getTargetMenuLinks();
    console.log(`Found ${menuLinks.length} target links to test`);

    // Test each link using the default page object, reload homepage before each link
    for (const { text, href } of menuLinks) {
        await page.goto('https://www.agileinfoways.com/', {
            waitUntil: 'domcontentloaded',
            timeout: 30000
        });
        await page.waitForSelector("text=Who we serve", {
            state: 'visible',
            timeout: 10000
        });
        const whoWeServeTest = new WhoWeServeObjects(page);
        try {
            await test.step(`Testing link: ${text} (${href})`, async () => {
                await whoWeServeTest.clickAndVerifyLink(href);
                console.log('Scrolling down...');
                await whoWeServeTest.scrollToBottom();
                console.log('Scrolling back up...');
                await whoWeServeTest.scrollToTop();
                await page.waitForTimeout(1000);
                const pageName = text.toLowerCase().replace(/[^a-z0-9]+/g, '-');
                console.log(`Taking screenshot of ${pageName}...`);
                await whoWeServeTest.takeScreenshot(`who-we-serve-${pageName}`);
            });
        } catch (error) {
            console.log(`Error while testing ${text} (${href}):`, error);
        }
    }
});