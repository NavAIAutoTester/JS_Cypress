// ─── dateUtils.js ─────────────────────────────────────────────────────────────
// Date and time utility functions for test data generation.
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Get current date in MM/DD/YYYY format (OrangeHRM input format)
 * @returns {string} formatted date
 */
const getCurrentDate = () => {
  const today = new Date();
  const mm = String(today.getMonth() + 1).padStart(2, "0");
  const dd = String(today.getDate()).padStart(2, "0");
  const yyyy = today.getFullYear();
  return `${mm}/${dd}/${yyyy}`;
};

/**
 * Get current date in YYYY-MM-DD format
 * @returns {string}
 */
const getCurrentDateISO = () => {
  return new Date().toISOString().split("T")[0];
};

/**
 * Get a future date by adding days to today
 * @param {number} days - number of days to add
 * @returns {string} MM/DD/YYYY
 */
const getFutureDate = (days) => {
  const date = new Date();
  date.setDate(date.getDate() + days);
  const mm = String(date.getMonth() + 1).padStart(2, "0");
  const dd = String(date.getDate()).padStart(2, "0");
  const yyyy = date.getFullYear();
  return `${mm}/${dd}/${yyyy}`;
};

/**
 * Get a past date by subtracting days from today
 * @param {number} days - number of days to subtract
 * @returns {string} MM/DD/YYYY
 */
const getPastDate = (days) => {
  const date = new Date();
  date.setDate(date.getDate() - days);
  const mm = String(date.getMonth() + 1).padStart(2, "0");
  const dd = String(date.getDate()).padStart(2, "0");
  const yyyy = date.getFullYear();
  return `${mm}/${dd}/${yyyy}`;
};

/**
 * Get a random date of birth for a person between 25 and 60 years old
 * @returns {string} MM/DD/YYYY
 */
const getRandomDOB = () => {
  const now = new Date();
  const maxAge = 60;
  const minAge = 25;
  const age = Math.floor(Math.random() * (maxAge - minAge + 1)) + minAge;
  const year = now.getFullYear() - age;
  const month = Math.floor(Math.random() * 12) + 1;
  const day = Math.floor(Math.random() * 28) + 1;
  const mm = String(month).padStart(2, "0");
  const dd = String(day).padStart(2, "0");
  return `${mm}/${dd}/${year}`;
};

/**
 * Get current timestamp string (for unique test data)
 * @returns {string} e.g. "20240408_143052"
 */
const getTimestamp = () => {
  const now = new Date();
  const yyyy = now.getFullYear();
  const mm = String(now.getMonth() + 1).padStart(2, "0");
  const dd = String(now.getDate()).padStart(2, "0");
  const hh = String(now.getHours()).padStart(2, "0");
  const min = String(now.getMinutes()).padStart(2, "0");
  const ss = String(now.getSeconds()).padStart(2, "0");
  return `${yyyy}${mm}${dd}_${hh}${min}${ss}`;
};

/**
 * Format a date string from YYYY-MM-DD to MM/DD/YYYY
 * @param {string} isoDate - date in YYYY-MM-DD format
 * @returns {string} MM/DD/YYYY
 */
const formatToInputDate = (isoDate) => {
  const [yyyy, mm, dd] = isoDate.split("-");
  return `${mm}/${dd}/${yyyy}`;
};

/**
 * Format a date string from MM/DD/YYYY to YYYY-MM-DD
 * @param {string} inputDate - date in MM/DD/YYYY format
 * @returns {string} YYYY-MM-DD
 */
const formatToISODate = (inputDate) => {
  const [mm, dd, yyyy] = inputDate.split("/");
  return `${yyyy}-${mm}-${dd}`;
};

module.exports = {
  getCurrentDate,
  getCurrentDateISO,
  getFutureDate,
  getPastDate,
  getRandomDOB,
  getTimestamp,
  formatToInputDate,
  formatToISODate,
};
