import { test, expect } from '@playwright/test';

test("two users interact" , async ({browser})=>{
    //create a new browser context for user1
  const adminContext = await browser.newContext();
    const adminPage = await adminContext.newPage();

     const guestContext = await browser.newContext();
    const guestPage = await guestContext.newPage();
    
    await adminPage.goto("https://app.vwo.com/#login");
    console.log("Admin page title:", await adminPage.title());
    await guestPage.goto("https://app.vwo.com");
    console.log("Guest page title:", await guestPage.title());
    await adminContext.close();
    await guestContext.close();
    });