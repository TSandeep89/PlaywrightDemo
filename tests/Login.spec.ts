import { test, expect } from '@playwright/test';

test('Login to the Application with Valid credentials', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');


   // DEBUG CODE START
  console.log("Current URL:", await page.url());

  await page.screenshot({ path: 'debug.png' });

  console.log("Username field count:",
    await page.locator('#user-name').count());

  await page.pause();
  // DEBUG CODE END

  // Expect a title "to contain" a substring.
  await expect(page).toHaveTitle(/Swag Labs/);

  await page.locator('#user-name').fill("standard_user");
  await page.locator('#password').fill('secret_sauce');
  //await page.locator('#login-button').click();

  //Match the title of the Page
  await expect(page.getByText('Swag Labstest')).toBeVisible(); 
  console.log("Hello World");
  //Enabled the userName on the Page
  //const userName = page.locator("#user-name");
  //await expect(userName).toBeEnabled();

  //Match the text on the Page
  const sometext = page.locator(".login_logo");
  await expect(sometext).toHaveText("Swag Labs");
  //await expect(sometext).toContainText("all");


});