import { test, expect } from '@playwright/test';

test('login with credentials from the environment @ci', async ({ page }) => {
    const user = process.env.APP_USER;
    const password = process.env.APP_PASSWORD;

    // Fail early with a clear message if the environment is not configured
    expect(user, 'APP_USER is not set').toBeTruthy();
    expect(password, 'APP_PASSWORD is not set').toBeTruthy();

    await page.goto('/');
    await page.locator('[data-test="username"]').fill(user!);
    await page.locator('[data-test="password"]').fill(password!);
    await page.locator('[data-test="login-button"]').click();

    await expect(page).toHaveURL(/inventory/);
});