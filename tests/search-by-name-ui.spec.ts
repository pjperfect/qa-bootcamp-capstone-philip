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
