# Playwright SauceDemo – E2E Test Automation Framework

[![Playwright Tests](https://github.com/AdrianMt1/playwright-saucedemo/actions/workflows/playwright.yml/badge.svg)](https://github.com/AdrianMt1/playwright-saucedemo/actions/workflows/playwright.yml)

End-to-end test automation framework for [saucedemo.com](https://www.saucedemo.com), built with **Playwright** and **JavaScript**.

The project tests the main user flows: login, product list, sorting, cart and checkout. It runs them for **every test user** SauceDemo provides. Each user has a different behavior (locked out, slow, buggy UI), and the framework describes that behavior in test data instead of hard-coding it in the tests.

## Tech stack

| Tool | Purpose |
|---|---|
| [Playwright Test](https://playwright.dev) | Test runner, browser automation, assertions |
| JavaScript (Node.js 22) | Test language |
| dotenv | Environment configuration (`.env`) |
| GitHub Actions | Continuous Integration |
| Playwright HTML reporter | Test reports, screenshots and traces |

## Project structure

```
├── .github/workflows/
│   └── playwright.yml      # CI pipeline (push / pull request / manual)
├── fixtures/
│   └── pageFixtures.js     # Custom fixtures that inject the page objects
├── pages/                  # Page Object Model
│   ├── LoginPage.js
│   ├── InventoryPage.js
│   ├── CartPage.js
│   └── CheckoutPage.js
├── test-data/
│   ├── users.js            # Test users and their expected behavior
│   ├── products.js         # Product names and prices
│   ├── sortOptions.js      # Sorting options (label, value, field, order)
│   └── messages.js         # Expected UI and error messages
├── tests/
│   ├── auth.setup.js       # Logs in once and saves the session
│   ├── login.spec.js
│   ├── inventory.spec.js
│   ├── sorting.spec.js
│   ├── cart.spec.js
│   └── checkout.spec.js
├── playwright.config.js
└── .env.example
```

## Approach and design decisions

### Page Object Model
Each page has its own class in `pages/`. Locators are defined once in the constructor, and user actions are methods (`login()`, `addToCart()`, `sortBy()`, `removeFromCart()`). The tests describe *what* is checked. The page objects know *how* to interact with the page. When the UI changes, only the page object needs an update.

### Custom fixtures
`fixtures/pageFixtures.js` extends Playwright's `test` with `loginPage`, `inventoryPage`, `cartPage` and `checkoutPage`. Tests request the page objects they need as parameters, without creating them with `new` in every test:

```js
test('...', async ({ inventoryPage }) => { ... });
```

### Login once with `storageState`
A `setup` project (`tests/auth.setup.js`) logs in as `standard_user` and saves the session to `.auth/user.json`. The browser projects depend on it and start already logged in, so most tests skip the login screen. Tests that need a different user or a logged-out state (login, sorting and cart per user) reset the session with an empty `storageState`.

### Data-driven tests with a user-centric model
Every SauceDemo user is described in `test-data/users.js`, together with its expected behavior:

```js
problemUser: {
    username: 'problem_user',
    canLogin: true,
    nameSortWorks: false,
    priceSortWorks: false,
    isSlow: false,
    addToCartBroken: [ /* product names from products.js */ ],
    removeWorks: false,
},
```

The tests loop over users (and over products or sort options) and generate one test per combination. Adding a new user or product means adding data, not writing new tests.

### Known bugs handled through annotations, driven by data
Some users are intentionally buggy. Instead of `if (user === ...)` checks in the tests, the conditions come from the data:

| Annotation | When | Effect |
|---|---|---|
| `test.fail(condition)` | the feature is known to be broken for this user | The test is expected to fail; if it ever passes, the bug was fixed and the report flags it |
| `test.skip(condition)` | the test cannot run (e.g. *remove* a product that cannot be added) | The test is not executed |
| `test.slow(condition)` | the user is slow (`performance_glitch_user`) | The timeout is tripled |

This keeps the suite **green and meaningful**: a red test always means a *new* problem, not a known one.

### Sorting checks that don't trust the default order
The product list is already sorted A→Z when the page loads, so selecting "Name (A to Z)" would pass even if sorting were broken. Each sorting test first applies the **opposite** order, checks it, and only then applies and checks the order under test. The expected order is calculated in JavaScript (`sort`, `map`, `parseFloat`) from the values read on the page.

### Configuration and secrets
- `BASE_URL` and `USER_PASSWORD` are read from `.env` locally (see `.env.example`). `.env` is not committed.
- In CI they come from a GitHub **Variable** (`BASE_URL`) and a GitHub **Secret** (`USER_PASSWORD`).

### Reliability and debugging
- Playwright auto-waiting and web-first assertions (`toHaveText`, `toHaveURL`, `toBeHidden`), with no fixed sleeps.
- `retries: 1`, `trace: 'on-first-retry'`, `screenshot: 'only-on-failure'`.
- Tests are isolated and run in parallel (`fullyParallel: true`).
- Cross-browser: **Chromium** and **Firefox**.

## Test coverage

| Area | What is tested |
|---|---|
| Login | All valid users can log in; locked-out user and wrong password show the correct error |
| Inventory | Page title, number of products, cart badge after adding products |
| Sorting | All 4 sort options × all valid users, with the known sorting bugs marked |
| Cart | Add and remove each product × each valid user; cart page item count and removal |
| Checkout | Full order flow (E2E); validation when the last name is missing |

Around 96 tests per browser, generated mostly from data.

### Known SauceDemo bugs covered

| User | Behavior |
|---|---|
| `locked_out_user` | Cannot log in |
| `problem_user` | Sorting doesn't work; 3 products cannot be added to the cart; *Remove* doesn't work on the product list |
| `error_user` | Same sorting and cart issues as `problem_user` |
| `visual_user` | Name sorting works, price sorting doesn't |
| `performance_glitch_user` | Login takes ~5 seconds |

## Getting started

### Prerequisites
- Node.js 18+ (CI uses Node 22)

### Install
```bash
npm ci
npx playwright install chromium firefox
```

### Configure
Copy `.env.example` to `.env` and fill in the password (it is shown on the SauceDemo login page):
```
BASE_URL=https://www.saucedemo.com
USER_PASSWORD=<password>
```

### Run
| Command | What it does |
|---|---|
| `npm test` | All tests, Chromium and Firefox |
| `npm run test:chromium` | All tests, Chromium only |
| `npm run test:smoke` | Only tests tagged `@smoke`, Chromium |
| `npm run report` | Opens the last HTML report |

Run a single file:
```bash
npx playwright test tests/cart.spec.js --project=chromium
```

Run by tag (in PowerShell, keep the quotes):
```bash
npx playwright test --grep "@e2e"
```

## Continuous Integration

The GitHub Actions workflow (`.github/workflows/playwright.yml`) runs on every push and pull request to `main`, and can also be started manually. It installs the dependencies and browsers, runs the full suite, and uploads the HTML report as a build artifact (kept for 30 days), even when tests fail.

## Roadmap

- [ ] Checkout tests per user
- [ ] Cache browsers and dependencies in CI
- [ ] API tests
- [ ] Visual regression tests
