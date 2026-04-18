// ─── LoginLocators.js ─────────────────────────────────────────────────────────
// All UI element locators for the Login page.
// Demonstrating all locator strategies: id, name, class, css, attribute, xpath.
// ─────────────────────────────────────────────────────────────────────────────

const LoginLocators = {
  // ── By NAME attribute ──────────────────────────────────────────────────────
  usernameInput: '[name="username"]',
  passwordInput: '[name="password"]',

  // ── By TYPE attribute ──────────────────────────────────────────────────────
  loginButton: '[type="submit"]',

  // ── By CSS class ──────────────────────────────────────────────────────────
  loginCard: ".orangehrm-login-slot",
  loginTitle: ".orangehrm-login-title",
  loginForm: ".oxd-form",
  logoImage: ".orangehrm-login-logo",
  loginSlogan: ".orangehrm-login-slogan",
  loginBranding: ".orangehrm-login-branding",

  // ── By attribute (data-*, aria-*) ─────────────────────────────────────────
  forgotPasswordLink: 'p[class="oxd-text oxd-text--p orangehrm-login-forgot-header"]',

  // ── By CSS input type ─────────────────────────────────────────────────────
  allInputs: 'input[class*="oxd-input"]',

  // ── Validation messages ───────────────────────────────────────────────────
  errorAlert: ".oxd-alert-content-text",
  fieldRequired: ".oxd-input-field-error-message",
  inputError: ".oxd-input--error",

  // ── Login page background / container ─────────────────────────────────────
  loginContainer: ".orangehrm-login-container",
  loginFooter: ".orangehrm-copyright-wrapper",
};

module.exports = LoginLocators;
