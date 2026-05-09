const locators = require('../locators/locatorConstants');

class LoginPage {

    constructor(page) {

        this.page = page;
    }

    async login(username, password) {

        await this.page.fill(locators.login.username, username);

        await this.page.fill(locators.login.password, password);

        await this.page.click(locators.login.loginButton);
    }
}

module.exports = LoginPage;