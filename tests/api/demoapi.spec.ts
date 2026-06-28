import { test, expect } from '../../Fixtures/sample';

test('GET user with auth token', async ({ request, token }) => {

  const response = await request.get('https://reqres.in/api/users/2', {
    headers: {
      Authorization: `Bearer ${token}`
    }
  });

  expect(response.status()).toBe(200);

  const body = await response.json();

  expect(body.data.id).toBe(2);
  expect(body.data.email).toContain('@');
});