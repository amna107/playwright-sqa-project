import { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class AdminLoginPage extends BasePage {
  readonly usernameInput: Locator;
  readonly passwordInput: Locator;
  readonly loginButton: Locator;

  constructor(page: Page) {
    super(page);
    this.usernameInput = page.locator('#username, [data-testid="username"]');
    this.passwordInput = page.locator('#password, [data-testid="password"]');
    this.loginButton = page.locator('#doLogin').or(page.getByRole('button', { name: /^login$/i }));
  }

  async open() {
    await this.goto('/admin');
  }

  async login(username: string, password: string) {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    // Wait for the login API call so assertions run AFTER the result is known
    const response = this.page
      .waitForResponse((r) => r.url().includes('/auth/login'), { timeout: 8000 })
      .catch(() => null);
    await this.loginButton.click();
    await response;
  }
}
