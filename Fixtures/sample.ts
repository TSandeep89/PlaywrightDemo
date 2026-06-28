import { test as base, expect } from '@playwright/test';

type MyFixtures = {
  token: string;
};

export const test = base.extend<MyFixtures>({
  
  token: async ({ request }, use) => {
    
    // 🔐 API login request
    const response = await request.post('https://reqres.in/api/login', {
      data: {
        email: 'eve.holt@reqres.in',
        password: 'cityslicka'
      }
    });

    const body = await response.json();

    // ✅ validation (optional but good practice)
    expect(response.status()).toBe(200);
    expect(body).toHaveProperty('token');

    // 👉 pass token to tests
    await use(body.token);
  }

});

export { expect };