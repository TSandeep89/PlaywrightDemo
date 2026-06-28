import { APIRequestContext, APIResponse } from '@playwright/test';

export class ApiClient {
  constructor(private request: APIRequestContext, private baseURL: string) {}

  async get(endpoint: string, options?: Record<string, unknown>): Promise<APIResponse> {
    return this.request.get(`${this.baseURL}${endpoint}`, options);
  }

  async post(endpoint: string, data: unknown, options?: Record<string, unknown>): Promise<APIResponse> {
    return this.request.post(`${this.baseURL}${endpoint}`, { data, ...options });
  }

  async put(endpoint: string, data: unknown, options?: Record<string, unknown>): Promise<APIResponse> {
    return this.request.put(`${this.baseURL}${endpoint}`, { data, ...options });
  }

  async delete(endpoint: string, options?: Record<string, unknown>): Promise<APIResponse> {
    return this.request.delete(`${this.baseURL}${endpoint}`, options);
  }
}
