const { Builder, By } = require("selenium-webdriver");
const LoginPage = require("../pages/login.page");
const screenshotPage = require("../locators/screenshot.page");
const visualRegression = require("../../utilities/visual_regression.helper");
const assert = require("assert");

describe("Open Sauce Demo", function () {
    let driver;
    let login;
    let screenshot;
    let visualHelper = new visualRegression();

    beforeEach(async function () {
        driver = await new Builder()
            .forBrowser("chrome")
            .build();
        login = new LoginPage(driver);
        screenshot = new screenshotPage(driver);
        visualHelper = new visualRegression(driver);
        await login.openBrowser();
    });

    
    afterEach(async function () {
        await driver.quit();
    });

    it("Success Login - Standart User", async function () {
        await login.inputUsername("standard_user");
        await login.inputPassword("secret_sauce");
        await login.clickLoginButton();
        await login.isShoppingCartDisplayed();

        await screenshot.fullScreenshot("visual_standard_user");

        visualHelper.saveCurrentScreenshot(
            "screenshots/visual_standard_user.png",
            "visual_standard_user.png"
        );

            const result = await visualHelper.compareImages(
            "visual_standard_user.png"
        );

            console.log(result);

        if (!result.hasBaseline) {

            visualHelper.saveAsBaseline (
            "visual_standard_user.png"
        );

            console.log(
            "Baseline created: visual_standard_user.png"
        );
    
            } else {
                assert.strictEqual(
                result.match,
                true,
                result.message
            );
        }
    });

    it("Failed Login - Invalid Username", async function () {
    await login.inputUsername("invalid_user");
    await login.inputPassword("secret_recipe");
    await login.clickLoginButton();

    assert.strictEqual(
        await login.getErrorMessage(),
        "Epic sadface: Username and password do not match any user in this service"
    );

    await screenshot.fullScreenshot("visual_invalid_username");

    visualHelper.saveCurrentScreenshot(
        "screenshots/visual_invalid_username.png",
        "visual_invalid_username.png"
    );

        const result = await visualHelper.compareImages(
        "visual_invalid_username.png"
    );
        console.log(result);
    if (!result.hasBaseline) {

        visualHelper.saveAsBaseline (
        "visual_invalid_username.png"
    );

        console.log(
        "Baseline created: visual_invalid_username.png"
    );
    
        } else {
            assert.strictEqual(
            result.match,
            true,
            result.message
        );
    }

    });
});



