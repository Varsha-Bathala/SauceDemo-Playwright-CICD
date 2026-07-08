import { test, expect } from '@playwright/test';
test('Get posts', async ({ request }) => {
  const response = await request.get('https://jsonplaceholder.typicode.com/posts/5');

  expect(response.status()).toBe(200);

  const posts = await response.json();

  console.log(posts);
  expect(posts.id).toBe(5);
});