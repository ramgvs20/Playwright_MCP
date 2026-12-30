import { test, expect } from '@playwright/test';

// spec: specs/saucedemo-test-plan.md
// seed: tests/seed.spec.ts

test.describe('1. Sign in', () => {
  test('Reject invalid credentials and sign in with a valid demo account', async ({ page }) => {
    const username = page.locator('[data-test="username"]');
    const password = page.locator('[data-test="password"]');
    const loginButton = page.locator('[data-test="login-button"]');

    // 1. Start at the Sauce Demo site in a fresh browser session.
    await page.goto('https://www.saucedemo.com');
    await expect(username).toBeVisible();
    await expect(password).toBeVisible();
    await expect(loginButton).toBeVisible();

    // 2. Enter an invalid username and password, then select Login.
    await username.fill('invalid_user');
    await password.fill('wrong_password');
    await loginButton.click();
    await expect(page.locator('[data-test="error"]')).toBeVisible();
    await expect(loginButton).toBeVisible();

    // 3. Replace the values with username standard_user and password secret_sauce, then select Login.
    await username.fill('standard_user');
    await password.fill('secret_sauce');
    await loginButton.click();
    await expect(page.locator('[data-test="title"]')).toBeVisible();
    await expect(page.locator('[data-test="shopping-cart-link"]')).toBeVisible();
  });
});
