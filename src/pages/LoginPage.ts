import { expect, Locator, Page } from "@playwright/test";
import { BasePage } from "./BasePage";

export class LoginPage extends BasePage {
  readonly emailField: Locator;
  readonly passwordField: Locator;
  readonly loginButton: Locator;
  readonly logoutButton: Locator;

  constructor(page: Page) {
    super(page);

    this.emailField = page.locator('input[data-qa="login-email"]');
    this.passwordField = page.locator('input[data-qa="login-password"]');
    this.loginButton = page.locator('button[data-qa="login-button"]');
    this.logoutButton = page.getByRole("link", { name: "Logout" });
  }

  async login(email: string, password: string): Promise<void> {
    await this.emailField.fill(email);
    await this.passwordField.fill(password);
    await this.loginButton.click();
  }

  async verifyLoggedInUser(username: string): Promise<void> {
    await expect(this.page.getByText(`Logged in as ${username}`)).toBeVisible();
  }

  async verifyInvalidLoginError(): Promise<void> {
    await expect(this.page.getByText("Your email or password is incorrect!")).toBeVisible();
  }

  async logout(): Promise<void> {
    await this.logoutButton.click();
  }

  async verifyLogoutRedirection(): Promise<void> {
    await expect(this.page.getByText("Login to your account")).toBeVisible();
  }
}
