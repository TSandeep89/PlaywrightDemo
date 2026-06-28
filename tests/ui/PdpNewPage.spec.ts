import { test, expect } from '@playwright/test';
import { PdpNewPage } from '../../Pages/PdpNewPage.spec';
import { inventoryLocators } from '../../Locators/Pdpnewlocators';
import { env } from '../../Utils/environment';
import { LoginPage } from '../../Pages/LoginPage.spec';
import { loginData } from '../../Utils/testData';

test.describe('Product Page validation', () => {

    let loginPage: LoginPage;
    let pdpNewPage: PdpNewPage;

    test.beforeEach(async ({ page }) => {


        loginPage = new LoginPage(page);
        pdpNewPage = new PdpNewPage(page);

        await loginPage.goto(env.BASE_URL);
        await loginPage.login(loginData.valid.username, loginData.valid.password);
        //await page.pause();
    })


    test('should navigate to product page and validate product details', async ({ page }) => {
        await pdpNewPage.ProductitemNameClick();
        await expect(page.locator(inventoryLocators.inventoryItemName)).toHaveText('Sauce Labs Backpack');
        await page.waitForTimeout(2000); // Wait for 2 seconds to observe the change    
        await expect(page.locator(inventoryLocators.inventoryItemPrice)).toHaveText('$29.99');
        await page.waitForTimeout(2000);
        await page.goBack();
    });

    test.only('check the count of product names on the page', async ({ page }) => {
        const productCount = await page.locator(inventoryLocators.inventoryItemName).count();
        console.log("Product Name Count:", productCount);
    });
});
