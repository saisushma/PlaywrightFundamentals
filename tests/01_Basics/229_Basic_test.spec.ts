import { test, expect } from '@playwright/test';

test("verify the title", async({page}) =>
{
  await page.goto("https://app.vwo.com");
  await expect(page).toHaveTitle("Login - Wingify");

  //page - fixture (injected by playwright)

});

test.skip("skipped testcase", async({page}) => {
    //=========
});

test.only("only this testcase will run- focused", async({page}) => {
    //=========
});

test.fail("this testcase will fail", async({page}) => {
    //=====
});

//conditional skip
test('conditional skip', async({page, browserName}) => {
  test.skip(browserName === 'firefox', 'skipping on firefox');
  await page.goto("https://app.vwo.com");
  await expect(page).toHaveTitle("Login - Wingify");
});
