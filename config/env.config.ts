// Central place for environment settings. Override with env vars, e.g.
//   BASE_URL=https://automationintesting.online npx playwright test
export const ENV = {
  baseURL: process.env.BASE_URL ?? 'https://automationintesting.online',
  // Public demo credentials published by the Restful-booker Platform
  adminUser: process.env.ADMIN_USER ?? 'admin',
  adminPassword: process.env.ADMIN_PASSWORD ?? 'password',
};
