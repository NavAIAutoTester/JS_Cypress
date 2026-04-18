const { defineConfig } = require("cypress");
const mssql = require("mssql");

module.exports = defineConfig({
  // ─── Reporter Configuration ─────────────────────────────────────────────────
  reporter: "cypress-mochawesome-reporter",
  reporterOptions: {
    charts: true,
    reportPageTitle: "OrangeHRM Automation Report",
    embeddedScreenshots: true,
    inlineAssets: true,
    saveAllAttempts: false,
    reportDir: "cypress/reports/html",
    overwrite: false,
    html: true,
    json: true,
    jsonDir: "cypress/reports/json",
  },

  // ─── E2E Configuration ───────────────────────────────────────────────────────
  e2e: {
    baseUrl: "https://opensource-demo.orangehrmlive.com",
    specPattern: "cypress/e2e/**/*.spec.js",
    supportFile: "cypress/support/e2e.js",
    fixturesFolder: "cypress/fixtures",
    screenshotsFolder: "cypress/screenshots",
    videosFolder: "cypress/videos",

    // ─── Timeouts ─────────────────────────────────────────────────────────────
    defaultCommandTimeout: 10000,
    pageLoadTimeout: 30000,
    requestTimeout: 10000,
    responseTimeout: 30000,
    execTimeout: 60000,
    taskTimeout: 60000,

    // ─── Video & Screenshot ───────────────────────────────────────────────────
    video: true,
    videoCompression: 32,
    screenshotOnRunFailure: true,
    trashAssetsBeforeRuns: true,

    // ─── Viewport ─────────────────────────────────────────────────────────────
    viewportWidth: 1280,
    viewportHeight: 720,

    // ─── Retry Configuration ──────────────────────────────────────────────────
    retries: {
      runMode: 1,
      openMode: 0,
    },

    // ─── Environment Variables ────────────────────────────────────────────────
    env: {
      baseUrl: "https://opensource-demo.orangehrmlive.com",
      username: "Admin",
      password: "admin123",
      grepTags: "",

      // MSSQL DB Config (update with your DB details)
      db_server: "localhost",
      db_database: "OrangeHRM_DB",
      db_user: "sa",
      db_password: "YourPassword@123",
      db_port: 1433,
    },

    // ─── Tasks (Node.js process communication) ────────────────────────────────
    setupNodeEvents(on, config) {
      // Mochawesome reporter plugin
      require("cypress-mochawesome-reporter/plugin")(on);

      // Grep plugin for test tagging
      require("@cypress/grep/src/plugin")(config);

      // ─── Custom Tasks ───────────────────────────────────────────────────────
      on("task", {
        // ── Log to Terminal ──────────────────────────────────────────────────
        log(message) {
          console.log(message);
          return null;
        },

        // ── MSSQL: Execute any SQL query ────────────────────────────────────
        async queryDB({ query }) {
          const dbConfig = {
            server: config.env.db_server,
            database: config.env.db_database,
            user: config.env.db_user,
            password: config.env.db_password,
            port: parseInt(config.env.db_port),
            options: {
              encrypt: false,
              trustServerCertificate: true,
            },
          };
          try {
            await mssql.connect(dbConfig);
            const result = await mssql.query(query);
            await mssql.close();
            return result.recordset;
          } catch (err) {
            await mssql.close();
            throw new Error(`DB Task Error: ${err.message}`);
          }
        },

        // ── MSSQL: Get user by username ─────────────────────────────────────
        async getUserFromDB({ username }) {
          const dbConfig = {
            server: config.env.db_server,
            database: config.env.db_database,
            user: config.env.db_user,
            password: config.env.db_password,
            port: parseInt(config.env.db_port),
            options: {
              encrypt: false,
              trustServerCertificate: true,
            },
          };
          try {
            await mssql.connect(dbConfig);
            const result = await mssql.query(
              `SELECT * FROM hs_hr_users WHERE user_name = '${username}'`
            );
            await mssql.close();
            return result.recordset[0] || null;
          } catch (err) {
            await mssql.close();
            throw new Error(`DB Task Error: ${err.message}`);
          }
        },

        // ── MSSQL: Get employee count ────────────────────────────────────────
        async getEmployeeCount() {
          const dbConfig = {
            server: config.env.db_server,
            database: config.env.db_database,
            user: config.env.db_user,
            password: config.env.db_password,
            port: parseInt(config.env.db_port),
            options: {
              encrypt: false,
              trustServerCertificate: true,
            },
          };
          try {
            await mssql.connect(dbConfig);
            const result = await mssql.query(
              "SELECT COUNT(*) AS count FROM hs_hr_employee"
            );
            await mssql.close();
            return result.recordset[0].count;
          } catch (err) {
            await mssql.close();
            throw new Error(`DB Task Error: ${err.message}`);
          }
        },

        // ── Read file ────────────────────────────────────────────────────────
        readFileMaybe(filename) {
          const fs = require("fs");
          if (fs.existsSync(filename)) {
            return fs.readFileSync(filename, "utf8");
          }
          return null;
        },
      });

      // ─── Browser Launch Options ─────────────────────────────────────────────
      on("before:browser:launch", (browser, launchOptions) => {
        if (browser.name === "chrome" || browser.name === "edge") {
          launchOptions.args.push("--disable-dev-shm-usage");
          launchOptions.args.push("--no-sandbox");
          launchOptions.args.push("--disable-gpu");
          launchOptions.args.push("--window-size=1280,720");
        }
        if (browser.name === "firefox") {
          launchOptions.preferences["media.navigator.streams.fake"] = true;
        }
        return launchOptions;
      });

      return config;
    },
  },
});
