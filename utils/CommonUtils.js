class CommonUtils {

    static async maximizeWindow(page) {

        await page.setViewportSize({
            width: 1536,
            height: 864
        });
    }

    static async wait(page, time) {

        await page.waitForTimeout(time);
    }
}

module.exports = CommonUtils;