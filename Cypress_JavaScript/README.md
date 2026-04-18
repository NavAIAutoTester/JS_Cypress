# Cypress JavaScript Automation Framework

**Author:** navaneeth | **Version:** 1.0.0 | **License:** MIT

A production-ready Cypress automation framework using **JavaScript** and **Page Object Model (POM)**, targeting the [OrangeHRM Demo](https://opensource-demo.orangehrmlive.com) application. Includes Mochawesome reporting, MSSQL database integration, cross-browser support, and 100+ automated test scenarios.

---

## Quick Start

```bash
# Install dependencies
npm install

# Open Cypress Test Runner (GUI)
npm run cy:open

# Run all tests headlessly
npm run cy:run

# Run smoke tests
npm run cy:run:smoke

# Generate HTML report
npm run report:full

# Generate Excel test scenarios file
npm run generate:excel
```

---

## Project Structure

```
Cypress_JavaScript/
├── cypress.config.js           # Config, tasks, plugins, browser options
├── package.json                # npm scripts & dependencies
├── cypress/
│   ├── e2e/                    # Test specifications
│   │   ├── login/login.spec.js         (28 scenarios)
│   │   ├── dashboard/dashboard.spec.js (30 scenarios)
│   │   ├── employees/employee.spec.js  (27 scenarios)
│   │   ├── actions/actions.spec.js     (27 scenarios)
│   │   └── advanced/advanced.spec.js   (36 scenarios)
│   ├── pages/                  # Page Object Model classes
│   │   ├── BasePage.js
│   │   ├── LoginPage.js
│   │   ├── DashboardPage.js
│   │   └── EmployeePage.js
│   ├── locators/               # Centralized UI element selectors
│   ├── support/
│   │   ├── e2e.js              # Global hooks, plugin imports
│   │   └── commands.js         # 20+ custom Cypress commands
│   ├── fixtures/               # JSON test data files
│   └── utils/                  # Helpers (DB, date, random data)
├── scripts/
│   └── generateExcel.js        # Generates TestScenarios.xlsx
└── docs/
    ├── framework-structure.html
    ├── test-scenarios.md
    └── TestScenarios.xlsx       (after running generate:excel)
```

---

## Test Coverage

| Module | File | Scenarios | Tags |
|--------|------|-----------|------|
| Login | `login.spec.js` | 28 | @smoke @regression @login |
| Dashboard | `dashboard.spec.js` | 30 | @smoke @regression @dashboard |
| Employee/PIM | `employee.spec.js` | 27 | @regression @employee @pim |
| UI Actions | `actions.spec.js` | 27 | @regression @actions |
| Advanced | `advanced.spec.js` | 36 | @regression @advanced |

### What's Covered

- All locator strategies (name, type, class, CSS, attribute, nth-child, text-based)
- Multiple windows and tabs (stub, target removal, cy.origin)
- Cross-browser (Chrome, Firefox, Edge)
- Alert/popup handling (JS alerts, confirms, prompts)
- Explicit and implicit waits
- Drag & Drop, hover, mouse events
- JavaScript executor (DOM manipulation, computed styles)
- Screenshots (full-page, viewport, element)
- Video recording (automatic)
- Dropdowns, checkboxes, keyboard events, scroll
- Date/time picker interaction
- API intercept and mocking
- MSSQL database validation via cy.task()
- BDD and TDD assertion styles
- Test tagging and filtering
- Mochawesome HTML reporting
- Fixture-driven test data
- Session caching for faster tests

---

## NPM Scripts

```bash
npm run cy:open              # Open Cypress Test Runner
npm run cy:run               # Run all tests headlessly (Chrome)
npm run cy:run:chrome        # Run on Chrome
npm run cy:run:firefox       # Run on Firefox
npm run cy:run:edge          # Run on Edge
npm run cy:run:headed        # Run with visible browser
npm run cy:run:headless      # Run without browser window
npm run cy:run:login         # Login tests only
npm run cy:run:dashboard     # Dashboard tests only
npm run cy:run:employee      # Employee/PIM tests only
npm run cy:run:actions       # UI action tests only
npm run cy:run:advanced      # Advanced tests only
npm run cy:run:smoke         # @smoke tagged tests
npm run cy:run:regression    # @regression tagged tests
npm run cy:run:sanity        # @sanity tagged tests
npm run report:merge         # Merge JSON reports
npm run report:generate      # Generate HTML report
npm run report:full          # Run + merge + generate report
npm run generate:excel       # Generate TestScenarios.xlsx
```

---

## Custom Commands

```javascript
cy.login(username, password)            // Login via UI
cy.loginBySession(username, password)   // Login with session cache (faster)
cy.logout()                             // Logout
cy.navigateTo('PIM')                    // Click sidebar menu item
cy.selectDropdown('.wrapper', 'Option') // OrangeHRM custom dropdown
cy.waitForLoader()                      // Wait for spinner to disappear
cy.waitForVisible('.selector', 10000)  // Explicit wait
cy.takeScreenshot('name')              // Full-page screenshot
cy.scrollToBottom()                    // Scroll to bottom via JS
cy.assertToast('Successfully Saved')   // Assert toast message
cy.jsClick('.btn')                     // JavaScript click
cy.queryDB('SELECT * FROM ...')        // Execute SQL query
cy.getUserFromDB('Admin')              // Get user from DB
```

---

## Database Integration (MSSQL)

1. Update DB credentials in `cypress.config.js` → `env`:
   ```javascript
   db_server: 'localhost',
   db_database: 'OrangeHRM_DB',
   db_user: 'sa',
   db_password: 'YourPassword@123',
   db_port: 1433,
   ```

2. Use tasks in tests:
   ```javascript
   // Execute any SQL query
   cy.task('queryDB', { query: 'SELECT * FROM hs_hr_users' })
     .then((rows) => expect(rows.length).to.be.greaterThan(0));

   // Get employee count
   cy.task('getEmployeeCount').then((count) => {
     cy.log('DB employee count: ' + count);
   });
   ```

---

## Reporting

After running tests, generate a Mochawesome HTML report:

```bash
npm run report:full
```

Open `cypress/reports/html/report.html` in your browser.

Report includes:
- Pass/fail/skip counts with pie chart
- Test duration and timestamps
- Embedded screenshots for failed tests
- Expandable test details with error messages

---

## Dependencies

| Package | Version | Purpose |
|---------|---------|---------|
| cypress | ^13.17.0 | Core test framework |
| @cypress/grep | ^4.1.0 | Tag-based test filtering |
| cypress-mochawesome-reporter | ^3.8.2 | Test reporting plugin |
| mochawesome | ^7.1.3 | Report generator |
| mochawesome-merge | ^4.3.0 | Merge multiple JSON reports |
| mochawesome-report-generator | ^6.2.0 | HTML report generation |
| mssql | ^11.0.1 | MSSQL database client |
| exceljs | ^4.4.0 | Excel file generation |

---

## Documentation

- **[Framework Structure](docs/framework-structure.html)** - Comprehensive HTML guide
- **[Test Scenarios](docs/test-scenarios.md)** - All scenarios in Markdown
- **[TestScenarios.xlsx](docs/TestScenarios.xlsx)** - Excel workbook (run `npm run generate:excel`)

---

## Application Under Test

- **URL:** https://opensource-demo.orangehrmlive.com
- **Username:** Admin
- **Password:** admin123

> Note: This is a shared public demo. Data may be reset periodically.

---

## Selenium vs Cypress vs Playwright

| Feature | Selenium | Cypress | Playwright |
|---------|----------|---------|------------|
| Language | Multi-lang | JS/TS only | Multi-lang |
| Architecture | WebDriver | In-browser | CDP/WebSocket |
| Auto-wait | Manual | Built-in | Built-in |
| Network Intercept | Plugin needed | Native | Native |
| Multi-tab | Native | Stub/cy.origin | Native |
| Speed | Slow | Fast | Very Fast |
| Debug (Time Travel) | No | Yes | Trace viewer |
| Test Runner GUI | No | Excellent | VS Code plugin |
| Video Recording | Plugin | Built-in | Built-in |
| License | Free | Free + Paid cloud | Free |
