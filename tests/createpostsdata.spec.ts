import { test, expect } from '@playwright/test';
test('Create post', async ({ request }) => {
  const response = await request.post('https://jsonplaceholder.typicode.com/posts', {
    data: {
      title: 'Hello',
      body: 'This is test post',
      userId: 1
    }
  });

  expect(response.status()).toBe(201);

  const result = await response.json();

  console.log(result);
  expect(result.title).toBe('Hello');
});