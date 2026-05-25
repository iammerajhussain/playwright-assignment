import { expect, Locator, Page } from "@playwright/test";
import { BasePage } from "./BasePage";

export class ProductsPage extends BasePage {
  readonly page: Page;
  readonly searchInput: Locator;
  readonly searchButton: Locator;

  constructor(page: Page) {
    super(page);
    this.page = page;
    this.searchInput = page.getByPlaceholder("Search Product");
    this.searchButton = page.locator("#submit_search");
  }

  async verifyProductsVisible(): Promise<void> {
    await expect(this.page.getByText("All Products")).toBeVisible();
  }

  async openFirstProductDetails(): Promise<void> {
    await this.page.getByRole("link", { name: "View Product" }).first().click();
  }

  async verifyProductDetails(): Promise<void> {
    await expect(this.page.getByText("Availability:")).toBeVisible();
    await expect(this.page.getByText("Category:")).toBeVisible();
    await expect(this.page.getByText("Rs.")).toBeVisible();
  }

  async searchProduct(product: string): Promise<void> {
    await this.searchInput.fill(product);
    await this.searchButton.click();
  }

  async verifySearchResults(): Promise<void> {
    await expect(this.page.getByText("Searched Products")).toBeVisible();
  }

  async verifyNoProductsFound(): Promise<void> {
    await expect(this.page.getByText("Searched Products")).toBeVisible();
  }

  async filterBrand(brand: string): Promise<void> {
    await this.page.getByRole("link", { name: brand }).click();
  }

  async verifyBrandProducts(brand: string): Promise<void> {
    await expect(this.page.getByText(`Brand - ${brand} Products`)).toBeVisible();
  }

  async addFirstProductToCart(): Promise<void> {
    await this.page.locator(".single-products").first().hover();
    await this.page.locator(".product-overlay .add-to-cart").first().click();
    await this.page.getByRole("button", { name: "Continue Shopping" }).click();
  }
}
