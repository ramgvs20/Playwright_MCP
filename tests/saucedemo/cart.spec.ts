import { test, expect } from '@playwright/test';

// spec: specs/saucedemo-test-plan.md
// seed: tests/seed.spec.ts

test.describe('3. Manage the shopping cart', () => {
  test('Add products, review the cart, and remove an item', async ({ page }) => {
    const cartLink = page.locator('[data-test="shopping-cart-link"]');
    const backpackName = page.locator('[data-test="item-4-title-link"]');
    const bikeLightName = page.locator('[data-test="item-0-title-link"]');

    // 1. From a fresh session, sign in with standard_user / secret_sauce.
    await page.goto('https://www.saucedemo.com');
    await page.locator('[data-test="username"]').fill('standard_user');
    await page.locator('[data-test="password"]').fill('secret_sauce');
    await page.locator('[data-test="login-button"]').click();
    await expect(page.locator('[data-test="title"]')).toBeVisible();
    await expect(cartLink).toBeVisible();
    await expect(cartLink).not.toContainText('2');

    // 2. Add Sauce Labs Backpack and Sauce Labs Bike Light using their catalog Add to cart controls.
    await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
    await page.locator('[data-test="add-to-cart-sauce-labs-bike-light"]').click();
    await expect(page.locator('[data-test="remove-sauce-labs-backpack"]')).toBeVisible();
    await expect(page.locator('[data-test="remove-sauce-labs-bike-light"]')).toBeVisible();
    await expect(cartLink).toHaveText('2');

    // 3. Open the cart.
    await cartLink.click();
    await expect(page.locator('[data-test="title"]')).toHaveText('Your Cart');
    await expect(backpackName).toBeVisible();
    await expect(bikeLightName).toBeVisible();
    await expect(page.locator('[data-test="item-quantity"]')).toHaveCount(2);
    await expect(page.locator('[data-test="continue-shopping"]')).toBeVisible();
    await expect(page.locator('[data-test="checkout"]')).toBeVisible();

    // 4. Remove Sauce Labs Bike Light from the cart.
    await page.locator('[data-test="remove-sauce-labs-bike-light"]').click();
    await expect(page.getByText('Sauce Labs Bike Light')).toBeHidden();
    await expect(backpackName).toBeVisible();
    await expect(cartLink).toHaveText('1');

    // 5. Select Continue Shopping.
    await page.locator('[data-test="continue-shopping"]').click();
    await expect(page.locator('[data-test="title"]')).toHaveText('Products');
    await expect(page.locator('[data-test="remove-sauce-labs-backpack"]')).toBeVisible();
  });
});
