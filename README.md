# QA Automation Journey

[![Playwright Tests](https://github.com/francescafrancis2001/qa-automation-journey/actions/workflows/playwright.yml/badge.svg)](https://github.com/francescafrancis2001/qa-automation-journey/actions/workflows/playwright.yml)

End-to-end test automation portfolio: UI and API tests in **Playwright (TypeScript)**,
with a Page Object Model, data-driven tests, a Selenium comparison, and a CI pipeline on GitHub Actions.

## What is tested

| Target | Type | Tools |
|---|---|---|
| [Sauce Demo](https://www.saucedemo.com) | UI: login, inventory, cart, checkout | Playwright, Page Objects, JSON test data |
| [Restful-Booker](https://restful-booker.herokuapp.com) | API: CRUD flow, auth, negative and validation cases | Playwright `request`, API client class, fixtures |
| [DummyJSON](https://dummyjson.com) | API: products, token auth | Playwright, Postman + Newman, axios |

## Highlights

- **Page Object Model** for UI tests, with tags (`@smoke`, `@regression`, `@api`).
- **API client class** (`BookingApi`) and fixtures for anonymous and authenticated clients.
- **Data-driven tests** from JSON files.
- **Postman collections** run from the command line with Newman.
- **CI on GitHub Actions**: API job, UI jobs on Chromium, Firefox and WebKit in parallel, a Selenium job, a weekday scheduled run, HTML reports saved as artifacts.
- **Secrets handled properly**: credentials come from GitHub variables and secrets, never from the code.
- Notes: [API findings](docs/API-FINDINGS.md) and [Selenium vs Playwright](docs/SELENIUM-VS-PLAYWRIGHT.md).

## Project structure

```
.github/workflows/   CI pipeline (playwright.yml)
api-clients/         API client class (BookingApi)
archive/             early learning exercises (not run in CI)
docs/                notes: API findings, Selenium vs Playwright
pages/               Page Object Model classes
postman/             Postman collections and environments, files for Newman
scripts/             small axios scripts
selenium/            Selenium (WebDriver) example script
test-data/           JSON test data
tests/               Playwright specs (UI) and tests/api (API)
.env.example         names of the required environment variables
playwright.config.ts Playwright projects and settings
```

## Getting started

```powershell
npm ci
npx playwright install
copy .env.example .env.dev
```
Then open `.env.dev` and fill in the values.

### Environment variables

The tests read these variables. Locally they come from `.env.dev` (not committed). In GitHub Actions they come from the repository variables and secrets.

| Name | Type in CI | Purpose |
|---|---|---|
| `BASE_URL` | Variable | Address of the site under test |
| `APP_USER` | Variable | Test account username |
| `APP_PASSWORD` | Secret | Test account password |

## Running the tests

| Command | What it does |
|---|---|
| `npm test` | all tests |
| `npm run smoke` | only `@smoke` tests |
| `npm run regression` | only `@regression` tests |
| `npm run api:booking` | the Booking API suite |
| `npm run api` | JSONPlaceholder collection with Newman |
| `npm run api:dummyjson` | DummyJSON collection with Newman |
| `npm run selenium:login` | the Selenium example |
| `npm run report` | open the HTML report |

## Continuous integration

On every push and pull request to `main`, and every weekday at about 06:17 UTC, GitHub Actions runs:

- the **API suite** in its own job;
- the **UI suite** on **Chromium, Firefox and WebKit** in parallel;
- a small **Selenium (WebDriver)** script, for comparison.

Each run produces **one combined HTML report** (artifact `playwright-report`) covering the API and all browsers.

![Combined Playwright HTML report](docs/images/report.png)


## What I learned / next steps

- How Playwright's auto-waiting differs from Selenium's explicit waits, measured on the same flow.
- Some APIs do not follow conventions (for example, Restful-Booker returns 200 for bad credentials and 500 for missing fields), so tests should observe real behavior first. See the API findings.
- Next: mobile testing with Appium and real devices.