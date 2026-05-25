import { Then, When } from "@cucumber/cucumber";
import { Page } from "@playwright/test";
import { HomePage } from "../../pages/HomePage";

let homePage: HomePage;

type UiWorld = {
  page: Page;
};

Then("homepage logo should be visible", async function (this: UiWorld) {
  homePage = new HomePage(this.page);
  await homePage.verifyHomePageLoaded();
});

Then("category section should be visible", async function (this: UiWorld) {
  homePage = new HomePage(this.page);
  await homePage.verifyCategorySection();
});

Then("features section should be visible", async function (this: UiWorld) {
  homePage = new HomePage(this.page);
  await homePage.verifyFeaturesSection();
});

Then("global navigation menu should be visible", async function (this: UiWorld) {
  homePage = new HomePage(this.page);
  await homePage.verifyNavigationMenu();
});

When("user clicks signup login button", async function (this: UiWorld) {
  homePage = new HomePage(this.page);
  await homePage.openSignupLoginPage();
});

Then("login signup page should appear", async function (this: UiWorld) {
  homePage = new HomePage(this.page);
  await homePage.verifyLoginPageVisible();
});
