import { test, expect } from '@playwright/test';

// spec: specs/saucedemo-test-plan.md
// seed: tests/seed.spec.ts

test.describe('5. Review and complete an order', () => {
  test('Verify order totals and finish a demo purchase', async ({ page }) => {
    const title = page.locator('[data-test="title"]');
    const cartLink = page.locator('[data-test="shopping-cart-link"]');

    // 1. From a fresh session, sign in with standard_user / secret_sauce, add Sauce Labs Backpack, open the cart, select Checkout, enter Alex / Tester / 10001, and select Continue.
    await page.goto('https://www.saucedemo.com');
    await page.locator('[data-test="username"]').fill('standard_user');
    await page.locator('[data-test="password"]').fill('secret_sauce');
    await page.locator('[data-test="login-button"]').click();
    await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
    await cartLink.click();
    await page.locator('[data-test="checkout"]').click();
    await page.locator('[data-test="firstName"]').fill('Alex');
    await page.locator('[data-test="lastName"]').fill('Tester');
    await page.locator('[data-test="postalCode"]').fill('10001');
    await page.locator('[data-test="continue"]').click();
    await expect(title).toHaveText('Checkout: Overview');
    await expect(page.locator('[data-test="item-4-title-link"]')).toBeVisible();
    await expect(page.locator('[data-test="payment-info-label"]')).toContainText('Payment Information:');
    await expect(page.locator('[data-test="shipping-info-label"]')).toContainText('Shipping Information:');
    await expect(page.locator('[data-test="subtotal-label"]')).toHaveText('Item total: $29.99');
    await expect(page.locator('[data-test="tax-label"]')).toHaveText('Tax: $2.40');
    await expect(page.locator('[data-test="total-label"]')).toHaveText('Total: $32.39');

    // 2. Select Finish.
    await page.locator('[data-test="finish"]').click();
    await expect(title).toHaveText('Checkout: Complete!');
    await expect(page.locator('[data-test="complete-header"]')).toHaveText('Thank you for your order!');
    await expect(page.locator('[data-test="complete-text"]')).toContainText('Your order has been dispatched');
    await expect(cartLink).toBeVisible();
    await expect(cartLink).not.toContainText('1');
    await expect(page.locator('[data-test="back-to-products"]')).toBeVisible();

    // 3. Select Back Home.
    await page.locator('[data-test="back-to-products"]').click();
    await expect(title).toHaveText('Products');
  });
});
