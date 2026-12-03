import { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';

export interface ContactData {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
}

export class HomePage extends BasePage {
  // Locators are grouped here so a UI change needs a fix in ONE place only.
  readonly navBar: Locator;
  readonly bookButtons: Locator;
  readonly nameInput: Locator;
  readonly emailInput: Locator;
  readonly phoneInput: Locator;
  readonly subjectInput: Locator;
  readonly messageInput: Locator;
  readonly submitButton: Locator;
  readonly reserveNowButton: Locator;
  readonly guestFirstName: Locator;
  readonly bookingPanelText: Locator;

  constructor(page: Page) {
    super(page);
    this.navBar = page.locator('nav').first();
    const bookName = /book (now|this room)/i;
    this.bookButtons = page
      .getByRole('link', { name: bookName })
      .or(page.getByRole('button', { name: bookName }));
    this.nameInput = page.locator('[data-testid="ContactName"], #name');
    this.emailInput = page.locator('[data-testid="ContactEmail"], #email');
    this.phoneInput = page.locator('[data-testid="ContactPhone"], #phone');
    this.subjectInput = page.locator('[data-testid="ContactSubject"], #subject');
    this.messageInput = page.locator('[data-testid="ContactDescription"], #description');
    this.submitButton = page.getByRole('button', { name: /submit/i });
    this.reserveNowButton = page.getByRole('button', { name: /reserve now/i });
    this.guestFirstName = page.getByPlaceholder(/firstname/i);
    this.bookingPanelText = page.getByText(/reserve now|price summary|cleaning fee|total/i).first();
  }

  navLink(name: string | RegExp): Locator {
    return this.page.getByRole('link', { name }).first();
  }

  async fillContactForm(d: ContactData) {
    await this.nameInput.fill(d.name);
    await this.emailInput.fill(d.email);
    await this.phoneInput.fill(d.phone);
    await this.subjectInput.fill(d.subject);
    await this.messageInput.fill(d.message);
  }

  async submitContact(d: ContactData) {
    await this.nameInput.scrollIntoViewIfNeeded();
    await this.fillContactForm(d);
    await this.submitButton.click();
  }

  text(pattern: string | RegExp): Locator {
    return this.page.getByText(pattern).first();
  }
}
