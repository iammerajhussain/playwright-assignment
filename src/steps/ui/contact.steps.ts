import { Given, Then, When } from "@cucumber/cucumber";
import { Page } from "@playwright/test";
import { ContactPage } from "../../pages/ContactPage";
import { ENV } from "../../../config/env";

let contactPage: ContactPage;

type UiWorld = {
  page: Page;
};

Given("user opens contact us page", async function (this: UiWorld) {
  contactPage = new ContactPage(this.page);
  await contactPage.navigate(`${ENV.BASE_URL}contact_us`);
});

When("user fills contact us form", async function (this: UiWorld) {
  contactPage = new ContactPage(this.page);
  await contactPage.fillContactForm();
});

When("user uploads attachment file", async function (this: UiWorld) {
  contactPage = new ContactPage(this.page);
  await contactPage.uploadFile();
});

When("user submits contact form", async function (this: UiWorld) {
  contactPage = new ContactPage(this.page);
  await contactPage.submitForm();
});

Then("contact form success message should appear", async function (this: UiWorld) {
  contactPage = new ContactPage(this.page);
  await contactPage.verifySuccessMessage();
});
