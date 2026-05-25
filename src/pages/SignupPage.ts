import { expect, Locator, Page } from "@playwright/test";
import { UserData } from "../utils/fakerUtil";

export class SignupPage {
  readonly page: Page;
  readonly signupNameInput: Locator;
  readonly signupEmailInput: Locator;
  readonly signupButton: Locator;
  readonly passwordInput: Locator;
  readonly firstNameInput: Locator;
  readonly lastNameInput: Locator;
  readonly addressInput: Locator;
  readonly countryDropdown: Locator;
  readonly stateInput: Locator;
  readonly cityInput: Locator;
  readonly zipcodeInput: Locator;
  readonly mobileInput: Locator;
  readonly createAccountButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.signupNameInput = page.getByPlaceholder("Name");
    this.signupEmailInput = page.locator('input[data-qa="signup-email"]');
    this.signupButton = page.getByRole("button", { name: "Signup" });
    this.passwordInput = page.getByLabel("Password *");
    this.firstNameInput = page.getByLabel("First name *");
    this.lastNameInput = page.getByLabel("Last name *");
    this.addressInput = page.getByLabel("Address *");
    this.countryDropdown = page.getByLabel("Country *");
    this.stateInput = page.getByLabel("State *");
    this.cityInput = page.getByLabel("City *");
    this.zipcodeInput = page.locator("#zipcode");
    this.mobileInput = page.getByLabel("Mobile Number *");
    this.createAccountButton = page.getByRole("button", { name: "Create Account" });
  }

  async registerUser(user: UserData): Promise<void> {
    await this.signupNameInput.fill(user.name);
    await this.signupEmailInput.fill(user.email);
    await this.signupButton.click();
    await this.passwordInput.fill(user.password);
    await this.firstNameInput.fill("Automation");
    await this.lastNameInput.fill("Tester");
    await this.addressInput.fill("Noida Sector 18");
    await this.countryDropdown.selectOption("India");
    await this.stateInput.fill("Uttar Pradesh");
    await this.cityInput.fill("Noida");
    await this.zipcodeInput.fill("201301");
    await this.mobileInput.fill("9999999999");
    await this.createAccountButton.click();
  }

  async verifyAccountCreated(): Promise<void> {
    await expect(this.page.getByText("Account Created!")).toBeVisible({ timeout: 20000 });
  }
}
