# Test Plan — Toolshop Product Search, Filter and Sort

This test plan covers Toolshop Release 2.4, an update to how shoppers find products through search, filtering and sorting.

Testing will be conducted on the live Toolshop site and its API because the release candidate is not available.

> **Note:** Bold text in the tables indicates changes made following the review of the Product Owner's answers on Day 19.

## 1. Scope

| Feature                                        | What will be tested                                                                                                     |
| ---------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------- |
| Search                                         | Whether relevant products appear in search results and a clear message is displayed when no matching products are found |
| Filter by category                             | Whether displayed products belong to the selected categories and filtering returns consistent results                   |
| Filter by price range                          | Whether displayed products fall within the selected price range                                                         |
| Sort by name                                   | Whether displayed products match the selected page after sorting                                                        |
| Sort by price                                  | Whether products are displayed in the correct price order                                                               |
| Accuracy, speed and clarity of product results | Whether search, filtering and sorting results load successfully within an acceptable response time                      |

## 2. Exclusions

| Feature                                        | Risk excluded                                                       | Reason                                                                                                      |
| ---------------------------------------------- | ------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------- |
| Accuracy, speed and clarity of product results | Product names and images may not accurately represent the products  | Verification requires a reliable reference catalogue against which product names and images can be compared |
| Accuracy, speed and clarity of product results | API failures may leave the interface loading without clear feedback | Reliable testing requires controlled API failures to reproduce and verify error-handling behaviour          |

Brand and eco-friendly filtering are excluded because they are not explicitly included in the product brief.

## 3. Assumptions

| Area                     | Assumption / Confirmed requirement                                                                                                                               | Source                                      |
| ------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------- |
| Search                   | Search supports both full and partial product names, anywhere in the name                                                                                        | Product Owner's answers                     |
| Search                   | Searching for `pl` produced no visible change in the UI, while the API returned four matching products. The minimum supported search length remains unconfirmed. | Observed — exploratory testing              |
| Search                   | Search is case-insensitive                                                                                                                                       | Product Owner's answers                     |
| Search                   | Leading and trailing spaces are ignored                                                                                                                          | Product Owner's answers                     |
| Search                   | Partial product names containing multiple words are supported                                                                                                    | Assumed                                     |
| Search                   | An empty search shows the full catalogue                                                                                                                         | Product Owner's answers                     |
| Search                   | Out-of-stock products appear in search results with their availability indicated                                                                                 | Assumed                                     |
| Search                   | A clear message is displayed when no matching products are found, never a blank page                                                                             | Product Owner's answers                     |
| Search                   | The search term and product count are displayed when no matching products are found                                                                              | Assumed                                     |
| Search                   | Special characters are treated as plain text and must never break the page                                                                                       | Product Owner's answers                     |
| Search                   | No specific maximum search length is required for this release                                                                                                   | Assumed                                     |
| Search and filters       | Clicking the X button clears only the search term and retains applied filters                                                                                    | Assumed                                     |
| Filter by category       | Multiple categories can be selected at the same time                                                                                                             | Assumed                                     |
| Filter by category       | Products matching any selected category are returned                                                                                                             | Assumed                                     |
| Filter by category       | Categories with no matching products remain available as filter options                                                                                          | Assumed                                     |
| Filter by category       | A product can belong to more than one relevant category                                                                                                          | Assumed                                     |
| Filter by price range    | The minimum price is $0 and the maximum is the highest product price in the catalogue                                                                            | Assumed                                     |
| Filter by price range    | Products priced exactly at the selected minimum or maximum are included                                                                                          | Product Owner's answers                     |
| Filter by price range    | The minimum and maximum prices can be the same                                                                                                                   | Assumed                                     |
| Filter by price range    | Product results update automatically when the price range slider is adjusted                                                                                     | Assumed                                     |
| Sort by name             | Products can be sorted in alphabetical and reverse alphabetical order                                                                                            | Assumed — directions not specified in brief |
| Sort by price            | Products can be sorted from lowest to highest and highest to lowest price                                                                                        | Observed — exploratory testing              |
| Sort by price            | Products with identical prices are sorted alphabetically by product name                                                                                         | Assumed                                     |
| Sorting                  | Sorting applies to all results, not only the visible page                                                                                                        | Product Owner's answers                     |
| Sorting and pagination   | Changing the sort order resets pagination to the first page                                                                                                      | Assumed                                     |
| Combined functionality   | Search, category and price filters can be combined and all apply together                                                                                        | Product Owner's answers                     |
| Combined functionality   | Sorting retains applied search and filter selections                                                                                                             | Assumed                                     |
| Data quality             | Products with placeholder names and images that do not accurately represent them are not visible to shoppers                                                     | Assumed                                     |
| Data quality             | Test brands and test products are not visible to shoppers                                                                                                        | Assumed                                     |
| Performance              | Product results are returned within about 2 seconds under normal conditions                                                                                      | Product Owner's answers                     |
| Error handling           | A clear error message is displayed when an API request fails or times out                                                                                        | Assumed                                     |
| Error handling           | Shoppers can retry after an error                                                                                                                                | Assumed                                     |
| Test environment         | Catalogue data may change during testing, so tests retrieve data dynamically rather than relying on a fixed dataset                                              | Documented — Capstone brief                 |
| Mobile and accessibility | Mobile and accessibility testing are outside the scope of this release's testing                                                                                 | Assumed                                     |

## 4. Risks

| Rank | Risk                                                                                                          | Likelihood | Impact | Why                                                                                                                                   | Priority reason                                                                      |
| ---- | ------------------------------------------------------------------------------------------------------------- | ---------- | ------ | ------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------ |
| 1    | Relevant products may not appear in search results                                                            | High       | High   | The UI and API behaved differently for the same search term, which could lead to lost sales if shoppers cannot find relevant products | Prevents shoppers from finding products and directly affects sales                   |
| 2    | **Search, filtering or sorting may take longer than about 2 seconds under normal conditions or fail to load** | High       | High   | API requests failed or timed out during exploration, which may cause shoppers to leave the website                                    | Affects all product discovery features and may cause shoppers to abandon the website |
| 3    | Products may appear under unrelated categories                                                                | High       | High   | Unexpected products appeared under the Hammer category, which could mislead shoppers                                                  | Misleads shoppers when narrowing their search                                        |
| 4    | Product names and images may not accurately represent the products                                            | High       | High   | Unfamiliar product names and identical images were observed, which could mislead shoppers                                             | May lead to incorrect purchases and returns                                          |
| 5    | Category filters may return inconsistent results                                                              | Medium     | High   | Category filters returned different results on separate attempts, which may cause shoppers to miss available products                 | May hide available products and cause lost sales                                     |
| 6    | API failures may leave the interface loading without clear feedback                                           | High       | Medium | The interface continued loading without clear feedback to shoppers                                                                    | Prevents shoppers from knowing whether to wait or retry                              |
| 7    | Products outside the selected price range may be displayed                                                    | Low        | High   | Price filtering worked correctly during exploration, but incorrect filtering could affect purchasing decisions                        | May affect purchasing decisions despite its lower observed likelihood                |
| 8    | Displayed products may not match the selected page after sorting                                              | Medium     | Medium | The displayed products did not match the selected page after changing the name sort order                                             | Disrupts navigation but does not necessarily prevent purchases                       |
| 9    | Products may be displayed in an incorrect price order                                                         | Low        | Medium | Price sorting worked correctly in both directions during exploration, but incorrect sorting could affect price comparisons            | Affects price comparisons, but shoppers can still browse products                    |
| 10   | Search may produce no visible change or feedback                                                              | High       | Low    | No visible feedback was observed for short search terms, although shoppers can try another term                                       | Causes confusion, but shoppers can try another search term                           |

## 5. Scenarios

| ID     | Scenario                                                       | Steps                                                                                                                | Expected result                                                                                                                              | Source of expected result                                     | UI or API | Automate? | Execution result                                                                                                                                                                                                                                         | Execution type |
| ------ | -------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------- | --------- | --------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------- |
| TS-001 | Search using an existing product name                          | Identify an existing product, enter its full name and click Search                                                   | The matching product appears in the search results                                                                                           | Product brief                                                 | UI        | Yes       | Pass                                                                                                                                                                                                                                                     | Automated      |
| TS-002 | Search using a partial product name                            | Enter part of an existing product's name and click Search                                                            | **Products containing the search term anywhere in their names are returned**                                                                 | **Product Owner's answers**                                   | UI        | Yes       | Pass                                                                                                                                                                                                                                                     | Automated      |
| TS-003 | Search using a non-existent product name                       | Send a GET request to `/products/search` with a non-existent product name as `q`                                     | No matching products are returned                                                                                                            | **Product Owner's answer to Question 8**                      | API       | Yes       | Pass                                                                                                                                                                                                                                                     | Automated      |
| TS-004 | Search using a two-character term                              | Enter two characters from an existing product's name and click Search                                                | Record the UI behaviour and compare it with the API response; pass/fail criteria pending confirmation of the minimum supported search length | Unconfirmed requirement; exploratory observation in Section 3 | UI        | No        | Not executed                                                                                                                                                                                                                                             | Skipped        |
| TS-005 | Filter products by category                                    | Select a category and inspect the returned products using the API                                                    | All returned products belong to the selected category                                                                                        | Product brief                                                 | API       | Yes       | Pass                                                                                                                                                                                                                                                     | Automated      |
| TS-006 | Verify product results load within an acceptable response time | Perform a search, apply a filter and change the sort order, measuring each response time                             | **Results load successfully within about 2 seconds of each action under normal conditions**                                                  | **Product Owner's answers**                                   | UI        | No        | Not executed                                                                                                                                                                                                                                             | Skipped        |
| TS-007 | Change the name sort order while on the last page              | Navigate to the last page and change the name sort order                                                             | Pagination resets to the first page and displays the corresponding products in the selected order                                            | Assumption: Sorting and pagination                            | UI        | No        | Not executed                                                                                                                                                                                                                                             | Skipped        |
| TS-008 | Filter products using minimum and maximum prices               | Identify existing product prices and send a GET request to `/products` using those prices as the minimum and maximum | Returned products fall within the selected price range, including products priced exactly at the minimum and maximum                         | **Product Owner's answers**                                   | API       | Yes       | `HTTP 200`; all nine returned products fell within $12.01–$14.15, inclusive. [API request](https://api.practicesoftwaretesting.com/products?between=price%2C12.01%2C14.15)                                                                               | Tested by hand |
| TS-009 | Sort products by price in both directions                      | Send GET requests to `/products` using `sort=price,asc` and `sort=price,desc`                                        | Products are returned from lowest to highest and highest to lowest price respectively                                                        | Product brief and API documentation                           | API       | Yes       | `HTTP 200`; all nine products on the first page of each response were correctly sorted. [Ascending](https://api.practicesoftwaretesting.com/products?sort=price%2Casc), [Descending](https://api.practicesoftwaretesting.com/products?sort=price%2Cdesc) | Tested by hand |
| TS-010 | Verify clear feedback when no matching products are found      | Enter a non-existent product name and click Search                                                                   | A clear message is displayed rather than a blank page                                                                                        | Product Owner's answer to Question 8                          | UI        | Yes       | Not executed                                                                                                                                                                                                                                             | Skipped        |

TS-003 verifies that the API returns no matching products; it cannot verify the message displayed in the UI. TS-010 covers that requirement but has not been executed. Category filtering consistency remains in scope but repeated filtering has not been formally verified. The Day 20 manual results are recorded here as follow-up evidence, not Day 19 execution. The automation column records planned automation, not actual execution. TS-009 verifies only the first page in each direction; sorting across all pages remains unverified.

## 6. Test data and environment

### Test data

| Test data                        | Purpose                                                                                    |
| -------------------------------- | ------------------------------------------------------------------------------------------ |
| Existing product names           | Test full product name searches                                                            |
| Partial product names            | Test partial name searches                                                                 |
| Non-existent product names       | Test searches with no matching products                                                    |
| Two-character search terms       | Explore short search behaviour pending confirmation of the minimum supported search length |
| Existing product categories      | Test category filtering                                                                    |
| Existing product prices          | Test minimum and maximum price boundaries and price sorting                                |
| Products spanning multiple pages | Test name sorting and pagination                                                           |

The Toolshop catalogue may change during testing. Automated tests will retrieve product data dynamically and will not rely on hard-coded product IDs or product counts.

### Test environment

| Component            | Details                                                     |
| -------------------- | ----------------------------------------------------------- |
| UI                   | <https://practicesoftwaretesting.com/>                      |
| API                  | <https://api.practicesoftwaretesting.com/>                  |
| API documentation    | <https://api.practicesoftwaretesting.com/api/documentation> |
| Browser              | Google Chrome or Brave                                      |
| Programming language | TypeScript                                                  |
| UI automation tool   | Playwright; Codegen and Inspector                           |
| API automation tool  | Playwright                                                  |
| Manual testing tools | Google Chrome and Chrome DevTools                           |

## 7. Release criteria

### Ship

- All planned test scenarios pass
- Search, filtering and sorting meet the confirmed requirements
- Product results are accurate and load within the agreed response time
- No unresolved defects significantly affect shoppers or the business
- Remaining risks from excluded scenarios are considered acceptable

### Hold

- Relevant products are consistently missing from search results
- Category filters return products from unrelated categories
- Price filtering returns products outside the selected price range
- Sorting returns products in an incorrect order that significantly
  affects shoppers
- Search, filtering or sorting repeatedly fails to load
- Unresolved defects have a high impact on shoppers or the business
- There is not enough testing evidence to recommend a release

### Ship with known risks

- Search, filtering and sorting work as expected apart from
  documented minor issues
- Remaining defects do not prevent shoppers from finding products
- Known defects, their impact and testing limitations are documented
- The Product Owner accepts the remaining risks

The release recommendation assumes that the live Toolshop site represents the proposed release.
