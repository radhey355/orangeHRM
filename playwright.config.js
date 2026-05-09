const { defineConfig } = require('@playwright/test');

module.exports = defineConfig({

    testDir: './tests',

    timeout: 60000,

    retries: 1,

    globalSetup: require.resolve('./config/globalSetup'),

    use: {

        browserName: 'chromium',

        headless: false,

        screenshot: 'only-on-failure',

        video: 'retain-on-failure',

        trace: 'on-first-retry'
    },

    reporter: [

        ['html', {
            outputFolder: 'reports/html-report'
        }],

        ['list']
    ]
});