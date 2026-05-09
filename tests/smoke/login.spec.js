const { test, expect } = require('@playwright/test');

const LoginPage = require('../../pages/LoginPage');

const DashboardPage = require('../../pages/DashboardPage');

const loginData = require('../../test-data/loginData.json');

require('dotenv').config();

test('Verify Login Functionality', async ({ page }) => {

    await page.goto(process.env.BASE_URL);

    const loginPage = new LoginPage(page);

    await loginPage.login(
        loginData.username,
        loginData.password
    );

    const dashboardPage = new DashboardPage(page);

    await dashboardPage.verifyDashboard();

    await expect(page).toHaveURL(/dashboard/);
});