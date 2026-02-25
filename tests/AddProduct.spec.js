const { test, expect } = require('@playwright/test');
test('Add product to cart', async ({ page }) => {
    const appUrl = "https://www.demoblaze.com/index.html";
    const userid = "bibhu";
    const pwd = "Test2123";
    await page.goto(appUrl);
    await page.waitForTimeout(4000);

    await page.locator('a#login2').click()
    //Login
    await page.locator('#loginusername').fill(userid)
    await page.locator('#loginpassword').fill(pwd)
    await page.locator("//button[text()='Log in']").click()

    await page.waitForTimeout(8000);

    await page.locator('.card.h-100 a').nth(1).click()

    await page.locator('a.btn.btn-success.btn-lg').click()

    await page.on('dialog', dialog => dialog.accept());

    await page.waitForTimeout(4000);

    await page.locator('a#logout2').click()

    await page.waitForTimeout(4000);

});
