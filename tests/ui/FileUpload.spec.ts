// import { test, expect } from '@playwright/test';

// test('File Upload Test', async ({ page }) => {

//     await page.goto('https://the-internet.herokuapp.com/');
//     await page.locator('//a[text()="File Upload"]').click();
//     await page.locator('#file-upload').setInputFiles("D:/test_playwrightfiles/files/Regression Scenario's.txt");

//     await page.pause();

//     await page.locator('#file-submit').click();

//     await page.pause();

//     await expect(page.locator('#uploaded-files')).toHaveText("Regression Scenario's.txt");
// })



import { test, expect } from '@playwright/test';
import { FileUploadPage } from '../pages/FileUploadPage';

test('File Upload Test', async ({ page }) => {

  const fileUpload = new FileUploadPage(page);

  await fileUpload.goto('https://the-internet.herokuapp.com/');

  await fileUpload.openFileUploadPage();

  await fileUpload.uploadFile(
    "D:/test_playwrightfiles/files/Regression Scenario's.txt"
  );

  await fileUpload.submitFile();

  await expect(fileUpload.page.locator('#uploaded-files'))
    .toHaveText("Regression Scenario's.txt");
});

