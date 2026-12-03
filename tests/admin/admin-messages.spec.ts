import { test, expect } from '../../fixtures/pages.fixture';
import { ENV } from '../../config/env.config';
import { AdminLoginPage } from '../../pages/AdminLoginPage';
import { AdminDashboardPage } from '../../pages/AdminDashboardPage';
import { uniqueSubject } from '../../utils/dataGenerator';
import contact from '../../test-data/contact.data.json';

test('TC_10_AdminMessages_NewMessageListed_Valid', async ({ homePage, page }) => {
  const subject = uniqueSubject();
  await homePage.submitContact({ ...contact.valid, subject });
  await expect(homePage.text(/Thanks for getting in touch/i)).toBeVisible();

  const login = new AdminLoginPage(page);
  await login.open();
  await login.login(ENV.adminUser, ENV.adminPassword);

  const dashboard = new AdminDashboardPage(page);
  await dashboard.openMessages();
  await expect(page.getByText(subject).first()).toBeVisible();
});
