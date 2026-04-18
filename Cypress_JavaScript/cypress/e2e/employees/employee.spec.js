// ─── employee.spec.js ─────────────────────────────────────────────────────────
// Test Suite: OrangeHRM Employee (PIM) Module
// Tags: @regression @employee @pim
// Demonstrates: Form filling, dropdowns, checkboxes, date pickers,
//               table operations, pagination, CRUD operations
// ─────────────────────────────────────────────────────────────────────────────

import EmployeePage from "../../pages/EmployeePage";
import DashboardPage from "../../pages/DashboardPage";
import { generateEmployeeId } from "../../utils/helpers";
import { getCurrentDate, getFutureDate } from "../../utils/dateUtils";

const employeePage = new EmployeePage();
const dashboardPage = new DashboardPage();

describe("OrangeHRM Employee Module Tests", { tags: ["@regression", "@employee", "@pim"] }, () => {
  let employeeData;
  let testData;

  before(() => {
    cy.fixture("employee").then((data) => (employeeData = data));
    cy.fixture("testData").then((data) => (testData = data));
  });

  beforeEach(() => {
    cy.loginBySession(Cypress.env("username"), Cypress.env("password"));
    cy.waitForLoader();
  });

  // ══════════════════════════════════════════════════════════════════════════════
  // GROUP 1: Employee List
  // ══════════════════════════════════════════════════════════════════════════════

  context("Employee List", () => {
    beforeEach(() => {
      employeePage.navigateToEmployeeList();
      cy.waitForLoader();
    });

    it("TC_E_01 - Should display employee list @smoke", () => {
      cy.url().should("include", "pim/viewEmployeeList");
      cy.get(".oxd-table-body .oxd-table-row").should("have.length.greaterThan", 0);
    });

    it("TC_E_02 - Should display correct table columns @regression", () => {
      const expectedColumns = ["Id", "First (& Middle) Name", "Last Name", "Job Title"];
      expectedColumns.forEach((col) => {
        cy.get(".oxd-table-header").should("contain", col);
      });
    });

    it("TC_E_03 - Should display record count @regression", () => {
      cy.get(".orangehrm-horizontal-padding span")
        .invoke("text")
        .should("match", /\(\d+ Records Found\)/);
    });

    it("TC_E_04 - Should display pagination controls @regression", () => {
      cy.get(".oxd-pagination").should("be.visible");
    });
  });

  // ══════════════════════════════════════════════════════════════════════════════
  // GROUP 2: Employee Search
  // ══════════════════════════════════════════════════════════════════════════════

  context("Employee Search", () => {
    beforeEach(() => {
      employeePage.navigateToEmployeeList();
      cy.waitForLoader();
    });

    it("TC_E_05 - Should search employee by name @regression", () => {
      cy.get(".oxd-autocomplete-text-input input").type("Admin");
      cy.get(".oxd-autocomplete-option", { timeout: 10000 }).first().click();
      cy.get('[type="submit"]').click();
      cy.waitForLoader();
      cy.get(".oxd-table-body .oxd-table-row").should("have.length.greaterThan", 0);
    });

    it("TC_E_06 - Should show No Records Found for non-existent employee @regression", () => {
      cy.get(".oxd-autocomplete-text-input input").type(testData.searchTerms.invalidEmployee);
      cy.get('[type="submit"]').click();
      cy.waitForLoader();
      cy.contains("No Records Found").should("be.visible");
    });

    it("TC_E_07 - Should reset search filters @regression", () => {
      cy.get(".oxd-autocomplete-text-input input").type("Admin");
      cy.get('[type="reset"]').click();

      // Verify fields are cleared
      cy.get(".oxd-autocomplete-text-input input").should("have.value", "");
    });

    it("TC_E_08 - Should search by employment status dropdown @regression", () => {
      // Open first dropdown (Employment Status)
      cy.get(".oxd-select-wrapper").eq(0).click();
      cy.get(".oxd-select-dropdown .oxd-select-option").contains("Full-Time Permanent").click();
      cy.get('[type="submit"]').click();
      cy.waitForLoader();
    });

    it("TC_E_09 - Should filter by Include dropdown @regression", () => {
      cy.get(".oxd-select-wrapper").eq(1).click();
      cy.get(".oxd-select-dropdown .oxd-select-option").contains("Current Employees Only").click();
      cy.get('[type="submit"]').click();
      cy.waitForLoader();
    });
  });

  // ══════════════════════════════════════════════════════════════════════════════
  // GROUP 3: Add Employee
  // ══════════════════════════════════════════════════════════════════════════════

  context("Add Employee", () => {
    beforeEach(() => {
      employeePage.navigateToAddEmployee();
      cy.waitForLoader();
    });

    it("TC_E_10 - Should display add employee form @smoke", () => {
      employeePage.assertAddEmployeePageLoaded();
      cy.get('input[name="firstName"]').should("be.visible");
      cy.get('input[name="lastName"]').should("be.visible");
    });

    it("TC_E_11 - Should add a new employee @regression", () => {
      const uniqueId = generateEmployeeId();

      employeePage.enterFirstName(employeeData.newEmployee.firstName);
      employeePage.enterMiddleName(employeeData.newEmployee.middleName);
      employeePage.enterLastName(employeeData.newEmployee.lastName);

      // Clear and type employee ID
      cy.get(".oxd-form-row .oxd-input").eq(4).clear().type(uniqueId);

      cy.get('[type="submit"]').click();

      // Verify redirect to employee profile
      cy.url({ timeout: 15000 }).should("include", "pim/viewPersonalDetails");
      cy.get(".oxd-toast--success", { timeout: 10000 }).should("be.visible");
    });

    it("TC_E_12 - Should show validation errors for empty form submission @regression", () => {
      cy.get('[type="submit"]').click();
      cy.get(".oxd-input-field-error-message").should("exist");
    });

    it("TC_E_13 - Should toggle Create Login Details section @regression", () => {
      // Toggle the "Create Login Details" switch
      cy.get(".oxd-switch-input").click();
      cy.get(".oxd-switch-input").should("be.checked");

      // Verify login details form appears
      cy.get(".oxd-form-row").should("have.length.greaterThan", 3);
    });

    it("TC_E_14 - Should fill personal details with date picker @regression", () => {
      // Navigate to add employee and save first
      employeePage.enterFirstName("DateTest");
      employeePage.enterLastName("Employee");
      cy.get('[type="submit"]').click();
      cy.url({ timeout: 15000 }).should("include", "pim/viewPersonalDetails");

      // Now fill in date of birth using date picker
      cy.get('[placeholder="yyyy-dd-mm"]').first().clear().type("1990-15-01");
      cy.get('[type="submit"]').first().click();
    });
  });

  // ══════════════════════════════════════════════════════════════════════════════
  // GROUP 4: Employee Table Actions
  // ══════════════════════════════════════════════════════════════════════════════

  context("Employee Table Actions", () => {
    beforeEach(() => {
      employeePage.navigateToEmployeeList();
      cy.waitForLoader();
    });

    it("TC_E_15 - Should navigate to edit employee @regression", () => {
      cy.get(".oxd-table-body .oxd-table-row").first().within(() => {
        cy.get("button").eq(1).click(); // Edit button
      });
      cy.url().should("include", "pim/viewPersonalDetails");
    });

    it("TC_E_16 - Should open delete confirmation dialog @regression", () => {
      cy.get(".oxd-table-body .oxd-table-row").first().within(() => {
        cy.get("button").eq(0).click(); // Delete button
      });
      cy.get(".oxd-dialog-container").should("be.visible");
      cy.contains("Are you Sure?").should("be.visible");
    });

    it("TC_E_17 - Should cancel delete operation @regression", () => {
      cy.get(".oxd-table-body .oxd-table-row").first().within(() => {
        cy.get("button").eq(0).click();
      });
      cy.get(".oxd-dialog-container").should("be.visible");
      cy.contains("Cancel").click();
      cy.get(".oxd-dialog-container").should("not.exist");
    });

    it("TC_E_18 - Should select all checkboxes in table @regression", () => {
      // Click the header checkbox to select all
      cy.get(".oxd-table-header .oxd-checkbox-input").click();
      cy.get(".oxd-table-body .oxd-checkbox-input").each(($checkbox) => {
        cy.wrap($checkbox).should("be.checked");
      });

      // Deselect all
      cy.get(".oxd-table-header .oxd-checkbox-input").click();
    });

    it("TC_E_19 - Should select individual row checkbox @regression", () => {
      cy.get(".oxd-table-body .oxd-table-row").first().within(() => {
        cy.get(".oxd-checkbox-input").click();
        cy.get(".oxd-checkbox-input").should("be.checked");
      });
    });

    it("TC_E_20 - Should navigate through pagination @regression", () => {
      // Check if next page button is enabled
      cy.get(".oxd-pagination-page-item--next button").then(($btn) => {
        if (!$btn.is(":disabled")) {
          cy.wrap($btn).click();
          cy.waitForLoader();
          cy.get(".oxd-table-body .oxd-table-row").should("have.length.greaterThan", 0);
        }
      });
    });
  });

  // ══════════════════════════════════════════════════════════════════════════════
  // GROUP 5: Dropdown & Form Controls
  // ══════════════════════════════════════════════════════════════════════════════

  context("Dropdown and Form Controls", () => {
    it("TC_E_21 - Should interact with custom OrangeHRM dropdown @regression", () => {
      employeePage.navigateToEmployeeList();
      cy.waitForLoader();

      // Open and select from custom dropdown
      cy.get(".oxd-select-wrapper").eq(0).click();
      cy.get(".oxd-select-dropdown").should("be.visible");
      cy.get(".oxd-select-option").should("have.length.greaterThan", 0);
      cy.get(".oxd-select-option").first().click();
      cy.get(".oxd-select-dropdown").should("not.exist");
    });

    it("TC_E_22 - Should use native select dropdown @regression", () => {
      // Navigate to employee profile with native select (nationality)
      cy.visit("/web/index.php/pim/addEmployee");
      employeePage.enterFirstName("Select");
      employeePage.enterLastName("Test");
      cy.get('[type="submit"]').click();
      cy.url({ timeout: 15000 }).should("include", "viewPersonalDetails");

      // Use native select
      cy.get("select").first().select(1); // Select by index
    });

    it("TC_E_23 - Date picker interaction @regression", () => {
      cy.visit("/web/index.php/pim/addEmployee");
      employeePage.enterFirstName("Date");
      employeePage.enterLastName("Picker");
      cy.get('[type="submit"]').click();
      cy.url({ timeout: 15000 }).should("include", "viewPersonalDetails");

      // Type into date picker field
      const dob = "1990-15-01";
      cy.get('[placeholder="yyyy-dd-mm"]').first().clear().type(dob);
      cy.get('[placeholder="yyyy-dd-mm"]').first().should("have.value", dob);
    });
  });

  // ══════════════════════════════════════════════════════════════════════════════
  // GROUP 6: Keyboard & Mouse Events in Forms
  // ══════════════════════════════════════════════════════════════════════════════

  context("Keyboard and Mouse Events", () => {
    beforeEach(() => {
      employeePage.navigateToEmployeeList();
      cy.waitForLoader();
    });

    it("TC_E_24 - Tab through form fields using keyboard @regression", () => {
      cy.get(".oxd-autocomplete-text-input input").click();
      cy.focused().tab(); // Requires cypress-tab plugin or use type('{tab}')
      // Fallback: use type('{tab}')
      cy.get(".oxd-autocomplete-text-input input").type("{tab}");
    });

    it("TC_E_25 - Type and clear field using keyboard shortcuts @regression", () => {
      cy.get(".oxd-autocomplete-text-input input")
        .type("Test Employee")
        .should("have.value", "Test Employee");

      // Select all and delete
      cy.get(".oxd-autocomplete-text-input input").type("{selectAll}{del}").should("have.value", "");
    });

    it("TC_E_26 - Press Enter to trigger search @regression", () => {
      cy.get(".oxd-autocomplete-text-input input").type("{enter}");
      cy.waitForLoader();
    });

    it("TC_E_27 - Press Escape to close dropdown @regression", () => {
      cy.get(".oxd-select-wrapper").eq(0).click();
      cy.get(".oxd-select-dropdown").should("be.visible");
      cy.get("body").type("{esc}");
    });
  });
});
