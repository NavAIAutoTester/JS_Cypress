// ─── helpers.js ───────────────────────────────────────────────────────────────
// General helper/utility functions used across specs.
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Generate a random string of given length
 * @param {number} length
 * @returns {string}
 */
const randomString = (length = 8) => {
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
  let result = "";
  for (let i = 0; i < length; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return result;
};

/**
 * Generate a random number between min and max (inclusive)
 * @param {number} min
 * @param {number} max
 * @returns {number}
 */
const randomNumber = (min = 1000, max = 9999) => {
  return Math.floor(Math.random() * (max - min + 1)) + min;
};

/**
 * Generate a unique employee ID using timestamp
 * @returns {string} e.g. "EMP1712345678"
 */
const generateEmployeeId = () => {
  return `EMP${Date.now()}`.substring(0, 10);
};

/**
 * Generate a unique test email
 * @param {string} prefix
 * @returns {string}
 */
const generateEmail = (prefix = "test") => {
  return `${prefix}_${Date.now()}@cypress.test`;
};

/**
 * Generate a unique username for login creation
 * @returns {string}
 */
const generateUsername = () => {
  return `user_${randomString(5)}_${randomNumber(100, 999)}`;
};

/**
 * Pad a number with leading zeros
 * @param {number} num
 * @param {number} size
 * @returns {string}
 */
const padNumber = (num, size = 2) => {
  return String(num).padStart(size, "0");
};

/**
 * Wait for a fixed amount of time (use sparingly; prefer explicit waits)
 * @param {number} ms - milliseconds
 */
const sleep = (ms) => {
  return new Promise((resolve) => setTimeout(resolve, ms));
};

/**
 * Log message with timestamp prefix to Cypress log
 * @param {string} message
 */
const logWithTimestamp = (message) => {
  const now = new Date().toISOString();
  cy.log(`[${now}] ${message}`);
};

/**
 * Pick a random item from an array
 * @param {Array} arr
 * @returns {any}
 */
const randomPick = (arr) => {
  return arr[Math.floor(Math.random() * arr.length)];
};

/**
 * Check if a string contains only alphanumeric characters
 * @param {string} str
 * @returns {boolean}
 */
const isAlphanumeric = (str) => /^[a-zA-Z0-9]+$/.test(str);

/**
 * Truncate a string to a maximum length
 * @param {string} str
 * @param {number} maxLength
 * @returns {string}
 */
const truncate = (str, maxLength = 50) => {
  return str.length > maxLength ? str.substring(0, maxLength) + "..." : str;
};

module.exports = {
  randomString,
  randomNumber,
  generateEmployeeId,
  generateEmail,
  generateUsername,
  padNumber,
  sleep,
  logWithTimestamp,
  randomPick,
  isAlphanumeric,
  truncate,
};
