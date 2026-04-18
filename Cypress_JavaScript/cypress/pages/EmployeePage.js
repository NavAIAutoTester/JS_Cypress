// ─── EmployeePage.js ─────────────────────────────────────────────────────────
// Page Object for the OrangeHRM Employee (PIM) module.
// ─────────────────────────────────────────────────────────────────────────────

const BasePage = require("./BasePage");
const L = require("../locators/EmployeeLocators");

class EmployeePage extends BasePage {
  // ── Navigate ───────────────────────────────────────────────────────────────

  navigateToEmployeeList() {
    cy.visit("/web/index.php/pim/viewEmployeeList");
    return this;
  }

  navigateToAddEmployee() {
    cy.visit("/web/index.php/pim/addEmployee");
    return this;
  }

  // ── Search Employee ────────────────────────────────────────────────────────

  searchByEmployeeName(name) {
    cy.get(L.employeeNameInput).type(name);
    cy.get(".oxd-autocomplete-option").first().click();
    return this;
  }

  searchByEmployeeId(id) {
    cy.get(L.employeeIdInput).eq(1).clear().type(id);
    return this;
  }

  clickSearch() {
    cy.get(L.searchButton).click();
    cy.get(".oxd-loading-spinner", { timeout: 10000 }).should("not.exist");
    return this;
  }

  clickReset() {
    cy.get(L.resetButton).click();
    return this;
  }

  // ── Add Employee ───────────────────────────────────────────────────────────

  enterFirstName(name) {
    cy.get(L.firstNameInput).clear().type(name);
    return this;
  }

  enterMiddleName(name) {
    cy.get(L.middleNameInput).clear().type(name);
    return this;
  }

  enterLastName(name) {
    cy.get(L.lastNameInput).clear().type(name);
    return this;
  }

  enterEmployeeId(id) {
    cy.get(L.employeeIdField).clear().type(id);
    return this;
  }

  toggleCreateLogin() {
    cy.get(L.createLoginToggle).click();
    return this;
  }

  fillAddEmployeeForm(employeeData) {
    if (employeeData.firstName) this.enterFirstName(employeeData.firstName);
    if (employeeData.middleName) this.enterMiddleName(employeeData.middleName);
    if (employeeData.lastName) this.enterLastName(employeeData.lastName);
    return this;
  }

  clickSave() {
    cy.get(L.saveButton).click();
    return this;
  }

  // ── Delete Employee ────────────────────────────────────────────────────────

  deleteFirstResult() {
    cy.get(L.tableRows).first().find(L.deleteButton).click();
    return this;
  }

  confirmDelete() {
    cy.get(L.confirmDeleteButton).click();
    return this;
  }

  cancelDelete() {
    cy.get(L.cancelDeleteButton).click();
    return this;
  }

  // ── Edit Employee ──────────────────────────────────────────────────────────

  editFirstResult() {
    cy.get(L.tableRows).first().find(L.editButton).click();
    return this;
  }

  // ── Dropdown Selection ─────────────────────────────────────────────────────

  selectEmploymentStatus(status) {
    cy.get(".oxd-select-wrapper").eq(0).click();
    cy.get(".oxd-select-dropdown .oxd-select-option").contains(status).click();
    return this;
  }

  selectInclude(option) {
    cy.get(".oxd-select-wrapper").eq(1).click();
    cy.get(".oxd-select-dropdown .oxd-select-option").contains(option).click();
    return this;
  }

  selectJobTitle(title) {
    cy.get(".oxd-select-wrapper").eq(2).click();
    cy.get(".oxd-select-dropdown .oxd-select-option").contains(title).click();
    return this;
  }

  // ── Pagination ─────────────────────────────────────────────────────────────

  clickNextPage() {
    cy.get(L.paginationNext).click();
    return this;
  }

  clickPrevPage() {
    cy.get(L.paginationPrev).click();
    return this;
  }

  // ── Assertions ─────────────────────────────────────────────────────────────

  assertEmployeeListLoaded() {
    cy.url().should("include", "pim/viewEmployeeList");
    cy.get(L.tableRows).should("have.length.greaterThan", 0);
    return this;
  }

  assertEmployeeFound(name) {
    cy.get(L.tableRows).should("contain", name);
    return this;
  }

  assertNoRecordsFound() {
    cy.contains("No Records Found").should("be.visible");
    return this;
  }

  assertSuccessToast(message = "Successfully Saved") {
    cy.get(L.successToast).should("be.visible");
    cy.get(L.toastMessage).should("contain", message);
    return this;
  }

  assertDeleteSuccessToast() {
    cy.get(L.successToast).should("be.visible");
    cy.get(L.toastMessage).should("contain", "Successfully Deleted");
    return this;
  }

  assertRecordCount() {
    cy.get(L.recordCount).then(($el) => {
      const text = $el.text();
      cy.log(`Record count: ${text}`);
    });
    return this;
  }

  assertAddEmployeePageLoaded() {
    cy.url().should("include", "pim/addEmployee");
    cy.get(L.firstNameInput).should("be.visible");
    return this;
  }

  assertTableHasRows(count) {
    cy.get(L.tableRows).should("have.length", count);
    return this;
  }
}

module.exports = EmployeePage;
