import { test, expect } from '@playwright/test';

test('Practice Test', async ({ page }) => {

    // Multiple Windows

    await page.goto('https://the-internet.herokuapp.com/');
    await page.locator('//a[text()="Multiple Windows"]').click();           
    await page.locator('//a[text()="Click Here"]').click();

    const [newPage] = await Promise.all([
    page.context().waitForEvent('page'),
    await page.pause(),
    page.locator('//a[text()="Click Here"]').click()

]);

    await page.pause();
    await page.waitForTimeout(5000);
    await page.bringToFront();

    // const allPages = page.context().pages();
    // const newPage = allPages[1];


})  