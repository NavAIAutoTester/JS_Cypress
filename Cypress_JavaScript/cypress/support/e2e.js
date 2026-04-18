// ─── e2e.js ──────────────────────────────────────────────────────────────────
// This file is loaded automatically before every spec file.
// It is a great place for global configurations and setup.
// ─────────────────────────────────────────────────────────────────────────────

// Import commands
import "./commands";

// Import cypress-mochawesome-reporter
import "cypress-mochawesome-reporter/mocha";

// Import @cypress/grep for tag-based test filtering
import "@cypress/grep";

// ─── Global Hooks ─────────────────────────────────────────────────────────────

beforeEach(() => {
  // Preserve cookies across tests (useful for session management)
  Cypress.Cookies.preserveOnce("PHPSESSID", "SESSION");

  // Ignore uncaught exceptions from app (prevents tests from failing on app errors)
  Cypress.on("uncaught:exception", (err, runnable) => {
    // Return false to prevent the error from failing this test
    console.warn("Uncaught exception:", err.message);
    return false;
  });
});

afterEach(function () {
  // Take screenshot on test failure (additional custom screenshot)
  if (this.currentTest && this.currentTest.state === "failed") {
    const testName = this.currentTest.fullTitle().replace(/\s+/g, "_");
    cy.screenshot(`FAILED_${testName}`, { capture: "fullPage" });
  }
});

// ─── Global Aliases ───────────────────────────────────────────────────────────

// Re-usable assertion aliases for BDD style
Cypress.Commands.overwrite("should", (originalFn, subject, ...args) => {
  return originalFn(subject, ...args);
});

// ─── Window & Fetch Stubbing Utilities ────────────────────────────────────────

// Allow Cypress to handle window.open (new tabs/windows)
Cypress.on("window:before:load", (win) => {
  // Stub window.open to capture new tab/window URLs
  cy.stub(win, "open").as("windowOpen");
});
