# Selenium vs Playwright

| Topic | Playwright | Selenium |
|---|---|---|
| Waiting | Waits automatically before each action | I write the waits myself (`driver.wait(until...)`) |
| Assertions | `expect()` retries until it passes or times out | No assertions included. I used `node:assert`, which checks once |
| Missing element | Locator retries, then times out with a detailed message | `findElement` fails immediately with `NoSuchElementError` |
| Tooling | Test runner, reports, traces, parallel runs included | Only browser control. Runner and reports come from other tools |
| How it talks to the browser | Its own fast connection | HTTP to a driver (chromedriver), then to the browser |