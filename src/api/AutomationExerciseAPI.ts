import { APIRequestContext, APIResponse, request } from "@playwright/test";
import { ENV } from "../../config/env";

export class AutomationExerciseAPI {
  apiContext!: APIRequestContext;

  async init(): Promise<void> {
    this.apiContext = await request.newContext({
      baseURL: ENV.API_URL,
    });
  }

  async getProductsList(): Promise<APIResponse> {
    return this.apiContext.get("productsList");
  }

  async invalidPostProductsList(): Promise<APIResponse> {
    return this.apiContext.post("productsList");
  }

  async getBrandsList(): Promise<APIResponse> {
    return this.apiContext.get("brandsList");
  }

  async invalidPutBrandsList(): Promise<APIResponse> {
    return this.apiContext.put("brandsList");
  }

  async searchProduct(product: string): Promise<APIResponse> {
    return this.apiContext.post("searchProduct", {
      form: {
        search_product: product,
      },
    });
  }

  async searchWithoutParam(): Promise<APIResponse> {
    return this.apiContext.post("searchProduct");
  }

  async createAccount(email: string): Promise<APIResponse> {
    return this.apiContext.post("createAccount", {
      form: {
        name: "Automation User",
        email,
        password: "Password123",
        title: "Mr",
        birth_date: "10",
        birth_month: "May",
        birth_year: "1995",
        firstname: "Automation",
        lastname: "Tester",
        company: "OpenAI",
        address1: "Noida",
        country: "India",
        zipcode: "201301",
        state: "UP",
        city: "Noida",
        mobile_number: "9999999999",
      },
    });
  }

  async updateAccount(email: string): Promise<APIResponse> {
    return this.apiContext.put("updateAccount", {
      form: {
        name: "Updated User",
        email,
        password: "Password123",
        firstname: "Updated",
        lastname: "Tester",
      },
    });
  }

  async getUserByEmail(email: string): Promise<APIResponse> {
    return this.apiContext.get(`getUserDetailByEmail?email=${email}`);
  }

  async deleteAccount(email: string): Promise<APIResponse> {
    return this.apiContext.delete("deleteAccount", {
      form: {
        email,
        password: "Password123",
      },
    });
  }

  async verifyInvalidLogin(): Promise<APIResponse> {
    return this.apiContext.post("verifyLogin", {
      form: {
        email: "invalid@test.com",
        password: "wrongpass",
      },
    });
  }
}
