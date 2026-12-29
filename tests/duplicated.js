const { Builder, By, until } = require("selenium-webdriver");
const assert = require("assert");
const chrome = require("selenium-webdriver/chrome");

describe("Login", function () {
     let driver;

     before(async function () {

        let options = new chrome.Options();
        options.addArguments("--disable-features=PasswordLeakDetection");
        options.setUserPreferences({
            "credentials_enable_service": false,
            "profile.password_manager_enabled": false,
            "profile.password_manager_leak_detection": false
        });

        driver = await new Builder()
            .forBrowser("chrome")
            .setChromeOptions(options)
            .build();
    });

    beforeEach(async function () {

    await driver.get("https://belajar-bareng.onrender.com");
    await driver.wait(until.elementLocated(By.id("username")), 60000);
    }); 

    afterEach(async function () {
    await driver.manage().deleteAllCookies();

    });

    after(async function () {
        if (!driver) return;

        await driver.quit().catch(() => {});
        driver = null;
    });

    it("Should login successfully", async function () {
        let usernameInput = await driver.wait(
            until.elementLocated(By.id("username")),
            60000
        );
        let passwordInput = await driver.findElement(By.id("password"));
        let loginButton = await driver.findElement(By.id("sign-in-submit"));

        await usernameInput.sendKeys("belajarbareng");
        await passwordInput.sendKeys("belajarbareng");
        await loginButton.click();

        await driver.wait(until.urlContains("/users"), 60000);

        let usersHeading = await driver.wait(
            until.elementLocated(By.xpath("//h2[normalize-space()='List Users']")),
            60000
        );
        assert.strictEqual(await usersHeading.isDisplayed(), true);
        assert.strictEqual(await driver.getTitle(), "User Management");
    });

    it("Should fail login with wrong password", async function () {
        let usernameInput = await driver.wait(
            until.elementLocated(By.id("username")),
            60000
        );
        let passwordInput = await driver.findElement(By.id("password"));
        let loginButton = await driver.findElement(By.id("sign-in-submit"));

        await usernameInput.sendKeys("belajarbareng");
        await passwordInput.sendKeys("belajarbareng123");
        await loginButton.click();

        await driver.sleep(1000);

        let url = await driver.getCurrentUrl();
        assert.ok(!url.includes("/users"));
    });

    it("Should fail login with wrong username", async function () {
        let usernameInput = await driver.wait(
            until.elementLocated(By.id("username")),
            60000
        );
        let passwordInput = await driver.findElement(By.id("password"));
        let loginButton = await driver.findElement(By.id("sign-in-submit"));

        await usernameInput.sendKeys("belajarbareng123");
        await passwordInput.sendKeys("belajarbareng");
        await loginButton.click();

        await driver.sleep(1000);

        let url = await driver.getCurrentUrl();
        assert.ok(!url.includes("/users"));
    });

    it("Should fail login with username is empty", async function () {
        let usernameInput = await driver.wait(
            until.elementLocated(By.id("username")),
            60000
        );
        let passwordInput = await driver.findElement(By.id("password"));
        let loginButton = await driver.findElement(By.id("sign-in-submit"));

        await usernameInput.sendKeys("");
        await passwordInput.sendKeys("belajarbareng");
        await loginButton.click();

        await driver.sleep(1000);

        let url = await driver.getCurrentUrl();
        assert.ok(!url.includes("/users"));
    });

    it("Should fail login with password is empty", async function () {
        let usernameInput = await driver.wait(
            until.elementLocated(By.id("username")),
            60000
        );
        let passwordInput = await driver.findElement(By.id("password"));
        let loginButton = await driver.findElement(By.id("sign-in-submit"));

        await usernameInput.sendKeys("belajarbareng");
        await passwordInput.sendKeys("");
        await loginButton.click();

        await driver.sleep(1000);

        let url = await driver.getCurrentUrl();
        assert.ok(!url.includes("/users"));
    });
});
