class WaitUtils {

    static async waitForPageLoad(page) {

        await page.waitForLoadState('networkidle');
    }
}

module.exports = WaitUtils;