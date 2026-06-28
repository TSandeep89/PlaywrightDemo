import { test } from '../fixtures';
import { LoginPage } from '../../Pages/LoginPage.spec';
import { loginData } from '../../Utils/testData';

test.describe('UI Login', () => {
  test('should sign in with valid credentials', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.open();
    await loginPage.assertLoginPageLoaded();
    await loginPage.login(loginData.valid.username, loginData.valid.password);
    await loginPage.assertLoggedIn();
  });
});
