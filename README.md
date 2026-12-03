# SQA Term Project – Playwright Test Automation

**Application under test:** Restful-booker Platform – https://automationintesting.online/
**Tool used:** [Playwright](https://playwright.dev) (`@playwright/test`) with **TypeScript**, Page Object Model (POM) and custom fixtures.

## Phase 1 – Manual test cases
`test-cases/SQA_Test_Cases.xlsx` contains 25 test cases: **10 Positive, 10 Negative, 5 Boundary Value Analysis (BVA)**.
Columns: Test Case ID, Test Scenario, Test Type, Preconditions, Test Steps, Test Data, Expected Result, Actual Result, Status, Remarks.
Test Case IDs (e.g. `TC_02_Contact_ValidSubmit_Valid`) are used **exactly** as the Playwright test titles.

BVA is based on the contact-form length rules: Phone 11–21, Subject 5–100, Message 20–2000 characters.

## Phase 2 – Automation
All 25 test cases are automated (`tests/`).

### Prerequisites
- Node.js 18 or newer
- Internet access (tests run against the public demo site)

### Setup
```bash
npm install
npx playwright install chromium
```

### Run
```bash
npm test                 # run all 25 tests (headless)
npm run test:headed      # watch the browser
npm run test:contact     # only contact-form tests (negative + BVA + positive)
npm run test:admin       # only admin tests
npm run report           # open the HTML report
npm run update-excel     # write Actual Result / Status / Remarks into the Excel file
```
Typical flow: `npm test` → `npm run update-excel` → open the Excel file and review.

## Folder structure
```
├── config/        env.config.ts – base URL & admin credentials (overridable by env vars)
├── pages/         Page Object classes: BasePage, HomePage, AdminLoginPage, AdminDashboardPage (all locators live here)
├── fixtures/      pages.fixture.ts – injects page objects into tests
├── test-data/     JSON test data (contact.data.json, users.data.json)
├── utils/         dataGenerator.ts (BVA strings), messages.ts (expected texts), updateExcel.ts (results → Excel)
├── tests/         Test specs grouped by feature: home/, contact/, admin/
├── reports/       Generated output: html/ (HTML report), results.json, test-results/ (screenshots, videos, traces)
├── test-cases/    SQA_Test_Cases.xlsx – manual test cases + execution results
└── playwright.config.ts
```

## Notes
- Admin demo credentials (`admin` / `password`) are the public ones published by the site.
- Locators are centralised in `pages/`. If the site UI changes, fix them there only (`npm run codegen` helps find new ones).
- The demo site is shared and reset periodically, so rare flaky failures are possible; `retries: 1` is configured.
