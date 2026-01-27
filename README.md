# playwright-cross-browser-regression
Cross-browser regression test suite using Playwright (SauceDemo).


# Playwright Regression Suite (QA Automation Portfolio)

## What this project is
This project is a basic regression test suite built with Playwright.
It automates core user flows and runs them across multiple browsers to catch regressions.

# Notes: I built this to practice how QA automation engineers design, run, and stabilize regression tests.

---

## Tools I used
- Ubuntu 24.04 LTS (running in VirtualBox)
- Node.js and npm
- Playwright Test
- Browsers: Chromium, Firefox, WebKit

# Notes: I used Playwright because it let me run the same regression suite across multiple browsers with consistent results.

---

## What the regression suite covers
1. Login functionality
2. Adding an item to the cart
3. Logging out

Target site: https://www.saucedemo.com/

Test credentials:
- Username: standard_user
- Password: secret_sauce

# Notes: I used SauceDemo because it is a public demo application made for testing and automation practice.

---

## Project setup (what I did, step by step)

### Step 1: Opened a terminal
Ctrl + Alt + T

# Notes: I opened the terminal so I could run Node and Playwright commands directly in Ubuntu.

---

### Step 2: Navigated to the project folder
cd ~/qa/regression

# Notes: I moved into the folder where I kept my QA automation projects so everything stayed organized.

---

### Step 3: Installed project dependencies
npm install

# Notes: I installed the dependencies from package.json so the Playwright test runner and required packages were available.

---

### Step 4: Installed Playwright browsers
npx playwright install

# Notes: I installed the Playwright managed browsers so my tests could run reliably in Chromium, Firefox, and WebKit.

---

## How I ran the regression tests

### Ran all regression tests
npx playwright test

# Notes: I ran the full regression suite to validate the project setup and verify cross browser behavior.

---

### Ran tests in a single browser for speed
Chromium only:
npx playwright test --project=chromium

Firefox only:
npx playwright test --project=firefox

WebKit only:
npx playwright test --project=webkit

# Notes: I ran a single browser locally when I wanted faster feedback, then I ran all browsers to confirm cross browser stability.

---

### Ran a single test by name while debugging
npx playwright test -g "login works"

# Notes: I used the -g option to isolate one test when I needed to debug a specific failure quickly.

---

## Viewing test results

### Generated an HTML test report
npx playwright test --reporter=html

# Notes: I generated the HTML report so I could review pass or fail results, errors, and browser specific behavior in a readable format.

---

### Opened the HTML report
npx playwright show-report

# Notes: I opened the report to review the full run and confirm everything was green across all browsers.

---

## Example test explanation

import { test, expect } from '@playwright/test';

# Notes: I imported Playwright’s test runner and assertion tools so I could define tests and verify outcomes.

test('Regression: login works', async ({ page }) => {

# Notes: I created a regression test with a clear name so it was obvious what behavior the test was validating.

await page.goto('https://www.saucedemo.com/');

# Notes: I navigated the automated browser to the login page to start the flow.

await page.locator('[data-test="username"]').fill('standard_user');
await page.locator('[data-test="password"]').fill('secret_sauce');

# Notes: I filled in the login credentials using stable data-test selectors so the test would be less flaky.

await page.locator('[data-test="login-button"]').click();

# Notes: I triggered the login action through automated browser interaction, allowing the test to submit the form and proceed into the application.

await expect(page).toHaveURL(/inventory/);

# Notes: I asserted the URL changed to the inventory page because that confirms login succeeded.

---

## Folder structure
- tests/ contains the regression test files
- playwright.config.ts defines browser and runner configuration
- playwright-report/ contains generated HTML reports
- test-results/ contains artifacts from test runs

# Notes: I kept the tests and config in the standard Playwright structure so the project looks familiar to QA automation reviewers.

---

## Why this project matters
- Demonstrates regression test design
- Shows cross browser automation
- Uses stable selectors and proper waits
- Produces readable test reports
- Reflects real QA automation workflows

# Notes: This project demonstrates how I approach regression automation in a way that mirrors real QA team workflows.
