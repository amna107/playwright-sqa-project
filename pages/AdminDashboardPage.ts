import { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class AdminDashboardPage extends BasePage {
  readonly logoutLink: Locator;
  readonly messagesLink: Locator;
  readonly roomEntries: Locator;

  constructor(page: Page) {
    super(page);
    this.logoutLink = page.getByText('Logout', { exact: true }).first();
    this.messagesLink = page.getByRole('link', { name: /messages/i }).first();
    this.roomEntries = page
      .locator('[data-testid="roomlisting"]')
      .or(page.locator('[id^="room"]'))
      .or(page.getByText(/Room #/i));
  }

  async openMessages() {
    await this.messagesLink.click();
  }

  async logout() {
    await this.logoutLink.click();
  }
}
