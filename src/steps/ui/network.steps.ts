import { Given, Then } from "@cucumber/cucumber";
import { expect, Page } from "@playwright/test";

type UiWorld = {
  page: Page;
};

Given("user blocks heavy image assets", async function (this: UiWorld) {
  await this.page.route("**/*.{png,jpg,jpeg}", async (route) => {
    await route.abort();
  });
});

Then("application layout should remain stable", async function (this: UiWorld) {
  await expect(this.page.getByRole("link", { name: "Products" })).toBeVisible();
  await expect(this.page.getByRole("link", { name: "Cart" })).toBeVisible();
  await expect(this.page.getByText("Features Items")).toBeVisible();
});
