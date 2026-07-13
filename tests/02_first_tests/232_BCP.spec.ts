import { log } from 'node:console';
import { chromium, Browser, Page, BrowserContext } from 'playwright';

async function run(){
    
    //level 1 - launch browser - heaviest operation, do it once
    let browser: Browser = await chromium.launch({headless:false});
    console.log("Browser launched successfully", browser);

    //LEVEL 2 - create a context - fresh session, isolated cookies
    let context1: BrowserContext = await browser.newContext();
    console.log("Context created successfully", context1);

    let context2:BrowserContext = await browser.newContext();
    console.log("Context created successfully", context2);

    //level 3 - 0pen a new page  - a tab inside the context

    let page: Page = await context1.newPage();
    console.log("Page created successfully", page);

    await page.goto("https://app.vwo.com");
    console.log("Page loaded successfully");
    console.log("Title:", await page.title());
    

    //cleanup - reverse order

await page.close();
await context1.close();
await context2.close();
await browser.close();


}