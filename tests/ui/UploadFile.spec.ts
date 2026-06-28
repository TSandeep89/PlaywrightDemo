import { test, expect } from '@playwright/test';

test('Practice Test', async ({ page }) => {

    // Handling file upload

await page.goto('https://the-internet.herokuapp.com/'); 
await page.locator('//a[text()="Multiple Windows"]').click();

  // Upload a single file
  await page.locator('input[type="file"]').setInputFiles('test-data/sample.pdf');

  // Submit if required
  await page.click('button[type="submit"]');

console.log('Page loaded successfully');

})