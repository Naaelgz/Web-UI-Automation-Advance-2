const { Builder, By } = require("selenium-webdriver");
const LoginPage = require("../pages/login.page");
const screenshotPage = require("../locators/screenshot.page");

describe("Open Sauce Demo", function () {
    let driver;
    let login;
    let screenshot;

    beforeEach(async function () {
        driver = await new Builder()
            .forBrowser("chrome")
            .build();
        login = new LoginPage(driver);
        screenshot = new screenshotPage(driver);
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

        await screenshot.fullScreenshot("login_standard_user");
    });

    it("Success Login - Glitch User", async function () {
        await login.inputUsername("performance_glitch_user");
        await login.inputPassword("secret_sauce");
        await login.clickLoginButton();
        await login.isShoppingCartDisplayed();

        await screenshot.elementScreenshot(By.xpath("//*[@data-test='shopping-cart-link']"), "login_glitch_user");
    });
});