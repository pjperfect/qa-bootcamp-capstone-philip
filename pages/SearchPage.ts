import { Page, Locator, expect } from '@playwright/test';

export class SearchPage {
  readonly page: Page;
  readonly searchButton: Locator;
  readonly searchInputField: Locator;
  readonly productNames: Locator;
  readonly noResultsMessage: Locator;
  readonly searchResultCount: Locator;

  constructor(page: Page) {
    this.page = page;
    this.searchButton = page.getByRole('button', {
      name: 'Search',
      exact: true,
    });
    this.searchInputField = page.getByRole('textbox', {
      name: 'Search',
      exact: true,
    });
    this.productNames = page.getByRole('heading', { level: 5 });
    this.noResultsMessage = page.locator('[data-test="no-results"]');
    this.searchResultCount = page.getByTestId('search-result-count');
  }

  async goto() {
    await this.page.goto('/');
  }

  async getFirstProductName() {
    await expect(this.productNames.first()).toHaveText(/\S/);
    return await this.productNames.first().innerText();
  }

  async search(productName: string) {
    await this.searchInputField.fill(productName);
    await this.searchButton.click();
  }

  getProductByName(productName: string) {
    return this.page.getByRole('heading', {
      level: 5,
      name: productName,
      exact: true,
    });
  }

  getSearchResultsHeading(productName: string) {
    return this.page.getByRole('heading', {
      name: `Searched for: ${productName}`,
      exact: true,
    });
  }
}
