import { Page } from '@playwright/test';

export class WaitUtils {
  constructor(private page: Page) {}

  async forElement(selector: string, timeout = 10000) {
    await this.page.waitForSelector(selector, { state: 'visible', timeout });
  }

  async forNavigation(timeout = 15000) {
    await this.page.waitForLoadState('networkidle', { timeout });
  }

  async forTimeout(milliseconds: number) {
    await this.page.waitForTimeout(milliseconds);
  }
}
