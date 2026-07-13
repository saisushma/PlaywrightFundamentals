import { chromium } from "playwright";

async function multiUserTest(){

    let browser = await chromium.launch({headless:false});

    //admin context
    let adminContext = await browser.newContext();
    let adminPage = await adminContext.newPage();
    await adminPage.goto("https://app.vwo.com");
    console.log("Admin page title:", await adminPage.title());  

    //viewer context
    let viewerContext = await browser.newContext();     
    let viewerPage = await viewerContext.newPage();
    await viewerPage.goto("https://app.vwo.com");
    console.log("Viewer page title:", await viewerPage.title());

    await adminContext.close();
    await viewerContext.close();
    await browser.close();


}

multiUserTest();
