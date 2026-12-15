
## Code and config

| Mistake | What it looked like | How I spot and fix it |
|---|---|---|
| `test()` inside another `test()` | "did not expect test() to be called here" | Every `test(` starts at the left edge or inside `test.describe`. Use `test.step` to group inside one test |
| Missing `await` on `response.json()` | the body is a Promise | `await` every async call |
| Quotes around a variable | `fill('first')` typed the word "first" | No quotes around parameters |
| Missing `()` | `.click;` did nothing | Methods are called with `()` |
| `findElements` returns an array | `getText is not a function` | Loop over it, or use `findElement` |
| YAML indentation | "Invalid workflow file: Unexpected value" | Jobs line up at the same column, spaces only |
| Missing comma in JSON | `EJSONPARSE` | Every property except the last ends with a comma |
| `const` inside `defineConfig({...})` | "Unexpected keyword 'const'" | Declarations go above the object |
| File not committed | worked locally, failed in CI | `git status` before and after each push |

## Concepts I keep mixing up

- **`beforeEach`** runs before *every* test. To log in once: setup project + `storageState`.
- **401** = I don't know who you are. **403** = I know you, but you're not allowed.
- **Where things live:** `.env` = per environment or secret; JSON = test data; API class = how to call the API.
- **`npm ci`** = clean install exactly from `package-lock.json` (use in CI). `npm install` = may change versions.

## Habits

- `--list` only shows tests exist. Run them to know they pass.
- One run proves nothing about speed or flakiness. Compare several.
- Read the first red step in the log, not just the summary.