import { expect, Browser, BrowserContext, Page } from "@playwright/test";
import { Given, Then, When } from "@cucumber/cucumber";
import { LoginPage } from "../../pages/LoginPage";
import { VALID_USER } from "../../utils/constants";
import { ENV } from "../../../config/env";

let browser: Browser;
let contextA: BrowserContext;
let contextB: BrowserContext;
let pageA: Page;
let pageB: Page;
let loginPage: LoginPage;

type UiWorld = {
  page: Page;
};

Given("user logs into application in browser context A", async function (this: UiWorld) {
  const currentBrowser = this.page.context().browser();

  if (!currentBrowser) {
    throw new Error("Browser instance is not available from the current page.");
  }

  browser = currentBrowser;
  contextA = await browser.newContext();
  pageA = await contextA.newPage();
  await pageA.goto(`${ENV.BASE_URL}login`);
  loginPage = new LoginPage(pageA);
  await loginPage.login(VALID_USER.email, VALID_USER.password);
});

When("user transfers cookies into browser context B", async function () {
  const cookies = await contextA.cookies();
  contextB = await browser.newContext();
  await contextB.addCookies(cookies);
  pageB = await contextB.newPage();
  await pageB.goto(ENV.BASE_URL);
});

Then("second browser context should remain authenticated", async function () {
  await expect(pageB.getByText(`Logged in as ${VALID_USER.username}`)).toBeVisible();
});
