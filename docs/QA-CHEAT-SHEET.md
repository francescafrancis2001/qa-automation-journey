# QA Cheat Sheet

My quick reference for the framework in this repo: structure, API status codes, Playwright locators, actions and assertions.

## Project framework

```
tests/ (specs: what to check)
   │ use
   ├── pages/ ........... Page Objects: how to find and use the UI (Sauce Demo)
   ├── api-clients/ ..... API client class: how to call the API (Restful-Booker)
   ├── test-data/ ....... JSON data: inputs and expected results
   └── .env / secrets ... URL and credentials, per environment
playwright.config.ts ... projects, reporters, retries, timeouts
.github/workflows/ ..... CI: api → ui (3 browsers) + selenium → combined report
```

## Common API response status codes

| Status | Meaning |
|---|---|
| 200 OK | Request successful |
| 201 Created | Resource successfully created |
| 202 Accepted | Request accepted for processing |
| 204 No Content | Successful request, no response body |
| 400 Bad Request | Invalid request or parameters |
| 401 Unauthorized | Missing, invalid or expired authentication (the server doesn't know who you are) |
| 403 Forbidden | Authenticated but not allowed. Note: Restful-Booker returns 403 for a missing token, which is unusual |
| 404 Not Found | Resource does not exist |
| 405 Method Not Allowed | HTTP method not supported |
| 409 Conflict | Request conflicts with existing data |
| 422 Unprocessable Entity | Validation error |
| 429 Too Many Requests | Rate limit exceeded |
| 500 Internal Server Error | Server-side error |
| 502 Bad Gateway | Invalid upstream response |
| 503 Service Unavailable | Server temporarily unavailable |
| 504 Gateway Timeout | Server response timed out |

## Playwright locator methods

| Locator method | Example | Expected result |
|---|---|---|
| getByRole() | page.getByRole('button', { name: 'Login' }) | Finds the Login button |
| getByText() | page.getByText('Welcome') | Finds an element containing Welcome |
| getByLabel() | page.getByLabel('Email') | Finds the input associated with Email |
| getByPlaceholder() | page.getByPlaceholder('Enter email') | Finds an input by placeholder |
| getByTestId() | page.getByTestId('testnew') | Finds an element by test ID |
| getByAltText() | page.getByAltText('Profile image') | Finds an image by alt text |
| getByTitle() | page.getByTitle('Close') | Finds an element by title |
| locator() | page.locator('.test') | Finds an element using a CSS class |
| locator() | page.locator('#username') | Finds an element using an ID |
| locator() | page.locator('[data-test="username"]') | Finds an element by attribute |
| locator() | page.locator('input[type="text"]') | Finds a text input |
| locator() | page.locator('button.primary') | Finds a primary button |
| locator() | page.locator('//button') | Finds buttons using XPath |
| first() | page.locator('.test').first() | Selects the first matching element |
| last() | page.locator('.test').last() | Selects the last matching element |
| nth() | page.locator('.test').nth(2) | Selects the third matching element (counting starts at 0) |
| filter() | page.locator('button').filter({ hasText: 'Save' }) | Filters buttons containing Save |
| count() | await page.locator('.test').count() | Returns the number of matching elements |
| all() | await page.locator('.test').all() | Returns an array of all matching elements |

Notes:
- Creating a locator is **not** async, so no `await`. Use `await` when you act on it or read from it (`click()`, `fill()`, `count()`, `all()`).
- `getByTestId()` looks for `data-testid` by default. Sauce Demo uses `data-test`, so set `testIdAttribute: 'data-test'` under `use:` in `playwright.config.ts`.
- Prefer `getByRole`, `getByLabel` and `getByText` over CSS where possible. They follow how users see the page.

## Common Playwright actions

| Action | Example | Expected result |
|---|---|---|
| click() | await page.locator('.login').click() | Clicks the login button |
| dblclick() | await page.locator('.item').dblclick() | Double-clicks the element |
| fill() | await page.locator('#email').fill('test@gmail.com') | Enters email into the field |
| pressSequentially() | await page.locator('#name').pressSequentially('John') | Types text key by key |
| clear() | await page.locator('#email').clear() | Clears the input field |
| check() | await page.locator('#terms').check() | Checks the checkbox |
| uncheck() | await page.locator('#terms').uncheck() | Unchecks the checkbox |
| selectOption() | await page.locator('#country').selectOption('US') | Selects the US option |
| hover() | await page.locator('.menu').hover() | Hovers over the element |
| focus() | await page.locator('#username').focus() | Focuses on the input |
| press() | await page.locator('#search').press('Enter') | Presses the Enter key |
| screenshot() | await page.screenshot() | Captures a screenshot |
| scrollIntoViewIfNeeded() | await page.locator('.footer').scrollIntoViewIfNeeded() | Scrolls the element into view |

## Common assertions

| Assertion | Example | Checks that |
|---|---|---|
| toBeVisible() | await expect(page.locator('.cart')).toBeVisible() | The element is visible (retries until timeout) |
| toHaveText() | await expect(page.locator('h1')).toHaveText('Products') | The element has this text |
| toHaveCount() | await expect(page.locator('.item')).toHaveCount(6) | There are exactly 6 matching elements |
| toHaveURL() | await expect(page).toHaveURL(/inventory/) | The page URL matches |
| status code | expect(response.status()).toBe(200) | The API returned 200 (no `await` on `status()`) |
| response body | expect(await response.json()).toEqual(data) | The JSON body equals the expected data |

`await expect(locator).toBeVisible()` **retries** until it passes or times out. `await locator.isVisible()` just checks **once, right now**. Prefer the assertion.