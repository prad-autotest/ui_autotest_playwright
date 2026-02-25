const { test, expect } = require('@playwright/test');
const { AppHomePage } = require('../pageobjects/AppHomePage');
const { AppLoginPage } = require('../pageobjects/AppLoginPage');


test('Add product to cart app', async ({ page }) => {
    const appLoginPage = new AppLoginPage(page);
    const appHomePage = new AppHomePage(page);


    const appUrl = "https://www.demoblaze.com/index.html";
    const userid = "bibhu";
    const pwd = "Test2123";
    const homePageTitle = "STORE";
    await appLoginPage.navigateToApp(appUrl);

    await appLoginPage.clickLoginLink();

    await appLoginPage.loginApp(userid, pwd);

    await appHomePage.clickOnProduct();

    await appHomePage.clickOnAlertBtn();

    await appHomePage.logoutApp();

});