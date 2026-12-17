import { test } from "@playwright/test";
import { FollowUsObjects } from "../pages/FollowUsObjects";

test("Follow Us links open correct social media pages", async ({ page }) => {
  const followUs = new FollowUsObjects(page);

  // Navigate to site
  await page.goto("https://www.agileinfoways.com/");
  await followUs.navigateToFollowUsSection();

  // List of platforms to verify
  const platforms = ["youtube", "linkedin", "x", "facebook", "instagram"];

  for (const platform of platforms) {
    await test.step(`Verifying Follow Us link for ${platform}`, async () => {
      await followUs.clickSocialMediaLink(platform);
    });
  }
});