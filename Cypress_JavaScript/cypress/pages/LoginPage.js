// ─── LoginPage.js ─────────────────────────────────────────────────────────────
// Page Object for the OrangeHRM Login page.
// ─────────────────────────────────────────────────────────────────────────────

const BasePage = require("./BasePage");
const L = require("../locators/LoginLocators");

class LoginPage extends BasePage {
  // ── Navigate to Login ────────────────────────────────────────────────────────

  navigate() {
    cy.visit("/web/index.php/auth/login");
    return this;
  }

  // ── Element Getters ───────────────────────────────────────────────────────────

  getUsernameInput() {
    return cy.get(L.usernameInput);
  }

  getPasswordInput() {
    return cy.get(L.passwordInput);
  }

  getLoginButton() {
    return cy.get(L.loginButton);
  }

  getErrorAlert() {
    return cy.get(L.errorAlert);
  }

  getForgotPasswordLink() {
    return cy.get(L.forgotPasswordLink);
  }

  getLogo() {
    return cy.get(L.logoImage);
  }

  getLoginTitle() {
    return cy.get(L.loginTitle);
  }

  // ── Actions ───────────────────────────────────────────────────────────────────

  enterUsername(username) {
    cy.get(L.usernameInput).clear().type(username);
    return this;
  }

  enterPassword(password) {
    cy.get(L.passwordInput).clear().type(password);
    return this;
  }

  clickLoginButton() {
    cy.get(L.loginButton).click();
    return this;
  }

  clickForgotPassword() {
    cy.get(L.forgotPasswordLink).click();
    return this;
  }

  // ── Compound Actions ──────────────────────────────────────────────────────────

  /**
   * Perform a full login with credentials
   * @param {string} username
   * @param {string} password
   */
  login(username, password) {
    this.navigate();
    this.enterUsername(username);
    this.enterPassword(password);
    this.clickLoginButton();
    return this;
  }

  /**
   * Login with credentials from fixture/environment
   */
  loginWithDefaultCredentials() {
    return this.login(Cypress.env("username"), Cypress.env("password"));
  }

  // ── Assertions ────────────────────────────────────────────────────────────────

  assertLoginPageLoaded() {
    cy.url().should("include", "/auth/login");
    cy.get(L.usernameInput).should("be.visible");
    cy.get(L.passwordInput).should("be.visible");
    cy.get(L.loginButton).should("be.visible");
    return this;
  }

  assertLoginSuccessful() {
    cy.url().should("include", "/dashboard");
    return this;
  }

  assertLoginFailed(expectedMessage = "Invalid credentials") {
    cy.get(L.errorAlert).should("be.visible").and("contain", expectedMessage);
    return this;
  }

  assertRequiredFieldError() {
    cy.get(L.fieldRequired).should("be.visible");
    return this;
  }

  assertLogoVisible() {
    cy.get(L.logoImage).should("be.visible");
    return this;
  }

  assertLoginTitleVisible() {
    cy.get(L.loginTitle).should("be.visible").and("contain", "Login");
    return this;
  }

  assertUsernameInputHighlighted() {
    cy.get(L.inputError).should("exist");
    return this;
  }
}

module.exports = LoginPage;
