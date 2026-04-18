// ─── commands.js ──────────────────────────────────────────────────────────────
// Custom Cypress commands to extend the default Cypress API.
// All commands defined here are available as cy.<commandName>() in tests.
// ─────────────────────────────────────────────────────────────────────────────

// ─── Authentication Commands ──────────────────────────────────────────────────

/**
 * Login to OrangeHRM using UI
 * @param {string} username - default: Cypress.env('username')
 * @param {string} password - default: Cypress.env('password')
 */
Cypress.Commands.add("login", (username, password) => {
  const user = username || Cypress.env("username");
  const pass = password || Cypress.env("password");

  cy.visit("/web/index.php/auth/login");
  cy.get('[name="username"]').clear().type(user);
  cy.get('[name="password"]').clear().type(pass);
  cy.get('[type="submit"]').click();
  cy.url().should("include", "/dashboard");
});

/**
 * Login via API session (programmatic login - faster, bypasses UI)
 */
Cypress.Commands.add("loginBySession", (username, password) => {
  const user = username || Cypress.env("username");
  const pass = password || Cypress.env("password");

  cy.session(
    [user, pass],
    () => {
      cy.visit("/web/index.php/auth/login");
      cy.get('[name="username"]').type(user);
      cy.get('[name="password"]').type(pass);
      cy.get('[type="submit"]').click();
      cy.url().should("include", "/dashboard");
    },
    {
      validate() {
        cy.visit("/web/index.php/dashboard/index");
        cy.url().should("include", "/dashboard");
      },
      cacheAcrossSpecs: true,
    }
  );
});

/**
 * Logout from OrangeHRM
 */
Cypress.Commands.add("logout", () => {
  cy.get(".oxd-userdropdown-tab").click();
  cy.contains(".oxd-userdropdown-link", "Logout").click();
  cy.url().should("include", "/auth/login");
});

// ─── Navigation Commands ───────────────────────────────────────────────────────

/**
 * Navigate to a specific OrangeHRM module via the top menu
 * @param {string} menuItem - e.g. 'PIM', 'Leave', 'Time'
 */
Cypress.Commands.add("navigateTo", (menuItem) => {
  cy.get(".oxd-main-menu-item--name").contains(menuItem).click();
  cy.get(".oxd-topbar-header-breadcrumb").should("be.visible");
});

/**
 * Navigate to a sub-menu item
 * @param {string} menuItem - Main menu item
 * @param {string} subMenuItem - Sub menu item
 */
Cypress.Commands.add("navigateToSubMenu", (menuItem, subMenuItem) => {
  cy.get(".oxd-main-menu-item--name").contains(menuItem).click();
  cy.get(".oxd-topbar-body-nav-tab").contains(subMenuItem).click();
});

// ─── Element Interaction Commands ─────────────────────────────────────────────

/**
 * Select a value from OrangeHRM custom dropdown (oxd-select)
 * @param {string|number} selector - parent element selector or index
 * @param {string} value - option text to select
 */
Cypress.Commands.add("selectDropdown", (selector, value) => {
  cy.get(selector).click();
  cy.get(".oxd-select-dropdown").should("be.visible");
  cy.get(".oxd-select-option").contains(value).click();
});

/**
 * Type into an OrangeHRM autocomplete input and select a suggestion
 * @param {string} selector - input selector
 * @param {string} searchText - text to type
 * @param {string} optionText - option text to click
 */
Cypress.Commands.add("typeAndSelect", (selector, searchText, optionText) => {
  cy.get(selector).type(searchText);
  cy.get(".oxd-autocomplete-dropdown").should("be.visible");
  cy.get(".oxd-autocomplete-option").contains(optionText).click();
});

/**
 * Clear and type into a field
 */
Cypress.Commands.add("clearAndType", (selector, text) => {
  cy.get(selector).clear().type(text);
});

/**
 * Set a date value in OrangeHRM date picker
 * @param {string} selector - date input selector
 * @param {string} date - date in MM/DD/YYYY format
 */
Cypress.Commands.add("setDatePicker", (selector, date) => {
  cy.get(selector).clear().type(date);
  cy.get(selector).type("{enter}");
});

// ─── Assertion Commands ────────────────────────────────────────────────────────

/**
 * Assert toast/success message is visible
 * @param {string} message - expected message text
 */
Cypress.Commands.add("assertToast", (message) => {
  cy.get(".oxd-toast").should("be.visible").and("contain", message);
});

/**
 * Assert page title/header text
 * @param {string} title - expected title
 */
Cypress.Commands.add("assertPageTitle", (title) => {
  cy.get(".oxd-topbar-header-breadcrumb h6").should("contain", title);
});

// ─── File & Screenshot Commands ────────────────────────────────────────────────

/**
 * Take a full-page screenshot with a custom name
 * @param {string} name - screenshot name
 */
Cypress.Commands.add("takeScreenshot", (name) => {
  cy.screenshot(name, { capture: "fullPage" });
});

/**
 * Take a screenshot of a specific element
 * @param {string} selector - element selector
 * @param {string} name - screenshot name
 */
Cypress.Commands.add("screenshotElement", (selector, name) => {
  cy.get(selector).screenshot(name);
});

// ─── Scroll Commands ───────────────────────────────────────────────────────────

/**
 * Scroll to an element and make sure it's in view
 * @param {string} selector - element selector
 */
Cypress.Commands.add("scrollToElement", (selector) => {
  cy.get(selector).scrollIntoView().should("be.visible");
});

/**
 * Scroll to the bottom of the page using JS
 */
Cypress.Commands.add("scrollToBottom", () => {
  cy.window().then((win) => {
    win.scrollTo(0, win.document.body.scrollHeight);
  });
});

/**
 * Scroll to top of page
 */
Cypress.Commands.add("scrollToTop", () => {
  cy.scrollTo("top");
});

// ─── Wait Commands ─────────────────────────────────────────────────────────────

/**
 * Wait for the OrangeHRM page loader to disappear (implicit wait pattern)
 */
Cypress.Commands.add("waitForLoader", () => {
  cy.get(".oxd-loading-spinner", { timeout: 15000 }).should("not.exist");
});

/**
 * Wait for an element to be visible with a custom timeout (explicit wait)
 * @param {string} selector - element selector
 * @param {number} timeout - timeout in ms (default: 10000)
 */
Cypress.Commands.add("waitForVisible", (selector, timeout = 10000) => {
  cy.get(selector, { timeout }).should("be.visible");
});

/**
 * Wait for API response before continuing
 * @param {string} alias - the alias of the intercepted request
 */
Cypress.Commands.add("waitForApi", (alias) => {
  cy.wait(`@${alias}`).its("response.statusCode").should("be.oneOf", [200, 201]);
});

// ─── Database Commands ─────────────────────────────────────────────────────────

/**
 * Execute a custom SQL query via task
 * @param {string} query - SQL query string
 */
Cypress.Commands.add("queryDB", (query) => {
  cy.task("queryDB", { query });
});

/**
 * Get user from DB by username
 * @param {string} username
 */
Cypress.Commands.add("getUserFromDB", (username) => {
  cy.task("getUserFromDB", { username });
});

// ─── JavaScript Executor Commands ─────────────────────────────────────────────

/**
 * Click an element using JavaScript (when normal click fails)
 * @param {string} selector - element selector
 */
Cypress.Commands.add("jsClick", (selector) => {
  cy.get(selector).then(($el) => {
    cy.window().then((win) => {
      win.dispatchEvent(new MouseEvent("click", { bubbles: true }));
    });
    $el[0].click();
  });
});

/**
 * Set value using JavaScript (for read-only or custom inputs)
 * @param {string} selector - element selector
 * @param {string} value - value to set
 */
Cypress.Commands.add("jsSetValue", (selector, value) => {
  cy.get(selector).then(($el) => {
    const nativeInputValueSetter = Object.getOwnPropertyDescriptor(
      window.HTMLInputElement.prototype,
      "value"
    ).set;
    nativeInputValueSetter.call($el[0], value);
    $el[0].dispatchEvent(new Event("input", { bubbles: true }));
  });
});

/**
 * Highlight an element using JS (for debugging / demo)
 * @param {string} selector - element selector
 */
Cypress.Commands.add("highlight", (selector) => {
  cy.get(selector).then(($el) => {
    $el.css("border", "3px solid red");
  });
});

// ─── Keyboard Commands ─────────────────────────────────────────────────────────

/**
 * Press a keyboard key globally
 * @param {string} key - key name (e.g. '{esc}', '{enter}', '{tab}')
 */
Cypress.Commands.add("pressKey", (key) => {
  cy.get("body").type(key);
});
