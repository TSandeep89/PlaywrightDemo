import { test, expect } from '@playwright/test';

test('File Download Test', async ({ page }) => {    

    await page.goto('https://the-internet.herokuapp.com/');
    await page.locator('//a[text()="File Download"]').click();

    const [download] = await Promise.all([
        page.waitForEvent('download'),
        page.locator('//a[text()="some-file.txt"]').click()
    ]);
})