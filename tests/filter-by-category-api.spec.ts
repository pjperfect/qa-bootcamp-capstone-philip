import { test, expect } from '@playwright/test';

const BASE_URL = 'https://api.practicesoftwaretesting.com';

test('TS-005: Filter products by category', async ({ request }) => {
  const productsResponse = await request.get(`${BASE_URL}/products`);
  expect(productsResponse.status()).toBe(200);

  const productsBody = await productsResponse.json();
  expect(productsBody.total).toBeGreaterThan(0);

  const categoriesResponse = await request.get(`${BASE_URL}/categories`);
  expect(categoriesResponse.status()).toBe(200);

  const categories = await categoriesResponse.json();
  expect(categories.length).toBeGreaterThan(0);

  const category = categories.find(
    (category: { id: string }) =>
      category.id === productsBody.data[0].category.id
  );

  expect(category).toBeDefined();

  let page = 1;
  let lastPage = 1;

  do {
    const response = await request.get(`${BASE_URL}/products`, {
      params: {
        by_category: category.id,
        page: page,
      },
    });

    expect(response.status()).toBe(200);

    const body = await response.json();
    expect(body.total).toBeGreaterThan(0);
    expect(body.data.length).toBeGreaterThan(0);

    for (const product of body.data) {
      expect(product.category.id).toBe(category.id);
    }

    lastPage = body.last_page;
    page++;
  } while (page <= lastPage);
});
