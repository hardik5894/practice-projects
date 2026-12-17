import { chromium } from 'playwright';
import { existsSync, mkdirSync, writeFileSync } from 'fs';
import { join } from 'path';

(async () => {
  const baseUrl = 'https://next-agile-website.agiletechnologies.in';

  // ✅ ALL YOUR PAGES
  const urls = [
    // Industries (8 pages)
    '/industries/banking-finance',
    '/industries/healthcare',
    '/industries/retail',
    '/industries/logistics',
    '/industries/education',
    '/industries/manufacturing',
    '/industries/real-estate',
    '/industries/energy',

    // Case studies / product pages
    '/case-studies/ivira',
    '/navig8-connect',
    '/food-moover',
    '/doors-open',
    '/nextbillion',
    '/kiksasa',
    '/akshar-amrutam',

    // Other pages
    '/hire-developers',
    '/about',
    '/ai-engineering/strategy',
    '/blog/multi-agent-enterprise',
    '/blog/ai-first-strategy',
    '/privacy-policy',
    '/terms',

    // Special
    '/sitemap.xml'
  ];

  // Create output folder
  const outputDir = 'snapshots';
  if (!existsSync(outputDir)) {
    mkdirSync(outputDir);
  }

  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage();

  for (const urlPath of urls) {
    try {
      const fullUrl = `${baseUrl}${urlPath}`;
      console.log(`\n🔍 Processing: ${fullUrl}`);

      await page.goto(fullUrl, {
        waitUntil: 'networkidle',
        timeout: 60000
      });

      // Scroll for lazy-loaded content (skip for sitemap)
      if (!urlPath.includes('sitemap.xml')) {
        await autoScroll(page);
        await page.waitForTimeout(2000);
      }

      // Get HTML
      const html = await page.content();

      // Safe filename
      const fileName = urlPath
        .replace(/\//g, '_')
        .replace(/^_/, '') || 'home';

      const filePath = join(outputDir, `${fileName}.html`);

      writeFileSync(filePath, html);

      // Optional: Screenshot for QA
      await page.screenshot({
        path: join(outputDir, `${fileName}.png`),
        fullPage: true
      });

      console.log(`✅ Saved: ${fileName}.html`);

    } catch (error) {
      console.error(`❌ Failed: ${urlPath}`);
      console.error(error.message);
    }
  }

  await browser.close();
  console.log('\n🎉 All snapshots generated successfully!');
})();


// 🔽 Scroll function
async function autoScroll(page) {
  await page.evaluate(async () => {
    await new Promise((resolve) => {
      let totalHeight = 0;
      const distance = 200;

      const timer = setInterval(() => {
        window.scrollBy(0, distance);
        totalHeight += distance;

        if (totalHeight >= document.body.scrollHeight) {
          clearInterval(timer);
          resolve();
        }
      }, 100);
    });
  });
}