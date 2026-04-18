# Test Scenarios - OrangeHRM Cypress Automation Framework

**Author:** navaneeth  
**Version:** 1.0.0  
**Application Under Test:** OrangeHRM Demo (`https://opensource-demo.orangehrmlive.com`)  
**Total Automated Scenarios:** 311 (148 original + 163 new)

---

## Table of Contents

1. [Login Tests](#1-login-tests)
2. [Dashboard Tests](#2-dashboard-tests)
3. [Employee (PIM) Tests](#3-employee-pim-tests)
4. [Actions Tests](#4-actions-tests)
5. [Advanced Cypress Tests](#5-advanced-cypress-tests)
6. [Cypress Core API Tests](#6-cypress-core-api-tests)
7. [API Testing Tests](#7-api-testing-tests)
8. [Cypress Utilities Tests](#8-cypress-utilities-tests)
9. [Test Tags Reference](#9-test-tags-reference)
10. [CLI Execution Commands](#10-cli-execution-commands)

---

## 1. Login Tests

**File:** `cypress/e2e/login/login.spec.js`  
**Tags:** `@smoke` `@regression` `@login`

### Page Load Validations

| TC ID | Test Title | Priority | Tags |
|-------|-----------|----------|------|
| TC_L_01 | Display the login page correctly | High | @smoke |
| TC_L_02 | Correct browser tab title | Medium | @sanity |
| TC_L_03 | Display all form elements (visible & enabled) | High | @sanity |

### Successful Login

| TC ID | Test Title | Priority | Tags |
|-------|-----------|----------|------|
| TC_L_04 | Login successfully with valid credentials | Critical | @smoke |
| TC_L_05 | Login using `cy.login()` custom command | High | @smoke |
| TC_L_06 | Login using session caching (`loginBySession`) | Medium | @regression |

### Failed Login Scenarios

| TC ID | Test Title | Priority | Tags |
|-------|-----------|----------|------|
| TC_L_07 | Show error for invalid username and password | Critical | @regression |
| TC_L_08 | Show validation error for empty fields | High | @regression |
| TC_L_09 | Show error for empty username only | High | @regression |
| TC_L_10 | Show error for empty password only | High | @regression |
| TC_L_11 | Reject SQL injection attempt | Critical | @security |
| TC_L_12 | Reject wrong password for valid username | High | @regression |

### Locator Type Demonstrations

| TC ID | Test Title | Locator Strategy |
|-------|-----------|-----------------|
| TC_L_13 | Locate by NAME attribute | `[name="username"]` |
| TC_L_14 | Locate by TYPE attribute | `[type="submit"]` |
| TC_L_15 | Locate by CSS class | `.orangehrm-login-slot` |
| TC_L_16 | Locate by CSS descendant/child selector | `.oxd-form > .oxd-form-row` |
| TC_L_17 | Locate by attribute contains/starts/ends | `[class*="orangehrm"]` |
| TC_L_18 | Locate by nth-child/nth-of-type | `:nth-child(1)` |
| TC_L_19 | Locate using `cy.contains()` (text-based) | `cy.contains('Login')` |
| TC_L_20 | Locate using `:first`, `:last` pseudo-selectors | `.oxd-input:first` |

### Wait Demonstrations

| TC ID | Test Title | Wait Type |
|-------|-----------|-----------|
| TC_L_21 | Explicit wait with custom timeout | `{ timeout: 15000 }` |
| TC_L_22 | Implicit wait via defaultCommandTimeout | config default (10s) |
| TC_L_23 | Wait for network request to complete | `cy.intercept` + `cy.wait` |

### Dependency Tests

| TC ID | Test Title | Dependency |
|-------|-----------|------------|
| TC_L_24 | [Prerequisite] Verify login page accessible | None |
| TC_L_25 | [Depends on TC_L_24] Login and verify session | TC_L_24 |
| TC_L_26 | [Depends on TC_L_25] Logout and verify redirect | TC_L_25 |

---

## 2. Dashboard Tests

**File:** `cypress/e2e/dashboard/dashboard.spec.js`  
**Tags:** `@smoke` `@regression` `@dashboard`

### Dashboard Load & Navigation

| TC ID | Test Title | Priority |
|-------|-----------|----------|
| TC_D_01 | Load dashboard page successfully | Critical |
| TC_D_02 | Display all menu items (Admin, PIM, Leave, etc.) | High |
| TC_D_03 | Correct page title in browser tab | Medium |
| TC_D_04 | Display user dropdown with Admin name | Medium |
| TC_D_05 | Navigate to Admin module | High |
| TC_D_06 | Navigate to PIM module | High |
| TC_D_07 | Navigate to Leave module | High |
| TC_D_08 | Navigate to Directory module | High |
| TC_D_09 | Navigate back to Dashboard from module | Medium |

### JavaScript Executor

| TC ID | Test Title | JS Technique |
|-------|-----------|-------------|
| TC_D_10 | Click element using JavaScript | `document.querySelector().click()` |
| TC_D_11 | Get page title using JavaScript | `document.title` |
| TC_D_12 | Scroll page using JavaScript | `window.scrollTo()` |
| TC_D_13 | Get element attribute using JavaScript | `.attr()` via jQuery |
| TC_D_14 | Change element style using JavaScript | `.style.border` |
| TC_D_15 | jQuery-style operations via Cypress `$` | `Cypress.$()` |

### Scroll Operations

| TC ID | Test Title | Method |
|-------|-----------|--------|
| TC_D_16 | Scroll to top of page | `cy.scrollTo('top')` |
| TC_D_17 | Scroll to bottom of page | `cy.scrollTo('bottom')` |
| TC_D_18 | Scroll to center of page | `cy.scrollTo('center')` |
| TC_D_19 | Scroll to specific element | `.scrollIntoView()` |
| TC_D_20 | Scroll to specific pixel position | `cy.scrollTo(0, 300)` |

### API Intercept & Assertions

| TC ID | Test Title |
|-------|-----------|
| TC_D_21 | Intercept API call and verify response status |
| TC_D_22 | Mock API response with stub data |
| TC_D_23 | Take full-page screenshot |
| TC_D_24 | Take viewport screenshot |
| TC_D_25 | Take element-specific screenshot |
| TC_D_26 | BDD style assertions (expect/should) |
| TC_D_27 | TDD style assertions (assert) |
| TC_D_28 | Multiple chained assertions |

---

## 3. Employee (PIM) Tests

**File:** `cypress/e2e/employees/employee.spec.js`  
**Tags:** `@regression` `@employee` `@pim`

### Employee List & Search

| TC ID | Test Title | Priority |
|-------|-----------|----------|
| TC_E_01 | Display employee list | Critical |
| TC_E_02 | Display correct table columns | High |
| TC_E_03 | Display record count | Medium |
| TC_E_04 | Display pagination controls | Medium |
| TC_E_05 | Search employee by name (autocomplete) | High |
| TC_E_06 | Show No Records Found for invalid search | High |
| TC_E_07 | Reset search filters | Medium |
| TC_E_08 | Search by employment status dropdown | Medium |
| TC_E_09 | Filter by Include dropdown | Medium |

### Add/Edit/Delete Employee (CRUD)

| TC ID | Test Title | Priority |
|-------|-----------|----------|
| TC_E_10 | Display add employee form | High |
| TC_E_11 | Add a new employee (unique ID) | Critical |
| TC_E_12 | Show validation errors for empty form | High |
| TC_E_13 | Toggle Create Login Details section | Medium |
| TC_E_14 | Fill personal details with date picker | High |
| TC_E_15 | Navigate to edit employee | High |
| TC_E_16 | Open delete confirmation dialog | High |
| TC_E_17 | Cancel delete operation | Medium |

### Table Interactions

| TC ID | Test Title | Control Type |
|-------|-----------|-------------|
| TC_E_18 | Select all checkboxes in table | Checkbox (header) |
| TC_E_19 | Select individual row checkbox | Checkbox (row) |
| TC_E_20 | Navigate through pagination | Pagination |
| TC_E_21 | Interact with custom OrangeHRM dropdown | Custom oxd-select |
| TC_E_22 | Use native select dropdown | HTML `<select>` |
| TC_E_23 | Date picker interaction | Date input |

### Keyboard Events

| TC ID | Test Title | Key |
|-------|-----------|-----|
| TC_E_24 | Tab through form fields | `{tab}` |
| TC_E_25 | Type and clear with keyboard shortcuts | `{selectAll}{del}` |
| TC_E_26 | Press Enter to trigger search | `{enter}` |
| TC_E_27 | Press Escape to close dropdown | `{esc}` |

---

## 4. Actions Tests

**File:** `cypress/e2e/actions/actions.spec.js`  
**Application:** `https://the-internet.herokuapp.com`  
**Tags:** `@regression` `@actions`

| Category | TC IDs | Description |
|----------|--------|-------------|
| Hover | TC_A_01, TC_A_02 | Tooltip on hover, hidden links on hover |
| Drag & Drop | TC_A_03, TC_A_04 | DataTransfer API, mouse event simulation |
| Dropdowns | TC_A_05 to TC_A_08 | By text, value, index; enumerate options |
| Checkboxes | TC_A_09 to TC_A_12 | Check, uncheck, check-all, get state |
| Keyboard | TC_A_13 to TC_A_18 | Enter, Tab, Escape, Arrows, Backspace |
| Scroll | TC_A_19 to TC_A_21 | Infinite scroll, element scroll, container scroll |
| Mouse Events | TC_A_22 to TC_A_25 | Right-click, double-click, hover, mouse button |
| Date Picker | TC_A_26, TC_A_27 | Direct type, calendar widget |

---

## 5. Advanced Cypress Tests

**File:** `cypress/e2e/advanced/advanced.spec.js`  
**Tags:** `@regression` `@advanced`

| Category | TC IDs | Cypress Feature Used |
|----------|--------|---------------------|
| Alert Popups | TC_ADV_01 to TC_ADV_05 | `cy.on('window:alert')`, `cy.stub()`, `win.prompt` |
| Windows & Tabs | TC_ADV_06 to TC_ADV_09 | Stub `window.open`, remove `target`, `cy.origin()` |
| iFrames | TC_ADV_10, TC_ADV_11 | `contentDocument`, `cy.wrap()` |
| Dynamic Content | TC_ADV_12 to TC_ADV_14 | `cy.get(selector, {timeout})`, DOM polling |
| JS Executor | TC_ADV_15 to TC_ADV_19 | `win.eval`, `getComputedStyle`, localStorage |
| Cookies | TC_ADV_20 to TC_ADV_23 | `cy.getCookies()`, `setCookie()`, `clearCookies()` |
| Network Intercept | TC_ADV_24 to TC_ADV_27 | `cy.intercept()`, stubs, request modification |
| File Upload | TC_ADV_28, TC_ADV_29 | `cy.get().selectFile()`, drag-drop upload |
| Cross Browser | TC_ADV_30 to TC_ADV_33 | `Cypress.browser`, `cy.viewport()` |
| Database (MSSQL) | TC_ADV_34 to TC_ADV_36 | `cy.task('queryDB')`, `cy.task('log')` |

---

## 6. Test Tags Reference

| Tag | Purpose | Run Command |
|-----|---------|-------------|
| `@smoke` | Critical happy path tests | `npm run cy:run:smoke` |
| `@regression` | Full regression suite | `npm run cy:run:regression` |
| `@sanity` | Quick sanity checks | `npm run cy:run:sanity` |
| `@security` | Security-related tests | `cypress run --env grepTags=@security` |
| `@db` | Database integration tests | `cypress run --env grepTags=@db` |
| `@login` | Login module only | `npm run cy:run:login` |
| `@employee` | PIM/Employee module | `npm run cy:run:employee` |
| `@actions` | UI action tests | `npm run cy:run:actions` |
| `@advanced` | Advanced Cypress features | `npm run cy:run:advanced` |

---

## 7. CLI Execution Commands

```bash
# Open Cypress Test Runner (Interactive Mode)
npm run cy:open

# Run all tests headlessly
npm run cy:run

# Run with specific browser
npm run cy:run:chrome
npm run cy:run:firefox
npm run cy:run:edge

# Run headed (visible browser)
npm run cy:run:headed

# Run specific module
npm run cy:run:login
npm run cy:run:employee
npm run cy:run:actions

# Run by tag
npm run cy:run:smoke
npm run cy:run:regression

# Generate Mochawesome report
npm run report:full

# Generate Excel test scenarios file
npm run generate:excel
```

---

## Test Data

- **Login URL:** `https://opensource-demo.orangehrmlive.com/web/index.php/auth/login`
- **Username:** `Admin`
- **Password:** `admin123`
- **Fixtures:** `cypress/fixtures/users.json`, `employee.json`, `testData.json`
- **Viewport:** 1280 x 720 (default)
- **Retries:** 1 (run mode), 0 (open mode)

---

## 6. Cypress Core API Tests

**File:** `cypress/e2e/cypress-features/cypress-core-api.spec.js`  
**Tags:** `@cypress-api` `@regression`  
**Total:** 80 test cases

### cy.wrap() — Wrap Arbitrary Values

| TC ID | Test Title | Priority |
|-------|-----------|----------|
| TC_CF_01 | Wrap plain JS object and assert properties | High |
| TC_CF_02 | Wrap array and use `.its()` for length | High |
| TC_CF_03 | Wrap a Promise and resolve its value | High |
| TC_CF_04 | Wrap a DOM element and re-chain commands | Medium |
| TC_CF_05 | Wrap a function return value | Medium |

### cy.each() — Iterate Over Collections

| TC ID | Test Title | Priority |
|-------|-----------|----------|
| TC_CF_06 | Iterate DOM elements and assert each | High |
| TC_CF_07 | Iterate array of values via `cy.wrap()` | High |
| TC_CF_08 | Collect element text into an array | Medium |
| TC_CF_09 | Stop iteration early with `return false` | Medium |

### cy.within() — Scoped Queries

| TC ID | Test Title | Priority |
|-------|-----------|----------|
| TC_CF_10 | Scope queries to a form container | High |
| TC_CF_11 | Interact with elements within a table row | High |
| TC_CF_12 | Avoid selector collisions across forms | Medium |

### cy.its() — Property Access Chains

| TC ID | Test Title | Chained On |
|-------|-----------|-----------|
| TC_CF_13 | Get collection length | `.its('length')` |
| TC_CF_14 | Access nested object with dot notation | `.its('navigator.userAgent')` |
| TC_CF_15 | Access fixture nested field | `.its('validUser.username')` |
| TC_CF_16 | Access element tagName | `.its('0.tagName')` |
| TC_CF_17 | Access response body from `cy.request()` | `.its('body.name')` |

### cy.invoke() — Call jQuery Methods

| TC ID | Test Title | Method |
|-------|-----------|--------|
| TC_CF_18 | Get text content | `invoke('text')` |
| TC_CF_19 | Get attribute value | `invoke('attr', 'name')` |
| TC_CF_20 | Get CSS property | `invoke('css', 'cursor')` |
| TC_CF_21 | Remove attribute | `invoke('removeAttr', 'target')` |
| TC_CF_22 | Set value | `invoke('val', 'text')` |
| TC_CF_23 | Toggle class | `invoke('addClass')` / `invoke('removeClass')` |
| TC_CF_24 | Hide/show element | `invoke('hide')` / `invoke('show')` |

### Element Traversal

| TC ID | Command | Purpose |
|-------|---------|---------|
| TC_CF_25 | `cy.find()` | Find descendants within element |
| TC_CF_26 | `cy.children()` | Get direct children |
| TC_CF_27 | `cy.parent()` | Navigate to parent element |
| TC_CF_28 | `cy.closest()` | Find nearest matching ancestor |
| TC_CF_29 | `cy.siblings()` | Get all sibling elements |
| TC_CF_30 | `cy.next()` / `cy.prev()` | Adjacent siblings |
| TC_CF_31 | `cy.filter()` | Filter elements by selector |
| TC_CF_32 | `cy.not()` | Exclude elements |
| TC_CF_33 | `cy.eq()` | Get element at specific index |
| TC_CF_34 | `cy.first()` / `cy.last()` | First and last elements |
| TC_CF_35 | `cy.slice()` | Get a subset of elements |

### cy.contains() — Text Matching

| TC ID | Test Title | Match Type |
|-------|-----------|-----------|
| TC_CF_36 | Find by exact text | Exact string |
| TC_CF_37 | Scoped with element selector | `cy.contains('button', 'Login')` |
| TC_CF_38 | Partial text match | Substring |
| TC_CF_39 | Regex text match | `/Login\|Sign In/i` |
| TC_CF_40 | Scoped inside a parent element | `.get('.form').contains(...)` |
| TC_CF_41 | Returns element for further chaining | `.invoke('text')` |

### Aliases — cy.as()

| TC ID | Test Title | Pattern |
|-------|-----------|---------|
| TC_CF_42 | Create element alias and use `@alias` | Element alias |
| TC_CF_43 | Alias a fixture for reuse | Fixture alias |
| TC_CF_44 | Alias an intercept and wait for it | Intercept alias |
| TC_CF_45 | Alias an API request | Request alias |
| TC_CF_46 | Fixture alias pattern across tests | beforeEach pattern |

### cy.stub() — Stub Functions

| TC ID | Test Title | Stubbed |
|-------|-----------|---------|
| TC_CF_47 | Stub `window.alert` and verify call | `win.alert` |
| TC_CF_48 | Stub `window.confirm` → returns `true` | `win.confirm` |
| TC_CF_49 | Stub `window.confirm` → returns `false` | `win.confirm` |
| TC_CF_50 | Stub `window.prompt` → returns custom value | `win.prompt` |
| TC_CF_51 | Stub `window.open` to capture calls | `win.open` |
| TC_CF_52 | Stub method on custom object | Custom object |

### cy.spy() — Spy on Functions

| TC ID | Test Title | Spied On |
|-------|-----------|---------|
| TC_CF_53 | Spy on `window.console.log` | `console.log` |
| TC_CF_54 | Spy on `window.fetch` | `fetch` |
| TC_CF_55 | Assert called with specific arguments | Custom method |

### cy.clock() / cy.tick() — Time Control

| TC ID | Test Title | Technique |
|-------|-----------|----------|
| TC_CF_56 | Freeze clock and control `setTimeout` | `cy.clock()` + `cy.tick(3000)` |
| TC_CF_57 | Control `Date.now()` with fake time | `cy.clock(fakeTime)` |
| TC_CF_58 | Selective timer override | `cy.clock(Date.now(), ['setTimeout'])` |

### cy.trigger() — Synthetic DOM Events

| TC ID | Test Title | Event |
|-------|-----------|-------|
| TC_CF_59 | Trigger `mouseover` for tooltip | `mouseover` |
| TC_CF_60 | Trigger `mouseenter` / `mouseleave` | Mouse lifecycle |
| TC_CF_61 | Trigger `keydown` with key code | `keydown { key: 'Enter' }` |
| TC_CF_62 | Trigger `change` on select element | `change` |
| TC_CF_63 | Trigger `input` for reactive frameworks | `input` + `change` |
| TC_CF_64 | Trigger full drag events sequence | `dragstart` → `drop` → `dragend` |

### Focus Management

| TC ID | Command | Action |
|-------|---------|--------|
| TC_CF_65 | `cy.focused()` | Get currently focused element |
| TC_CF_66 | `cy.focused()` + `{tab}` | Move focus to next field |
| TC_CF_67 | `cy.blur()` | Remove focus |
| TC_CF_68 | `cy.clear()` | Clear input value |
| TC_CF_69 | Tab order | Verify focus follows DOM order |

### cy.submit() / cy.then() / Assertions

| TC ID | Test Title | Group |
|-------|-----------|-------|
| TC_CF_70 | Submit form using `cy.submit()` | cy.submit() |
| TC_CF_71 | Submit invalid form shows validation | cy.submit() |
| TC_CF_72 | `.then()` — Access yielded subject | cy.then() |
| TC_CF_73 | `.then()` — Read → Process → Assert | cy.then() |
| TC_CF_74 | `.spread()` — Spread elements into args | cy.spread() |
| TC_CF_75 | `.then()` — Return `cy.wrap()` to chain | cy.then() |
| TC_CF_76 | Chai BDD `expect()` / TDD `assert` | Assertions |
| TC_CF_77 | Chai-jQuery DOM matchers | Assertions |
| TC_CF_78 | Retry-ability with `.should()` callback | Assertions |
| TC_CF_79 | Negative assertions (`not.x`) | Assertions |
| TC_CF_80 | Multiple chained `.and()` assertions | Assertions |

---

## 7. API Testing Tests

**File:** `cypress/e2e/cypress-features/api-testing.spec.js`  
**Tags:** `@api` `@regression`  
**External APIs:** JSONPlaceholder (`jsonplaceholder.typicode.com`), ReqRes (`reqres.in`)  
**Total:** 40 test cases

### GET Requests

| TC ID | Test Title | Priority |
|-------|-----------|----------|
| TC_API_01 | GET single resource and assert response | Critical |
| TC_API_02 | GET list of resources and validate array | Critical |
| TC_API_03 | GET with query parameters (`?userId=1`) | High |
| TC_API_04 | Use `.its()` to chain on response properties | High |
| TC_API_05 | GET nested resource (`/users/1/posts`) | High |
| TC_API_06 | Measure API response time (< 5s) | Medium |

### POST / PUT / PATCH / DELETE

| TC ID | Test Title | HTTP Method | Expected Status |
|-------|-----------|------------|-----------------|
| TC_API_07 | Create a new resource | POST | 201 |
| TC_API_08 | Full update of a resource | PUT | 200 |
| TC_API_09 | Partial update of a resource | PATCH | 200 |
| TC_API_10 | Remove a resource | DELETE | 200 |
| TC_API_11 | POST to reqres.in | POST | 201 |
| TC_API_12 | PUT to reqres.in | PUT | 200 |
| TC_API_13 | DELETE via reqres.in | DELETE | 204 |

### Authentication

| TC ID | Test Title | Auth Type |
|-------|-----------|----------|
| TC_API_14 | POST login and capture auth token | Token |
| TC_API_15 | Use Bearer token in subsequent request | Bearer |
| TC_API_16 | Handle failed login (invalid creds) | 400 Error |
| TC_API_17 | Request with Basic Auth header | Basic Auth |

### Error Handling & Schema

| TC ID | Test Title | Assertion |
|-------|-----------|----------|
| TC_API_18 | Handle 404 Not Found gracefully | `failOnStatusCode: false` |
| TC_API_19 | Validate response schema (all required fields) | Schema validation |
| TC_API_20 | Assert response content-type header | `application/json` |
| TC_API_21 | Assert specific response header values | Cache-Control |
| TC_API_22 | Sequential API calls — create then retrieve | CRUD chain |

### cy.intercept() — Spy, Stub, Modify

| TC ID | Test Title | Technique |
|-------|-----------|----------|
| TC_API_23 | Spy on real GET request | `cy.intercept().as()` |
| TC_API_24 | Stub GET with static body | `{ statusCode, body }` |
| TC_API_25 | Stub with a fixture file | `{ fixture: '...' }` |
| TC_API_26 | Modify request before server | `req.continue(res => ...)` |
| TC_API_27 | Simulate network error | `{ forceNetworkError: true }` |
| TC_API_28 | Throttle — simulate slow network | `res.setDelay(2000)` |
| TC_API_29 | Count API calls during page load | Counter in handler |
| TC_API_30 | Wait for multiple intercepts in order | `cy.wait('@a')` then `cy.wait('@b')` |

### API + UI Hybrid & Request Chaining

| TC ID | Test Title | Pattern |
|-------|-----------|---------|
| TC_API_31 | Verify API data matches UI display | API → UI assertion |
| TC_API_32 | Programmatic login via `cy.request()` | Bypass UI login |
| TC_API_33 | Assert paginated response structure | Pagination meta |
| TC_API_34 | Validate all items in list (forEach) | Full list validation |
| TC_API_35 | OrangeHRM — GET employee list API | Internal API |
| TC_API_36 | OrangeHRM — GET dashboard API | Internal API |
| TC_API_37 | CRUD flow — Create → Update → Delete | Chained requests |
| TC_API_38 | Parallel data fetching via aliases | Multiple aliases |
| TC_API_39 | Filter API response with JS array methods | filter/map/find |
| TC_API_40 | Assert response body matches exactly | `deep.include` |

---

## 8. Cypress Utilities Tests

**File:** `cypress/e2e/cypress-features/cypress-utilities.spec.js`  
**Tags:** `@utilities` `@regression`  
**Total:** 63 test cases

### File I/O — cy.readFile() / cy.writeFile()

| TC ID | Test Title | Method |
|-------|-----------|--------|
| TC_UT_01 | Write JSON file and verify creation | `cy.writeFile()` + `cy.readFile()` |
| TC_UT_02 | Read fixture JSON and use data | `cy.readFile('fixture')` |
| TC_UT_03 | Write a plain text file | `cy.writeFile('...txt')` |
| TC_UT_04 | Append to existing file | `{ flag: 'a' }` |
| TC_UT_05 | `cy.fixture()` shorthand loading | `cy.fixture('testData')` |
| TC_UT_06 | Write runtime report summary JSON | Dynamic data write |

### cy.exec() — Shell Commands

| TC ID | Test Title | Command |
|-------|-----------|---------|
| TC_UT_07 | Execute echo shell command | `echo` |
| TC_UT_08 | Get Node.js version | `node --version` |
| TC_UT_09 | Get npm version | `npm --version` |
| TC_UT_10 | List files in a directory | `ls` / `dir` |
| TC_UT_11 | Fail gracefully on non-zero exit | `failOnNonZeroExit: false` |
| TC_UT_12 | Create directory via shell | `mkdir` |

### cy.task() — Node.js Delegation

| TC ID | Test Title | Task |
|-------|-----------|------|
| TC_UT_13 | Log message to Node.js terminal | `cy.task('log', ...)` |
| TC_UT_14 | Read file via `readFileMaybe` task | `cy.task('readFileMaybe', ...)` |
| TC_UT_15 | DB query task demonstration | `cy.task('queryDB', ...)` |

### Configuration — Cypress.env() / Cypress.config()

| TC ID | Test Title | API |
|-------|-----------|-----|
| TC_UT_16 | Read environment variables | `Cypress.env('username')` |
| TC_UT_17 | Set runtime environment variable | `Cypress.env('key', val)` |
| TC_UT_18 | Read Cypress configuration values | `Cypress.config('defaultCommandTimeout')` |
| TC_UT_19 | Override config at runtime | `Cypress.config('viewportWidth', 1920)` |
| TC_UT_20 | Access `Cypress.browser` info | `Cypress.browser.name/version/family` |
| TC_UT_21 | `Cypress.platform` / `Cypress.version` | System info |

### cy.viewport() — Responsive Testing

| TC ID | Test Title | Size |
|-------|-----------|------|
| TC_UT_22 | Desktop 1920×1080 | `cy.viewport(1920, 1080)` |
| TC_UT_23 | Named presets: iPhone X, iPad, MacBook | `cy.viewport('iphone-x')` |
| TC_UT_24 | Portrait vs Landscape orientation | `cy.viewport('iphone-x', 'landscape')` |
| TC_UT_25 | Mobile breakpoint layout check | `cy.viewport(375, 812)` |

### Navigation — cy.reload() / cy.go()

| TC ID | Test Title | Command |
|-------|-----------|---------|
| TC_UT_26 | Reload page, verify session preserved | `cy.reload()` |
| TC_UT_27 | Hard reload (bypass cache) | `cy.reload(true)` |
| TC_UT_28 | Navigate history backward | `cy.go('back')` |
| TC_UT_29 | Navigate history forward | `cy.go('forward')` |
| TC_UT_30 | Numeric history navigation | `cy.go(-1)` / `cy.go(1)` |

### URL & Location

| TC ID | Test Title | Command |
|-------|-----------|---------|
| TC_UT_31 | Assert full URL with include and regex | `cy.url()` |
| TC_UT_32 | Access all URL parts | `cy.location()` |
| TC_UT_33 | Get only pathname | `cy.location('pathname')` |
| TC_UT_34 | Get hostname | `cy.location('host')` |
| TC_UT_35 | Get query string | `cy.location('search')` |
| TC_UT_36 | Assert URL hash fragment | `cy.hash()` |
| TC_UT_37 | Assert browser document title | `cy.title()` |

### Document & Window

| TC ID | Test Title | Command |
|-------|-----------|---------|
| TC_UT_38 | Access charset and readyState | `cy.document()` |
| TC_UT_39 | Access navigator.language | `cy.window().its('navigator.language')` |
| TC_UT_40 | Access innerWidth / innerHeight | `cy.window()` |
| TC_UT_41 | Manipulate localStorage | `win.localStorage` |
| TC_UT_42 | Clear all localStorage | `cy.clearLocalStorage()` |
| TC_UT_43 | Clear by key pattern (regex) | `cy.clearLocalStorage(/pattern/)` |

### Screenshots

| TC ID | Test Title | Option |
|-------|-----------|--------|
| TC_UT_44 | Full-page screenshot | `capture: 'fullPage'` |
| TC_UT_45 | Viewport screenshot | `capture: 'viewport'` |
| TC_UT_46 | Element-specific screenshot | `cy.get('.el').screenshot()` |
| TC_UT_47 | Blackout sensitive elements | `blackout: ['.secret']` |
| TC_UT_48 | Custom padding around element | `padding: [20, 40]` |
| TC_UT_49 | Clip to bounding box | `clip: { x, y, width, height }` |

### Debugging, Conditional Testing & Retry-ability

| TC ID | Test Title | Command / Pattern |
|-------|-----------|------------------|
| TC_UT_50 | Write custom messages | `cy.log('...')` |
| TC_UT_51 | Print element to devtools console | `cy.debug()` |
| TC_UT_52 | Pause execution for manual inspection | `cy.pause()` |
| TC_UT_53 | Check element existence before acting | `$body.find('.el').length > 0` |
| TC_UT_54 | Handle optional popup safely | DOM-safe conditional |
| TC_UT_55 | Browser-type branching | `Cypress.browser.name === 'chrome'` |
| TC_UT_56 | Environment-based branching | `Cypress.env('username')` check |
| TC_UT_57 | `.should()` instead of `cy.wait()` | Anti-pattern avoidance |
| TC_UT_58 | `.should()` callback for complex assertions | Retry-ability pattern |
| TC_UT_59 | `.invoke('text')` retries on text | Retry-ability |
| TC_UT_60 | Prevent test pollution with cleanup | `clearCookies` + `clearLocalStorage` |

### File Upload — cy.selectFile()

| TC ID | Test Title | Action |
|-------|-----------|--------|
| TC_UT_61 | Upload file using `Cypress.Buffer` | `selectFile({ contents: Buffer })` |
| TC_UT_62 | Upload an actual fixture file | `selectFile('cypress/fixtures/users.json')` |
| TC_UT_63 | Upload via drag-and-drop | `selectFile(..., { action: 'drag-drop' })` |

---

## 9. Test Tags Reference

| Tag | Purpose | Run Command |
|-----|---------|-------------|
| `@smoke` | Critical happy path tests | `npm run cy:run:smoke` |
| `@regression` | Full regression suite | `npm run cy:run:regression` |
| `@sanity` | Quick sanity checks | `npm run cy:run:sanity` |
| `@security` | Security-related tests | `cypress run --env grepTags=@security` |
| `@db` | Database integration tests | `cypress run --env grepTags=@db` |
| `@cypress-api` | Core Cypress API tests | `npm run cy:run:cypress-api-tag` |
| `@api` | REST API tests (cy.request) | `npm run cy:run:api-tag` |
| `@utilities` | Cypress utility commands | `npm run cy:run:utilities-tag` |
| `@login` | Login module only | `npm run cy:run:login` |
| `@employee` | PIM/Employee module | `npm run cy:run:employee` |
| `@actions` | UI action tests | `npm run cy:run:actions` |
| `@advanced` | Advanced Cypress features | `npm run cy:run:advanced` |

---

## 10. CLI Execution Commands

```bash
# Open Cypress Test Runner (Interactive Mode)
npm run cy:open

# Run all tests headlessly
npm run cy:run

# Run with specific browser
npm run cy:run:chrome
npm run cy:run:firefox
npm run cy:run:edge

# Run headed (visible browser)
npm run cy:run:headed

# Run specific module
npm run cy:run:login
npm run cy:run:employee
npm run cy:run:actions

# Run new Cypress feature specs
npm run cy:run:cypress-features   # All 3 new spec files
npm run cy:run:core-api           # Cypress core API only
npm run cy:run:api-testing        # API testing only
npm run cy:run:utilities          # Utilities only

# Run by tag
npm run cy:run:smoke
npm run cy:run:regression
npm run cy:run:cypress-api-tag
npm run cy:run:api-tag
npm run cy:run:utilities-tag

# Generate Mochawesome report
npm run report:full

# Generate Excel test scenarios file
npm run generate:excel
```
