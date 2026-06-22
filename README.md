# 🏦 ParaBank Automation Framework

A professional end-to-end test automation framework for the [ParaBank](https://parabank.parasoft.com/parabank/index.htm?ConnType=JDBC) demo banking application, built with **Playwright** and **Cucumber (BDD)** following the **Page Object Model (POM)** design pattern.

---

## 📋 Table of Contents

- [Overview](#overview)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Test Scenarios](#test-scenarios)
- [Setup & Installation](#setup--installation)
- [Running Tests](#running-tests)
- [Reports](#reports)
- [Configuration](#configuration)
- [Design Patterns](#design-patterns)

---

## Overview

This framework automates the following user journey on ParaBank:

1. Navigate to the ParaBank homepage
2. Register a new user account with dynamically generated data
3. Log in using the newly created credentials
4. Navigate to the account overview dashboard
5. Log/print the account balance displayed post-login

---

## Tech Stack

| Tool | Purpose |
|---|---|
| [Playwright](https://playwright.dev/) | Browser automation engine |
| [Cucumber.js](https://cucumber.io/) | BDD framework (Gherkin scenarios) |
| [Chai](https://www.chaijs.com/) | Assertion library |
| [Node.js](https://nodejs.org/) | Runtime environment |
| [dotenv](https://github.com/motdotla/dotenv) | Environment variable management |

---

## Project Structure

```
parabank-automation/
├── config/
│   └── playwright.config.js       # Browser and environment settings
├── features/
│   └── signupFlow.feature         # BDD Gherkin test scenarios
├── pages/                         # Page Object Model (POM)
│   ├── BasePage.js                # Base class with shared browser actions
│   ├── HomePage.js                # Home / Login page POM
│   ├── RegisterPage.js            # Registration page POM
│   └── DashboardPage.js           # Post-login dashboard POM
├── step-definitions/
│   └── signupSteps.js             # Cucumber step implementations
├── utils/
│   ├── browserManager.js          # Playwright browser lifecycle manager
│   ├── hooks.js                   # Cucumber Before/After hooks
│   └── testDataGenerator.js       # Dynamic test data factory
├── reports/                       # Auto-generated after test run
│   ├── cucumber-report.html
│   ├── cucumber-report.json
│   ├── screenshots/
│   └── videos/
├── test-data/                     # Static test data (if needed)
├── .env                           # Environment variables
├── cucumber.js                    # Cucumber runner configuration
└── package.json
```

---

## Test Scenarios

The feature file covers the following BDD scenarios:

| # | Scenario | Tags |
|---|---|---|
| 1 | Successful new user registration with valid data | `@registration @happy-path` |
| 2 | Successful login with registered credentials | `@login @happy-path` |
| 3 | Complete sign-up → login → view balance (E2E) | `@end-to-end @happy-path` |
| 4 | Login attempt with invalid credentials should fail | `@login @negative` |
| 5 | Registration with missing fields shows validation errors | `@registration @negative` |

---

## Setup & Installation

### Prerequisites

- Node.js >= 18.x
- npm >= 9.x

### Install Dependencies

```bash
npm install
```

### Install Playwright Browsers

```bash
npx playwright install chromium
```

---

## Running Tests

### Run all tests (headless)
```bash
npm test
```

### Run in headed mode (visible browser)
```bash
npm run test:headed
```

### Run specific tag
```bash
npx cucumber-js --tags "@end-to-end"
npx cucumber-js --tags "@smoke"
npx cucumber-js --tags "@happy-path"
npx cucumber-js --tags "@negative"
```

### Run and generate HTML report
```bash
npm run test:report
```

---

## Reports

After each run, reports are auto-generated in the `reports/` directory:

- `reports/cucumber-report.html` — Human-readable HTML report
- `reports/cucumber-report.json` — Machine-readable JSON (for CI integration)
- `reports/screenshots/` — Screenshots captured on pass and failure
- `reports/videos/` — Video recordings retained on failure

---

## Configuration

Edit `.env` to customize the run:

```env
BASE_URL=https://parabank.parasoft.com/parabank/index.htm?ConnType=JDBC
HEADLESS=true           # Set to false for headed mode
BROWSER=chromium        # chromium | firefox | webkit
TIMEOUT=30000           # Global timeout in ms
SCREENSHOT_ON_FAIL=true # Capture screenshot on step failure
```

---

## Design Patterns

### BDD (Behavior-Driven Development)

All test cases are written in **Gherkin** syntax inside `.feature` files using `Given / When / Then` structure. This ensures tests are human-readable and can be reviewed by non-technical stakeholders.

### Page Object Model (POM)

Each application page is represented as a dedicated class in the `pages/` directory. This:

- Decouples test logic from UI selectors
- Makes selectors easy to update in one place
- Promotes code reuse across multiple scenarios

### BasePage

All page classes extend `BasePage`, which provides:

- Common actions: `click()`, `fill()`, `getText()`, `isVisible()`
- Consistent error handling and timeout management

### Dynamic Test Data

`testDataGenerator.js` generates unique user credentials per test run, preventing data conflicts and ensuring test isolation.
