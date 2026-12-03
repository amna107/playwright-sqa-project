import { test, expect } from '../../fixtures/pages.fixture';

test.describe('Home page', () => {
  test('TC_01_Home_PageLoad_Valid', async ({ homePage, page }) => {
    await expect(page).toHaveTitle(/Restful-booker-platform demo/i);
    await expect(homePage.navBar).toBeVisible();
  });

  test('TC_05_Home_RoomsDisplayed_Valid', async ({ homePage }) => {
    await expect(homePage.bookButtons.first()).toBeVisible();
    expect(await homePage.bookButtons.count()).toBeGreaterThan(0);
  });

  test('TC_06_Booking_OpenFormFromRoom_Valid', async ({ homePage, page }) => {
    await homePage.bookButtons.first().click();
    // After clicking, the booking (reservation) view must open: URL or booking content changes
    await expect(async () => {
      const urlOk = /reservation|booking/i.test(page.url());
      const contentOk = await homePage.bookingPanelText.isVisible();
      expect(urlOk || contentOk).toBeTruthy();
    }).toPass({ timeout: 10_000 });
  });

  test('TC_07_Nav_AdminLink_Valid', async ({ homePage, page }) => {
    await homePage.navLink(/^admin$/i).click();
    await expect(page).toHaveURL(/\/admin/);
    await expect(page.locator('#username, [data-testid="username"]')).toBeVisible();
  });

  test('TC_08_Home_ContactDetails_Valid', async ({ homePage }) => {
    await expect(homePage.text(/Shady Meadows/i)).toBeVisible();
  });
});
