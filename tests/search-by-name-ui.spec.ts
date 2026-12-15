import { test, expect } from '@playwright/test';
import { SearchPage } from '../pages/SearchPage';

test('TS-001: Search using an existing product name', async ({ page }) => {
  const searchPage = new SearchPage(page);

  await searchPage.goto();
  const productName = await searchPage.getFirstProductName();

  await searchPage.search(productName);

  await expect(searchPage.getSearchResultsHeading(productName)).toBeVisible();
  await expect(searchPage.getProductByName(productName)).toBeVisible();
});

test('TS-002: Search using a partial product name', async ({ page }) => {
  const searchPage = new SearchPage(page);

  await searchPage.goto();
  const productName = await searchPage.getFirstProductName();
  const searchTerm = productName.slice(0, 3);

  expect(productName.length).toBeGreaterThan(searchTerm.length);

  const searchResponse = page.waitForResponse((response) =>
    response.url().includes('/products/search')
  );

  await searchPage.search(searchTerm);
  await searchResponse;

  await expect(searchPage.getSearchResultsHeading(searchTerm)).toBeVisible();
  await expect(searchPage.productNames.first()).toHaveText(/\S/);
  await expect(
    searchPage.productNames.filter({ hasNotText: searchTerm })
  ).toHaveCount(0);

  const returnedNames = await searchPage.productNames.allTextContents();

  expect(returnedNames.length).toBeGreaterThan(0);

  for (const name of returnedNames) {
    expect(name.toLowerCase()).toContain(searchTerm.toLowerCase());
  }
});

test('TS-010: Verify clear feedback when no matching products are found', async ({
  page,
}) => {
  const searchPage = new SearchPage(page);
  const searchTerm = 'fefeeefe';

  await searchPage.goto();
  await searchPage.getFirstProductName();

  await searchPage.search(searchTerm);

  await expect(searchPage.getSearchResultsHeading(searchTerm)).toBeVisible();
  await expect(searchPage.searchResultCount).toHaveText(
    `0 products found for '${searchTerm}'`
  );
  await expect(searchPage.noResultsMessage).toBeVisible();
  await expect(searchPage.noResultsMessage).toHaveText(
    'There are no products found.'
  );
  await expect(searchPage.productNames).toHaveCount(0);
});
