# Sauce Demo E-commerce Core User Operations Test Plan

## Application Overview

Black-box UI test plan for Sauce Demo (Swag Labs), observed at https://www.saucedemo.com. Covers the five core end-user operations: signing in, finding and viewing products, managing the cart, entering checkout information, and reviewing/completing an order. Each scenario assumes a fresh browser session and empty cart; use the published standard_user / secret_sauce demo credentials. The app is a demo storefront; checkout uses its simulated payment and shipping information.

## Test Scenarios

### 1. 1. Sign in

**Seed:** `tests/seed.spec.ts`

#### 1.1. Reject invalid credentials and sign in with a valid demo account

**File:** `tests/saucedemo/login.spec.ts`

**Steps:**
  1. Start at https://www.saucedemo.com in a fresh browser session.
    - expect: The Swag Labs login form is visible with Username, Password, and Login controls.
  2. Enter an invalid username and password, then select Login.
    - expect: Sign-in is rejected and an authentication error is shown.
    - expect: The user remains on the login page; no inventory is exposed.
  3. Replace the values with username standard_user and password secret_sauce, then select Login.
    - expect: The user is signed in and routed to the Products inventory page.
    - expect: The product catalog and shopping cart control are visible.

### 2. 2. Browse and view products

**Seed:** `tests/seed.spec.ts`

#### 2.1. Sort the catalog and inspect a product detail

**File:** `tests/saucedemo/browse-products.spec.ts`

**Steps:**
  1. From a fresh session, sign in with standard_user / secret_sauce.
    - expect: The Products page shows the demo product catalog and a Sort products control.
  2. Change Sort products to Price (low to high).
    - expect: Products are reordered from lowest to highest price.
  3. Change Sort products to Name (Z to A).
    - expect: Products are reordered in descending name order.
  4. Open the Sauce Labs Backpack product from the catalog.
    - expect: The product detail view identifies Sauce Labs Backpack and shows its description, $29.99 price, and Add to cart control.
  5. Select Back to products.
    - expect: The catalog is shown again and remains usable.

### 3. 3. Manage the shopping cart

**Seed:** `tests/seed.spec.ts`

#### 3.1. Add products, review the cart, and remove an item

**File:** `tests/saucedemo/cart.spec.ts`

**Steps:**
  1. From a fresh session, sign in with standard_user / secret_sauce.
    - expect: The Products page is displayed with an empty cart.
  2. Add Sauce Labs Backpack and Sauce Labs Bike Light using their catalog Add to cart controls.
    - expect: Each selected product changes to a Remove control.
    - expect: The cart badge shows 2 items.
  3. Open the cart.
    - expect: Your Cart lists both selected products and their quantities.
    - expect: Continue Shopping and Checkout controls are available.
  4. Remove Sauce Labs Bike Light from the cart.
    - expect: Sauce Labs Bike Light is no longer listed.
    - expect: Sauce Labs Backpack remains in the cart and the badge reflects one item.
  5. Select Continue Shopping.
    - expect: The Products page is displayed and the remaining cart item is retained.

### 4. 4. Enter checkout information

**Seed:** `tests/seed.spec.ts`

#### 4.1. Validate required customer fields and continue with complete information

**File:** `tests/saucedemo/checkout-information.spec.ts`

**Steps:**
  1. From a fresh session, sign in with standard_user / secret_sauce, add Sauce Labs Backpack, open the cart, and select Checkout.
    - expect: Checkout: Your Information is displayed with First Name, Last Name, and Zip/Postal Code fields.
  2. Leave all fields blank and select Continue.
    - expect: Checkout is blocked and a required-field validation message is shown.
    - expect: The user remains on Checkout: Your Information.
  3. Enter First Name Alex and Last Name Tester but leave Zip/Postal Code blank; select Continue.
    - expect: Checkout remains blocked and indicates the missing postal code.
    - expect: Previously entered values remain available for correction.
  4. Enter Zip/Postal Code 10001 and select Continue.
    - expect: The user advances to Checkout: Overview.
    - expect: The backpack is present in the order summary.

### 5. 5. Review and complete an order

**Seed:** `tests/seed.spec.ts`

#### 5.1. Verify order totals and finish a demo purchase

**File:** `tests/saucedemo/complete-order.spec.ts`

**Steps:**
  1. From a fresh session, sign in with standard_user / secret_sauce, add Sauce Labs Backpack, open the cart, select Checkout, enter Alex / Tester / 10001, and select Continue.
    - expect: Checkout: Overview is displayed with Sauce Labs Backpack in the order summary.
    - expect: Payment Information and Shipping Information are shown.
    - expect: For the $29.99 backpack, the displayed item total is $29.99, tax is $2.40, and total is $32.39.
  2. Select Finish.
    - expect: Checkout: Complete! is displayed with the Thank you for your order! confirmation.
    - expect: The dispatch confirmation text is shown and the cart is empty.
    - expect: Back Home is available.
  3. Select Back Home.
    - expect: The user returns to the Products page.
