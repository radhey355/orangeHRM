const locators = require('../locators/locatorConstants');

class EmployeePage {

    constructor(page) {

        this.page = page;
    }

    async addEmployee(first, middle, last) {

        await this.page.fill(locators.employee.firstName, first);

        await this.page.fill(locators.employee.middleName, middle);

        await this.page.fill(locators.employee.lastName, last);

        await this.page.click(locators.employee.saveButton);
    }

    async verifyEmployeeCreated() {

        await this.page.waitForSelector(locators.employee.personalDetails);
    }
}

module.exports = EmployeePage;