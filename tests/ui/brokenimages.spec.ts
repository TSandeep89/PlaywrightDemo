const { chromium } = require('playwright');

(async () => {
  // 1. Launch browser
  const browser = await chromium.launch({ headless: false });

  // 2. Open new page
  const page = await browser.newPage();

  // 3. Go to website
  await page.goto('https://example.com');

  // 4. Find broken images
  const brokenImages = await page.locator('img').evaluateAll(images =>
    images
      .filter(img => img.naturalWidth === 0)
      .map(img => img.src)
  );

  // 5. Print result
  console.log('Broken Images:', brokenImages);

  // 6. Close browser
  await browser.close();
})();