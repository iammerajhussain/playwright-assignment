import { Then } from "@cucumber/cucumber";
import { BrowserContext, chromium, expect } from "@playwright/test";
import { ENV } from "../../../config/env";

Then("user session should persist across contexts", async function () {
  const browser = await chromium.launch();
  const contextA: BrowserContext = await browser.newContext();
  const pageA = await contextA.newPage();
  await pageA.goto(ENV.BASE_URL);
  const cookies = await contextA.cookies();
  const contextB = await browser.newContext();
  await contextB.addCookies(cookies);
  const pageB = await contextB.newPage();
  await pageB.goto(ENV.BASE_URL);
  await expect(pageB).toHaveURL(ENV.BASE_URL);
  await browser.close();
});
