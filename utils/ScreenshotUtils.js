class ScreenshotUtils {

    static async capture(page, fileName) {

        await page.screenshot({
            path: `screenshots/failed-tests/${fileName}.png`,
            fullPage: true
        });
    }
}

module.exports = ScreenshotUtils;