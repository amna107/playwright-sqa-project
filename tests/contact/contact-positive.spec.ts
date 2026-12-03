import { test, expect } from '../../fixtures/pages.fixture';
import { MSG } from '../../utils/messages';
import contact from '../../test-data/contact.data.json';

test.describe('Contact form - positive', () => {
  test('TC_02_Contact_ValidSubmit_Valid', async ({ homePage }) => {
    await homePage.submitContact(contact.valid);
    await expect(homePage.text(MSG.contactSuccess)).toBeVisible();
    await expect(homePage.text(contact.valid.name)).toBeVisible();
  });
});
