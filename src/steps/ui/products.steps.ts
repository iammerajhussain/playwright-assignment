import { Given, Then, When } from "@cucumber/cucumber";
import { Page } from "@playwright/test";
import { ProductsPage } from "../../pages/ProductsPage";
import { ENV } from "../../../config/env";

let productsPage: ProductsPage;

type UiWorld = {
  page: Page;
};

Given("user opens products page", async function (this: UiWorld) {
  productsPage = new ProductsPage(this.page);
  await productsPage.navigate(`${ENV.BASE_URL}products`);
});

Then("products should be visible", async function (this: UiWorld) {
  productsPage = new ProductsPage(this.page);
  await productsPage.verifyProductsVisible();
});

When("user opens first product details", async function (this: UiWorld) {
  productsPage = new ProductsPage(this.page);
  await productsPage.openFirstProductDetails();
});

Then("product details should appear", async function (this: UiWorld) {
  productsPage = new ProductsPage(this.page);
  await productsPage.verifyProductDetails();
});

When("user searches for {string}", async function (this: UiWorld, product: string) {
  productsPage = new ProductsPage(this.page);
  await productsPage.searchProduct(product);
});

Then("searched product results should appear", async function (this: UiWorld) {
  productsPage = new ProductsPage(this.page);
  await productsPage.verifySearchResults();
});

Then("no products found message should appear", async function (this: UiWorld) {
  productsPage = new ProductsPage(this.page);
  await productsPage.verifyNoProductsFound();
});

When("user filters products by {string}", async function (this: UiWorld, brand: string) {
  productsPage = new ProductsPage(this.page);
  await productsPage.filterBrand(brand);
});

Then("filtered brand products should appear", async function (this: UiWorld) {
  productsPage = new ProductsPage(this.page);
  await productsPage.verifyBrandProducts("Polo");
});
