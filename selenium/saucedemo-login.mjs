import { Builder, By, until } from 'selenium-webdriver';
import chrome from 'selenium-webdriver/chrome.js';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import dotenv from 'dotenv';

// Locally the values come from .env.dev. In CI they come from the workflow.
if (fs.existsSync('.env.dev')) {
    dotenv.config({ path: '.env.dev' });
}

const baseUrl = process.env.BASE_URL;
const user = process.env.APP_USER;
const password = process.env.APP_PASSWORD;
assert.ok(baseUrl && user && password, 'BASE_URL, APP_USER and APP_PASSWORD must be set');


// Run without a visible window when HEADLESS=true
const options = new chrome.Options();
if (process.env.HEADLESS === 'true') {
    options.addArguments('--headless=new');
}

const driver = await new Builder()
    .forBrowser('chrome')
    .setChromeOptions(options)
    .build();

try {

    await driver.get(baseUrl);

    // await driver.manage().setTimeouts({ implicit: 5000 });

    // const start = Date.now();
    // try {
    //     await driver.findElement(By.css('.does-not-exist'));
    // } catch (error) {
    //     console.log(`${error.name} after ${Date.now() - start} ms`);
    // }


    // Public demo credentials

    await driver.get(baseUrl);
    await driver.findElement(By.css('[data-test="username"]')).sendKeys(user);
    await driver.findElement(By.css('[data-test="password"]')).sendKeys(password);

    await driver.findElement(By.css('[data-test="login-button"]')).click();

    // Explicit wait: wait until the URL contains "inventory", up to 10 seconds
    await driver.wait(until.urlContains('inventory'), 10000);

    const items = await driver.findElements(By.css('.inventory_item'));
    assert.equal(items.length, 6);
    console.log(`Logged in. Products on the page: ${items.length}`);

    await driver.findElement(By.css('[data-test="add-to-cart-sauce-labs-backpack"]')).click();

    const badge = await driver.wait(until.elementLocated(By.css('.shopping_cart_badge')), 5000);
    assert.equal(await badge.getText(), '1');
    console.log('Cart badge shows 1');


    await driver.findElement(By.css('.shopping_cart_link')).click();
    await driver.wait(until.urlContains('cart'), 5000);

    const nameElement = await driver.wait(until.elementLocated(By.css('.cart_item .inventory_item_name')), 5000);
    const name = await nameElement.getText();
    assert.equal(name, 'Sauce Labs Backpack');
    console.log(`Cart page is open with: ${name}`);

} finally {
    await driver.quit();   // ALWAYS close the browser, even if something failed
}