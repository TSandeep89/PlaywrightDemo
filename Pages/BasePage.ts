import { Page } from '@playwright/test';
import { Logger } from '../Utils/logger';
import { WaitUtils } from '../Utils/waits';

export class BasePage {
  readonly page: Page;
  readonly wait: WaitUtils;
  readonly logger: Logger;

  constructor(page: Page) {
    this.page = page;
    this.wait = new WaitUtils(page);
    this.logger = new Logger();
  }

  async goto(url: string) {
    this.logger.info(`Navigating to ${url}`);
    await this.page.goto(url);
  }

  async click(selector: string) {
    this.logger.info(`Clicking ${selector}`);
    await this.wait.forElement(selector);
    await this.page.click(selector);
  }

  async fill(selector: string, value: string) {
    this.logger.info(`Filling ${selector}`);
    await this.wait.forElement(selector);
    await this.page.fill(selector, value);
  }

  async getText(selector: string) {
    await this.wait.forElement(selector);
    return this.page.textContent(selector);
  }

  async isVisible(selector: string) {
    return this.page.isVisible(selector);
  }

  
}
