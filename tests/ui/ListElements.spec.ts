import { test, expect } from '@playwright/test';

test('Practice Test', async ({ page }) => {

    // Handling Duplicate Elements

//await page.goto('https://www.amazon.in/');

await page.goto('https://www.bunzlireland.ie/');

await page.waitForTimeout(5000);

await page.pause();

//Explicit wait for the element to be visible before interacting with it

// const acceptButton = await page.locator('#onetrust-accept-btn-handler').waitFor({state: 'visible'});
// console.log(await acceptButton.isVisible());

// await acceptButton.click();


const cookieBtn = page.locator('#onetrust-accept-btn-handler');

if (await cookieBtn.isVisible()) {
  console.log('Cookie button is visible');
  //await cookieBtn.click();
} else {
  console.log('Cookie button is not visible');
}



await page.pause();

//await page.locator('#onetrust-accept-btn-handler').click();

//await page.getByPlaceholder('Search Amazon.in').fill('Mobiles');
await page.locator('#js-site-search-input').fill('*');



//await page.locator('#nav-search-submit-button').click();

//await page.getBytype('submit').click();

await page.locator('[type="submit"]').click();

//const list = await page.locator("//a[@class = 'a-link-normal']").allTextContents();
const list = await page.locator(('[data-component-type="s-search-result"] h2 a span')).allTextContents();
console.log(list);

console.log(await page.locator('h2 a span').count());
console.log(await page.locator('h2').count());
console.log(await page.locator('a').count());
console.log(await page.locator('Limited time deal').count());


})