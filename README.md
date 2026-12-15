# QA Bootcamp Capstone — Product Discovery

## How to run the tests

Clone the repository, open its directory and copy
`.env.example` to `.env`.

```bash
npm install
npx playwright install chromium
npm test
```

## Automated coverage

- TS-001: Search using an existing product name.
- TS-002: Search using a partial product name.
- TS-003: Search using a non-existent product name (API).
- TS-005: Filter products by a dynamically selected category across all returned pages.
- TS-009: Sort products by price in both directions across all API pages.
- TS-010: Verify clear feedback when no matching products are found (UI).

The smoke test also verifies that the homepage loads. All 35 automated executions passed across five repetitions using six workers.

## Tested by hand (not automated)

- TS-008: Filter products by price range — PASS.
- TS-007: Sorting while on the last page — FAIL. See DEF-001.
- TS-004: Two-character search — inconclusive; minimum supported search length remains unconfirmed.

## Not covered

- TS-006: Product response times.
- Comprehensive product data accuracy and category consistency.
- Sorting across all UI pages (API sorting across all pages was verified).

## Known defects and expected failures

DEF-001: Pagination indicator remains on the last page when sorting displays first-page products. No automated failures were observed in the latest stability run.

## Documentation

- [Test plan](docs/test-plan.md)
- [Defect report](docs/defects.md)
