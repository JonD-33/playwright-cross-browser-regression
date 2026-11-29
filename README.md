# Playwright Cross-Browser Regression Suite (TypeScript)

A small regression suite built with Playwright Test that checks the core user flows of the [SauceDemo](https://www.saucedemo.com/) practice store in Chromium, Firefox and WebKit.

## What the suite covers

All tests are in `tests/regression.spec.ts`. Each one starts from the login page with a fresh session, so the tests don't depend on each other.

| Test | What it checks |
| --- | --- |
| Regression: login works | Signing in with valid credentials lands on the inventory page |
| Regression: can add item to cart | Adding the Sauce Labs Backpack shows a cart badge with a count of 1 |
| Regression: logout works | Logging out from the side menu returns to the login page |

`playwright.config.ts` runs every test in three browser projects (`chromium`, `firefox`, `webkit`), so one run gives 9 results.

## Tech used

- TypeScript
- [Playwright Test](https://playwright.dev/) (`@playwright/test`)
- Node.js and npm
- Developed on Ubuntu 24.04 LTS in VirtualBox

## Getting started

You need Node.js 18 or newer.

```bash
git clone https://github.com/JonD-33/playwright-cross-browser-regression.git
cd playwright-cross-browser-regression

npm install
npx playwright install --with-deps
```

## Running the tests

Run the whole suite in all three browsers:

```bash
npx playwright test
```

Run one browser for quicker feedback:

```bash
npx playwright test --project=chromium
npx playwright test --project=firefox
npx playwright test --project=webkit
```

Run a single test by name while debugging:

```bash
npx playwright test -g "login works"
```

## Test reports

Every run writes an HTML report. Open the latest one with:

```bash
npx playwright show-report
```

Screenshots are kept for failed tests, and a trace is recorded when a test is retried.

## Test data

SauceDemo publishes its demo credentials on its own login page: username `standard_user`, password `secret_sauce`.

## Project structure

```
.
├── tests/
│   └── regression.spec.ts   # the regression tests
├── playwright.config.ts     # browsers, reporter and runner settings
├── package.json
├── LICENSE
└── README.md
```

`playwright-report/` and `test-results/` are created when you run the tests.

## What this project demonstrates

- Designing independent regression tests around key user flows
- Running one suite across Chromium, Firefox and WebKit
- Using `data-test` selectors and Playwright's auto-waiting assertions (`toHaveURL`, `toBeVisible`, `toHaveText`) instead of fixed sleeps
- Reading results in Playwright's HTML report

## License

MIT. See [LICENSE](LICENSE).
