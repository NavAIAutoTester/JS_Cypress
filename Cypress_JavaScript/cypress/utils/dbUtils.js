// ─── dbUtils.js ───────────────────────────────────────────────────────────────
// Database utility functions for MSSQL integration.
// These functions use cy.task() to communicate with the Node.js process
// defined in cypress.config.js (tasks section).
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Execute any SQL query and return the result
 * @param {string} query - SQL query to execute
 * @returns Cypress chainable with recordset array
 *
 * Example:
 *   dbUtils.executeQuery("SELECT * FROM hs_hr_users WHERE user_name = 'Admin'")
 *     .then((rows) => {
 *       expect(rows).to.have.length.greaterThan(0);
 *       expect(rows[0].user_name).to.equal('Admin');
 *     });
 */
const executeQuery = (query) => {
  return cy.task("queryDB", { query });
};

/**
 * Get a user record from the database by username
 * @param {string} username
 * @returns Cypress chainable with user object or null
 *
 * Example:
 *   dbUtils.getUserByUsername('Admin').then((user) => {
 *     expect(user).to.not.be.null;
 *     expect(user.user_name).to.equal('Admin');
 *   });
 */
const getUserByUsername = (username) => {
  return cy.task("getUserFromDB", { username });
};

/**
 * Get total employee count from database
 * @returns Cypress chainable with count number
 *
 * Example:
 *   dbUtils.getEmployeeCount().then((count) => {
 *     expect(count).to.be.greaterThan(0);
 *   });
 */
const getEmployeeCount = () => {
  return cy.task("getEmployeeCount");
};

/**
 * Verify employee exists in DB by first and last name
 * @param {string} firstName
 * @param {string} lastName
 *
 * Example:
 *   dbUtils.verifyEmployeeInDB('John', 'Doe').then((rows) => {
 *     expect(rows).to.have.length.greaterThan(0);
 *   });
 */
const verifyEmployeeInDB = (firstName, lastName) => {
  const query = `
    SELECT * FROM hs_hr_employee 
    WHERE emp_firstname = '${firstName}' 
    AND emp_lastname = '${lastName}'
  `;
  return executeQuery(query);
};

/**
 * Get all admin users from database
 *
 * Example:
 *   dbUtils.getAdminUsers().then((users) => {
 *     expect(users.length).to.be.greaterThan(0);
 *   });
 */
const getAdminUsers = () => {
  return executeQuery(
    "SELECT * FROM hs_hr_users WHERE user_role_id = (SELECT id FROM ohrm_user_role WHERE name = 'Admin')"
  );
};

/**
 * Log a message to terminal via task
 * @param {string} message
 */
const logToTerminal = (message) => {
  return cy.task("log", message);
};

/**
 * Example: Full DB validation workflow
 * 1. Login via UI
 * 2. Add employee via UI
 * 3. Validate employee exists in DB
 *
 * Usage in spec:
 *   import * as dbUtils from '../../utils/dbUtils';
 *   dbUtils.verifyEmployeeInDB('Cypress', 'TestUser').then((rows) => {
 *     expect(rows).to.have.length(1);
 *   });
 */

module.exports = {
  executeQuery,
  getUserByUsername,
  getEmployeeCount,
  verifyEmployeeInDB,
  getAdminUsers,
  logToTerminal,
};
