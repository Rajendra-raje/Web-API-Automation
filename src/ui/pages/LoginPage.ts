import { Page, expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class LoginPage extends BasePage {
  // FIX: moved to constructor — field initialisers run before super() making this.page undefined
  private usernameInput;
  private passwordInput;
  private loginButton;

  constructor(page: Page) {
    super(page);
    this.usernameInput = this.page.getByPlaceholder('Username');
    this.passwordInput = this.page.getByPlaceholder('Password');
    this.loginButton = this.page.getByRole('button', { name: 'Login' });
  }

  async navigate() {
    await this.page.goto('/web/index.php/auth/login');
    await this.waitForPageLoad();
  }

  async login(username: string, password: string) {
    await this.fillField(this.usernameInput, username);
    await this.fillField(this.passwordInput, password);
    await this.clickAndWait(this.loginButton);
    // FIX: wait for actual navigation, not just networkidle
    await this.page.waitForURL('**/dashboard**', { timeout: 15000 });
  }

  async isLoggedIn() {
    // FIX: was returning boolean nobody checked — now asserts
    await expect(this.page).toHaveURL(/dashboard/, { timeout: 10000 });
  }

  async clearSession() {
    await this.page.context().clearCookies();
    await this.page.evaluate(() => {
      localStorage.clear();
      sessionStorage.clear();
    });
  }
}