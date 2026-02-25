class AppLoginPage {

    constructor(page) {
        this.page = page;
        this.loginLink = page.locator('a#login2');
        this.userName = page.locator('#loginusername');
        this.password = page.locator('#loginpassword');
        this.loginBtn = page.locator("//button[text()='Log in']");

    }

    async navigateToApp(appUrl) {
        await this.page.goto(appUrl);
        await this.page.waitForTimeout(4000);

    }

    async loginApp(userid, password) {
        await this.userName.fill(userid);
        await this.password.fill(password);
        await this.loginBtn.click()
    }

    async clickLoginLink() {
        await this.loginLink.click()
    }

}

module.exports = { AppLoginPage };