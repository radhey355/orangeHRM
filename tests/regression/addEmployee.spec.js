const { test, expect } = require('@playwright/test');

const DashboardPage = require('../../pages/DashboardPage');

const PIMPage = require('../../pages/PIMPage');

const EmployeePage = require('../../pages/EmployeePage');

const employeeData = require('../../test-data/employeeData.json');

require('dotenv').config();

test.use({
    storageState: 'auth/user.json'
});

test('Add Employee Test', async ({ page }) => {

    await page.goto(process.env.BASE_URL);

    const dashboardPage = new DashboardPage(page);

    await dashboardPage.clickPIMMenu();

    const pimPage = new PIMPage(page);

    await pimPage.clickAddEmployee();

    const employeePage = new EmployeePage(page);

    await employeePage.addEmployee(
        employeeData.firstName,
        employeeData.middleName,
        employeeData.lastName
    );

    await employeePage.verifyEmployeeCreated();

    await expect(page.locator('//h6[text()="Personal Details"]')).toBeVisible();
});