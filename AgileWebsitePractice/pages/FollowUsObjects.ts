import { expect, Page } from "@playwright/test";
import { FollowUsConstants } from "./FollowUsConstants";

export class FollowUsObjects {
  page: Page;
  followUsConstants: FollowUsConstants;

  constructor(page: Page) {
    this.page = page;
    this.followUsConstants = new FollowUsConstants(this.page);
  }

  async navigateToFollowUsSection() {
  // Wait for footer to appear in DOM
  await this.followUsConstants.followUsSection().waitFor({ state: 'attached', timeout: 10000 });

  // Scroll to bottom to ensure footer becomes visible
  await this.page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));

  // Now ensure it's visible before scrolling into view
  await this.followUsConstants.followUsSection().scrollIntoViewIfNeeded();

  // Small buffer wait for animations/lazy-load
  await this.page.waitForTimeout(1000);
}

  }

  private expectedUrls: Record<string, string> = {
    youtube: "https://www.youtube.com/agileinfowayspvtltd",
    linkedin: "https://www.linkedin.com/company/agile-infoways-pvt-ltd-/",
    x: "https://x.com/agileinfoways",
    facebook: "https://www.facebook.com/AgileInfoways",
    instagram: "https://www.instagram.com/agileinfoways/",
  };

  
  async clickSocialMediaLink(platform: string) {
    const platformKey = platform.toLowerCase();
    let locator;

    switch (platformKey) {
      case "youtube":
        locator = this.followUsConstants.followUsOnYoutube();
        break;
      case "linkedin":
        locator = this.followUsConstants.followUsOnLinkedIn();
        break;
      case "x":
        locator = this.followUsConstants.followUsOnX();
        break;
      case "facebook":
        locator = this.followUsConstants.followUsOnFacebook();
        break;
      case "instagram":
        locator = this.followUsConstants.followUsOnInstagram();
        break;
      default:
        throw new Error(`Unknown social platform: ${platform}`);
    }

    const currentUrl = this.page.url();

    // Click and wait until URL changes
    await locator.click();
    await this.page.waitForURL('**', { timeout: 15000 });

    const newUrl = this.page.url();
    console.log(`${platform} page opened: ${newUrl}`);

    expect(newUrl).toContain(this.expectedUrls[platformKey]);

    // Go back
    await this.page.goBack({ waitUntil: "load" });
    await expect(this.page).toHaveURL(currentUrl);

    console.log(`Returned to main page after verifying ${platform}`);
  }
}
