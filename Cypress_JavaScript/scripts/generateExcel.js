// ─── generateExcel.js ─────────────────────────────────────────────────────────
// Script to generate the Test Scenarios Excel file using ExcelJS.
// Run: node scripts/generateExcel.js
// Output: docs/TestScenarios.xlsx
// ─────────────────────────────────────────────────────────────────────────────

const ExcelJS = require("exceljs");
const path = require("path");
const fs = require("fs");

const outputPath = path.join(__dirname, "..", "docs", "TestScenarios.xlsx");

// ─── Test Scenario Data ────────────────────────────────────────────────────────
const scenarios = [
  // Login Tests
  { id: "TC_L_01", module: "Login", title: "Display login page correctly", tags: "@smoke", priority: "High", status: "Automated", browser: "All", type: "UI" },
  { id: "TC_L_02", module: "Login", title: "Correct browser tab title", tags: "@sanity", priority: "Medium", status: "Automated", browser: "All", type: "UI" },
  { id: "TC_L_03", module: "Login", title: "Display all form elements", tags: "@sanity", priority: "High", status: "Automated", browser: "All", type: "UI" },
  { id: "TC_L_04", module: "Login", title: "Login with valid credentials", tags: "@smoke", priority: "Critical", status: "Automated", browser: "All", type: "Functional" },
  { id: "TC_L_05", module: "Login", title: "Login using custom cy.login() command", tags: "@smoke", priority: "High", status: "Automated", browser: "All", type: "Functional" },
  { id: "TC_L_06", module: "Login", title: "Login using session caching", tags: "@regression", priority: "Medium", status: "Automated", browser: "All", type: "Performance" },
  { id: "TC_L_07", module: "Login", title: "Error for invalid credentials", tags: "@regression", priority: "Critical", status: "Automated", browser: "All", type: "Negative" },
  { id: "TC_L_08", module: "Login", title: "Validation error for empty fields", tags: "@regression", priority: "High", status: "Automated", browser: "All", type: "Negative" },
  { id: "TC_L_09", module: "Login", title: "Error for empty username only", tags: "@regression", priority: "High", status: "Automated", browser: "All", type: "Negative" },
  { id: "TC_L_10", module: "Login", title: "Error for empty password only", tags: "@regression", priority: "High", status: "Automated", browser: "All", type: "Negative" },
  { id: "TC_L_11", module: "Login", title: "Reject SQL injection attempt", tags: "@security", priority: "Critical", status: "Automated", browser: "All", type: "Security" },
  { id: "TC_L_12", module: "Login", title: "Reject wrong password for valid username", tags: "@regression", priority: "High", status: "Automated", browser: "All", type: "Negative" },
  { id: "TC_L_13", module: "Login", title: "Locate by NAME attribute", tags: "@regression", priority: "Low", status: "Automated", browser: "All", type: "Locator Demo" },
  { id: "TC_L_14", module: "Login", title: "Locate by TYPE attribute", tags: "@regression", priority: "Low", status: "Automated", browser: "All", type: "Locator Demo" },
  { id: "TC_L_15", module: "Login", title: "Locate by CSS class", tags: "@regression", priority: "Low", status: "Automated", browser: "All", type: "Locator Demo" },
  { id: "TC_L_16", module: "Login", title: "Locate by CSS descendant/child selector", tags: "@regression", priority: "Low", status: "Automated", browser: "All", type: "Locator Demo" },
  { id: "TC_L_17", module: "Login", title: "Locate by attribute contains/starts/ends", tags: "@regression", priority: "Low", status: "Automated", browser: "All", type: "Locator Demo" },
  { id: "TC_L_18", module: "Login", title: "Locate by nth-child/nth-of-type", tags: "@regression", priority: "Low", status: "Automated", browser: "All", type: "Locator Demo" },
  { id: "TC_L_19", module: "Login", title: "Locate using cy.contains() text-based", tags: "@regression", priority: "Low", status: "Automated", browser: "All", type: "Locator Demo" },
  { id: "TC_L_20", module: "Login", title: "Locate using :first, :last pseudo-selectors", tags: "@regression", priority: "Low", status: "Automated", browser: "All", type: "Locator Demo" },
  { id: "TC_L_21", module: "Login", title: "Explicit wait with custom timeout", tags: "@regression", priority: "Medium", status: "Automated", browser: "All", type: "Wait Demo" },
  { id: "TC_L_22", module: "Login", title: "Implicit wait via defaultCommandTimeout", tags: "@regression", priority: "Medium", status: "Automated", browser: "All", type: "Wait Demo" },
  { id: "TC_L_23", module: "Login", title: "Wait for network request to complete", tags: "@regression", priority: "Medium", status: "Automated", browser: "All", type: "API Intercept" },
  { id: "TC_L_24", module: "Login", title: "[Prerequisite] Verify login page accessible", tags: "@regression", priority: "High", status: "Automated", browser: "All", type: "Dependency" },
  { id: "TC_L_25", module: "Login", title: "[Depends on TC_L_24] Login and verify session", tags: "@regression", priority: "High", status: "Automated", browser: "All", type: "Dependency" },
  { id: "TC_L_26", module: "Login", title: "[Depends on TC_L_25] Logout and verify redirect", tags: "@regression", priority: "High", status: "Automated", browser: "All", type: "Dependency" },
  { id: "TC_L_27", module: "Login", title: "Navigate to forgot password page", tags: "@regression", priority: "Medium", status: "Automated", browser: "All", type: "Navigation" },
  { id: "TC_L_28", module: "Login", title: "Go back to login from forgot password", tags: "@regression", priority: "Medium", status: "Automated", browser: "All", type: "Navigation" },

  // Dashboard Tests
  { id: "TC_D_01", module: "Dashboard", title: "Load dashboard page successfully", tags: "@smoke", priority: "Critical", status: "Automated", browser: "All", type: "Functional" },
  { id: "TC_D_02", module: "Dashboard", title: "Display all menu items", tags: "@smoke", priority: "High", status: "Automated", browser: "All", type: "UI" },
  { id: "TC_D_03", module: "Dashboard", title: "Correct page title in browser", tags: "@sanity", priority: "Medium", status: "Automated", browser: "All", type: "UI" },
  { id: "TC_D_04", module: "Dashboard", title: "Display user dropdown", tags: "@sanity", priority: "Medium", status: "Automated", browser: "All", type: "UI" },
  { id: "TC_D_05", module: "Dashboard", title: "Navigate to Admin module", tags: "@regression", priority: "High", status: "Automated", browser: "All", type: "Navigation" },
  { id: "TC_D_06", module: "Dashboard", title: "Navigate to PIM module", tags: "@regression", priority: "High", status: "Automated", browser: "All", type: "Navigation" },
  { id: "TC_D_07", module: "Dashboard", title: "Navigate to Leave module", tags: "@regression", priority: "High", status: "Automated", browser: "All", type: "Navigation" },
  { id: "TC_D_08", module: "Dashboard", title: "Navigate to Directory module", tags: "@regression", priority: "High", status: "Automated", browser: "All", type: "Navigation" },
  { id: "TC_D_09", module: "Dashboard", title: "Navigate back to Dashboard from module", tags: "@regression", priority: "Medium", status: "Automated", browser: "All", type: "Navigation" },
  { id: "TC_D_10", module: "Dashboard", title: "Click element using JavaScript", tags: "@regression", priority: "Medium", status: "Automated", browser: "All", type: "JS Executor" },
  { id: "TC_D_11", module: "Dashboard", title: "Get page title using JavaScript", tags: "@regression", priority: "Low", status: "Automated", browser: "All", type: "JS Executor" },
  { id: "TC_D_12", module: "Dashboard", title: "Scroll page using JavaScript", tags: "@regression", priority: "Low", status: "Automated", browser: "All", type: "Scroll" },
  { id: "TC_D_13", module: "Dashboard", title: "Get element attribute using JavaScript", tags: "@regression", priority: "Low", status: "Automated", browser: "All", type: "JS Executor" },
  { id: "TC_D_14", module: "Dashboard", title: "Change element style using JavaScript", tags: "@regression", priority: "Low", status: "Automated", browser: "All", type: "JS Executor" },
  { id: "TC_D_15", module: "Dashboard", title: "jQuery-style operations via Cypress $", tags: "@regression", priority: "Low", status: "Automated", browser: "All", type: "JS Executor" },
  { id: "TC_D_16", module: "Dashboard", title: "Scroll to top of page", tags: "@regression", priority: "Low", status: "Automated", browser: "All", type: "Scroll" },
  { id: "TC_D_17", module: "Dashboard", title: "Scroll to bottom of page", tags: "@regression", priority: "Low", status: "Automated", browser: "All", type: "Scroll" },
  { id: "TC_D_18", module: "Dashboard", title: "Scroll to center of page", tags: "@regression", priority: "Low", status: "Automated", browser: "All", type: "Scroll" },
  { id: "TC_D_19", module: "Dashboard", title: "Scroll to specific element", tags: "@regression", priority: "Low", status: "Automated", browser: "All", type: "Scroll" },
  { id: "TC_D_20", module: "Dashboard", title: "Scroll to specific pixel position", tags: "@regression", priority: "Low", status: "Automated", browser: "All", type: "Scroll" },
  { id: "TC_D_21", module: "Dashboard", title: "Intercept API call and verify response", tags: "@regression", priority: "Medium", status: "Automated", browser: "All", type: "API Intercept" },
  { id: "TC_D_22", module: "Dashboard", title: "Mock API response with stub", tags: "@regression", priority: "Medium", status: "Automated", browser: "All", type: "API Intercept" },
  { id: "TC_D_23", module: "Dashboard", title: "Take full-page screenshot", tags: "@smoke", priority: "Low", status: "Automated", browser: "All", type: "Screenshot" },
  { id: "TC_D_24", module: "Dashboard", title: "Take viewport screenshot", tags: "@smoke", priority: "Low", status: "Automated", browser: "All", type: "Screenshot" },
  { id: "TC_D_25", module: "Dashboard", title: "Take element-specific screenshot", tags: "@regression", priority: "Low", status: "Automated", browser: "All", type: "Screenshot" },
  { id: "TC_D_26", module: "Dashboard", title: "BDD style assertions (expect/should)", tags: "@regression", priority: "Medium", status: "Automated", browser: "All", type: "Assertion" },
  { id: "TC_D_27", module: "Dashboard", title: "TDD style assertions (assert)", tags: "@regression", priority: "Medium", status: "Automated", browser: "All", type: "Assertion" },
  { id: "TC_D_28", module: "Dashboard", title: "Multiple chained assertions", tags: "@regression", priority: "Medium", status: "Automated", browser: "All", type: "Assertion" },
  { id: "TC_D_29", module: "Dashboard", title: "Logout successfully", tags: "@smoke", priority: "Critical", status: "Automated", browser: "All", type: "Functional" },
  { id: "TC_D_30", module: "Dashboard", title: "No dashboard access after logout", tags: "@security", priority: "High", status: "Automated", browser: "All", type: "Security" },

  // Employee Tests
  { id: "TC_E_01", module: "PIM", title: "Display employee list", tags: "@smoke", priority: "Critical", status: "Automated", browser: "All", type: "Functional" },
  { id: "TC_E_02", module: "PIM", title: "Display correct table columns", tags: "@regression", priority: "High", status: "Automated", browser: "All", type: "UI" },
  { id: "TC_E_03", module: "PIM", title: "Display record count", tags: "@regression", priority: "Medium", status: "Automated", browser: "All", type: "UI" },
  { id: "TC_E_04", module: "PIM", title: "Display pagination controls", tags: "@regression", priority: "Medium", status: "Automated", browser: "All", type: "UI" },
  { id: "TC_E_05", module: "PIM", title: "Search employee by name", tags: "@regression", priority: "High", status: "Automated", browser: "All", type: "Search" },
  { id: "TC_E_06", module: "PIM", title: "Show No Records Found for non-existent employee", tags: "@regression", priority: "High", status: "Automated", browser: "All", type: "Negative" },
  { id: "TC_E_07", module: "PIM", title: "Reset search filters", tags: "@regression", priority: "Medium", status: "Automated", browser: "All", type: "Functional" },
  { id: "TC_E_08", module: "PIM", title: "Search by employment status dropdown", tags: "@regression", priority: "Medium", status: "Automated", browser: "All", type: "Dropdown" },
  { id: "TC_E_09", module: "PIM", title: "Filter by Include dropdown", tags: "@regression", priority: "Medium", status: "Automated", browser: "All", type: "Dropdown" },
  { id: "TC_E_10", module: "PIM", title: "Display add employee form", tags: "@smoke", priority: "High", status: "Automated", browser: "All", type: "UI" },
  { id: "TC_E_11", module: "PIM", title: "Add a new employee", tags: "@regression", priority: "Critical", status: "Automated", browser: "All", type: "CRUD" },
  { id: "TC_E_12", module: "PIM", title: "Show validation errors for empty form", tags: "@regression", priority: "High", status: "Automated", browser: "All", type: "Negative" },
  { id: "TC_E_13", module: "PIM", title: "Toggle Create Login Details section", tags: "@regression", priority: "Medium", status: "Automated", browser: "All", type: "UI" },
  { id: "TC_E_14", module: "PIM", title: "Fill personal details with date picker", tags: "@regression", priority: "High", status: "Automated", browser: "All", type: "Date Picker" },
  { id: "TC_E_15", module: "PIM", title: "Navigate to edit employee", tags: "@regression", priority: "High", status: "Automated", browser: "All", type: "Navigation" },
  { id: "TC_E_16", module: "PIM", title: "Open delete confirmation dialog", tags: "@regression", priority: "High", status: "Automated", browser: "All", type: "CRUD" },
  { id: "TC_E_17", module: "PIM", title: "Cancel delete operation", tags: "@regression", priority: "Medium", status: "Automated", browser: "All", type: "CRUD" },
  { id: "TC_E_18", module: "PIM", title: "Select all checkboxes in table", tags: "@regression", priority: "Medium", status: "Automated", browser: "All", type: "Checkbox" },
  { id: "TC_E_19", module: "PIM", title: "Select individual row checkbox", tags: "@regression", priority: "Medium", status: "Automated", browser: "All", type: "Checkbox" },
  { id: "TC_E_20", module: "PIM", title: "Navigate through pagination", tags: "@regression", priority: "Medium", status: "Automated", browser: "All", type: "Pagination" },
  { id: "TC_E_21", module: "PIM", title: "Interact with custom OrangeHRM dropdown", tags: "@regression", priority: "Medium", status: "Automated", browser: "All", type: "Dropdown" },
  { id: "TC_E_22", module: "PIM", title: "Use native select dropdown", tags: "@regression", priority: "Medium", status: "Automated", browser: "All", type: "Dropdown" },
  { id: "TC_E_23", module: "PIM", title: "Date picker interaction", tags: "@regression", priority: "High", status: "Automated", browser: "All", type: "Date Picker" },
  { id: "TC_E_24", module: "PIM", title: "Tab through form fields using keyboard", tags: "@regression", priority: "Medium", status: "Automated", browser: "All", type: "Keyboard" },
  { id: "TC_E_25", module: "PIM", title: "Type and clear field using keyboard shortcuts", tags: "@regression", priority: "Medium", status: "Automated", browser: "All", type: "Keyboard" },
  { id: "TC_E_26", module: "PIM", title: "Press Enter to trigger search", tags: "@regression", priority: "Medium", status: "Automated", browser: "All", type: "Keyboard" },
  { id: "TC_E_27", module: "PIM", title: "Press Escape to close dropdown", tags: "@regression", priority: "Medium", status: "Automated", browser: "All", type: "Keyboard" },

  // Actions Tests
  { id: "TC_A_01", module: "Actions", title: "Display tooltip on hover", tags: "@regression", priority: "Medium", status: "Automated", browser: "All", type: "Hover" },
  { id: "TC_A_02", module: "Actions", title: "Reveal hidden links on hover", tags: "@regression", priority: "Medium", status: "Automated", browser: "All", type: "Hover" },
  { id: "TC_A_03", module: "Actions", title: "Drag and drop via trigger events", tags: "@regression", priority: "High", status: "Automated", browser: "All", type: "Drag & Drop" },
  { id: "TC_A_04", module: "Actions", title: "Drag via mousedown/mousemove/mouseup", tags: "@regression", priority: "High", status: "Automated", browser: "All", type: "Drag & Drop" },
  { id: "TC_A_05", module: "Actions", title: "Select dropdown by visible text", tags: "@regression", priority: "High", status: "Automated", browser: "All", type: "Dropdown" },
  { id: "TC_A_06", module: "Actions", title: "Select dropdown by value", tags: "@regression", priority: "High", status: "Automated", browser: "All", type: "Dropdown" },
  { id: "TC_A_07", module: "Actions", title: "Select dropdown by index", tags: "@regression", priority: "Medium", status: "Automated", browser: "All", type: "Dropdown" },
  { id: "TC_A_08", module: "Actions", title: "Get all dropdown options", tags: "@regression", priority: "Low", status: "Automated", browser: "All", type: "Dropdown" },
  { id: "TC_A_09", module: "Actions", title: "Check a checkbox", tags: "@regression", priority: "High", status: "Automated", browser: "All", type: "Checkbox" },
  { id: "TC_A_10", module: "Actions", title: "Uncheck a checkbox", tags: "@regression", priority: "High", status: "Automated", browser: "All", type: "Checkbox" },
  { id: "TC_A_11", module: "Actions", title: "Check all checkboxes", tags: "@regression", priority: "Medium", status: "Automated", browser: "All", type: "Checkbox" },
  { id: "TC_A_12", module: "Actions", title: "Get checkbox state", tags: "@regression", priority: "Low", status: "Automated", browser: "All", type: "Checkbox" },
  { id: "TC_A_13", module: "Actions", title: "Press Enter key", tags: "@regression", priority: "High", status: "Automated", browser: "All", type: "Keyboard" },
  { id: "TC_A_14", module: "Actions", title: "Press Tab key", tags: "@regression", priority: "High", status: "Automated", browser: "All", type: "Keyboard" },
  { id: "TC_A_15", module: "Actions", title: "Press Escape key", tags: "@regression", priority: "High", status: "Automated", browser: "All", type: "Keyboard" },
  { id: "TC_A_16", module: "Actions", title: "Press Arrow keys", tags: "@regression", priority: "Medium", status: "Automated", browser: "All", type: "Keyboard" },
  { id: "TC_A_17", module: "Actions", title: "Press Backspace key", tags: "@regression", priority: "Medium", status: "Automated", browser: "All", type: "Keyboard" },
  { id: "TC_A_18", module: "Actions", title: "Type special characters", tags: "@regression", priority: "Low", status: "Automated", browser: "All", type: "Keyboard" },
  { id: "TC_A_19", module: "Actions", title: "Scroll to bottom of infinite scroll page", tags: "@regression", priority: "Medium", status: "Automated", browser: "All", type: "Scroll" },
  { id: "TC_A_20", module: "Actions", title: "Scroll to specific element", tags: "@regression", priority: "Medium", status: "Automated", browser: "All", type: "Scroll" },
  { id: "TC_A_21", module: "Actions", title: "Scroll within container element", tags: "@regression", priority: "Medium", status: "Automated", browser: "All", type: "Scroll" },
  { id: "TC_A_22", module: "Actions", title: "Right click (context menu)", tags: "@regression", priority: "Medium", status: "Automated", browser: "All", type: "Mouse Event" },
  { id: "TC_A_23", module: "Actions", title: "Double click", tags: "@regression", priority: "Medium", status: "Automated", browser: "All", type: "Mouse Event" },
  { id: "TC_A_24", module: "Actions", title: "Mouse hover triggers display change", tags: "@regression", priority: "Medium", status: "Automated", browser: "All", type: "Mouse Event" },
  { id: "TC_A_25", module: "Actions", title: "Click with specific mouse button", tags: "@regression", priority: "Medium", status: "Automated", browser: "All", type: "Mouse Event" },
  { id: "TC_A_26", module: "Actions", title: "Type date into date picker field", tags: "@regression", priority: "High", status: "Automated", browser: "All", type: "Date Picker" },
  { id: "TC_A_27", module: "Actions", title: "Use date picker calendar widget", tags: "@regression", priority: "High", status: "Automated", browser: "All", type: "Date Picker" },

  // Advanced Tests
  { id: "TC_ADV_01", module: "Advanced", title: "Handle simple JS alert (click OK)", tags: "@regression", priority: "High", status: "Automated", browser: "All", type: "Alert" },
  { id: "TC_ADV_02", module: "Advanced", title: "Handle JS Confirm - Accept", tags: "@regression", priority: "High", status: "Automated", browser: "All", type: "Alert" },
  { id: "TC_ADV_03", module: "Advanced", title: "Handle JS Confirm - Dismiss", tags: "@regression", priority: "High", status: "Automated", browser: "All", type: "Alert" },
  { id: "TC_ADV_04", module: "Advanced", title: "Handle JS Prompt - Enter text", tags: "@regression", priority: "High", status: "Automated", browser: "All", type: "Alert" },
  { id: "TC_ADV_05", module: "Advanced", title: "Stub alert to capture text", tags: "@regression", priority: "Medium", status: "Automated", browser: "All", type: "Alert" },
  { id: "TC_ADV_06", module: "Advanced", title: "Handle link that opens new window by stubbing", tags: "@regression", priority: "High", status: "Automated", browser: "All", type: "Windows/Tabs" },
  { id: "TC_ADV_07", module: "Advanced", title: "Remove target=_blank to open in same tab", tags: "@regression", priority: "High", status: "Automated", browser: "All", type: "Windows/Tabs" },
  { id: "TC_ADV_08", module: "Advanced", title: "Open new tab via cy.origin()", tags: "@regression", priority: "High", status: "Automated", browser: "All", type: "Windows/Tabs" },
  { id: "TC_ADV_09", module: "Advanced", title: "Verify new window content after navigation", tags: "@regression", priority: "Medium", status: "Automated", browser: "All", type: "Windows/Tabs" },
  { id: "TC_ADV_10", module: "Advanced", title: "Interact with nested iFrame content", tags: "@regression", priority: "High", status: "Automated", browser: "All", type: "iFrame" },
  { id: "TC_ADV_11", module: "Advanced", title: "Get content from within an iFrame", tags: "@regression", priority: "High", status: "Automated", browser: "All", type: "iFrame" },
  { id: "TC_ADV_12", module: "Advanced", title: "Wait for hidden element to appear (dynamic load)", tags: "@regression", priority: "High", status: "Automated", browser: "All", type: "Dynamic Content" },
  { id: "TC_ADV_13", module: "Advanced", title: "Wait for element added to DOM", tags: "@regression", priority: "High", status: "Automated", browser: "All", type: "Dynamic Content" },
  { id: "TC_ADV_14", module: "Advanced", title: "Handle dynamically added elements", tags: "@regression", priority: "Medium", status: "Automated", browser: "All", type: "Dynamic Content" },
  { id: "TC_ADV_15", module: "Advanced", title: "Get computed styles via JS", tags: "@regression", priority: "Low", status: "Automated", browser: "All", type: "JS Executor" },
  { id: "TC_ADV_16", module: "Advanced", title: "Execute JS to modify DOM", tags: "@regression", priority: "Medium", status: "Automated", browser: "All", type: "JS Executor" },
  { id: "TC_ADV_17", module: "Advanced", title: "Execute JS to scroll to element", tags: "@regression", priority: "Low", status: "Automated", browser: "All", type: "JS Executor" },
  { id: "TC_ADV_18", module: "Advanced", title: "Read localStorage values", tags: "@regression", priority: "Medium", status: "Automated", browser: "All", type: "Storage" },
  { id: "TC_ADV_19", module: "Advanced", title: "Read and manipulate sessionStorage", tags: "@regression", priority: "Medium", status: "Automated", browser: "All", type: "Storage" },
  { id: "TC_ADV_20", module: "Advanced", title: "Get all cookies after login", tags: "@regression", priority: "Medium", status: "Automated", browser: "All", type: "Cookies" },
  { id: "TC_ADV_21", module: "Advanced", title: "Set and get a custom cookie", tags: "@regression", priority: "Medium", status: "Automated", browser: "All", type: "Cookies" },
  { id: "TC_ADV_22", module: "Advanced", title: "Clear specific cookie", tags: "@regression", priority: "Medium", status: "Automated", browser: "All", type: "Cookies" },
  { id: "TC_ADV_23", module: "Advanced", title: "Clear all cookies", tags: "@regression", priority: "Medium", status: "Automated", browser: "All", type: "Cookies" },
  { id: "TC_ADV_24", module: "Advanced", title: "Spy on XHR/fetch request", tags: "@regression", priority: "High", status: "Automated", browser: "All", type: "Network" },
  { id: "TC_ADV_25", module: "Advanced", title: "Stub API response with fixture data", tags: "@regression", priority: "High", status: "Automated", browser: "All", type: "Network" },
  { id: "TC_ADV_26", module: "Advanced", title: "Intercept and modify request", tags: "@regression", priority: "High", status: "Automated", browser: "All", type: "Network" },
  { id: "TC_ADV_27", module: "Advanced", title: "Verify request headers", tags: "@regression", priority: "Medium", status: "Automated", browser: "All", type: "Network" },
  { id: "TC_ADV_28", module: "Advanced", title: "Upload file using selectFile", tags: "@regression", priority: "High", status: "Automated", browser: "All", type: "File Upload" },
  { id: "TC_ADV_29", module: "Advanced", title: "Drag and drop file upload", tags: "@regression", priority: "Medium", status: "Automated", browser: "All", type: "File Upload" },
  { id: "TC_ADV_30", module: "Advanced", title: "Log browser name and version", tags: "@regression", priority: "Low", status: "Automated", browser: "All", type: "Cross Browser" },
  { id: "TC_ADV_31", module: "Advanced", title: "Conditional logic based on browser", tags: "@regression", priority: "Low", status: "Automated", browser: "All", type: "Cross Browser" },
  { id: "TC_ADV_32", module: "Advanced", title: "Verify viewport dimensions", tags: "@regression", priority: "Low", status: "Automated", browser: "All", type: "Cross Browser" },
  { id: "TC_ADV_33", module: "Advanced", title: "Test on mobile viewport", tags: "@regression", priority: "Medium", status: "Automated", browser: "All", type: "Cross Browser" },
  { id: "TC_ADV_34", module: "Advanced", title: "Log message via task to terminal", tags: "@regression", priority: "Low", status: "Automated", browser: "All", type: "Database" },
  { id: "TC_ADV_35", module: "Advanced", title: "Execute DB query task (MSSQL)", tags: "@db", priority: "High", status: "Automated", browser: "All", type: "Database" },
  { id: "TC_ADV_36", module: "Advanced", title: "Validate UI data matches DB data", tags: "@db", priority: "High", status: "Automated", browser: "All", type: "Database" },

  // ── Cypress Core API Tests (cypress-core-api.spec.js) ──────────────────────
  // cy.wrap()
  { id: "TC_CF_01", module: "Cypress API", title: "cy.wrap() — Wrap plain JS object and assert properties", tags: "@cypress-api", priority: "High", status: "Automated", browser: "All", type: "cy.wrap()" },
  { id: "TC_CF_02", module: "Cypress API", title: "cy.wrap() — Wrap array and use .its() for length", tags: "@cypress-api", priority: "High", status: "Automated", browser: "All", type: "cy.wrap()" },
  { id: "TC_CF_03", module: "Cypress API", title: "cy.wrap() — Wrap a Promise and resolve its value", tags: "@cypress-api", priority: "High", status: "Automated", browser: "All", type: "cy.wrap()" },
  { id: "TC_CF_04", module: "Cypress API", title: "cy.wrap() — Wrap a DOM element and re-chain commands", tags: "@cypress-api", priority: "Medium", status: "Automated", browser: "All", type: "cy.wrap()" },
  { id: "TC_CF_05", module: "Cypress API", title: "cy.wrap() — Wrap a function return value", tags: "@cypress-api", priority: "Medium", status: "Automated", browser: "All", type: "cy.wrap()" },
  // cy.each()
  { id: "TC_CF_06", module: "Cypress API", title: "cy.each() — Iterate DOM elements and assert each", tags: "@cypress-api", priority: "High", status: "Automated", browser: "All", type: "cy.each()" },
  { id: "TC_CF_07", module: "Cypress API", title: "cy.each() — Iterate array of values via cy.wrap()", tags: "@cypress-api", priority: "High", status: "Automated", browser: "All", type: "cy.each()" },
  { id: "TC_CF_08", module: "Cypress API", title: "cy.each() — Collect element text into an array", tags: "@cypress-api", priority: "Medium", status: "Automated", browser: "All", type: "cy.each()" },
  { id: "TC_CF_09", module: "Cypress API", title: "cy.each() — Stop iteration early with return false", tags: "@cypress-api", priority: "Medium", status: "Automated", browser: "All", type: "cy.each()" },
  // cy.within()
  { id: "TC_CF_10", module: "Cypress API", title: "cy.within() — Scope queries to a form container", tags: "@cypress-api", priority: "High", status: "Automated", browser: "All", type: "cy.within()" },
  { id: "TC_CF_11", module: "Cypress API", title: "cy.within() — Interact with elements within table row", tags: "@cypress-api", priority: "High", status: "Automated", browser: "All", type: "cy.within()" },
  { id: "TC_CF_12", module: "Cypress API", title: "cy.within() — Avoid selector collisions across forms", tags: "@cypress-api", priority: "Medium", status: "Automated", browser: "All", type: "cy.within()" },
  // cy.its()
  { id: "TC_CF_13", module: "Cypress API", title: "cy.its() — Get collection length", tags: "@cypress-api", priority: "High", status: "Automated", browser: "All", type: "cy.its()" },
  { id: "TC_CF_14", module: "Cypress API", title: "cy.its() — Access nested object properties with dot notation", tags: "@cypress-api", priority: "High", status: "Automated", browser: "All", type: "cy.its()" },
  { id: "TC_CF_15", module: "Cypress API", title: "cy.its() — Access fixture nested fields", tags: "@cypress-api", priority: "Medium", status: "Automated", browser: "All", type: "cy.its()" },
  { id: "TC_CF_16", module: "Cypress API", title: "cy.its() — Access element tagName via index", tags: "@cypress-api", priority: "Low", status: "Automated", browser: "All", type: "cy.its()" },
  { id: "TC_CF_17", module: "Cypress API", title: "cy.its() — Access response body from cy.request()", tags: "@cypress-api", priority: "High", status: "Automated", browser: "All", type: "cy.its()" },
  // cy.invoke()
  { id: "TC_CF_18", module: "Cypress API", title: "cy.invoke() — Get text content with invoke('text')", tags: "@cypress-api", priority: "High", status: "Automated", browser: "All", type: "cy.invoke()" },
  { id: "TC_CF_19", module: "Cypress API", title: "cy.invoke() — Get attribute with invoke('attr')", tags: "@cypress-api", priority: "High", status: "Automated", browser: "All", type: "cy.invoke()" },
  { id: "TC_CF_20", module: "Cypress API", title: "cy.invoke() — Get CSS property with invoke('css')", tags: "@cypress-api", priority: "Medium", status: "Automated", browser: "All", type: "cy.invoke()" },
  { id: "TC_CF_21", module: "Cypress API", title: "cy.invoke() — Remove attribute with invoke('removeAttr')", tags: "@cypress-api", priority: "High", status: "Automated", browser: "All", type: "cy.invoke()" },
  { id: "TC_CF_22", module: "Cypress API", title: "cy.invoke() — Set value with invoke('val')", tags: "@cypress-api", priority: "Medium", status: "Automated", browser: "All", type: "cy.invoke()" },
  { id: "TC_CF_23", module: "Cypress API", title: "cy.invoke() — Toggle class with addClass/removeClass", tags: "@cypress-api", priority: "Low", status: "Automated", browser: "All", type: "cy.invoke()" },
  { id: "TC_CF_24", module: "Cypress API", title: "cy.invoke() — Call hide/show jQuery functions", tags: "@cypress-api", priority: "Low", status: "Automated", browser: "All", type: "cy.invoke()" },
  // Element Traversal
  { id: "TC_CF_25", module: "Cypress API", title: "cy.find() — Find descendants within an element", tags: "@cypress-api", priority: "High", status: "Automated", browser: "All", type: "Traversal" },
  { id: "TC_CF_26", module: "Cypress API", title: "cy.children() — Get direct children", tags: "@cypress-api", priority: "High", status: "Automated", browser: "All", type: "Traversal" },
  { id: "TC_CF_27", module: "Cypress API", title: "cy.parent() — Navigate to parent element", tags: "@cypress-api", priority: "High", status: "Automated", browser: "All", type: "Traversal" },
  { id: "TC_CF_28", module: "Cypress API", title: "cy.closest() — Find nearest matching ancestor", tags: "@cypress-api", priority: "High", status: "Automated", browser: "All", type: "Traversal" },
  { id: "TC_CF_29", module: "Cypress API", title: "cy.siblings() — Get all sibling elements", tags: "@cypress-api", priority: "Medium", status: "Automated", browser: "All", type: "Traversal" },
  { id: "TC_CF_30", module: "Cypress API", title: "cy.next() / cy.prev() — Adjacent siblings", tags: "@cypress-api", priority: "Medium", status: "Automated", browser: "All", type: "Traversal" },
  { id: "TC_CF_31", module: "Cypress API", title: "cy.filter() — Filter elements by selector", tags: "@cypress-api", priority: "High", status: "Automated", browser: "All", type: "Traversal" },
  { id: "TC_CF_32", module: "Cypress API", title: "cy.not() — Exclude elements by selector", tags: "@cypress-api", priority: "High", status: "Automated", browser: "All", type: "Traversal" },
  { id: "TC_CF_33", module: "Cypress API", title: "cy.eq() — Get element at specific index", tags: "@cypress-api", priority: "High", status: "Automated", browser: "All", type: "Traversal" },
  { id: "TC_CF_34", module: "Cypress API", title: "cy.first() / cy.last() — First and last elements", tags: "@cypress-api", priority: "High", status: "Automated", browser: "All", type: "Traversal" },
  { id: "TC_CF_35", module: "Cypress API", title: "cy.slice() — Get subset of elements", tags: "@cypress-api", priority: "Medium", status: "Automated", browser: "All", type: "Traversal" },
  // cy.contains()
  { id: "TC_CF_36", module: "Cypress API", title: "cy.contains() — Find by exact text", tags: "@cypress-api", priority: "High", status: "Automated", browser: "All", type: "cy.contains()" },
  { id: "TC_CF_37", module: "Cypress API", title: "cy.contains() — Scoped with element selector", tags: "@cypress-api", priority: "High", status: "Automated", browser: "All", type: "cy.contains()" },
  { id: "TC_CF_38", module: "Cypress API", title: "cy.contains() — Partial text match", tags: "@cypress-api", priority: "High", status: "Automated", browser: "All", type: "cy.contains()" },
  { id: "TC_CF_39", module: "Cypress API", title: "cy.contains() — Regex text match", tags: "@cypress-api", priority: "Medium", status: "Automated", browser: "All", type: "cy.contains()" },
  { id: "TC_CF_40", module: "Cypress API", title: "cy.contains() — Scoped inside a parent", tags: "@cypress-api", priority: "Medium", status: "Automated", browser: "All", type: "cy.contains()" },
  { id: "TC_CF_41", module: "Cypress API", title: "cy.contains() — Returns element for further chaining", tags: "@cypress-api", priority: "Low", status: "Automated", browser: "All", type: "cy.contains()" },
  // Aliases
  { id: "TC_CF_42", module: "Cypress API", title: "cy.as() — Create element alias and use @alias", tags: "@cypress-api", priority: "High", status: "Automated", browser: "All", type: "Aliases" },
  { id: "TC_CF_43", module: "Cypress API", title: "cy.as() — Alias a fixture for reuse", tags: "@cypress-api", priority: "High", status: "Automated", browser: "All", type: "Aliases" },
  { id: "TC_CF_44", module: "Cypress API", title: "cy.as() — Alias an intercept and wait for it", tags: "@cypress-api", priority: "High", status: "Automated", browser: "All", type: "Aliases" },
  { id: "TC_CF_45", module: "Cypress API", title: "cy.as() — Alias an API request and access properties", tags: "@cypress-api", priority: "High", status: "Automated", browser: "All", type: "Aliases" },
  { id: "TC_CF_46", module: "Cypress API", title: "cy.as() — Fixture alias pattern across tests", tags: "@cypress-api", priority: "Medium", status: "Automated", browser: "All", type: "Aliases" },
  // cy.stub()
  { id: "TC_CF_47", module: "Cypress API", title: "cy.stub() — Stub window.alert and verify call", tags: "@cypress-api", priority: "High", status: "Automated", browser: "All", type: "cy.stub()" },
  { id: "TC_CF_48", module: "Cypress API", title: "cy.stub() — Stub window.confirm to return true", tags: "@cypress-api", priority: "High", status: "Automated", browser: "All", type: "cy.stub()" },
  { id: "TC_CF_49", module: "Cypress API", title: "cy.stub() — Stub window.confirm to return false", tags: "@cypress-api", priority: "High", status: "Automated", browser: "All", type: "cy.stub()" },
  { id: "TC_CF_50", module: "Cypress API", title: "cy.stub() — Stub window.prompt to return custom value", tags: "@cypress-api", priority: "High", status: "Automated", browser: "All", type: "cy.stub()" },
  { id: "TC_CF_51", module: "Cypress API", title: "cy.stub() — Stub window.open to capture new windows", tags: "@cypress-api", priority: "High", status: "Automated", browser: "All", type: "cy.stub()" },
  { id: "TC_CF_52", module: "Cypress API", title: "cy.stub() — Stub method on custom object", tags: "@cypress-api", priority: "Medium", status: "Automated", browser: "All", type: "cy.stub()" },
  // cy.spy()
  { id: "TC_CF_53", module: "Cypress API", title: "cy.spy() — Spy on window.console.log", tags: "@cypress-api", priority: "Medium", status: "Automated", browser: "All", type: "cy.spy()" },
  { id: "TC_CF_54", module: "Cypress API", title: "cy.spy() — Spy on window.fetch", tags: "@cypress-api", priority: "Medium", status: "Automated", browser: "All", type: "cy.spy()" },
  { id: "TC_CF_55", module: "Cypress API", title: "cy.spy() — Assert called with specific arguments", tags: "@cypress-api", priority: "High", status: "Automated", browser: "All", type: "cy.spy()" },
  // cy.clock() / cy.tick()
  { id: "TC_CF_56", module: "Cypress API", title: "cy.clock() — Freeze clock and control setTimeout", tags: "@cypress-api", priority: "High", status: "Automated", browser: "All", type: "cy.clock()" },
  { id: "TC_CF_57", module: "Cypress API", title: "cy.clock() — Control Date.now() with fake time", tags: "@cypress-api", priority: "High", status: "Automated", browser: "All", type: "cy.clock()" },
  { id: "TC_CF_58", module: "Cypress API", title: "cy.clock() — Selective timer override", tags: "@cypress-api", priority: "Medium", status: "Automated", browser: "All", type: "cy.clock()" },
  // cy.trigger()
  { id: "TC_CF_59", module: "Cypress API", title: "cy.trigger() — Trigger mouseover for tooltip", tags: "@cypress-api", priority: "High", status: "Automated", browser: "All", type: "cy.trigger()" },
  { id: "TC_CF_60", module: "Cypress API", title: "cy.trigger() — Trigger mouseenter/mouseleave lifecycle", tags: "@cypress-api", priority: "High", status: "Automated", browser: "All", type: "cy.trigger()" },
  { id: "TC_CF_61", module: "Cypress API", title: "cy.trigger() — Trigger keydown with specific key code", tags: "@cypress-api", priority: "High", status: "Automated", browser: "All", type: "cy.trigger()" },
  { id: "TC_CF_62", module: "Cypress API", title: "cy.trigger() — Trigger change on select element", tags: "@cypress-api", priority: "Medium", status: "Automated", browser: "All", type: "cy.trigger()" },
  { id: "TC_CF_63", module: "Cypress API", title: "cy.trigger() — Trigger input event for reactive frameworks", tags: "@cypress-api", priority: "High", status: "Automated", browser: "All", type: "cy.trigger()" },
  { id: "TC_CF_64", module: "Cypress API", title: "cy.trigger() — Trigger drag events sequence", tags: "@cypress-api", priority: "High", status: "Automated", browser: "All", type: "cy.trigger()" },
  // Focus
  { id: "TC_CF_65", module: "Cypress API", title: "cy.focused() — Get currently focused element", tags: "@cypress-api", priority: "High", status: "Automated", browser: "All", type: "Focus" },
  { id: "TC_CF_66", module: "Cypress API", title: "cy.focused() — Tab key moves focus to next field", tags: "@cypress-api", priority: "High", status: "Automated", browser: "All", type: "Focus" },
  { id: "TC_CF_67", module: "Cypress API", title: "cy.blur() — Remove focus from element", tags: "@cypress-api", priority: "Medium", status: "Automated", browser: "All", type: "Focus" },
  { id: "TC_CF_68", module: "Cypress API", title: "cy.clear() — Clear input value", tags: "@cypress-api", priority: "High", status: "Automated", browser: "All", type: "Focus" },
  { id: "TC_CF_69", module: "Cypress API", title: "cy.focused() — Tab order follows DOM order", tags: "@cypress-api", priority: "Medium", status: "Automated", browser: "All", type: "Focus" },
  // cy.submit()
  { id: "TC_CF_70", module: "Cypress API", title: "cy.submit() — Submit form using cy.submit()", tags: "@cypress-api", priority: "High", status: "Automated", browser: "All", type: "cy.submit()" },
  { id: "TC_CF_71", module: "Cypress API", title: "cy.submit() — Submitting invalid form shows validation", tags: "@cypress-api", priority: "High", status: "Automated", browser: "All", type: "cy.submit()" },
  // cy.then() / cy.spread()
  { id: "TC_CF_72", module: "Cypress API", title: "cy.then() — Access yielded subject for custom logic", tags: "@cypress-api", priority: "High", status: "Automated", browser: "All", type: "cy.then()" },
  { id: "TC_CF_73", module: "Cypress API", title: "cy.then() — Read → Process → Assert chain", tags: "@cypress-api", priority: "High", status: "Automated", browser: "All", type: "cy.then()" },
  { id: "TC_CF_74", module: "Cypress API", title: "cy.spread() — Spread elements into callback arguments", tags: "@cypress-api", priority: "Medium", status: "Automated", browser: "All", type: "cy.then()" },
  { id: "TC_CF_75", module: "Cypress API", title: "cy.then() — Return cy.wrap() to continue chain", tags: "@cypress-api", priority: "Medium", status: "Automated", browser: "All", type: "cy.then()" },
  // Custom Assertions
  { id: "TC_CF_76", module: "Cypress API", title: "Custom Assertions — Chai BDD expect() / TDD assert", tags: "@cypress-api", priority: "High", status: "Automated", browser: "All", type: "Assertions" },
  { id: "TC_CF_77", module: "Cypress API", title: "Custom Assertions — Chai-jQuery DOM matchers", tags: "@cypress-api", priority: "High", status: "Automated", browser: "All", type: "Assertions" },
  { id: "TC_CF_78", module: "Cypress API", title: "Custom Assertions — Retry-ability with .should() callback", tags: "@cypress-api", priority: "Critical", status: "Automated", browser: "All", type: "Assertions" },
  { id: "TC_CF_79", module: "Cypress API", title: "Custom Assertions — Negative assertions (not.x)", tags: "@cypress-api", priority: "High", status: "Automated", browser: "All", type: "Assertions" },
  { id: "TC_CF_80", module: "Cypress API", title: "Custom Assertions — Multiple chained .and() assertions", tags: "@cypress-api", priority: "High", status: "Automated", browser: "All", type: "Assertions" },

  // ── API Testing Tests (api-testing.spec.js) ────────────────────────────────
  // GET
  { id: "TC_API_01", module: "API Testing", title: "GET single resource and assert response", tags: "@api", priority: "Critical", status: "Automated", browser: "All", type: "GET" },
  { id: "TC_API_02", module: "API Testing", title: "GET list of resources and validate array", tags: "@api", priority: "Critical", status: "Automated", browser: "All", type: "GET" },
  { id: "TC_API_03", module: "API Testing", title: "GET with query parameters (filter by userId)", tags: "@api", priority: "High", status: "Automated", browser: "All", type: "GET" },
  { id: "TC_API_04", module: "API Testing", title: "Use .its() to chain on response properties", tags: "@api", priority: "High", status: "Automated", browser: "All", type: "GET" },
  { id: "TC_API_05", module: "API Testing", title: "GET nested resource (users/1/posts)", tags: "@api", priority: "High", status: "Automated", browser: "All", type: "GET" },
  { id: "TC_API_06", module: "API Testing", title: "Measure API response time (performance)", tags: "@api", priority: "Medium", status: "Automated", browser: "All", type: "Performance" },
  // POST/PUT/PATCH/DELETE
  { id: "TC_API_07", module: "API Testing", title: "POST — Create a new resource", tags: "@api", priority: "Critical", status: "Automated", browser: "All", type: "POST" },
  { id: "TC_API_08", module: "API Testing", title: "PUT — Full update of a resource", tags: "@api", priority: "Critical", status: "Automated", browser: "All", type: "PUT" },
  { id: "TC_API_09", module: "API Testing", title: "PATCH — Partial update of a resource", tags: "@api", priority: "High", status: "Automated", browser: "All", type: "PATCH" },
  { id: "TC_API_10", module: "API Testing", title: "DELETE — Remove a resource", tags: "@api", priority: "High", status: "Automated", browser: "All", type: "DELETE" },
  { id: "TC_API_11", module: "API Testing", title: "POST to reqres.in — Realistic API", tags: "@api", priority: "High", status: "Automated", browser: "All", type: "POST" },
  { id: "TC_API_12", module: "API Testing", title: "PUT to reqres.in — Full update", tags: "@api", priority: "High", status: "Automated", browser: "All", type: "PUT" },
  { id: "TC_API_13", module: "API Testing", title: "DELETE via reqres.in — 204 No Content", tags: "@api", priority: "High", status: "Automated", browser: "All", type: "DELETE" },
  // Auth
  { id: "TC_API_14", module: "API Testing", title: "POST login and capture auth token", tags: "@api", priority: "Critical", status: "Automated", browser: "All", type: "Auth" },
  { id: "TC_API_15", module: "API Testing", title: "Use Bearer token in subsequent request", tags: "@api", priority: "Critical", status: "Automated", browser: "All", type: "Auth" },
  { id: "TC_API_16", module: "API Testing", title: "Handle failed login with invalid credentials", tags: "@api", priority: "High", status: "Automated", browser: "All", type: "Auth" },
  { id: "TC_API_17", module: "API Testing", title: "Request with Basic Auth header", tags: "@api", priority: "Medium", status: "Automated", browser: "All", type: "Auth" },
  // Error handling
  { id: "TC_API_18", module: "API Testing", title: "Handle 404 Not Found gracefully", tags: "@api", priority: "High", status: "Automated", browser: "All", type: "Error Handling" },
  { id: "TC_API_19", module: "API Testing", title: "Validate response schema (required fields)", tags: "@api", priority: "High", status: "Automated", browser: "All", type: "Schema" },
  { id: "TC_API_20", module: "API Testing", title: "Assert response content-type header", tags: "@api", priority: "High", status: "Automated", browser: "All", type: "Headers" },
  { id: "TC_API_21", module: "API Testing", title: "Assert specific response header values", tags: "@api", priority: "Medium", status: "Automated", browser: "All", type: "Headers" },
  { id: "TC_API_22", module: "API Testing", title: "Sequential API calls — create then retrieve", tags: "@api", priority: "High", status: "Automated", browser: "All", type: "Chain" },
  // cy.intercept()
  { id: "TC_API_23", module: "API Testing", title: "cy.intercept() — Spy on real GET request", tags: "@api", priority: "High", status: "Automated", browser: "All", type: "cy.intercept()" },
  { id: "TC_API_24", module: "API Testing", title: "cy.intercept() — Stub GET with static body", tags: "@api", priority: "High", status: "Automated", browser: "All", type: "cy.intercept()" },
  { id: "TC_API_25", module: "API Testing", title: "cy.intercept() — Stub with a fixture file", tags: "@api", priority: "High", status: "Automated", browser: "All", type: "cy.intercept()" },
  { id: "TC_API_26", module: "API Testing", title: "cy.intercept() — Modify request before server", tags: "@api", priority: "High", status: "Automated", browser: "All", type: "cy.intercept()" },
  { id: "TC_API_27", module: "API Testing", title: "cy.intercept() — Simulate network error", tags: "@api", priority: "High", status: "Automated", browser: "All", type: "cy.intercept()" },
  { id: "TC_API_28", module: "API Testing", title: "cy.intercept() — Throttle / simulate slow network", tags: "@api", priority: "Medium", status: "Automated", browser: "All", type: "cy.intercept()" },
  { id: "TC_API_29", module: "API Testing", title: "cy.intercept() — Count API calls during page load", tags: "@api", priority: "Medium", status: "Automated", browser: "All", type: "cy.intercept()" },
  { id: "TC_API_30", module: "API Testing", title: "cy.intercept() — Wait for multiple intercepts in order", tags: "@api", priority: "High", status: "Automated", browser: "All", type: "cy.intercept()" },
  // API + UI Hybrid
  { id: "TC_API_31", module: "API Testing", title: "API + UI Hybrid — Verify API data in UI display", tags: "@api", priority: "High", status: "Automated", browser: "All", type: "Hybrid" },
  { id: "TC_API_32", module: "API Testing", title: "API + UI Hybrid — Programmatic login via cy.request()", tags: "@api", priority: "High", status: "Automated", browser: "All", type: "Hybrid" },
  { id: "TC_API_33", module: "API Testing", title: "API + UI Hybrid — Assert paginated response structure", tags: "@api", priority: "High", status: "Automated", browser: "All", type: "Hybrid" },
  { id: "TC_API_34", module: "API Testing", title: "API + UI Hybrid — Validate all items in list response", tags: "@api", priority: "High", status: "Automated", browser: "All", type: "Hybrid" },
  // OrangeHRM Internal
  { id: "TC_API_35", module: "API Testing", title: "OrangeHRM — GET employee list via internal API", tags: "@api", priority: "High", status: "Automated", browser: "All", type: "OrangeHRM API" },
  { id: "TC_API_36", module: "API Testing", title: "OrangeHRM — GET dashboard shortcuts API", tags: "@api", priority: "Medium", status: "Automated", browser: "All", type: "OrangeHRM API" },
  // Chaining
  { id: "TC_API_37", module: "API Testing", title: "Request Chain — Create → Update → Delete (CRUD flow)", tags: "@api", priority: "Critical", status: "Automated", browser: "All", type: "Chain" },
  { id: "TC_API_38", module: "API Testing", title: "Request Chain — Parallel data fetching via aliases", tags: "@api", priority: "High", status: "Automated", browser: "All", type: "Chain" },
  { id: "TC_API_39", module: "API Testing", title: "Request Chain — Filter API response with JS array methods", tags: "@api", priority: "High", status: "Automated", browser: "All", type: "Chain" },
  { id: "TC_API_40", module: "API Testing", title: "Request Chain — Assert response body matches exactly", tags: "@api", priority: "High", status: "Automated", browser: "All", type: "Chain" },

  // ── Cypress Utilities Tests (cypress-utilities.spec.js) ───────────────────
  // File I/O
  { id: "TC_UT_01", module: "Utilities", title: "cy.writeFile() — Write JSON file and verify creation", tags: "@utilities", priority: "High", status: "Automated", browser: "All", type: "File I/O" },
  { id: "TC_UT_02", module: "Utilities", title: "cy.readFile() — Read fixture JSON and use data", tags: "@utilities", priority: "High", status: "Automated", browser: "All", type: "File I/O" },
  { id: "TC_UT_03", module: "Utilities", title: "cy.writeFile() — Write a text file", tags: "@utilities", priority: "Medium", status: "Automated", browser: "All", type: "File I/O" },
  { id: "TC_UT_04", module: "Utilities", title: "cy.writeFile() — Append to existing file", tags: "@utilities", priority: "Medium", status: "Automated", browser: "All", type: "File I/O" },
  { id: "TC_UT_05", module: "Utilities", title: "cy.fixture() — Shorthand fixture loading", tags: "@utilities", priority: "High", status: "Automated", browser: "All", type: "File I/O" },
  { id: "TC_UT_06", module: "Utilities", title: "cy.writeFile() — Write runtime report summary JSON", tags: "@utilities", priority: "Medium", status: "Automated", browser: "All", type: "File I/O" },
  // cy.exec()
  { id: "TC_UT_07", module: "Utilities", title: "cy.exec() — Execute echo shell command", tags: "@utilities", priority: "High", status: "Automated", browser: "All", type: "cy.exec()" },
  { id: "TC_UT_08", module: "Utilities", title: "cy.exec() — Get Node.js version", tags: "@utilities", priority: "Medium", status: "Automated", browser: "All", type: "cy.exec()" },
  { id: "TC_UT_09", module: "Utilities", title: "cy.exec() — Get npm version", tags: "@utilities", priority: "Medium", status: "Automated", browser: "All", type: "cy.exec()" },
  { id: "TC_UT_10", module: "Utilities", title: "cy.exec() — List files in a directory", tags: "@utilities", priority: "Low", status: "Automated", browser: "All", type: "cy.exec()" },
  { id: "TC_UT_11", module: "Utilities", title: "cy.exec() — Fail gracefully on non-zero exit code", tags: "@utilities", priority: "Medium", status: "Automated", browser: "All", type: "cy.exec()" },
  { id: "TC_UT_12", module: "Utilities", title: "cy.exec() — Create directory via shell", tags: "@utilities", priority: "Low", status: "Automated", browser: "All", type: "cy.exec()" },
  // cy.task()
  { id: "TC_UT_13", module: "Utilities", title: "cy.task() — Log message to Node.js terminal", tags: "@utilities", priority: "High", status: "Automated", browser: "All", type: "cy.task()" },
  { id: "TC_UT_14", module: "Utilities", title: "cy.task() — Read file via readFileMaybe task", tags: "@utilities", priority: "High", status: "Automated", browser: "All", type: "cy.task()" },
  { id: "TC_UT_15", module: "Utilities", title: "cy.task() — DB query task demonstration", tags: "@utilities", priority: "High", status: "Automated", browser: "All", type: "cy.task()" },
  // Env / Config
  { id: "TC_UT_16", module: "Utilities", title: "Cypress.env() — Read environment variables", tags: "@utilities", priority: "High", status: "Automated", browser: "All", type: "Config" },
  { id: "TC_UT_17", module: "Utilities", title: "Cypress.env() — Set runtime environment variable", tags: "@utilities", priority: "Medium", status: "Automated", browser: "All", type: "Config" },
  { id: "TC_UT_18", module: "Utilities", title: "Cypress.config() — Read Cypress configuration values", tags: "@utilities", priority: "High", status: "Automated", browser: "All", type: "Config" },
  { id: "TC_UT_19", module: "Utilities", title: "Cypress.config() — Override config at runtime", tags: "@utilities", priority: "Medium", status: "Automated", browser: "All", type: "Config" },
  { id: "TC_UT_20", module: "Utilities", title: "Cypress.browser — Access browser information", tags: "@utilities", priority: "Medium", status: "Automated", browser: "All", type: "Config" },
  { id: "TC_UT_21", module: "Utilities", title: "Cypress.platform / Cypress.version — System info", tags: "@utilities", priority: "Low", status: "Automated", browser: "All", type: "Config" },
  // cy.viewport()
  { id: "TC_UT_22", module: "Utilities", title: "cy.viewport() — Desktop 1920x1080 responsive test", tags: "@utilities", priority: "High", status: "Automated", browser: "All", type: "Viewport" },
  { id: "TC_UT_23", module: "Utilities", title: "cy.viewport() — Named device presets (iPhone, iPad, MacBook)", tags: "@utilities", priority: "High", status: "Automated", browser: "All", type: "Viewport" },
  { id: "TC_UT_24", module: "Utilities", title: "cy.viewport() — Landscape vs Portrait orientation", tags: "@utilities", priority: "Medium", status: "Automated", browser: "All", type: "Viewport" },
  { id: "TC_UT_25", module: "Utilities", title: "cy.viewport() — Mobile breakpoint layout check", tags: "@utilities", priority: "High", status: "Automated", browser: "All", type: "Viewport" },
  // Navigation
  { id: "TC_UT_26", module: "Utilities", title: "cy.reload() — Reload page, verify session preserved", tags: "@utilities", priority: "High", status: "Automated", browser: "All", type: "Navigation" },
  { id: "TC_UT_27", module: "Utilities", title: "cy.reload(true) — Hard reload (bypass cache)", tags: "@utilities", priority: "Medium", status: "Automated", browser: "All", type: "Navigation" },
  { id: "TC_UT_28", module: "Utilities", title: "cy.go('back') — Navigate browser history backward", tags: "@utilities", priority: "High", status: "Automated", browser: "All", type: "Navigation" },
  { id: "TC_UT_29", module: "Utilities", title: "cy.go('forward') — Navigate browser history forward", tags: "@utilities", priority: "High", status: "Automated", browser: "All", type: "Navigation" },
  { id: "TC_UT_30", module: "Utilities", title: "cy.go(-1) / cy.go(1) — Numeric history navigation", tags: "@utilities", priority: "Medium", status: "Automated", browser: "All", type: "Navigation" },
  // URL / Location
  { id: "TC_UT_31", module: "Utilities", title: "cy.url() — Assert full URL with include and regex", tags: "@utilities", priority: "High", status: "Automated", browser: "All", type: "URL / Location" },
  { id: "TC_UT_32", module: "Utilities", title: "cy.location() — Access all URL parts (href, protocol, host)", tags: "@utilities", priority: "High", status: "Automated", browser: "All", type: "URL / Location" },
  { id: "TC_UT_33", module: "Utilities", title: "cy.location('pathname') — Get only the path", tags: "@utilities", priority: "High", status: "Automated", browser: "All", type: "URL / Location" },
  { id: "TC_UT_34", module: "Utilities", title: "cy.location('host') — Get hostname", tags: "@utilities", priority: "Medium", status: "Automated", browser: "All", type: "URL / Location" },
  { id: "TC_UT_35", module: "Utilities", title: "cy.location('search') — Get query string", tags: "@utilities", priority: "Low", status: "Automated", browser: "All", type: "URL / Location" },
  { id: "TC_UT_36", module: "Utilities", title: "cy.hash() — Get and assert URL hash fragment", tags: "@utilities", priority: "Medium", status: "Automated", browser: "All", type: "URL / Location" },
  { id: "TC_UT_37", module: "Utilities", title: "cy.title() — Assert browser document title", tags: "@utilities", priority: "High", status: "Automated", browser: "All", type: "URL / Location" },
  // document / window
  { id: "TC_UT_38", module: "Utilities", title: "cy.document() — Access document charset and readyState", tags: "@utilities", priority: "High", status: "Automated", browser: "All", type: "DOM / Window" },
  { id: "TC_UT_39", module: "Utilities", title: "cy.window() — Access navigator.language via window", tags: "@utilities", priority: "High", status: "Automated", browser: "All", type: "DOM / Window" },
  { id: "TC_UT_40", module: "Utilities", title: "cy.window() — Access innerWidth and innerHeight", tags: "@utilities", priority: "Medium", status: "Automated", browser: "All", type: "DOM / Window" },
  { id: "TC_UT_41", module: "Utilities", title: "cy.window() — Manipulate localStorage", tags: "@utilities", priority: "High", status: "Automated", browser: "All", type: "DOM / Window" },
  { id: "TC_UT_42", module: "Utilities", title: "cy.clearLocalStorage() — Clear all localStorage", tags: "@utilities", priority: "High", status: "Automated", browser: "All", type: "DOM / Window" },
  { id: "TC_UT_43", module: "Utilities", title: "cy.clearLocalStorage() — Clear by key pattern (regex)", tags: "@utilities", priority: "Medium", status: "Automated", browser: "All", type: "DOM / Window" },
  // Screenshots
  { id: "TC_UT_44", module: "Utilities", title: "cy.screenshot() — Full-page screenshot", tags: "@utilities", priority: "High", status: "Automated", browser: "All", type: "Screenshots" },
  { id: "TC_UT_45", module: "Utilities", title: "cy.screenshot() — Viewport screenshot", tags: "@utilities", priority: "High", status: "Automated", browser: "All", type: "Screenshots" },
  { id: "TC_UT_46", module: "Utilities", title: "cy.screenshot() — Element-specific screenshot", tags: "@utilities", priority: "Medium", status: "Automated", browser: "All", type: "Screenshots" },
  { id: "TC_UT_47", module: "Utilities", title: "cy.screenshot() — Blackout sensitive elements", tags: "@utilities", priority: "Medium", status: "Automated", browser: "All", type: "Screenshots" },
  { id: "TC_UT_48", module: "Utilities", title: "cy.screenshot() — Custom padding around element", tags: "@utilities", priority: "Low", status: "Automated", browser: "All", type: "Screenshots" },
  { id: "TC_UT_49", module: "Utilities", title: "cy.screenshot() — Clip to bounding box", tags: "@utilities", priority: "Low", status: "Automated", browser: "All", type: "Screenshots" },
  // Debugging
  { id: "TC_UT_50", module: "Utilities", title: "cy.log() — Write custom messages to Cypress log", tags: "@utilities", priority: "Medium", status: "Automated", browser: "All", type: "Debugging" },
  { id: "TC_UT_51", module: "Utilities", title: "cy.debug() — Print subject to devtools console", tags: "@utilities", priority: "Medium", status: "Automated", browser: "All", type: "Debugging" },
  { id: "TC_UT_52", module: "Utilities", title: "cy.pause() — Pause execution for manual inspection", tags: "@utilities", priority: "Low", status: "Automated", browser: "All", type: "Debugging" },
  // Conditional
  { id: "TC_UT_53", module: "Utilities", title: "Conditional Testing — Check element existence before acting", tags: "@utilities", priority: "High", status: "Automated", browser: "All", type: "Conditional" },
  { id: "TC_UT_54", module: "Utilities", title: "Conditional Testing — Handle optional popup safely", tags: "@utilities", priority: "High", status: "Automated", browser: "All", type: "Conditional" },
  { id: "TC_UT_55", module: "Utilities", title: "Conditional Testing — Browser-type branching", tags: "@utilities", priority: "Medium", status: "Automated", browser: "All", type: "Conditional" },
  { id: "TC_UT_56", module: "Utilities", title: "Conditional Testing — Environment-based branching", tags: "@utilities", priority: "Medium", status: "Automated", browser: "All", type: "Conditional" },
  // Retry-ability
  { id: "TC_UT_57", module: "Utilities", title: "Retry-ability — .should() instead of cy.wait() hard sleep", tags: "@utilities", priority: "Critical", status: "Automated", browser: "All", type: "Retry" },
  { id: "TC_UT_58", module: "Utilities", title: "Retry-ability — .should() callback for complex assertions", tags: "@utilities", priority: "Critical", status: "Automated", browser: "All", type: "Retry" },
  { id: "TC_UT_59", module: "Utilities", title: "Retry-ability — .invoke('text') retries on text content", tags: "@utilities", priority: "High", status: "Automated", browser: "All", type: "Retry" },
  { id: "TC_UT_60", module: "Utilities", title: "Retry-ability — Prevent test pollution with cleanup", tags: "@utilities", priority: "High", status: "Automated", browser: "All", type: "Retry" },
  // File Upload
  { id: "TC_UT_61", module: "Utilities", title: "cy.selectFile() — Upload file using Buffer", tags: "@utilities", priority: "High", status: "Automated", browser: "All", type: "File Upload" },
  { id: "TC_UT_62", module: "Utilities", title: "cy.selectFile() — Upload an actual fixture file", tags: "@utilities", priority: "High", status: "Automated", browser: "All", type: "File Upload" },
  { id: "TC_UT_63", module: "Utilities", title: "cy.selectFile() — Upload via drag-and-drop action", tags: "@utilities", priority: "High", status: "Automated", browser: "All", type: "File Upload" },
];

// ─── Color Map ────────────────────────────────────────────────────────────────
const priorityColors = {
  Critical: "FF0000",
  High: "FF6600",
  Medium: "FFCC00",
  Low: "00CC00",
};

const typeColors = {
  // Original
  "Drag & Drop": "D0E4FF",
  "Alert": "FFE4D0",
  "Windows/Tabs": "D0FFE4",
  "Date Picker": "EDD0FF",
  "Keyboard": "FFFFD0",
  "Dropdown": "D0FFFF",
  "Checkbox": "FFD0F0",
  "Scroll": "E4FFD0",
  "JS Executor": "FFE4E4",
  "Network": "E4E4FF",
  "Database": "FFF0D0",
  "Cross Browser": "D0F0FF",
  "Security": "FFD0D0",
  "CRUD": "D0FFD0",
  // Cypress Core API
  "cy.wrap()": "E8D5FF",
  "cy.each()": "D5E8FF",
  "cy.within()": "D5FFE8",
  "cy.its()": "FFE8D5",
  "cy.invoke()": "FFD5E8",
  "Traversal": "E8FFD5",
  "cy.contains()": "D5FFFF",
  "Aliases": "FFEEDD",
  "cy.stub()": "FFDDEE",
  "cy.spy()": "DDEEFF",
  "cy.clock()": "EEFFDD",
  "cy.trigger()": "FFEEDD",
  "Focus": "DDFFEE",
  "cy.submit()": "EEDDFF",
  "cy.then()": "FFEECC",
  "Assertions": "CCFFEE",
  // API Testing
  "GET": "D4EDDA",
  "POST": "CCE5FF",
  "PUT": "FFF3CD",
  "PATCH": "D1ECF1",
  "DELETE": "F8D7DA",
  "Auth": "E2D9F3",
  "Error Handling": "F8D7DA",
  "Schema": "D1ECF1",
  "Headers": "CCE5FF",
  "Chain": "FFF3CD",
  "cy.intercept()": "D4EDDA",
  "Hybrid": "E2D9F3",
  "Performance": "FFF3CD",
  "OrangeHRM API": "D4EDDA",
  // Utilities
  "File I/O": "E8F4FD",
  "cy.exec()": "FDF2E9",
  "cy.task()": "FDFEFE",
  "Config": "EBF5FB",
  "Viewport": "F9EBEA",
  "URL / Location": "F0FFF4",
  "DOM / Window": "FFFDE7",
  "Screenshots": "FCF3CF",
  "Debugging": "F4ECF7",
  "Conditional": "FDEBD0",
  "Retry": "D5F5E3",
  "File Upload": "D6EAF8",
  "Navigation": "FADBD8",
};

// ─── Generate Excel ────────────────────────────────────────────────────────────
async function generateExcel() {
  const workbook = new ExcelJS.Workbook();

  workbook.creator = "navaneeth";
  workbook.created = new Date();
  workbook.modified = new Date();

  // ── Sheet 1: All Test Scenarios ────────────────────────────────────────────
  const sheet = workbook.addWorksheet("Test Scenarios", {
    pageSetup: { paperSize: 9, orientation: "landscape", fitToPage: true },
    views: [{ state: "frozen", xSplit: 0, ySplit: 1 }],
  });

  // Define columns
  sheet.columns = [
    { header: "Test ID", key: "id", width: 14 },
    { header: "Module", key: "module", width: 14 },
    { header: "Test Title", key: "title", width: 55 },
    { header: "Tags", key: "tags", width: 18 },
    { header: "Priority", key: "priority", width: 12 },
    { header: "Status", key: "status", width: 14 },
    { header: "Browser", key: "browser", width: 10 },
    { header: "Test Type", key: "type", width: 18 },
  ];

  // Header row styling
  const headerRow = sheet.getRow(1);
  headerRow.eachCell((cell) => {
    cell.fill = { type: "pattern", pattern: "solid", fgColor: { argb: "FF1F3864" } };
    cell.font = { bold: true, color: { argb: "FFFFFFFF" }, size: 11 };
    cell.alignment = { horizontal: "center", vertical: "middle" };
    cell.border = {
      top: { style: "thin" },
      left: { style: "thin" },
      bottom: { style: "thin" },
      right: { style: "thin" },
    };
  });
  headerRow.height = 22;

  // Add data rows
  scenarios.forEach((scenario, index) => {
    const row = sheet.addRow(scenario);
    row.height = 18;

    row.eachCell((cell) => {
      cell.alignment = { vertical: "middle", wrapText: cell.col === 3 };
      cell.border = {
        top: { style: "thin", color: { argb: "FFD0D0D0" } },
        left: { style: "thin", color: { argb: "FFD0D0D0" } },
        bottom: { style: "thin", color: { argb: "FFD0D0D0" } },
        right: { style: "thin", color: { argb: "FFD0D0D0" } },
      };
    });

    // Alternate row background
    const bgColor = index % 2 === 0 ? "FFF5F5F5" : "FFFFFFFF";
    row.eachCell((cell) => {
      if (!cell.fill || !cell.fill.fgColor) {
        cell.fill = { type: "pattern", pattern: "solid", fgColor: { argb: bgColor } };
      }
    });

    // Priority cell coloring
    const priorityCell = row.getCell("priority");
    const pColor = priorityColors[scenario.priority];
    if (pColor) {
      priorityCell.fill = { type: "pattern", pattern: "solid", fgColor: { argb: "33" + pColor } };
      priorityCell.font = { bold: true, color: { argb: "FF" + pColor } };
      priorityCell.alignment = { horizontal: "center", vertical: "middle" };
    }

    // Type cell coloring
    const typeCell = row.getCell("type");
    const tColor = typeColors[scenario.type];
    if (tColor) {
      typeCell.fill = { type: "pattern", pattern: "solid", fgColor: { argb: "FF" + tColor } };
    }

    // Module cell styling
    const moduleCell = row.getCell("module");
    moduleCell.font = { bold: true };
    moduleCell.alignment = { horizontal: "center", vertical: "middle" };

    // ID cell styling
    const idCell = row.getCell("id");
    idCell.font = { name: "Courier New", size: 9 };
    idCell.alignment = { horizontal: "center", vertical: "middle" };
  });

  // Auto-filter
  sheet.autoFilter = {
    from: { row: 1, column: 1 },
    to: { row: scenarios.length + 1, column: 8 },
  };

  // ── Sheet 2: Summary ─────────────────────────────────────────────────────
  const summarySheet = workbook.addWorksheet("Summary");

  const modules = [...new Set(scenarios.map((s) => s.module))];
  const priorities = ["Critical", "High", "Medium", "Low"];

  summarySheet.columns = [
    { header: "Module", key: "module", width: 18 },
    { header: "Total Tests", key: "total", width: 14 },
    { header: "Critical", key: "critical", width: 12 },
    { header: "High", key: "high", width: 12 },
    { header: "Medium", key: "medium", width: 12 },
    { header: "Low", key: "low", width: 12 },
    { header: "Automated", key: "automated", width: 14 },
  ];

  const summaryHeaderRow = summarySheet.getRow(1);
  summaryHeaderRow.eachCell((cell) => {
    cell.fill = { type: "pattern", pattern: "solid", fgColor: { argb: "FF1F3864" } };
    cell.font = { bold: true, color: { argb: "FFFFFFFF" }, size: 11 };
    cell.alignment = { horizontal: "center", vertical: "middle" };
  });

  let totalAll = 0, totalCritical = 0, totalHigh = 0, totalMedium = 0, totalLow = 0;

  modules.forEach((mod) => {
    const modScenarios = scenarios.filter((s) => s.module === mod);
    const row = summarySheet.addRow({
      module: mod,
      total: modScenarios.length,
      critical: modScenarios.filter((s) => s.priority === "Critical").length,
      high: modScenarios.filter((s) => s.priority === "High").length,
      medium: modScenarios.filter((s) => s.priority === "Medium").length,
      low: modScenarios.filter((s) => s.priority === "Low").length,
      automated: modScenarios.filter((s) => s.status === "Automated").length,
    });

    totalAll += modScenarios.length;
    totalCritical += modScenarios.filter((s) => s.priority === "Critical").length;
    totalHigh += modScenarios.filter((s) => s.priority === "High").length;
    totalMedium += modScenarios.filter((s) => s.priority === "Medium").length;
    totalLow += modScenarios.filter((s) => s.priority === "Low").length;

    row.eachCell((cell) => {
      cell.alignment = { horizontal: "center", vertical: "middle" };
    });
  });

  // Total row
  const totalRow = summarySheet.addRow({
    module: "TOTAL",
    total: totalAll,
    critical: totalCritical,
    high: totalHigh,
    medium: totalMedium,
    low: totalLow,
    automated: scenarios.filter((s) => s.status === "Automated").length,
  });
  totalRow.eachCell((cell) => {
    cell.font = { bold: true };
    cell.fill = { type: "pattern", pattern: "solid", fgColor: { argb: "FFFFFFCC" } };
    cell.alignment = { horizontal: "center", vertical: "middle" };
  });

  // ── Save file ─────────────────────────────────────────────────────────────
  await workbook.xlsx.writeFile(outputPath);
  console.log(`✅ Excel file generated: ${outputPath}`);
  console.log(`📊 Total test scenarios: ${scenarios.length}`);
}

generateExcel().catch(console.error);
