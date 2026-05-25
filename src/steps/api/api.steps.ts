import { Then, When } from "@cucumber/cucumber";
import { expect } from "@playwright/test";
import { faker } from "@faker-js/faker";
import { AutomationExerciseAPI } from "../../api/AutomationExerciseAPI";

let api: AutomationExerciseAPI;
let response: any;
let responseBody: any;
let userEmail: string;

When("user executes GET products list API", async function () {
  api = new AutomationExerciseAPI();
  await api.init();
  response = await api.getProductsList();
  responseBody = await response.json();
});

Then("products list response should be valid", async function () {
  expect(response.status()).toBe(200);
  expect(Array.isArray(responseBody.products)).toBeTruthy();
});

When("user executes invalid POST products list API", async function () {
  api = new AutomationExerciseAPI();
  await api.init();
  response = await api.invalidPostProductsList();
  responseBody = await response.json();
});

Then("invalid method response should appear", async function () {
  expect(response.status()).toBe(200);
  expect(responseBody.responseCode).toBe(405);
});

When("user executes GET brands list API", async function () {
  api = new AutomationExerciseAPI();
  await api.init();
  response = await api.getBrandsList();
  responseBody = await response.json();
});

Then("brands list response should be valid", async function () {
  expect(response.status()).toBe(200);
  expect(Array.isArray(responseBody.brands)).toBeTruthy();
});

When("user executes invalid PUT brands list API", async function () {
  api = new AutomationExerciseAPI();
  await api.init();
  response = await api.invalidPutBrandsList();
  responseBody = await response.json();
});

Then("invalid put response should appear", async function () {
  expect(responseBody.responseCode).toBe(405);
});

When("user searches product {string}", async function (product: string) {
  api = new AutomationExerciseAPI();
  await api.init();
  response = await api.searchProduct(product);
  responseBody = await response.json();
});

Then("searched products response should be valid", async function () {
  expect(response.status()).toBe(200);
  expect(responseBody.products.length).toBeGreaterThan(0);
});

When("user searches product without parameter", async function () {
  api = new AutomationExerciseAPI();
  await api.init();
  response = await api.searchWithoutParam();
  responseBody = await response.json();
});

Then("validation error response should appear", async function () {
  expect(responseBody.responseCode).toBe(400);
});

When("user creates new account via API", async function () {
  api = new AutomationExerciseAPI();
  await api.init();
  userEmail = faker.internet.email();
  response = await api.createAccount(userEmail);
  responseBody = await response.json();
  await console.log(responseBody)
  expect(responseBody.responseCode).toBe(201);
});

When("user updates account via API", async function () {
  response = await api.updateAccount(userEmail);
  responseBody = await response.json();
  expect(responseBody.responseCode).toBe(200);
});

When("user fetches account details via API", async function () {
  response = await api.getUserByEmail(userEmail);
  responseBody = await response.json();
  expect(response.status()).toBe(200);
});

When("user deletes account via API", async function () {
  response = await api.deleteAccount(userEmail);
  responseBody = await response.json();
  expect(responseBody.responseCode).toBe(200);
});

Then("complete user lifecycle should succeed", async function () {
  expect(responseBody.message).toContain("Account deleted");
});

When("user verifies login with invalid credentials", async function () {
  api = new AutomationExerciseAPI();
  await api.init();
  response = await api.verifyInvalidLogin();
  responseBody = await response.json();
});

Then("invalid login API error should appear", async function () {
  expect(responseBody.responseCode).toBe(404);
  expect(responseBody.message).toContain("User not found");
});
