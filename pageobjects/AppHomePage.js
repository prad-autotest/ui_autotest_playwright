class AppHomePage {

    constructor(page) {
        this.page = page;
        this.productLink = page.locator("(//a[@class='hrefch'])[1]");
        this.cartBtn = page.locator('a.btn.btn-success.btn-lg');
        this.logoutLink = page.locator('a#logout2');
        this.welcomeUser = page.locator('#nameofuser');
    }

    async clickOnProduct() {
        await this.productLink.click()
    }

    async clickOnAlertBtn() {
        await this.page.on('dialog', dialog => dialog.accept());
    }

    async logoutApp() {
        await this.logoutLink.click()
    }

}

module.exports = { AppHomePage };