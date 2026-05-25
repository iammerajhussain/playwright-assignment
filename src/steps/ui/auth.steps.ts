import { Given, Then, When } from "@cucumber/cucumber";
import { Page } from "@playwright/test";
import { HomePage } from "../../pages/HomePage";
import { LoginPage } from "../../pages/LoginPage";
import { SignupPage } from "../../pages/SignupPage";
import { generateUser, UserData } from "../../utils/fakerUtil";
import { INVALID_USER, VALID_USER } from "../../utils/constants";
import { ENV } from "../../../config/env";

let user: UserData;
let homePage: HomePage;
let loginPage: LoginPage;
let signupPage: SignupPage;

type UiWorld = {
  page: Page;
};

When("user registers new account", async function (this: UiWorld) {
  homePage = new HomePage(this.page);
  await homePage.openSignupLoginPage();
  signupPage = new SignupPage(this.page);
  user = generateUser();
  await signupPage.registerUser(user);
});

Then("account should be created successfully", async function (this: UiWorld) {
  await signupPage.verifyAccountCreated();
});

When("user logs in with valid credentials", async function (this: UiWorld) {
  homePage = new HomePage(this.page);
  await homePage.openSignupLoginPage();
  loginPage = new LoginPage(this.page);
  await loginPage.login(VALID_USER.email, VALID_USER.password);
});

Then("logged in username should appear", async function (this: UiWorld) {
  await loginPage.verifyLoggedInUser(VALID_USER.username);
});

When("user logs in with invalid credentials", async function (this: UiWorld) {
  homePage = new HomePage(this.page);
  await homePage.openSignupLoginPage();
  loginPage = new LoginPage(this.page);
  await loginPage.login(INVALID_USER.email, INVALID_USER.password);
});

Then("invalid login error should appear", async function (this: UiWorld) {
  await loginPage.verifyInvalidLoginError();
});

Given("user launches automation exercise application", async function (this: UiWorld) {
  homePage = new HomePage(this.page);
  await homePage.openApplication();
});

Given(
  "user logged into application",
  async function (this: UiWorld) {
    loginPage = new LoginPage(this.page);
    await loginPage.navigate(`${ENV.BASE_URL}login`);
    await loginPage.login(VALID_USER.email, VALID_USER.password);
  },
);

When("user clicks logout button", async function () {
  await loginPage.logout();
});

Then("user should navigate to login page", async function (this: UiWorld) {
  await this.page.waitForURL("**/login");
  await loginPage.verifyLogoutRedirection();
});
