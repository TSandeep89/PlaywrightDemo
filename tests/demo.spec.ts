import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://www.google.com/?zx=1779987976838');
  await page.getByRole('combobox', { name: 'Search' }).click();
  console.log("test branch");
});