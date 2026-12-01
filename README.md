# QA Automation Journey

[![Playwright Tests](https://github.com/francescafrancis2001/qa-automation-journey/actions/workflows/playwright.yml/badge svg)]
    (https://github.com/francescafrancis2001/qa-automation-journey/actions/workflows/playwright.yml)


Playwright (TypeScript) UI and API tests with Page Object Model, data-driven tests and CI on GitHub Actions.


## Configuration

The tests read these environment variables. Locally they come from `.env.dev` (not committed). In GitHub Actions they come from the repository settings.

| Name | Type | Purpose |
|---|---|---|
| `BASE_URL` | Variable | Address of the site under test |
| `APP_USER` | Variable | Test account username |
| `APP_PASSWORD` | **Secret** | Test account password |

## Running the tests

    npm ci
    npx playwright install chromium
    npx playwright test --project=chromium --project=api
