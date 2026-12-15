import { test, expect } from '@playwright/test';

const BASE_URL = 'https://api.practicesoftwaretesting.com';

test('TS-009: Sort products by price in both directions', async ({
  request,
}) => {
  for (const direction of ['asc', 'desc']) {
    const prices: number[] = [];
    let page = 1;
    let lastPage = 1;

    do {
      const response = await request.get(`${BASE_URL}/products`, {
        params: {
          sort: `price,${direction}`,
          page: page,
        },
      });

      expect(response.status()).toBe(200);

      const body = await response.json();

      expect(body.data.length).toBeGreaterThan(0);

      for (const product of body.data) {
        expect(typeof product.price).toBe('number');
        prices.push(product.price);
      }

      lastPage = body.last_page;
      page++;
    } while (page <= lastPage);

    expect(prices.length).toBeGreaterThan(1);

    for (let i = 1; i < prices.length; i++) {
      if (direction === 'asc') {
        expect(prices[i]).toBeGreaterThanOrEqual(prices[i - 1]);
      } else {
        expect(prices[i]).toBeLessThanOrEqual(prices[i - 1]);
      }
    }
  }
});
