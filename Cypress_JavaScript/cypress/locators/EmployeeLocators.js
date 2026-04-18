// ─── EmployeeLocators.js ──────────────────────────────────────────────────────
// All UI element locators for the Employee (PIM) module.
// ─────────────────────────────────────────────────────────────────────────────

const EmployeeLocators = {
  // ── PIM Sub-navigation ─────────────────────────────────────────────────────
  employeeListTab: 'a[href="/web/index.php/pim/viewEmployeeList"]',
  addEmployeeTab: 'a[href="/web/index.php/pim/addEmployee"]',
  reportsTab: 'a[href="/web/index.php/pim/viewDefinedPredefinedReports"]',

  // ── Employee List / Search ─────────────────────────────────────────────────
  searchForm: ".oxd-form",
  searchButton: 'button[type="submit"]',
  resetButton: 'button[type="reset"]',
  employeeTable: ".oxd-table",
  tableRows: ".oxd-table-body .oxd-table-row",
  tableHeader: ".oxd-table-header",
  recordCount: ".orangehrm-horizontal-padding span",

  // ── Search Fields ──────────────────────────────────────────────────────────
  employeeNameInput: ".oxd-autocomplete-text-input input",
  employeeIdInput: "input.oxd-input:nth-of-type(2)",
  employmentStatusDropdown: ".oxd-select-text",
  includeDropdown: ".oxd-select-wrapper:nth-of-type(1) .oxd-select-text",
  jobTitleDropdown: ".oxd-select-wrapper:nth-of-type(2) .oxd-select-text",
  subUnitDropdown: ".oxd-select-wrapper:nth-of-type(3) .oxd-select-text",

  // ── Add Employee Form ──────────────────────────────────────────────────────
  firstNameInput: 'input[name="firstName"]',
  middleNameInput: 'input[name="middleName"]',
  lastNameInput: 'input[name="lastName"]',
  employeeIdField: ".oxd-form-row .oxd-input:last-of-type",
  createLoginToggle: ".oxd-switch-input",

  // ── Employee Personal Details ──────────────────────────────────────────────
  dobInput: 'input[placeholder="yyyy-dd-mm"]',
  nationalityDropdown: "select#nationality",
  maritalStatusDropdown: "select#marital_status",
  genderMale: 'input[id="personal_optionF"]',
  genderFemale: 'input[id="personal_optionM"]',

  // ── Action buttons in table ────────────────────────────────────────────────
  editButton: 'button[title="Edit"]',
  deleteButton: 'button[title="Delete"]',
  confirmDeleteButton: ".oxd-button--label-danger",
  cancelDeleteButton: ".oxd-button--ghost",

  // ── Pagination ─────────────────────────────────────────────────────────────
  paginationPrev: ".oxd-pagination-page-item--previous button",
  paginationNext: ".oxd-pagination-page-item--next button",
  paginationInfo: ".oxd-pagination-page-item input",

  // ── Save button (generic) ──────────────────────────────────────────────────
  saveButton: 'button[type="submit"]',
  cancelButton: 'button[type="button"]',

  // ── Success/Error messages ─────────────────────────────────────────────────
  successToast: ".oxd-toast--success",
  errorToast: ".oxd-toast--error",
  toastMessage: ".oxd-toast-content p:nth-of-type(2)",

  // ── Employee Profile tabs ──────────────────────────────────────────────────
  personalDetailsTab: 'a[href*="viewPersonalDetails"]',
  contactDetailsTab: 'a[href*="viewContactDetails"]',
  emergencyContactTab: 'a[href*="viewEmergencyContacts"]',
  dependentsTab: 'a[href*="viewDependents"]',
  immigrationTab: 'a[href*="viewImmigration"]',
  jobTab: 'a[href*="viewJobDetails"]',
  salaryTab: 'a[href*="viewSalaryList"]',
  taxTab: 'a[href*="viewTaxExemptions"]',
  reportToTab: 'a[href*="viewReportTo"]',
  qualificationsTab: 'a[href*="viewQualifications"]',
};

module.exports = EmployeeLocators;
