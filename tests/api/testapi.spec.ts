import { test, expect } from '@playwright/test';

test('test GET API', async ({ request }) => {

    const response = await request.get('https://jsonplaceholder.typicode.com/todos/1');

    //console.log('Response status:', response.status());
    //console.log(response)

    //const responseBody = await response.json();
    //console.log('Response body:', responseBody.json());

    const responseBody = await response.json();

    console.log('JSON Response:');
    console.log(responseBody);

    await expect(response.status()).toBe(200);
    await expect(responseBody).toMatchObject({ id: 1, userId: 1 });

    expect(responseBody).toHaveProperty('id');
    expect(responseBody).toHaveProperty('userId');
    expect(responseBody).toHaveProperty('title');
    expect(responseBody).toHaveProperty('completed');


});
