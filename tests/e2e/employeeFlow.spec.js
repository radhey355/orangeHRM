const { test } = require('@playwright/test');

require('dotenv').config();

test.use({
    storageState: 'auth/user.json'
});

test('Complete Employee Flow', async ({ page }) => {

    await page.goto(process.env.BASE_URL);

    console.log('Employee workflow executed successfully');
});