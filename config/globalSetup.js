const { chromium } = require('@playwright/test');

require('dotenv').config();

async function globalSetup() {

    const browser = await chromium.launch();

    const page = await browser.newPage();

    await page.goto(process.env.BASE_URL);

    await page.fill('input[name="username"]', process.env.USERNAME);

    await page.fill('input[name="password"]', process.env.PASSWORD);

    await page.click('button[type="submit"]');
   // reUse login
    await page.context().storageState({
        path: 'auth/user.json'
    });

    await browser.close();
}

module.exports = globalSetup;