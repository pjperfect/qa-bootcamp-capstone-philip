import { test, expect } from '@playwright/test';

const BASE_URL = 'https://api.practicesoftwaretesting.com';

test('TS-003: Search using a non-existent product name', async ({ request }) => {
  const productsResponse = await request.get(`${BASE_URL}/products`);

  expect(productsResponse.status()).toBe(200);

  const productsBody = await productsResponse.json();

  expect (productsBody.total).toBeGreaterThan(0);
  
  const response = await request.get(`${BASE_URL}/products/search`,
    { params: { q: 'fefeeefe' }, }
  );

  expect(response.status()).toBe(200);

  const body = await response.json();

  expect(body.total).toBe(0);
});
