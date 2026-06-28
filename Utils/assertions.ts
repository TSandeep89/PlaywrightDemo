import { expect, Locator } from '@playwright/test';

export class Assertions {
  static async toBeVisible(locator: Locator, message?: string) {
    await expect(locator, message).toBeVisible();
  }

  static async toContainText(locator: Locator, expectedText: string) {
    await expect(locator).toContainText(expectedText);
  }

  static async toHaveText(locator: Locator, expectedText: string) {
    await expect(locator).toHaveText(expectedText);
  }

  static async toBeHidden(locator: Locator) {
    await expect(locator).toBeHidden();
  }
}
