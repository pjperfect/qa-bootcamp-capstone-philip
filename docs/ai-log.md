# AI Log

## Day 18

I primarily used AI for clarification, reviewing my understanding of the curriculum requirements and refining the wording of my documentation.

**Prompts used (summary):** Clarification of task requirements, review of my notes and clarification of testing concepts.

**Why I asked:** To ensure I understood what was required before completing my deliverables.

## Areas of clarification

- Interpreting the product brief and defining the testing scope.
- Understanding the API documentation and available endpoints.
- Distinguishing requirements from assumptions.
- Understanding risk assessment, likelihood and impact.
- Distinguishing test scenarios from acceptance criteria.
- Understanding the criteria for selecting scenarios for automation.

## Day 19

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

## Day 20

I used AI to assist with refining the test scenarios table in my test plan to accurately reflect the final state of my testing.

**Prompts used (summary):** Reviewing the table structure, distinguishing between automated, manual and skipped scenarios, and refining the wording of the execution types and results.

**Why I asked:** To ensure consistency between the planned test scenarios and their actual execution, clearly communicate testing limitations, and avoid misrepresenting the extent of my test coverage.

**One thing AI got wrong:** AI initially suggested that all Day 18 exploratory observations could be treated as defects. However, the two-character search discrepancy requires clarification of the minimum supported search length before it can be classified as a confirmed defect.
