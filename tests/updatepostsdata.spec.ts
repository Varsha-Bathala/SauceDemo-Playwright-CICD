import { test, expect } from '@playwright/test';
test('Update post', async ({ request }) => {
  const response = await request.put('https://jsonplaceholder.typicode.com/posts/5', {
    data: {
      id: 5,
      title: 'welcome',
      body: 'New Showroom',
      userId: 1
    }
  });

  expect(response.status()).toBe(200);

  const result = await response.json();

  expect(result.title).toBe('welcome');
});