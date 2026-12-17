import { test } from "@playwright/test";
import { WhoWeServeObjects } from "../pages/WhoWeServeObjects";

// E2E test for 'Who we serve' menu using page object pattern
// Increase test-level timeout for this long end-to-end flow (screenshots, scrolling)
test.setTimeout(120000);
test("Who We Serve menu E2E", async ({ page }) => {
    const whoWeServe = new WhoWeServeObjects(page);
    await page.goto("https://www.agileinfoways.com/");
    await whoWeServe.runWhoWeServeMenuFlow();
});