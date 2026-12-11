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
- TS-003: Search using a non-existent product name.
- TS-005: Filter products by category.

## Tested by hand (not automated)

- TS-008: Filter products by price range — PASS.
- TS-009: Sort products by price in both directions — PASS.
  Only the first page of each direction was verified.

## Not covered

- TS-004: Minimum search term length.
- TS-006: Product response times.
- TS-007: Sorting while on the last page.

## Known defects and expected failures

No known defects or expected failures were identified
within the tested scope.

## Documentation

- [Test plan](docs/test-plan.md)
- [Defect report](docs/defects.md)
