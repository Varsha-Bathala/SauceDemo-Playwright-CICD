import { test, expect } from '@playwright/test';
test('Get single user', async ({ request }) => {
  const response = await request.get('https://jsonplaceholder.typicode.com/users/1');

  expect(response.status()).toBe(200);

  const user = await response.json();

  console.log(user);

  expect(user.id).toBe(1);
});