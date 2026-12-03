import { test, expect } from '../../fixtures/pages.fixture';
import { ENV } from '../../config/env.config';
import users from '../../test-data/users.data.json';

test.describe('Admin login/logout - positive', () => {
  test('TC_03_AdminLogin_ValidCredentials', async ({ adminLoginPage, adminDashboard }) => {
    await adminLoginPage.login(ENV.adminUser, ENV.adminPassword);
    await expect(adminLoginPage.usernameInput).toBeHidden();
    await expect(adminDashboard.logoutLink).toBeVisible();
  });

  test('TC_04_AdminLogout_Valid', async ({ adminLoginPage, adminDashboard, page }) => {
    await adminLoginPage.login(ENV.adminUser, ENV.adminPassword);
    await expect(adminLoginPage.usernameInput).toBeHidden();
    await adminDashboard.logout();
    // The site redirects to the home page after logout (observed behaviour)
    await expect(page).not.toHaveURL(/\/admin/);
    // Session really ended: opening /admin shows the login form again
    await adminLoginPage.open();
    await expect(adminLoginPage.usernameInput).toBeVisible();
  });

  test('TC_09_AdminRooms_ListDisplayed_Valid', async ({ adminLoginPage, adminDashboard }) => {
    await adminLoginPage.login(ENV.adminUser, ENV.adminPassword);
    await expect(adminLoginPage.usernameInput).toBeHidden();
    await expect(adminDashboard.roomEntries.first()).toBeVisible();
  });
});

test.describe('Admin login - negative', () => {
  const cases: Array<[string, { username: string; password: string }]> = [
    ['TC_11_AdminLogin_InvalidPassword', users.wrongPassword],
    ['TC_12_AdminLogin_InvalidUsername', users.wrongUsername],
    ['TC_13_AdminLogin_EmptyCredentials', users.empty],
    ['TC_20_AdminLogin_SQLInjection_Invalid', users.sqlInjection],
  ];

  for (const [id, creds] of cases) {
    test(id, async ({ adminLoginPage, adminDashboard }) => {
      await adminLoginPage.login(creds.username, creds.password);
      // NOTE: the nav always shows a 'Logout' button, so it cannot prove login state.
      await expect(adminLoginPage.usernameInput).toBeVisible();
      await expect(adminLoginPage.loginButton).toBeVisible();
      await expect(adminDashboard.roomEntries).toHaveCount(0);
    });
  }
});
