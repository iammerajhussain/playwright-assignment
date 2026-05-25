import { expect, Locator, Page } from "@playwright/test";
import { ENV } from "../../config/env";
import { BasePage } from "./BasePage";

export class HomePage extends BasePage {
  readonly signupLoginBtn: Locator;
  readonly productsBtn: Locator;
  readonly cartBtn: Locator;
  readonly contactUsBtn: Locator;

  constructor(page: Page) {
    super(page);

    this.signupLoginBtn = page.getByRole("link", {
      name: "Signup / Login",
    });

    this.productsBtn = page.getByRole("link", {
      name: "Products",
    });

    this.cartBtn = page.getByRole("link", {
      name: "Cart",
    });

    this.contactUsBtn = page.getByRole("link", {
      name: "Contact us",
    });
  }

  async openApplication(): Promise<void> {
    await this.navigate(ENV.BASE_URL);
  }

  async verifyHomePageLoaded(): Promise<void> {
    await expect(
      this.page.getByAltText("Website for automation practice")).toBeVisible();
  }

  async verifyCategorySection(): Promise<void> {
    await expect(this.page.getByText("Category")).toBeVisible();
  }

  async verifyFeaturesSection(): Promise<void> {
    await expect(this.page.getByText("Features Items")).toBeVisible();
  }

  async verifyNavigationMenu(): Promise<void> {
    await expect(this.page.getByRole("link", { name: "Home" })).toBeVisible();
    await expect(this.productsBtn).toBeVisible();
    await expect(this.cartBtn).toBeVisible();
    await expect(this.signupLoginBtn).toBeVisible();
    await expect(this.contactUsBtn).toBeVisible();
  }

  async openSignupLoginPage(): Promise<void> {
    await this.signupLoginBtn.click();
  }

  async verifyLoginPageVisible(): Promise<void> {
    await expect(this.page.getByText("Login to your account")).toBeVisible();
    await expect(this.page.getByText("New User Signup!")).toBeVisible();
  }
}
