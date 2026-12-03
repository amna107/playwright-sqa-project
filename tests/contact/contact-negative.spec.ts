import { test, expect } from '../../fixtures/pages.fixture';
import { MSG } from '../../utils/messages';
import contact from '../../test-data/contact.data.json';

test.describe('Contact form - negative', () => {
  test('TC_14_Contact_AllFieldsEmpty_Invalid', async ({ homePage }) => {
    await homePage.submitButton.scrollIntoViewIfNeeded();
    await homePage.submitButton.click();
    await expect(homePage.text(MSG.nameBlank)).toBeVisible();
    await expect(homePage.text(MSG.contactSuccess)).toBeHidden();
  });

  test('TC_15_Contact_EmptyName_Invalid', async ({ homePage }) => {
    await homePage.submitContact({ ...contact.valid, name: '' });
    await expect(homePage.text(MSG.nameBlank)).toBeVisible();
    await expect(homePage.text(MSG.contactSuccess)).toBeHidden();
  });

  test('TC_16_Contact_InvalidEmailFormat', async ({ homePage }) => {
    await homePage.submitContact({ ...contact.valid, email: contact.invalidEmail });
    await expect(homePage.text(MSG.emailInvalid)).toBeVisible();
    await expect(homePage.text(MSG.contactSuccess)).toBeHidden();
  });

  test('TC_17_Contact_EmptyPhone_Invalid', async ({ homePage }) => {
    await homePage.submitContact({ ...contact.valid, phone: '' });
    await expect(homePage.text(MSG.phoneBlank)).toBeVisible();
    await expect(homePage.text(MSG.contactSuccess)).toBeHidden();
  });

  test('TC_18_Contact_EmptySubject_Invalid', async ({ homePage }) => {
    await homePage.submitContact({ ...contact.valid, subject: '' });
    await expect(homePage.text(MSG.subjectBlank)).toBeVisible();
    await expect(homePage.text(MSG.contactSuccess)).toBeHidden();
  });

  test('TC_19_Contact_EmptyMessage_Invalid', async ({ homePage }) => {
    await homePage.submitContact({ ...contact.valid, message: '' });
    await expect(homePage.text(MSG.messageBlank)).toBeVisible();
    await expect(homePage.text(MSG.contactSuccess)).toBeHidden();
  });
});
