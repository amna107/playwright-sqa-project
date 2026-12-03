import { test, expect } from '../../fixtures/pages.fixture';
import { MSG } from '../../utils/messages';
import { digitsOfLength, stringOfLength } from '../../utils/dataGenerator';
import contact from '../../test-data/contact.data.json';

// Contact form limits: Phone 11-21, Subject 5-100, Message 20-2000 characters.
test.describe('Contact form - Boundary Value Analysis', () => {
  test('TC_21_BVA_Phone_Length11_Valid', async ({ homePage }) => {
    await homePage.submitContact({ ...contact.valid, phone: digitsOfLength(11) });
    await expect(homePage.text(MSG.contactSuccess)).toBeVisible();
  });

  test('TC_22_BVA_Phone_Length10_Invalid', async ({ homePage }) => {
    await homePage.submitContact({ ...contact.valid, phone: digitsOfLength(10) });
    await expect(homePage.text(MSG.phoneLength)).toBeVisible();
    await expect(homePage.text(MSG.contactSuccess)).toBeHidden();
  });

  test('TC_23_BVA_Subject_Length5_Valid', async ({ homePage }) => {
    await homePage.submitContact({ ...contact.valid, subject: stringOfLength(5, 'a') });
    await expect(homePage.text(MSG.contactSuccess)).toBeVisible();
  });

  test('TC_24_BVA_Subject_Length4_Invalid', async ({ homePage }) => {
    await homePage.submitContact({ ...contact.valid, subject: stringOfLength(4, 'a') });
    await expect(homePage.text(MSG.subjectLength)).toBeVisible();
    await expect(homePage.text(MSG.contactSuccess)).toBeHidden();
  });

  test('TC_25_BVA_Message_Length19_Invalid', async ({ homePage }) => {
    await homePage.submitContact({ ...contact.valid, message: stringOfLength(19, 'm') });
    await expect(homePage.text(MSG.messageLength)).toBeVisible();
    await expect(homePage.text(MSG.contactSuccess)).toBeHidden();
  });
});
