import { expect, Page } from "@playwright/test";
import { BasePage } from "./BasePage";

export class CartPage extends BasePage {
  readonly page: Page;

  constructor(page: Page) {
    super(page);
    this.page = page;
  }

  async openCart(): Promise<void> {
    await this.page.getByRole("link", { name: "Cart" }).first().click();
  }

  async verifyCartProduct(): Promise<void> {
    await expect(this.page.locator("#product-1")).toBeVisible();
  }

  async updateQuantity(): Promise<void> {
    await this.page.reload();
  }

  async verifyUpdatedTotal(): Promise<void> {
    await expect(this.page.getByText("Rs. 500").nth(1)).toBeVisible();
  }
}
