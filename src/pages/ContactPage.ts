import { expect, Locator, Page } from "@playwright/test";
import path from "path";
import { BasePage } from "./BasePage";

export class ContactPage extends BasePage {
  readonly nameInput: Locator;
  readonly emailInput: Locator;
  readonly subjectInput: Locator;
  readonly messageInput: Locator;
  readonly uploadInput: Locator;
  readonly submitButton: Locator;

  constructor(page: Page) {
    super(page);

    this.nameInput = page.locator('input[data-qa="name"]');
    this.emailInput = page.locator('input[data-qa="email"]');
    this.subjectInput = page.locator('input[data-qa="subject"]');
    this.messageInput = page.locator('textarea[data-qa="message"]');
    this.uploadInput = page.locator('input[name="upload_file"]');
    this.submitButton = page.getByRole("button", { name: "Submit" });
  }

  async fillContactForm(): Promise<void> {
    await this.nameInput.fill("Automation Tester");
    await this.emailInput.fill("automation@test.com");
    await this.subjectInput.fill("Playwright Automation");
    await this.messageInput.fill("This is automated message validation.");
  }

  async uploadFile(): Promise<void> {
    await this.uploadInput.setInputFiles(
      path.join(process.cwd(), "test-data", "sample.txt"),
    );
  }

  async submitForm(): Promise<void> {
    this.page.once("dialog", async (dialog) => {
      await dialog.accept();
    });

    await this.submitButton.click();
  }

  async verifySuccessMessage(): Promise<void> {
    await expect(
      this.page.locator("#contact-page .status.alert-success"),
    ).toBeVisible();
  }
}
