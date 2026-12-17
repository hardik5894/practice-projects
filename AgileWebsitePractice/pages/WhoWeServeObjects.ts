import { Page, Locator } from "@playwright/test";
import { WhoWeServeConstants } from "./WhoWeServeConstants";
import * as fs from "fs";
import * as path from "path";

export class WhoWeServeObjects {
  private page: Page;
  private locs: WhoWeServeConstants;

  constructor(page: Page) {
    this.page = page;
    this.locs = new WhoWeServeConstants(page);
  }

  
  // Get all menu links and their info for testing
  async getTargetMenuLinks() {
    // Hover to show menu
    await this.locs.whoWeServeTitleHover();
    await this.page.waitForTimeout(400);

    // Get all submenu links
    const links = [
      this.locs.startupLink(),
      this.locs.scaleupLink(),
      this.locs.enterpriseLink(),
      this.locs.itfirmsLink(),
      this.locs.salesforcedevelopmentLink(),
      this.locs.odoodevelopmentLink(),
      this.locs.aimlLink()
    ];

    const results: { text: string, href: string }[] = [];

    for (const locator of links) {
      try {
        const element = await locator.elementHandle();
        if (!element) continue;

        const [text, href] = await Promise.all([
          element.textContent(),
          element.getAttribute('href')
        ]);

        if (text && href) {
          results.push({ text: text.trim(), href });
        }
      } catch {
        continue;
      }
    }

    return results;
  }

  // Click link and wait for navigation
  async clickAndVerifyLink(href: string) {
    await this.locs.whoWeServeTitleHover();
    await this.page.waitForTimeout(400);
    
    const link = await this.page.locator(`a[href="${href}"]`).first();
    await link.click();
    await this.page.waitForSelector('h1', { timeout: 15000 }).catch(() => {});
  }

  // Scroll page slowly to load lazy content
  async scrollToBottom() {
    const step = 500;
    const pause = 300;
    
    for (let i = 0; i < 30; i++) {
      await this.page.evaluate((s) => window.scrollBy(0, s), step);
      await this.page.waitForTimeout(pause);
      
      const atBottom = await this.page.evaluate(
        () => window.innerHeight + window.scrollY >= document.body.scrollHeight - 10
      );
      if (atBottom) break;
    }
  }

  // Scroll back to top smoothly
  async scrollToTop() {
    await this.page.evaluate(() => window.scrollTo({ top: 0, behavior: 'smooth' }));
    await this.page.waitForTimeout(700);
  }

  // Take a screenshot
  async takeScreenshot(name: string) {
    const dir = path.join(process.cwd(), 'screenshots');
    if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
    
    const filename = `${name.replace(/[^a-z0-9-_\.]/gi, '_')}.png`;
    await this.page.screenshot({
      path: path.join(dir, filename),
      fullPage: true,
      timeout: 30000
    });
  }
}