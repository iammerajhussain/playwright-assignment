import { Given, Then, When } from "@cucumber/cucumber";
import { Page } from "@playwright/test";
import { CartPage } from "../../pages/CartPage";
import { ProductsPage } from "../../pages/ProductsPage";
import { ENV } from "../../../config/env";

let cartPage: CartPage;
let productsPage: ProductsPage;

type UiWorld = {
  page: Page;
};

Given("user opens products page for cart", async function (this: UiWorld) {
  cartPage = new CartPage(this.page);
  await cartPage.navigate(`${ENV.BASE_URL}products`);
});

Given("user has added product to cart", async function (this: UiWorld) {
  productsPage = new ProductsPage(this.page);
  cartPage = new CartPage(this.page);
  await cartPage.navigate(`${ENV.BASE_URL}products`);
  await productsPage.addFirstProductToCart();
  await cartPage.openCart();
});

When("user adds product to cart", async function (this: UiWorld) {
  productsPage = new ProductsPage(this.page);
  await productsPage.addFirstProductToCart();
});

Then("cart should contain added product", async function (this: UiWorld) {
  cartPage = new CartPage(this.page);
  await cartPage.openCart();
  await cartPage.verifyCartProduct();
});

When("user updates cart quantity", async function (this: UiWorld) {
  await cartPage.updateQuantity();
});

Then("updated cart total should appear", async function (this: UiWorld) {
  await cartPage.verifyUpdatedTotal();
});
