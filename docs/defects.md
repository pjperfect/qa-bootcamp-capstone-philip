# Defect report

## DEF-001 — Pagination indicator does not update after sorting

- Scenario: TS-007
- Severity: Medium
- Status: Open
- Environment: Toolshop v2.5, build 2026-12-14 (live-site retest)

### Steps to reproduce

1. Open the Toolshop homepage.
2. Navigate to the last page of the product catalogue.
3. Select Name (A–Z) from the Sort dropdown.

### Expected result

The pagination indicator corresponds to the displayed page of sorted products.

### Actual result

Products from page 1 are displayed while page 5 remains selected. Selecting page 1 displays the same products.

### Impact

Shoppers may become confused about their current position in the catalogue.

### Evidence

- [Page 5 selected after sorting](evidence/pagination-page-5.png)
- [Page 1 displaying the same products](evidence/pagination-page-1.png)

## Exploratory observations

| Observation                                                                                           | Retest result                | Conclusion                                                                                                                                                                   |
| ----------------------------------------------------------------------------------------------------- | ---------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Searching for `pl` produces no visible change in the UI, while the API returns four matching products | Reproduced                   | Minimum supported search length remains unconfirmed. [UI screenshot](evidence/short-search.png); [API request](https://api.practicesoftwaretesting.com/products/search?q=pl) |
| Hammer category filtering returns inconsistent or unrelated products                                  | Not reproduced in the retest | Seven hammer-related products were displayed. [Screenshot](evidence/hammer-filter.png)                                                                                       |

## Test confidence

All 35 automated test executions passed across five repetitions using six workers in 27.9 seconds, with no observed flaky behaviour. [Run evidence](evidence/stability-run.png).

TS-008 passed by hand within its tested price range. TS-007 failed by hand and is documented as DEF-001. TS-004 remains inconclusive. Confidence remains limited by unverified response times, minimum search length, comprehensive product data accuracy, category consistency and sorting across all UI pages. Price sorting across all API pages is now verified in both directions.

Retesting was conducted on the live site rather than the actual release candidate.
