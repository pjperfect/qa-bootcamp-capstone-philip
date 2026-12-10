# AI Log — Day 18

## 1. Exploratory testing

**Prompt used (summary):** Reviewed the wording of my exploratory testing observations.

**Why I asked:** I had already written my findings and wanted the wording tightened, not changed.

**What AI raised:** How products with identical prices should be ordered when sorting.

**What AI got wrong or missed:** Misread my pagination note and questioned an eco-friendly label without evidence; I corrected both.

## 2. API exploration

**Prompt used (summary):** Reviewed the endpoints and parameters I had found in the Toolshop API documentation.

**Why I asked:** I wanted a second check that I had identified the right endpoints before writing them down.

**What AI raised:** Category and brand endpoints could support testing product filters.

**What AI got wrong or missed:** Left out the QUERY operations listed alongside the GET operations; I caught this and had it corrected.

## 3. Questions for the Product Owner

**Prompt used (summary):** Reviewed questions drawn from my requirements and exploratory notes.

**Why I asked:** I wanted to consolidate related questions and drop anything outside my scope.

**What AI raised:** Whether products priced exactly at the selected min/max should be included in filtered results.

**What AI got wrong or missed:** Added brand and eco-friendly filtering questions, which I removed as out of scope.

## 4. Risk assessment, scope and exclusions

**Prompt used (summary):** Reviewed my risks, their ratings and the reasons for including or excluding them.

**Why I asked:** I wanted to check how likelihood and impact should shape my testing priorities.

**What AI raised:** Slow or failed product loading could drive shoppers away, costing sales.

**What AI got wrong or missed:** Suggested prioritising risks before checking the curriculum's task order; I corrected the approach and covered one risk per feature instead of only the highest-impact ones.

## 5. Test plan review

**Prompt used (summary):** Used the day's optional AI task to review my full test-plan draft — assumptions, scenarios and release criteria — for gaps.

**Why I asked:** I wanted a second pass on a long document before submitting it.

**What AI raised:** Acceptance criteria state what must be true, test scenarios state what needs testing — useful for checking my scenario table against my risks.

**What AI got wrong or missed:** Proposed unconfirmed values (a two-character search minimum, a three-second response time, alphabetical tie-breaking) that I logged as assumptions, not requirements. It also split cases into separate tables instead of one, dropped partial-name search from the scenarios, and jumped into its own release-criteria suggestions — citing "Release 2.4" without explaining it — before I had it simplify the language and mark its ideas as recommendations.

## 6. Automation selection

**Prompt used (summary):** Reviewed my automation shortlist against my committed test plan.

**Why I asked:** I needed to pick one UI and one API scenario from six candidates, keep Thursday's workload realistic and avoid repeating an earlier search scenario.

**What AI raised:** Price sorting suits automation since both directions can be tested with documented API parameters.

**What AI got wrong or missed:** First recommended two scenarios without showing all six, then suggested marking the rest "No" without my agreement. Once I gave it the GitHub link, it reviewed the real scenarios. I selected TS-005 (filter by category, UI) and TS-009 (sort by price, API), and had it account for all nine, including why TS-001 and TS-003 were excluded.

# AI Log — Day 19

I used AI to help me develop a deeper understanding of the syntax, methods and logic used in my tests.

**Prompts used (summary):** Step-by-step code implementation, syntax explanations and failure diagnosis.

**Why I asked:** To understand how and why each block of code works.

## Concepts reviewed and understood

| Code or block                          | My understanding                                                                                    |
| -------------------------------------- | --------------------------------------------------------------------------------------------------- |
| `toHaveText(/\S/)`                     | Waits until the product name contains at least one non-whitespace character.                        |
| Product catalogue precondition         | Verifies that the catalogue is accessible and contains products before testing search or filtering. |
| `categoriesResponse.json()`            | Parses the JSON response body into a JavaScript value.                                              |
| `categories.find()`                    | Returns the first category object whose name matches the specified category.                        |
| `params: { by_category: category.id }` | Sends the dynamically retrieved category ID as a query parameter.                                   |
| `page.waitForResponse()`               | Waits for the relevant API response before proceeding with the assertions.                          |
