import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {

  await page.goto('https://www.flipkart.com/');
  await page.getByRole('button', { name: '✕' }).click();
  //await page.waitForTimeout(6000);
  await page.getByPlaceholder('Search for Products, Brands and More').nth(0).fill('iphone 14');
  //await page.waitForTimeout(6000);
  await page.keyboard.press('Enter');
  //await page.waitForTimeout(6000);

  console.log(await page.title());

  await page.waitForTimeout(6000);

  await expect(page).toHaveTitle(/iphone 14/i);
  await expect(page.getByTitle('iphone 14- Buy Products Online at Best Price in India - All Categories | Flipkart.com')).toBeVisible();

  //await expect(page).toHaveTitle(/Iphone 14/i);
  //await expect(page.getByTitle('Iphone 14- Buy Products Online at Best Price in India - All Categories | Flipkart.com')).toBeVisible();
  


});


