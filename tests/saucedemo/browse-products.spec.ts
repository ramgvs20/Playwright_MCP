import { test, expect } from '@playwright/test';

// spec: specs/saucedemo-test-plan.md
// seed: tests/seed.spec.ts

test.describe('2. Browse and view products', () => {
  test('Sort the catalog and inspect a product detail', async ({ page }) => {
    const productSort = page.locator('[data-test="product-sort-container"]');
    const productNames = page.locator('[data-test="inventory-item-name"]');

    // 1. From a fresh session, sign in with standard_user / secret_sauce.
    await page.goto('https://www.saucedemo.com');
    await page.locator('[data-test="username"]').fill('standard_user');
    await page.locator('[data-test="password"]').fill('secret_sauce');
    await page.locator('[data-test="login-button"]').click();
    await expect(page.locator('[data-test="title"]')).toBeVisible();
    await expect(productSort).toBeVisible();

    // 2. Change Sort products to Price (low to high).
    await productSort.selectOption('lohi');
    await expect(productNames).toHaveText([
      'Sauce Labs Onesie',
      'Sauce Labs Bike Light',
      'Sauce Labs Bolt T-Shirt',
      'Test.allTheThings() T-Shirt (Red)',
      'Sauce Labs Backpack',
      'Sauce Labs Fleece Jacket',
    ]);

    // 3. Change Sort products to Name (Z to A).
    await productSort.selectOption('za');
    await expect(productNames).toHaveText([
      'Test.allTheThings() T-Shirt (Red)',
      'Sauce Labs Onesie',
      'Sauce Labs Fleece Jacket',
      'Sauce Labs Bolt T-Shirt',
      'Sauce Labs Bike Light',
      'Sauce Labs Backpack',
    ]);

    // 4. Open the Sauce Labs Backpack product from the catalog.
    await page.locator('[data-test="item-4-img-link"]').click();
    await expect(page.locator('[data-test="back-to-products"]')).toBeVisible();
    await expect(page.locator('[data-test="inventory-item-name"]')).toHaveText('Sauce Labs Backpack');
    await expect(page.locator('[data-test="inventory-item-price"]')).toHaveText('$29.99');
    await expect(page.locator('[data-test="inventory-item-desc"]')).toContainText('carry.allTheThings()');
    await expect(page.locator('[data-test="add-to-cart"]')).toBeVisible();

    // 5. Select Back to products.
    await page.locator('[data-test="back-to-products"]').click();
    await expect(page.locator('[data-test="title"]')).toBeVisible();
    await expect(page.locator('[data-test="item-4-img-link"]')).toBeVisible();
  });
});
