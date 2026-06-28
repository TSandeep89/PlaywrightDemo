import { test, expect } from '@playwright/test';

test('Pop Handling', async ({ page }) => {


    await page.goto('https://the-internet.herokuapp.com/');
    await page.locator('//a[text() = "Multiple Windows"]').click();

    const [newpopup] = await Promise.all([
        page.waitForEvent('popup'),
        page.locator('//a[text() = "Click Here"]').click()
        

    ]);

    await page.pause();
    await page.waitForTimeout(5000);
    await page.bringToFront();


    let isPopup;

    try {

    await expect(popup.locator('h3')).toHaveText('New Window');
    //console.log(popup1);
    isPopup = true;
    }
    catch (error) {
        isPopup = false;
    }

    console.log(isPopup);

    // Work on popup window
    //await expect(popup.locator('h3')).toHaveText('New Window');

    // Switch back to main window
    //await page.bringToFront();

    // Continue actions on main page if needed
    //await expect(page.locator('h3')).toContainText('Opening a new window');


});


