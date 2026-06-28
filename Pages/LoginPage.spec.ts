import { expect, Page } from '@playwright/test';
import { BasePage } from './BasePage';
import { LoginLocators } from '../Locators/LoginLocators';
import { env } from '../Utils/environment';

export class LoginPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  async open() {
    await this.goto(env.BASE_URL);
  }

  async login(username: string, password: string) {
    await this.wait.forElement(LoginLocators.username);
    await this.fill(LoginLocators.username, username);
    await this.fill(LoginLocators.password, password);
    await this.click(LoginLocators.loginButton);
  }

  async assertLoginPageLoaded() {
    await expect(this.page.locator(LoginLocators.loginLogo)).toHaveText('Swag Labs');
  }

  async assertLoggedIn() {
    await this.wait.forElement(LoginLocators.inventoryContainer);
    await expect(this.page.locator(LoginLocators.inventoryContainer)).toBeVisible();
  }
}
