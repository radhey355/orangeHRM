const locators = require('../locators/locatorConstants');

class PIMPage {

    constructor(page) {

        this.page = page;
    }

    async clickAddEmployee() {

        await this.page.click(locators.pim.addEmployeeButton);
    }
}

module.exports = PIMPage;