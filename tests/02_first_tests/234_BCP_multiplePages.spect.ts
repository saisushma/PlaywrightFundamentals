import { chromium } from "playwright";

async function multiUserTest(){

    let browser = await chromium.launch({headless:false});
    let context = await browser.newContext();

    //admin context    
    let adminPage = await context.newPage();
await adminPage.goto("https://app.vwo.com/#login");
    console.log("Tab1 : dashboard");  

    //viewer context
   
    let viewerPage = await context.newPage();
    await viewerPage.goto("https://app.vwo.com/#dashboard");
    console.log("tab2 : settings");

    await context.close();
    await viewerPage.close();
    await browser.close();


}

multiUserTest();
