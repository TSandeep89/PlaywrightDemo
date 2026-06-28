import { test, expect } from '@playwright/test';

test('E2E Flow Test', async ({ page }) => {

  await page.goto('https://automationexercise.com/');

  //Login Scenario

  page.waitForTimeout(2000);

  //await page.pause();

  await page.getByRole('link', { name: 'Signup / Login' }).click();

  page.waitForTimeout(2000);

  await page.locator('[data-qa = "login-email"]').fill('testuser101@gmail.com');

  await page.locator('[data-qa = "login-password"]').fill('Test@123');

  await page.locator('//button[text()="Login"]').click();

  await expect(page.locator('//a[contains(.,"Home")]')).toHaveText('Home');

  await expect(page).toHaveURL("https://automationexercise.com/");



  // PLP Page





  // get the count of total products

  const prodcount = await page.getByRole('link', { name: "View Product" }).count();
  console.log(prodcount);

  // explicitly waiting the element

  page.waitForTimeout(2000);

await page.getByRole('link', { name: "view product" }).nth(1).click();

  //check the popup on PLP Page

  await page.pause();

  // let popup;

  // if (popup == true) {
  //  // await (page.getByText('Close')).click();
  //   await page.locator(('#dismiss-button')).click();
  // }
  // else {
  //   await page.getByRole('link', { name: "view product" }).nth(1).click();
  // }



  //click on the 2nd item of the product

  // await page.getByRole('link', { name: "view product" }).nth(1).click();
  // console.log("click on the element")

  // explicitly waiting the element

  page.waitForTimeout(2000);

  //await expect(page).toHaveTitle('Automation Exercise - Product Details');

  //Assertion to check the testuser

  await expect(page.locator("//b[text()= 'testuser']")).toHaveText('testuser');

await page.pause();

  let pagetext;

  try {
    await expect(page.getByText('Men Tshirt')).toBeVisible();
    console.log(pagetext = true)

  }

  catch {
    console.log(pagetext = false)
  }

  //page.waitForTimeout(2000);


  //Scroll down the page

  // await page.evaluate(() => {
  //   window.scrollBy(0, 500);
  // });

  //await page.getByRole('button', { name: 'Add to cart' }).scrollIntoViewIfNeeded();

  page.waitForTimeout(2000);

  //click the on AddtoCart button

  await page.pause();

  await page.getByRole('button', { name: 'Add to cart' }).click();


  //Assertion to check the product is added to cart on PopUp

  await expect(page.getByText('Added!')).toBeVisible();


  // Click on Contionue Shopping button

  await page.getByRole('button', {name : 'Continue Shopping'}).click();


});