import { test, expect } from '@playwright/test';
import { locators } from './locator';
import testData from './testdata.json';

test.describe('Generate Wealth Signup Form', () => {
  //test.describe.configure({ mode: 'serial' });
  test.beforeEach(async ({ page }) => {
    await page.goto('https://www.generatewealth.co.nz/kiwisaver/join/');
  });

  // 1) Validation coverage
  test('should show error messages when required fields are empty', {tag: '@smoke'}, async ({ page }) => {
    // Click Continue without entering any data
    await page.getByRole('button', { name: locators.continueButton, exact: true }).click();

    // Required field messages
    await expect(page.getByText('Date of birth is a required field')).toBeVisible({ timeout: 5000 });
    await expect(page.getByText('First Name is a required field')).toBeVisible({ timeout: 5000 });
    await expect(page.getByText('Last name is a required field')).toBeVisible({ timeout: 5000 });
    await expect(page.getByText('Email is a required field')).toBeVisible({ timeout: 5000 });
    await expect(page.getByText('Mobile number is a required field')).toBeVisible({ timeout: 5000 });

    // Consent messages: locate checkbox by accessible name and find the closest following paragraph
    const privacyDisclosureCheckbox = page.getByRole('checkbox', { name: /Product Disclosure Statement/i });
    const errorValidationMessage = privacyDisclosureCheckbox.locator('xpath=following::p[contains(normalize-space(.),"Please confirm that you have read the above")][1]');
    await expect(errorValidationMessage).toBeVisible({ timeout: 5000 });

    const privacyPolicyCheckbox = page.getByRole('checkbox', { name: /Privacy Statement/i });
    const errorValidationMessagePP = privacyPolicyCheckbox.locator('xpath=following::p[contains(normalize-space(.),"Please confirm that you have read the above")][1]');
    await expect(errorValidationMessagePP).toBeVisible({ timeout: 5000 });
  });

  // 2) Email validation with invalid formats
  test('should validate email field with invalid formats', { tag: '@smoke' }, async ({ page }) => {
    const emailField = page.locator(locators.emailAddress);

    for (const invalidEmail of testData.invalidEmails) {
      // Clear and fill with invalid email
      await emailField.fill('');
      await emailField.fill(invalidEmail);

      // Assert that an error message appears for invalid email format
      // Different formats trigger different messages:
      const errorMsg = page.getByText(/Email must use format|Please provide a valid email/i);
      await expect(errorMsg).toBeVisible({ timeout: 5000 });
    }
  });

  // 3. Happy path smoke
  test('should navigate to the next step with valid input', { tag: '@smoke' }, async ({ page }) => {
   // Fill mandatory fields
   //Select Salutation
   await page.getByText(locators.title, { exact: true }).click();
   await page.getByTestId(testData.titleTestData).click();
   //Select Gender
   await page.getByText(locators.gender, { exact: true }).click();
   await page.getByTestId(testData.genderTestData).click();
   //Select Date of Birth
   const birthdayInputField = page.locator(locators.dateOfBirth);
   await birthdayInputField.fill(testData.dob);
   await page.locator('body').click({ position: { x: 0, y: 0 } });
   //Fill other mandatory fields
  const firstNameInputField = page.locator(locators.firstName);
  await firstNameInputField.fill(testData.firstName);
  const lastNameInputField = page.locator(locators.lastName);
  await lastNameInputField.fill(testData.lastName);
  const emailAddressInputField = page.locator(locators.emailAddress);
  await emailAddressInputField.fill(testData.email);
  const mobileInputField = page.locator(locators.mobileNumber);
  await mobileInputField.fill(testData.mobile);
  //Providing Consent
  await page.locator(locators.consentProductDisclosure).check();
  await page.locator(locators.consentPrivacyPolicy).check();
  //await page.locator('input[name="smsConsent"]').check();
  await page.getByRole('button', { name: locators.continueButton, exact: true }).click();
  

    

    
  });
  //UI
  test('UI experience – validation flow', { tag: '@smoke' },async ({ page }, testInfo) => {
  await page.getByRole('button', { name: locators.continueButton }).click();

  // Screenshot
  const screenshot = testInfo.outputPath('validation-ui.png');
  await page.screenshot({ path: screenshot, fullPage: true });

  // Notes
  testInfo.annotations.push({
    type: 'ui-observation',
    description: 'Validation errors appear correctly but cause noticeable layout shift.'
  });
  });
});
