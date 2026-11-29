import { test, expect } from '@playwright/test';
// I imported Playwright’s test runner and assertion tools so I could define tests and verify expected behavior.

test('Regression: login works', async ({ page }) => {
// I defined a regression test that verifies the login functionality works correctly.

  await page.goto('https://www.saucedemo.com/');
  // I instructed the automated browser to navigate to the SauceDemo login page.

  await page.locator('[data-test="username"]').fill('standard_user');
  // I used a stable data-test selector to automatically enter the username into the login form.

  await page.locator('[data-test="password"]').fill('secret_sauce');
  // I automatically entered the password into the password field using a reliable selector.

  await page.locator('[data-test="login-button"]').click();
  // I triggered the login action through automated browser interaction, submitting the form without manual input.

  await expect(page).toHaveURL(/inventory/);
  // I verified that login succeeded by asserting the browser navigated to the inventory page.
});

test('Regression: can add item to cart', async ({ page }) => {
// I defined a regression test that verifies a user can add an item to the cart after logging in.

  await page.goto('https://www.saucedemo.com/');
  // I navigated the automated browser back to the SauceDemo login page to start from a clean state.

  await page.locator('[data-test="username"]').fill('standard_user');
  // I entered the username to authenticate the test user.

  await page.locator('[data-test="password"]').fill('secret_sauce');
  // I entered the password to complete the login credentials.

  await page.locator('[data-test="login-button"]').click();
  // I submitted the login form using automated browser actions.

  await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
  // I automated clicking the “Add to Cart” button for a specific product.

  const cartBadge = page.locator('.shopping_cart_badge');
  // I stored a reference to the cart badge element so I could validate its behavior.

  await expect(cartBadge).toBeVisible();
  // I confirmed that the cart badge appeared, indicating an item was added.

  await expect(cartBadge).toHaveText('1');
  // I asserted that the cart badge displayed the correct item count.
});

test('Regression: logout works', async ({ page }) => {
// I defined a regression test that verifies the logout functionality works correctly.

  await page.goto('https://www.saucedemo.com/');
  // I navigated to the login page to begin the logout flow from a fresh session.

  await page.locator('[data-test="username"]').fill('standard_user');
  // I entered the username to log into the application.

  await page.locator('[data-test="password"]').fill('secret_sauce');
  // I entered the password to complete authentication.

  await page.locator('[data-test="login-button"]').click();
  // I triggered the login process through automated browser interaction.

  await page.locator('#react-burger-menu-btn').click();
  // I opened the side navigation menu where the logout option is located.

  const logoutLink = page.locator('[data-test="logout-sidebar-link"]');
  // I created a reference to the logout link so I could interact with it safely.

  await expect(logoutLink).toBeVisible();
  // I waited for the logout link to become visible to avoid timing or animation issues.

  await logoutLink.click();
  // I triggered the logout action through automation.

  await expect(page.locator('[data-test="login-button"]')).toBeVisible();
  // I verified logout succeeded by asserting the login button was visible again on the login page.
});
