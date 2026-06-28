import { test, expect } from '@playwright/test';

test('Practice Test', async ({ page }) => {

    // Handling dropdowns

await page.goto('https://the-internet.herokuapp.com/');
await page.locator('//a[text()="Dropdown"]').click();
await page.locator('#dropdown').selectOption('Option 245454');



})  