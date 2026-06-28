import { test, expect } from '../fixtures';

test.describe('API utility support', () => {
  test('should fetch sample data through ApiClient', async ({ apiClient }) => {
    const response = await apiClient.get('/todos/1');

    expect(response.ok()).toBeTruthy();

    const body = await response.json();
    expect(body).toMatchObject({ id: 1, userId: 1 });
  });
});
