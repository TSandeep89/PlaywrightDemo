


// export async function acceptCookiesIfPresent(page: Page) {
//   const cookieBtn = page.locator('#onetrust-accept-btn-handler');

//   if (await cookieBtn.isVisible()) {
//     console.log('Cookie button is visible');
//     await cookieBtn.click();
//   } else {
//     console.log('Cookie button is not visible');
//   }
// }

import { Page } from '@playwright/test';

export async function acceptCookiesIfPresent(page: Page) {
  const cookieBtn = page.locator('#onetrust-accept-btn-handler');

  try {
    await cookieBtn.waitFor({
      state: 'visible',
      timeout: 5000,
    });

    await cookieBtn.click();
  } catch {
    console.log('Cookie button is not visible');
  }
}