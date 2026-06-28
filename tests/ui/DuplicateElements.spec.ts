import { test, expect } from '@playwright/test';

test('Practice Test', async ({ page }) => {

    // Handling Drop down Elements

await page.goto('https://the-internet.herokuapp.com/');

await page.getByRole('link', {name : 'Dropdown'}).click();

await page.waitForTimeout(2000);

await page.locator('#dropdown').click();

await page.waitForTimeout(2000)

//await page.locator('#dropdown').selectOption('2');

//await page.locator('#dropdown').selectOption({ label: 'Option 1' });

await page.locator('#dropdown').selectOption({ label: 'Option 1' });

await page.pause();

//await page.locator('#dropdown').selectOption({value: '2'});

//await page.locator('#dropdown').selectOption({ index: 1});

await page.pause();

await page.waitForTimeout(4000)




// Handling PopUps




})