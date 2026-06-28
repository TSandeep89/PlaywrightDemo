import { test as base, expect } from '@playwright/test';
import { ApiClient } from '../Utils/apiUtils';
import { env } from '../Utils/environment';

export type TestFixtures = {
  apiClient: ApiClient;
};

export const test = base.extend<TestFixtures>({
  apiClient: async ({ request }, use) => {
    const apiClient = new ApiClient(request, env.API_BASE_URL);
    await use(apiClient);
  },
});

export { expect };
