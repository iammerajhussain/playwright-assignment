import { APIRequestContext, APIResponse, request } from "@playwright/test";
import { ENV } from "../../config/env";

export class ApiClient {
  private requestContext!: APIRequestContext;

  async init(): Promise<void> {
    this.requestContext = await request.newContext({
      baseURL: ENV.API_URL,
      extraHTTPHeaders: {
        "Content-Type": "application/x-www-form-urlencoded",
      },
    });
  }

  async get(endpoint: string): Promise<APIResponse> {
    return this.requestContext.get(endpoint.replace(/^\//, ""));
  }

  async post(
    endpoint: string,
    payload: Record<string, string>,
  ): Promise<APIResponse> {
    return this.requestContext.post(endpoint.replace(/^\//, ""), {
      form: payload,
    });
  }

  async put(
    endpoint: string,
    payload: Record<string, string>,
  ): Promise<APIResponse> {
    return this.requestContext.put(endpoint.replace(/^\//, ""), {
      form: payload,
    });
  }

  async delete(
    endpoint: string,
    payload: Record<string, string>,
  ): Promise<APIResponse> {
    return this.requestContext.delete(endpoint.replace(/^\//, ""), {
      form: payload,
    });
  }
}
