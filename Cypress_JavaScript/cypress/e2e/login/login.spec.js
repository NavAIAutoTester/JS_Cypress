// ─── login.spec.js ────────────────────────────────────────────────────────────
// Test Suite: OrangeHRM Login Functionality
// Tags: @smoke @regression @login
// Demonstrates: All locator types, BDD/TDD assertions, fixture usage,
//               explicit/implicit waits, screenshots, dependency tests
// ─────────────────────────────────────────────────────────────────────────────

import LoginPage from "../../pages/LoginPage";
import DashboardPage from "../../pages/DashboardPage";

const loginPage = new LoginPage();
const dashboardPage = new DashboardPage();

describe("OrangeHRM Login Tests", { tags: ["@smoke", "@regression", "@login"] }, () => {
  // ── Load fixture data before all tests ────────────────────────────────────
  let users;
  let testData;

  before(() => {
    cy.fixture("users").then((data) => (users = data));
    cy.fixture("testData").then((data) => (testData = data));
  });

  beforeEach(() => {
    loginPage.navigate();
    // Explicit wait: wait for the login form to be fully loaded
    loginPage.waitForElement('[name="username"]', 15000);
  });

  afterEach(function () {
    // Take screenshot after each test (named by test title)
    const testName = this.currentTest.title.replace(/\s+/g, "_");
    cy.takeScreenshot(`login_${testName}`);
  });

  // ══════════════════════════════════════════════════════════════════════════════
  // GROUP 1: Page Load Validations
  // ══════════════════════════════════════════════════════════════════════════════

  context("Page Load", () => {
    it("TC_L_01 - Should display the login page correctly @smoke", () => {
      // BDD style assertions (Chai)
      loginPage.assertLoginPageLoaded();
      loginPage.assertLogoVisible();
      loginPage.assertLoginTitleVisible();

      // Assert URL includes login path
      cy.url().should("include", "/auth/login");

      // TDD style assertion
      cy.get('[name="username"]').should("have.attr", "name", "username");
      cy.get('[name="password"]').should("have.attr", "type", "password");

      // Verify footer copyright text
      cy.get(".orangehrm-copyright-wrapper").should("be.visible");
    });

    it("TC_L_02 - Should have correct page title in browser tab @sanity", () => {
      cy.title().should("eq", "OrangeHRM");
    });

    it("TC_L_03 - Should display all form elements @sanity", () => {
      // Verify all form fields are present and interactable
      cy.get('[name="username"]').should("be.visible").and("be.enabled");
      cy.get('[name="password"]').should("be.visible").and("be.enabled");
      cy.get('[type="submit"]').should("be.visible").and("be.enabled");
    });
  });

  // ══════════════════════════════════════════════════════════════════════════════
  // GROUP 2: Successful Login
  // ══════════════════════════════════════════════════════════════════════════════

  context("Successful Login", () => {
    it("TC_L_04 - Should login successfully with valid credentials @smoke", () => {
      // Use fixture data for credentials
      loginPage.login(users.validUser.username, users.validUser.password);

      // Explicit wait: wait for URL to change to dashboard
      cy.url({ timeout: 15000 }).should("include", "/dashboard");

      // Assert dashboard is loaded
      dashboardPage.assertDashboardLoaded();

      // Verify welcome message
      cy.get(".oxd-userdropdown-tab").should("be.visible");
    });

    it("TC_L_05 - Should login using cy.login() custom command @smoke", () => {
      // Custom command defined in commands.js
      cy.login(Cypress.env("username"), Cypress.env("password"));
      cy.url().should("include", "/dashboard");
    });

    it("TC_L_06 - Should login using session caching (loginBySession) @regression", () => {
      // Session caching: preserves login state across tests (faster)
      cy.loginBySession(
        Cypress.env("username"),
        Cypress.env("password")
      );
      cy.url().should("include", "/dashboard");
    });
  });

  // ══════════════════════════════════════════════════════════════════════════════
  // GROUP 3: Failed Login Scenarios
  // ══════════════════════════════════════════════════════════════════════════════

  context("Failed Login Scenarios", () => {
    it("TC_L_07 - Should show error for invalid username and password @regression", () => {
      loginPage.login(users.invalidUser.username, users.invalidUser.password);

      // Assert error message (BDD style)
      cy.get(".oxd-alert-content-text")
        .should("be.visible")
        .and("contain", "Invalid credentials");

      // Assert URL remains on login page
      cy.url().should("include", "/auth/login");
    });

    it("TC_L_08 - Should show validation error for empty fields @regression", () => {
      // Click login without entering credentials
      cy.get('[type="submit"]').click();

      // Assert validation messages
      cy.get(".oxd-input-field-error-message")
        .should("have.length.at.least", 1)
        .and("contain", "Required");
    });

    it("TC_L_09 - Should show error for empty username only @regression", () => {
      loginPage.enterPassword(users.validUser.password);
      loginPage.clickLoginButton();

      cy.get(".oxd-input-field-error-message").should("be.visible").and("contain", "Required");
    });

    it("TC_L_10 - Should show error for empty password only @regression", () => {
      loginPage.enterUsername(users.validUser.username);
      loginPage.clickLoginButton();

      cy.get(".oxd-input-field-error-message").should("be.visible").and("contain", "Required");
    });

    it("TC_L_11 - Should reject SQL injection attempt @security", () => {
      loginPage.login(
        users.sqlInjectionUser.username,
        users.sqlInjectionUser.password
      );
      cy.get(".oxd-alert-content-text").should("be.visible");
      cy.url().should("include", "/auth/login");
    });

    it("TC_L_12 - Should reject wrong password for valid username @regression", () => {
      loginPage.login(users.validUser.username, "WrongPassword123");
      cy.get(".oxd-alert-content-text")
        .should("be.visible")
        .and("contain", "Invalid credentials");
    });
  });

  // ══════════════════════════════════════════════════════════════════════════════
  // GROUP 4: Locator Type Demonstrations
  // ══════════════════════════════════════════════════════════════════════════════

  context("Locator Type Demonstrations", () => {
    it("TC_L_13 - Locate by NAME attribute", () => {
      cy.get('[name="username"]').should("be.visible");
      cy.get('[name="password"]').should("be.visible");
    });

    it("TC_L_14 - Locate by TYPE attribute", () => {
      cy.get('[type="submit"]').should("be.visible");
      cy.get('[type="password"]').should("have.length", 1);
    });

    it("TC_L_15 - Locate by CSS class", () => {
      cy.get(".orangehrm-login-slot").should("be.visible");
      cy.get(".oxd-form").should("be.visible");
      cy.get(".orangehrm-login-title").should("contain", "Login");
    });

    it("TC_L_16 - Locate by CSS descendant / child selector", () => {
      cy.get(".oxd-form .oxd-input").should("have.length.at.least", 2);
      cy.get(".oxd-form > .oxd-form-row").should("exist");
    });

    it("TC_L_17 - Locate by attribute selector (contains/starts/ends)", () => {
      // Attribute contains
      cy.get('[class*="orangehrm-login"]').should("exist");
      // Attribute starts with
      cy.get('[class^="oxd-"]').should("have.length.at.least", 1);
    });

    it("TC_L_18 - Locate by nth-child / nth-of-type", () => {
      cy.get(".oxd-form .oxd-form-row:nth-child(1)").should("exist");
      cy.get(".oxd-form .oxd-form-row:nth-child(2)").should("exist");
    });

    it("TC_L_19 - Locate using cy.contains() (text-based)", () => {
      cy.contains("Login").should("be.visible");
      cy.contains("button", "Login").should("be.visible");
      cy.contains("Forgot your password?").should("be.visible");
    });

    it("TC_L_20 - Locate using :first, :last pseudo-selectors", () => {
      cy.get(".oxd-form .oxd-input:first").should("be.visible");
      cy.get(".oxd-input-group:last").should("exist");
    });
  });

  // ══════════════════════════════════════════════════════════════════════════════
  // GROUP 5: Wait Demonstrations
  // ══════════════════════════════════════════════════════════════════════════════

  context("Wait Demonstrations", () => {
    it("TC_L_21 - Explicit wait: wait for element with custom timeout", () => {
      // Explicit wait using should('be.visible') with timeout
      cy.get('[name="username"]', { timeout: 15000 }).should("be.visible");

      // Explicit wait for URL
      cy.url({ timeout: 10000 }).should("include", "/auth/login");
    });

    it("TC_L_22 - Implicit wait: defaultCommandTimeout from cypress.config.js", () => {
      // Cypress automatically retries for defaultCommandTimeout (10000ms)
      // before failing - this is the 'implicit' wait in Cypress
      cy.get(".orangehrm-login-slot").should("be.visible"); // retries up to 10s
    });

    it("TC_L_23 - Wait for network request to complete @regression", () => {
      // Intercept the login API request
      cy.intercept("POST", "**/auth/validate").as("loginRequest");

      loginPage.login(users.validUser.username, users.validUser.password);

      // Wait for the API call to complete before assertion
      cy.wait("@loginRequest").its("response.statusCode").should("be.oneOf", [200, 302]);
    });
  });

  // ══════════════════════════════════════════════════════════════════════════════
  // GROUP 6: Dependency Tests
  // ══════════════════════════════════════════════════════════════════════════════

  context("Dependency Tests", () => {
    // TC_L_24 is a prerequisite for TC_L_25
    it("TC_L_24 - [Prerequisite] Verify login page is accessible", () => {
      cy.url().should("include", "/auth/login");
      cy.get('[name="username"]').should("be.visible");
    });

    // This test depends on TC_L_24 succeeding
    it("TC_L_25 - [Depends on TC_L_24] Login and verify session", () => {
      loginPage.login(users.validUser.username, users.validUser.password);
      cy.url().should("include", "/dashboard");

      // Verify session cookie is set
      cy.getCookies().should("have.length.greaterThan", 0);
    });

    // This test depends on being logged in (TC_L_25)
    it("TC_L_26 - [Depends on TC_L_25] Logout and verify redirect", () => {
      loginPage.login(users.validUser.username, users.validUser.password);
      cy.url().should("include", "/dashboard");

      // Logout
      cy.logout();

      // Verify redirect to login
      cy.url().should("include", "/auth/login");
    });
  });

  // ══════════════════════════════════════════════════════════════════════════════
  // GROUP 7: Forgot Password
  // ══════════════════════════════════════════════════════════════════════════════

  context("Forgot Password", () => {
    it("TC_L_27 - Should navigate to forgot password page @regression", () => {
      cy.contains("Forgot your password?").click();
      cy.url().should("include", "requestPasswordResetCode");
      cy.contains("Reset Password").should("be.visible");
    });

    it("TC_L_28 - Should go back to login from forgot password @regression", () => {
      cy.contains("Forgot your password?").click();
      cy.url().should("include", "requestPasswordResetCode");

      cy.contains("Cancel").click();
      cy.url().should("include", "/auth/login");
    });
  });
});
