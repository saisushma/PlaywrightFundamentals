import { test, expect } from "@playwright/test";

test("Login test", async ({page})=>{
    //page is automatically created for you
    //playwright already launched a browser and created a context for you
    await page.goto("https://app.vwo.com");
    await page.fill("#username","admin");
    await page.fill("#password","password");
    await page.click    ("#login-button");  

    await expect(page).toHaveTitle("Dashboard - VWO");

});

test("another test", async ({page})=>{
    await page.goto("https://app.vwo.com");
    await expect(page).toHaveTitle("Login - Wingify");
});