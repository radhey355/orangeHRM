module.exports = {

    login: {

        username: 'input[name="username"]',

        password: 'input[name="password"]',

        loginButton: 'button[type="submit"]'
    },

    dashboard: {

        dashboardHeader: '//h6[text()="Dashboard"]',

        pimMenu: '//span[text()="PIM"]'
    },

    pim: {

        addEmployeeButton: '//button[normalize-space()="Add"]'
    },

    employee: {

        firstName: 'input[name="firstName"]',

        middleName: 'input[name="middleName"]',

        lastName: 'input[name="lastName"]',

        saveButton: 'button[type="submit"]',

        personalDetails: '//h6[text()="Personal Details"]'
    }
};