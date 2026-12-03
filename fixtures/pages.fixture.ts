import { test as base } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { AdminLoginPage } from '../pages/AdminLoginPage';
import { AdminDashboardPage } from '../pages/AdminDashboardPage';

type Pages = {
  homePage: HomePage;
  adminLoginPage: AdminLoginPage;
  adminDashboard: AdminDashboardPage;
};

// Every test receives ready-made page objects instead of creating them manually.
export const test = base.extend<Pages>({
  homePage: async ({ page }, use) => {
    const home = new HomePage(page);
    await home.goto('/');
    await use(home);
  },
  adminLoginPage: async ({ page }, use) => {
    const login = new AdminLoginPage(page);
    await login.open();
    await use(login);
  },
  adminDashboard: async ({ page }, use) => {
    await use(new AdminDashboardPage(page));
  },
});

export { expect } from '@playwright/test';
