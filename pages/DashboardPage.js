const locators = require('../locators/locatorConstants');

class DashboardPage {

    constructor(page) {

        this.page = page;
    }

    async verifyDashboard() {

        await this.page.waitForSelector(locators.dashboard.dashboardHeader);
    }

    async clickPIMMenu() {

        await this.page.click(locators.dashboard.pimMenu);
    }
}

module.exports = DashboardPage;