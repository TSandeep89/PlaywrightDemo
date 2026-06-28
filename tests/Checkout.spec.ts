import { test, expect } from '@playwright/test';

test('Checkout Page', async ({ page }) => {

  // Login to the application


  await page.goto('https://www.saucedemo.com/');
  //await page.getByPlaceholder('Username').click();
  await page.getByPlaceholder('Username').fill('standard_user');
  // await page.getByPlaceholder('Password').click();
  await page.getByPlaceholder('Password').fill('secret_sauce');
  await page.getByRole('button', { name: 'Login' }).click();


  // Add items to the cart

  let isAdded;

  try {

    await expect(page.locator('#login-button')).toHaveText('Loginnn');
    isAdded = true;
  }
  catch (error) {
    
    isAdded = false;
  }

  console.log(isAdded);


  // Go to the cart page


  await page.locator('[data-test="shopping-cart-link"]').click();

  // Proceed to checkout

  await page.locator("#checkout").click();


  // Fill in checkout information

  await page.locator('[data-test="firstName"]').click();
  await page.locator('[name="firstName"]').fill('John');
  await page.locator('[placeholder="Last Name"]').fill('Wick');
  await page.locator('[data-test="postalCode"]').fill('12345');

  // Continue to the next step

  await page.locator("//input[@id = 'continue']").click();

  // Assertion to verify the title of the checkout overview page

  await expect(page.locator('[data-test="title"]')).toHaveText('Checkout: Overview');

  let isCorrect;

  try {

    await expect(page.locator('[data-test="title"]')).toHaveText('Checkout: Overview1111');

    isCorrect = true;

  } catch (error) {

    isCorrect = false;
  }

  console.log(isCorrect);

})