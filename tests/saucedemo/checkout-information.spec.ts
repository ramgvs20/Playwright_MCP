import { test, expect } from '@playwright/test';

// spec: specs/saucedemo-test-plan.md
// seed: tests/seed.spec.ts

test.describe('4. Enter checkout information', () => {
  test('Validate required customer fields and continue with complete information', async ({ page }) => {
    const title = page.locator('[data-test="title"]');
    const firstName = page.locator('[data-test="firstName"]');
    const lastName = page.locator('[data-test="lastName"]');
    const postalCode = page.locator('[data-test="postalCode"]');
    const error = page.locator('[data-test="error"]');
    const continueButton = page.locator('[data-test="continue"]');

    // 1. From a fresh session, sign in with standard_user / secret_sauce, add Sauce Labs Backpack, open the cart, and select Checkout.
    await page.goto('https://www.saucedemo.com');
    await page.locator('[data-test="username"]').fill('standard_user');
    await page.locator('[data-test="password"]').fill('secret_sauce');
    await page.locator('[data-test="login-button"]').click();
    await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
    await page.locator('[data-test="shopping-cart-link"]').click();
    await page.locator('[data-test="checkout"]').click();
    await expect(title).toHaveText('Checkout: Your Information');
    await expect(firstName).toBeVisible();
    await expect(lastName).toBeVisible();
    await expect(postalCode).toBeVisible();

    // 2. Leave all fields blank and select Continue.
    await continueButton.click();
    await expect(error).toHaveText('Error: First Name is required');
    await expect(title).toHaveText('Checkout: Your Information');

    // 3. Enter First Name Alex and Last Name Tester but leave Zip/Postal Code blank; select Continue.
    await firstName.fill('Alex');
    await lastName.fill('Tester');
    await continueButton.click();
    await expect(error).toHaveText('Error: Postal Code is required');
    await expect(firstName).toHaveValue('Alex');
    await expect(lastName).toHaveValue('Tester');

    // 4. Enter Zip/Postal Code 10001 and select Continue.
    await postalCode.fill('10001');
    await continueButton.click();
    await expect(title).toHaveText('Checkout: Overview');
    await expect(page.locator('[data-test="item-4-title-link"]')).toBeVisible();
  });
});
