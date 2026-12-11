# Test Plan — Toolshop Product Search, Filter and Sort

This test plan covers Toolshop Release 2.4, an update to how shoppers find products through search, filtering and sorting.

Testing will be conducted on the live Toolshop site and its API because the release candidate is not available.

> **Note:** Bold text in the tables indicates changes made following the review of the Product Owner's answers on Day 19.

## 1. Scope

| Feature                                        | What will be tested                                                                                |
| ---------------------------------------------- | -------------------------------------------------------------------------------------------------- |
| Search                                         | Whether relevant products appear in search results                                                 |
| Filter by category                             | Whether products displayed belong to the selected categories                                       |
| Filter by price range                          | Whether displayed products fall within the selected price range                                    |
| Sort by name                                   | Whether displayed products match the selected page after sorting                                   |
| Sort by price                                  | Whether products are displayed in the correct price order                                          |
| Accuracy, speed and clarity of product results | Whether search, filtering and sorting results load successfully within an acceptable response time |

## 2. Exclusions

| Feature                                        | Risk excluded                                                       | Reason                                                                                                                   |
| ---------------------------------------------- | ------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------ |
| Search                                         | Search may produce no visible change or feedback                    | Lower impact than the selected Search risk                                                                               |
| Filter by category                             | Category filters may return inconsistent results                    | Lower likelihood than the selected Filter by category risk                                                               |
| Accuracy, speed and clarity of product results | Product names and images may not accurately represent the products  | Prioritised successful loading and response times because they affect the entire product search and filtering experience |
| Accuracy, speed and clarity of product results | API failures may leave the interface loading without clear feedback | Lower impact than the selected risk for accuracy, speed and clarity of product results                                   |

Brand and eco-friendly filtering are excluded because they are not explicitly included in the product brief.

## 3. Assumptions

| Area                     | Assumption / Confirmed requirement                                                                                  | Source                  |
| ------------------------ | ------------------------------------------------------------------------------------------------------------------- | ----------------------- |
| Search                   | Search supports both full and partial product names, anywhere in the name                                           | Product Owner's answers |
| Search                   | The minimum search term length is two characters                                                                    | Assumption              |
| Search                   | Search is case-insensitive                                                                                          | Product Owner's answers |
| Search                   | Leading and trailing spaces are ignored                                                                             | Product Owner's answers |
| Search                   | Partial product names containing multiple words are supported                                                       | Assumption              |
| Search                   | An empty search shows the full catalogue                                                                            | Product Owner's answers |
| Search                   | Out-of-stock products appear in search results with their availability indicated                                    | Assumption              |
| Search                   | A clear message is displayed when no matching products are found, never a blank page                                | Product Owner's answers |
| Search                   | The search term and product count are displayed when no matching products are found                                 | Assumption              |
| Search                   | Special characters are treated as plain text and must never break the page                                          | Product Owner's answers |
| Search                   | No specific maximum search length is required for this release                                                      | Assumption              |
| Search and filters       | Clicking the X button clears only the search term and retains applied filters                                       | Assumption              |
| Filter by category       | Multiple categories can be selected at the same time                                                                | Assumption              |
| Filter by category       | Products matching any selected category are returned                                                                | Assumption              |
| Filter by category       | Categories with no matching products remain available as filter options                                             | Assumption              |
| Filter by category       | A product can belong to more than one relevant category                                                             | Assumption              |
| Filter by price range    | The minimum price is $0 and the maximum is the highest product price in the catalogue                               | Assumption              |
| Filter by price range    | Products priced exactly at the selected minimum or maximum are included                                             | Product Owner's answers |
| Filter by price range    | The minimum and maximum prices can be the same                                                                      | Assumption              |
| Filter by price range    | Product results update automatically when the price range slider is adjusted                                        | Assumption              |
| Sort by name             | Products can be sorted in alphabetical and reverse alphabetical order                                               | Assumption              |
| Sort by price            | Products can be sorted from lowest to highest and highest to lowest price                                           | Assumption              |
| Sort by price            | Products with identical prices are sorted alphabetically by product name                                            | Assumption              |
| Sorting                  | Sorting applies to all results, not only the visible page                                                           | Product Owner's answers |
| Sorting and pagination   | Changing the sort order resets pagination to the first page                                                         | Assumption              |
| Combined functionality   | Search, category and price filters can be combined and all apply together                                           | Product Owner's answers |
| Combined functionality   | Sorting retains applied search and filter selections                                                                | Assumption              |
| Data quality             | Products with placeholder names and images that do not accurately represent them are not visible to shoppers        | Assumption              |
| Data quality             | Test brands and test products are not visible to shoppers                                                           | Assumption              |
| Performance              | Product results are returned within about 2 seconds under normal conditions                                         | Product Owner's answers |
| Error handling           | A clear error message is displayed when an API request fails or times out                                           | Assumption              |
| Error handling           | Shoppers can retry after an error                                                                                   | Assumption              |
| Test environment         | Catalogue data may change during testing, so tests retrieve data dynamically rather than relying on a fixed dataset | Assumption              |
| Mobile and accessibility | Mobile and accessibility testing are outside the scope of this release's testing                                    | Assumption              |

## 4. Risks

| Risk                                                                                                          | Likelihood | Impact | Why                                                                                                                                   |
| ------------------------------------------------------------------------------------------------------------- | ---------- | ------ | ------------------------------------------------------------------------------------------------------------------------------------- |
| Relevant products may not appear in search results                                                            | High       | High   | The UI and API behaved differently for the same search term, which could lead to lost sales if shoppers cannot find relevant products |
| Products may appear under unrelated categories                                                                | High       | High   | Unexpected products appeared under the Hammer category, which could mislead shoppers                                                  |
| Product names and images may not accurately represent the products                                            | High       | High   | Unfamiliar product names and identical images were observed, which could mislead shoppers                                             |
| **Search, filtering or sorting may take longer than about 2 seconds under normal conditions or fail to load** | High       | High   | API requests failed or timed out during exploration, which may cause shoppers to leave the website                                    |
| Category filters may return inconsistent results                                                              | Medium     | High   | Category filters returned different results on separate attempts, which may cause shoppers to miss available products                 |
| API failures may leave the interface loading without clear feedback                                           | High       | Medium | The interface continued loading without clear feedback to shoppers                                                                    |
| Displayed products may not match the selected page after sorting                                              | Medium     | Medium | The displayed products did not match the selected page after changing the name sort order                                             |
| Products outside the selected price range may be displayed                                                    | Low        | High   | Price filtering worked correctly during exploration, but incorrect filtering could affect purchasing decisions                        |
| Search may produce no visible change or feedback                                                              | High       | Low    | No visible feedback was observed for short search terms, although shoppers can try another term                                       |
| Products may be displayed in an incorrect price order                                                         | Low        | Medium | Price sorting worked correctly in both directions during exploration, but incorrect sorting could affect price comparisons            |

## 5. Scenarios

| ID     | Scenario                                                       | Steps                                                                                                                | Expected result                                                                                                      | Source of expected result                                | UI or API | Automate? | Execution type                                                                                                                                                                                                                                                                                                                                        |
| ------ | -------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------- | --------- | --------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| TS-001 | Search using an existing product name                          | Identify an existing product, enter its full name and click Search                                                   | The matching product appears in the search results                                                                   | Product brief                                            | UI        | Yes       | Automated                                                                                                                                                                                                                                                                                                                                             |
| TS-002 | Search using a partial product name                            | Enter part of an existing product's name and click Search                                                            | **Products containing the search term anywhere in their names are returned**                                         | **Product Owner's answers**                              | UI        | Yes       | Automated                                                                                                                                                                                                                                                                                                                                             |
| TS-003 | Search using a non-existent product name                       | Send a GET request to `/products/search` with a non-existent product name as `q`                                     | No matching products are returned                                                                                    | Assumption: No matching products                         | API       | Yes       | Automated                                                                                                                                                                                                                                                                                                                                             |
| TS-004 | Search using the minimum number of characters                  | Enter two characters from an existing product's name and click Search                                                | Products matching the search term are returned                                                                       | Assumption: Minimum search term length is two characters | UI        | No        | Skipped                                                                                                                                                                                                                                                                                                                                               |
| TS-005 | Filter products by category                                    | Select a category and inspect the returned products                                                                  | All returned products belong to the selected category                                                                | Product brief                                            | API       | Yes       | Automated                                                                                                                                                                                                                                                                                                                                             |
| TS-006 | Verify product results load within an acceptable response time | Perform a search, apply a filter and change the sort order, measuring each response time                             | **Results load successfully within about 2 seconds of each action under normal conditions**                          | **Product Owner's answers**                              | UI        | No        | Skipped                                                                                                                                                                                                                                                                                                                                               |
| TS-007 | Change the name sort order while on the last page              | Navigate to the last page and change the name sort order                                                             | Pagination resets to the first page and displays the corresponding products in the selected order                    | Assumption: Sorting and pagination                       | UI        | No        | Skipped                                                                                                                                                                                                                                                                                                                                               |
| TS-008 | Filter products using minimum and maximum prices               | Identify existing product prices and send a GET request to `/products` using those prices as the minimum and maximum | Returned products fall within the selected price range, including products priced exactly at the minimum and maximum | **Product Owner's answers**                              | API       | Yes       | Tested by hand — PASS. HTTP 200; all nine returned products were within the specified price range ($12.01–$14.15), inclusive. [Evidence](https://api.practicesoftwaretesting.com/products?between=price%2C12.01%2C14.15).                                                                                                                             |
| TS-009 | Sort products by price in both directions                      | Send GET requests to `/products` using `sort=price,asc` and `sort=price,desc`                                        | Products are returned from lowest to highest and highest to lowest price respectively                                | Product brief and API documentation                      | API       | Yes       | Tested by hand — PASS. HTTP 200; all nine returned products on the first page of each response were correctly ordered by price in ascending and descending order. [Ascending evidence](https://api.practicesoftwaretesting.com/products?sort=price%2Casc) & [Descending evidence](https://api.practicesoftwaretesting.com/products?sort=price%2Cdesc) |

## 6. Test data and environment

### Test data

| Test data                        | Purpose                                                     |
| -------------------------------- | ----------------------------------------------------------- |
| Existing product names           | Test full product name searches                             |
| Partial product names            | Test partial name searches                                  |
| Non-existent product names       | Test searches with no matching products                     |
| Two-character search terms       | Test the assumed minimum search length                      |
| Existing product categories      | Test category filtering                                     |
| Existing product prices          | Test minimum and maximum price boundaries and price sorting |
| Products spanning multiple pages | Test name sorting and pagination                            |

The Toolshop catalogue may change during testing Automated tests will retrieve product data dynamically and will not rely on hard-coded product IDs or product counts.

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
