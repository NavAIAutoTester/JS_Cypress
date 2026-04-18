// ─── BasePage.js ──────────────────────────────────────────────────────────────
// Base class for all Page Objects.
// All page classes extend this to inherit common methods.
// ─────────────────────────────────────────────────────────────────────────────

class BasePage {
  // ── Navigation ──────────────────────────────────────────────────────────────

  visit(path = "/") {
    cy.visit(path);
    return this;
  }

  getUrl() {
    return cy.url();
  }

  goBack() {
    cy.go("back");
    return this;
  }

  goForward() {
    cy.go("forward");
    return this;
  }

  reload() {
    cy.reload();
    return this;
  }

  // ── Element Getters ──────────────────────────────────────────────────────────

  getElement(selector) {
    return cy.get(selector);
  }

  getByText(text) {
    return cy.contains(text);
  }

  getByXpath(xpath) {
    // Cypress doesn't natively support XPath; use cy.contains or CSS equivalents.
    // For real XPath, install cypress-xpath: npm install -D cypress-xpath
    return cy.get(xpath);
  }

  // ── Actions ──────────────────────────────────────────────────────────────────

  click(selector) {
    cy.get(selector).click();
    return this;
  }

  clickByText(text) {
    cy.contains(text).click();
    return this;
  }

  type(selector, text) {
    cy.get(selector).clear().type(text);
    return this;
  }

  clearField(selector) {
    cy.get(selector).clear();
    return this;
  }

  check(selector) {
    cy.get(selector).check();
    return this;
  }

  uncheck(selector) {
    cy.get(selector).uncheck();
    return this;
  }

  selectByValue(selector, value) {
    cy.get(selector).select(value);
    return this;
  }

  selectByIndex(selector, index) {
    cy.get(selector).select(index);
    return this;
  }

  // ── Hover / Mouse Events ─────────────────────────────────────────────────────

  hover(selector) {
    cy.get(selector).trigger("mouseover");
    return this;
  }

  mouseDown(selector) {
    cy.get(selector).trigger("mousedown");
    return this;
  }

  mouseUp(selector) {
    cy.get(selector).trigger("mouseup");
    return this;
  }

  doubleClick(selector) {
    cy.get(selector).dblclick();
    return this;
  }

  rightClick(selector) {
    cy.get(selector).rightclick();
    return this;
  }

  // ── Drag and Drop ─────────────────────────────────────────────────────────────

  dragAndDrop(sourceSelector, targetSelector) {
    cy.get(sourceSelector).drag(targetSelector);
    return this;
  }

  dragAndDropViaEvents(sourceSelector, targetSelector) {
    cy.get(sourceSelector).then(($src) => {
      cy.get(targetSelector).then(($tgt) => {
        const srcCoords = $src[0].getBoundingClientRect();
        const tgtCoords = $tgt[0].getBoundingClientRect();

        cy.get(sourceSelector)
          .trigger("mousedown", { button: 0 })
          .trigger("mousemove", { clientX: tgtCoords.left, clientY: tgtCoords.top })
          .trigger("mouseup");
      });
    });
    return this;
  }

  // ── JavaScript Executor ───────────────────────────────────────────────────────

  executeScript(script) {
    return cy.window().then((win) => {
      return win.eval(script);
    });
  }

  scrollIntoView(selector) {
    cy.get(selector).scrollIntoView();
    return this;
  }

  scrollToPosition(position) {
    cy.scrollTo(position);
    return this;
  }

  // ── Wait Methods ──────────────────────────────────────────────────────────────

  waitForElement(selector, timeout = 10000) {
    cy.get(selector, { timeout }).should("be.visible");
    return this;
  }

  waitForUrl(urlPattern, timeout = 10000) {
    cy.url({ timeout }).should("include", urlPattern);
    return this;
  }

  waitForSeconds(seconds) {
    cy.wait(seconds * 1000);
    return this;
  }

  // ── Assertions ────────────────────────────────────────────────────────────────

  shouldBeVisible(selector) {
    cy.get(selector).should("be.visible");
    return this;
  }

  shouldNotBeVisible(selector) {
    cy.get(selector).should("not.be.visible");
    return this;
  }

  shouldExist(selector) {
    cy.get(selector).should("exist");
    return this;
  }

  shouldNotExist(selector) {
    cy.get(selector).should("not.exist");
    return this;
  }

  shouldContainText(selector, text) {
    cy.get(selector).should("contain.text", text);
    return this;
  }

  shouldHaveValue(selector, value) {
    cy.get(selector).should("have.value", value);
    return this;
  }

  shouldBeEnabled(selector) {
    cy.get(selector).should("be.enabled");
    return this;
  }

  shouldBeDisabled(selector) {
    cy.get(selector).should("be.disabled");
    return this;
  }

  shouldBeChecked(selector) {
    cy.get(selector).should("be.checked");
    return this;
  }

  // ── Screenshot ────────────────────────────────────────────────────────────────

  takeScreenshot(name) {
    cy.screenshot(name, { capture: "fullPage" });
    return this;
  }

  // ── Window / Alert ────────────────────────────────────────────────────────────

  acceptAlert() {
    cy.on("window:alert", () => true);
    return this;
  }

  dismissAlert() {
    cy.on("window:confirm", () => false);
    return this;
  }

  getAlertText() {
    return new Promise((resolve) => {
      cy.on("window:alert", (text) => resolve(text));
    });
  }
}

module.exports = BasePage;
