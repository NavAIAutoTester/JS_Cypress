// ─── cypress-utilities.spec.js ───────────────────────────────────────────────
// Test Suite: Cypress Utility Commands & Browser Utilities
// Tags: @utilities @regression
//
// Covers:
//  - cy.readFile() / cy.writeFile()   File system operations
//  - cy.exec()                        Run shell/OS commands
//  - cy.task()                        Delegate to Node.js process
//  - cy.env()                         Read/write env variables
//  - cy.config()                      Access Cypress config
//  - cy.viewport()                    Responsive testing
//  - cy.reload()                      Page reload behavior
//  - cy.go()                          Browser history navigation
//  - cy.location()                    URL and location object
//  - cy.hash()                        URL hash fragment
//  - cy.title()                       Browser document title
//  - cy.document()                    Access document object
//  - cy.window()                      Access window object
//  - cy.pause() / cy.debug()          Interactive debugging
//  - cy.log()                         Custom log messages
//  - cy.screenshot()                  Screenshot options
//  - cy.url()                         URL assertions
//  - cy.getCookies() / setCookie()    Cookie operations
//  - cy.clearLocalStorage()           Storage cleanup
//  - cy.selectFile()                  File upload
//  - Conditional testing              if/else without Cypress sync issues
//  - Retry-ability patterns           Proper use of .should() over hard waits
// ─────────────────────────────────────────────────────────────────────────────

const HEROKU = "https://the-internet.herokuapp.com";

describe("Cypress Utilities & Browser Commands", {
  tags: ["@utilities", "@regression"],
}, () => {

  // ══════════════════════════════════════════════════════════════════════════════
  // GROUP 1: cy.readFile() and cy.writeFile() — File System
  // ══════════════════════════════════════════════════════════════════════════════

  context("cy.readFile() / cy.writeFile() — File Operations", () => {
    const testFilePath = "cypress/fixtures/runtime-generated.json";

    it("TC_UT_01 - Write a JSON file and verify it is created", () => {
      const data = {
        generatedAt: new Date().toISOString(),
        testId: "TC_UT_01",
        status: "pass",
      };

      cy.writeFile(testFilePath, data);

      // Verify file was created
      cy.readFile(testFilePath).should("deep.include", { testId: "TC_UT_01" });
    });

    it("TC_UT_02 - Read a fixture JSON file and use its data", () => {
      cy.readFile("cypress/fixtures/users.json").then((data) => {
        expect(data).to.have.property("validUser");
        expect(data.validUser.username).to.eq("Admin");
        cy.log("Read file: users.json — username = " + data.validUser.username);
      });
    });

    it("TC_UT_03 - Write a text file", () => {
      cy.writeFile("cypress/fixtures/runtime-log.txt", "Cypress test run started\n");
      cy.readFile("cypress/fixtures/runtime-log.txt").should("contain", "Cypress test run started");
    });

    it("TC_UT_04 - Append to an existing file", () => {
      cy.writeFile("cypress/fixtures/runtime-log.txt", "Appended line\n", { flag: "a" });
      cy.readFile("cypress/fixtures/runtime-log.txt")
        .should("contain", "Cypress test run started")
        .and("contain", "Appended line");
    });

    it("TC_UT_05 - Read a fixture using cy.fixture() (shorthand)", () => {
      cy.fixture("testData").then((data) => {
        expect(data.baseUrl).to.eq("https://opensource-demo.orangehrmlive.com");
        expect(data.expectedMessages.saveSuccess).to.eq("Successfully Saved");
      });
    });

    it("TC_UT_06 - Write and read a report summary JSON", () => {
      const summary = {
        totalTests: 148,
        passed: 140,
        failed: 8,
        skipped: 0,
        duration: "12m 34s",
        browser: Cypress.browser.name,
        timestamp: new Date().toISOString(),
      };

      cy.writeFile("cypress/reports/test-summary.json", summary);
      cy.readFile("cypress/reports/test-summary.json").then((savedSummary) => {
        expect(savedSummary.totalTests).to.eq(148);
        expect(savedSummary.browser).to.eq(Cypress.browser.name);
      });
    });
  });

  // ══════════════════════════════════════════════════════════════════════════════
  // GROUP 2: cy.exec() — Run Shell / OS Commands
  // ══════════════════════════════════════════════════════════════════════════════

  context("cy.exec() — Execute Shell Commands (Node.js process)", () => {
    it("TC_UT_07 - Execute a simple shell command", () => {
      cy.exec("echo Cypress exec test").then((result) => {
        expect(result.code).to.eq(0);
        expect(result.stdout).to.include("Cypress exec test");
        cy.log("Shell output: " + result.stdout.trim());
      });
    });

    it("TC_UT_08 - Get Node.js version via exec", () => {
      cy.exec("node --version").then((result) => {
        expect(result.code).to.eq(0);
        expect(result.stdout).to.match(/^v\d+\.\d+\.\d+/);
        cy.log("Node version: " + result.stdout.trim());
      });
    });

    it("TC_UT_09 - Get npm version via exec", () => {
      cy.exec("npm --version").then((result) => {
        expect(result.code).to.eq(0);
        expect(result.stdout.trim()).to.match(/^\d+\.\d+\.\d+/);
      });
    });

    it("TC_UT_10 - List files in a directory via exec", () => {
      cy.exec("ls cypress/fixtures || dir cypress\\fixtures").then((result) => {
        cy.log("Fixtures: " + result.stdout);
        expect(result.code).to.eq(0);
      });
    });

    it("TC_UT_11 - Run exec and fail gracefully on non-zero exit", () => {
      cy.exec("exit 1", { failOnNonZeroExit: false }).then((result) => {
        expect(result.code).to.eq(1);
        cy.log("Command exited with non-zero code — handled gracefully");
      });
    });

    it("TC_UT_12 - Create a directory via exec", () => {
      cy.exec("mkdir -p cypress/reports/exec-test || mkdir cypress\\reports\\exec-test",
        { failOnNonZeroExit: false }
      ).then((result) => {
        cy.log("mkdir exit code: " + result.code);
      });
    });
  });

  // ══════════════════════════════════════════════════════════════════════════════
  // GROUP 3: cy.task() — Node.js Process Delegation
  // ══════════════════════════════════════════════════════════════════════════════

  context("cy.task() — Delegate to Node.js Process", () => {
    it("TC_UT_13 - Log message to Node terminal via task", () => {
      cy.task("log", "Hello from Cypress cy.task() — this prints to the Node process terminal");
      cy.log("Task sent to Node.js process");
    });

    it("TC_UT_14 - Read file via task (readFileMaybe)", () => {
      cy.task("readFileMaybe", "cypress/fixtures/users.json").then((content) => {
        if (content) {
          const data = JSON.parse(content);
          expect(data.validUser.username).to.eq("Admin");
          cy.log("File read via task successfully");
        } else {
          cy.log("File not found — task returned null gracefully");
        }
      });
    });

    it("TC_UT_15 - DB query task (demonstration — no real DB required)", () => {
      cy.log("DB Task Examples (requires MSSQL connection configured):");
      cy.log("  cy.task('queryDB', { query: 'SELECT 1 AS test' })");
      cy.log("  cy.task('getUserFromDB', { username: 'Admin' })");
      cy.log("  cy.task('getEmployeeCount')");

      // The log task always works:
      cy.task("log", "DB task pattern demonstrated without real DB connection");
    });
  });

  // ══════════════════════════════════════════════════════════════════════════════
  // GROUP 4: cy.env() and cy.config() — Configuration Access
  // ══════════════════════════════════════════════════════════════════════════════

  context("cy.env() / cy.config() — Config and Environment Access", () => {
    it("TC_UT_16 - Read environment variables with Cypress.env()", () => {
      const baseUrl = Cypress.env("baseUrl");
      const username = Cypress.env("username");
      const password = Cypress.env("password");

      cy.log("baseUrl: " + baseUrl);
      cy.log("username: " + username);

      expect(baseUrl).to.include("orangehrmlive.com");
      expect(username).to.eq("Admin");
      expect(password).to.eq("admin123");
    });

    it("TC_UT_17 - Set a runtime environment variable", () => {
      Cypress.env("dynamicTestId", "TC_UT_17_" + Date.now());

      const dynamicId = Cypress.env("dynamicTestId");
      cy.log("Dynamic env var: " + dynamicId);
      expect(dynamicId).to.include("TC_UT_17_");
    });

    it("TC_UT_18 - Read Cypress configuration values with Cypress.config()", () => {
      const defaultTimeout = Cypress.config("defaultCommandTimeout");
      const baseUrl = Cypress.config("baseUrl");
      const viewportWidth = Cypress.config("viewportWidth");
      const viewportHeight = Cypress.config("viewportHeight");

      cy.log("defaultCommandTimeout: " + defaultTimeout);
      cy.log("baseUrl: " + baseUrl);
      cy.log("Viewport: " + viewportWidth + "x" + viewportHeight);

      expect(defaultTimeout).to.eq(10000);
      expect(viewportWidth).to.eq(1280);
      expect(viewportHeight).to.eq(720);
    });

    it("TC_UT_19 - Override config at runtime (temporarily)", () => {
      // Override viewport for this test only
      Cypress.config("viewportWidth", 1920);
      Cypress.config("viewportHeight", 1080);

      expect(Cypress.config("viewportWidth")).to.eq(1920);

      // Restore original
      Cypress.config("viewportWidth", 1280);
      Cypress.config("viewportHeight", 720);
    });

    it("TC_UT_20 - Access browser information via Cypress.browser", () => {
      cy.log("Browser: " + Cypress.browser.name);
      cy.log("Browser version: " + Cypress.browser.version);
      cy.log("Browser family: " + Cypress.browser.family);
      cy.log("Is headed: " + Cypress.browser.isHeaded);
      cy.log("Is headless: " + Cypress.browser.isHeadless);

      expect(Cypress.browser.name).to.be.a("string");
      expect(Cypress.browser.family).to.be.oneOf(["chromium", "firefox", "webkit"]);
    });

    it("TC_UT_21 - Access Cypress.platform and system info", () => {
      cy.log("OS Platform: " + Cypress.platform);
      cy.log("Cypress version: " + Cypress.version);

      expect(Cypress.platform).to.be.oneOf(["win32", "darwin", "linux"]);
      expect(Cypress.version).to.match(/^\d+\.\d+\.\d+/);
    });
  });

  // ══════════════════════════════════════════════════════════════════════════════
  // GROUP 5: cy.viewport() — Responsive and Cross-Device Testing
  // ══════════════════════════════════════════════════════════════════════════════

  context("cy.viewport() — Responsive / Cross-Device Testing", () => {
    const viewports = [
      { name: "Desktop 1920x1080", width: 1920, height: 1080 },
      { name: "Laptop 1280x720", width: 1280, height: 720 },
      { name: "Tablet 768x1024", width: 768, height: 1024 },
      { name: "Mobile 375x812", width: 375, height: 812 },
    ];

    viewports.forEach(({ name, width, height }) => {
      it(`TC_UT_22 - Login page is visible on ${name}`, () => {
        cy.viewport(width, height);
        cy.visit("/web/index.php/auth/login");
        cy.get('[name="username"]').should("be.visible");
        cy.get('[name="password"]').should("be.visible");
        cy.get('[type="submit"]').should("be.visible");
        cy.log(`Tested on ${name}: ${width}x${height}`);
      });
    });

    it("TC_UT_23 - Use named device presets", () => {
      cy.viewport("iphone-x");
      cy.visit("/web/index.php/auth/login");
      cy.get('[name="username"]').should("be.visible");
      cy.log("Tested on iPhone X preset");

      cy.viewport("ipad-2");
      cy.reload();
      cy.get('[name="username"]').should("be.visible");
      cy.log("Tested on iPad 2 preset");

      cy.viewport("macbook-15");
      cy.reload();
      cy.get('[name="username"]').should("be.visible");
      cy.log("Tested on MacBook 15 preset");
    });

    it("TC_UT_24 - Change orientation (landscape vs portrait)", () => {
      // Portrait (default)
      cy.viewport("iphone-x", "portrait");
      cy.visit("/web/index.php/auth/login");
      cy.get('[name="username"]').should("be.visible");
      cy.log("Portrait: " + Cypress.config("viewportWidth") + "x" + Cypress.config("viewportHeight"));

      // Landscape
      cy.viewport("iphone-x", "landscape");
      cy.reload();
      cy.get('[name="username"]').should("be.visible");
      cy.log("Landscape: " + Cypress.config("viewportWidth") + "x" + Cypress.config("viewportHeight"));

      // Restore default
      cy.viewport(1280, 720);
    });

    it("TC_UT_25 - Verify page layout adapts on mobile breakpoint", () => {
      cy.viewport(375, 812); // Mobile
      cy.visit("/web/index.php/auth/login");

      // Check that key elements are still accessible on mobile
      cy.get(".orangehrm-login-slot").should("be.visible");
      cy.get('[type="submit"]').should("be.visible");

      cy.viewport(1280, 720); // Reset
    });
  });

  // ══════════════════════════════════════════════════════════════════════════════
  // GROUP 6: cy.reload() / cy.go() — Browser Navigation
  // ══════════════════════════════════════════════════════════════════════════════

  context("cy.reload() / cy.go() — Browser Navigation", () => {
    it("TC_UT_26 - Reload the page and verify state is preserved (via session)", () => {
      cy.loginBySession(Cypress.env("username"), Cypress.env("password"));
      cy.visit("/web/index.php/dashboard/index");
      cy.url().should("include", "/dashboard");

      cy.reload();
      cy.url().should("include", "/dashboard");
      cy.get(".oxd-topbar-header-breadcrumb h6").should("contain", "Dashboard");
    });

    it("TC_UT_27 - Reload with hard refresh (bypass cache)", () => {
      cy.visit("/web/index.php/auth/login");
      cy.reload(true); // Hard reload
      cy.get('[name="username"]').should("be.visible");
    });

    it("TC_UT_28 - cy.go('back') — Navigate browser history backward", () => {
      cy.visit("/web/index.php/auth/login");
      cy.loginBySession(Cypress.env("username"), Cypress.env("password"));
      cy.visit("/web/index.php/pim/viewEmployeeList");
      cy.url().should("include", "pim/viewEmployeeList");

      cy.go("back");
      cy.url().should("not.include", "pim/viewEmployeeList");
    });

    it("TC_UT_29 - cy.go('forward') — Navigate browser history forward", () => {
      cy.visit("/web/index.php/auth/login");
      cy.loginBySession(Cypress.env("username"), Cypress.env("password"));
      cy.visit("/web/index.php/pim/viewEmployeeList");

      cy.go("back");
      cy.go("forward");
      cy.url().should("include", "pim/viewEmployeeList");
    });

    it("TC_UT_30 - cy.go(-1) and cy.go(1) numeric form", () => {
      cy.loginBySession(Cypress.env("username"), Cypress.env("password"));
      cy.visit("/web/index.php/dashboard/index");
      cy.visit("/web/index.php/pim/viewEmployeeList");

      cy.go(-1); // Same as cy.go('back')
      cy.url().should("include", "/dashboard");

      cy.go(1); // Same as cy.go('forward')
      cy.url().should("include", "pim/viewEmployeeList");
    });
  });

  // ══════════════════════════════════════════════════════════════════════════════
  // GROUP 7: cy.location() / cy.url() / cy.hash() / cy.title()
  // ══════════════════════════════════════════════════════════════════════════════

  context("cy.location() / cy.url() / cy.hash() / cy.title()", () => {
    beforeEach(() => {
      cy.visit("/web/index.php/auth/login");
    });

    it("TC_UT_31 - cy.url() — Assert the full URL", () => {
      cy.url().should("include", "orangehrmlive.com");
      cy.url().should("include", "/auth/login");
      cy.url().should("match", /https?:\/\/.*\/auth\/login/);
    });

    it("TC_UT_32 - cy.location() — Access URL parts individually", () => {
      cy.location().then((loc) => {
        cy.log("Full URL: " + loc.href);
        cy.log("Protocol: " + loc.protocol);
        cy.log("Host: " + loc.host);
        cy.log("Pathname: " + loc.pathname);
        cy.log("Search: " + loc.search);

        expect(loc.protocol).to.eq("https:");
        expect(loc.host).to.include("orangehrmlive.com");
        expect(loc.pathname).to.include("/auth/login");
      });
    });

    it("TC_UT_33 - cy.location('pathname') — Get only the path", () => {
      cy.location("pathname").should("include", "/auth/login");
    });

    it("TC_UT_34 - cy.location('host') — Get host", () => {
      cy.location("host").should("include", "orangehrmlive.com");
    });

    it("TC_UT_35 - cy.location('search') — Get query string", () => {
      cy.location("search").should("satisfy", (s) => typeof s === "string");
    });

    it("TC_UT_36 - cy.hash() — Get URL fragment (# section)", () => {
      cy.visit(`${HEROKU}/`);
      cy.hash().should("eq", ""); // No hash on this page

      // Navigate to a page with hash
      cy.visit(`${HEROKU}/#anchor-section`);
      cy.hash().should("eq", "#anchor-section");
    });

    it("TC_UT_37 - cy.title() — Assert browser tab title", () => {
      cy.title().should("eq", "OrangeHRM");
      cy.title().should("be.a", "string").and("not.be.empty");
    });
  });

  // ══════════════════════════════════════════════════════════════════════════════
  // GROUP 8: cy.document() and cy.window()
  // ══════════════════════════════════════════════════════════════════════════════

  context("cy.document() / cy.window() — DOM and Window Access", () => {
    beforeEach(() => {
      cy.visit("/web/index.php/auth/login");
    });

    it("TC_UT_38 - cy.document() — Get the document object", () => {
      cy.document().should("have.property", "charset", "UTF-8");
      cy.document().its("title").should("eq", "OrangeHRM");
      cy.document().its("readyState").should("eq", "complete");
    });

    it("TC_UT_39 - cy.window() — Access the window object", () => {
      cy.window().should("have.property", "document");
      cy.window().should("have.property", "navigator");
      cy.window().should("have.property", "location");

      cy.window().its("navigator.language").then((lang) => {
        cy.log("Browser language: " + lang);
        expect(lang).to.be.a("string");
      });
    });

    it("TC_UT_40 - Access window.innerWidth and innerHeight", () => {
      cy.window().then((win) => {
        cy.log(`Window size: ${win.innerWidth}x${win.innerHeight}`);
        expect(win.innerWidth).to.be.greaterThan(0);
        expect(win.innerHeight).to.be.greaterThan(0);
      });
    });

    it("TC_UT_41 - Manipulate localStorage via cy.window()", () => {
      cy.window().then((win) => {
        win.localStorage.setItem("cy_test", "cypress_value");
        expect(win.localStorage.getItem("cy_test")).to.eq("cypress_value");
        win.localStorage.removeItem("cy_test");
        expect(win.localStorage.getItem("cy_test")).to.be.null;
      });
    });

    it("TC_UT_42 - cy.clearLocalStorage() — Clear all localStorage", () => {
      cy.window().then((win) => {
        win.localStorage.setItem("k1", "v1");
        win.localStorage.setItem("k2", "v2");
      });

      cy.clearLocalStorage();

      cy.window().then((win) => {
        expect(win.localStorage.length).to.eq(0);
      });
    });

    it("TC_UT_43 - cy.clearLocalStorage() — Clear by key pattern", () => {
      cy.window().then((win) => {
        win.localStorage.setItem("cypress_key1", "value1");
        win.localStorage.setItem("other_key", "value2");
      });

      cy.clearLocalStorage(/cypress_.*/);

      cy.window().then((win) => {
        expect(win.localStorage.getItem("other_key")).to.eq("value2");
        expect(win.localStorage.getItem("cypress_key1")).to.be.null;
      });
    });
  });

  // ══════════════════════════════════════════════════════════════════════════════
  // GROUP 9: cy.screenshot() — Screenshot Options
  // ══════════════════════════════════════════════════════════════════════════════

  context("cy.screenshot() — Screenshot Capture Options", () => {
    beforeEach(() => {
      cy.loginBySession(Cypress.env("username"), Cypress.env("password"));
      cy.visit("/web/index.php/dashboard/index");
    });

    it("TC_UT_44 - Full-page screenshot", () => {
      cy.screenshot("TC_UT_44_full_page", { capture: "fullPage" });
      cy.log("Full-page screenshot saved");
    });

    it("TC_UT_45 - Viewport screenshot (visible area only)", () => {
      cy.screenshot("TC_UT_45_viewport", { capture: "viewport" });
    });

    it("TC_UT_46 - Screenshot of a specific element", () => {
      cy.get(".oxd-sidepanel").screenshot("TC_UT_46_sidebar_only");
    });

    it("TC_UT_47 - Screenshot with blackout on sensitive element", () => {
      cy.screenshot("TC_UT_47_with_blackout", {
        capture: "fullPage",
        blackout: [".oxd-userdropdown-tab"], // Mask sensitive area
      });
    });

    it("TC_UT_48 - Screenshot with custom padding", () => {
      cy.get(".oxd-topbar-header-breadcrumb")
        .screenshot("TC_UT_48_breadcrumb_padded", { padding: [20, 40] });
    });

    it("TC_UT_49 - Screenshot with clip (bounding box)", () => {
      cy.screenshot("TC_UT_49_clipped_area", {
        capture: "viewport",
        clip: { x: 0, y: 0, width: 640, height: 360 },
      });
    });
  });

  // ══════════════════════════════════════════════════════════════════════════════
  // GROUP 10: cy.log() and cy.pause() / cy.debug()
  // ══════════════════════════════════════════════════════════════════════════════

  context("cy.log() / cy.pause() / cy.debug() — Debugging Tools", () => {
    it("TC_UT_50 - cy.log() — Write custom messages to Cypress log", () => {
      cy.log("Starting TC_UT_50");
      cy.log("This message appears in the Cypress Test Runner command log");
      cy.log("Useful for debugging: " + JSON.stringify({ test: "TC_UT_50", status: "running" }));

      cy.visit("/web/index.php/auth/login");
      cy.get('[name="username"]').then(($el) => {
        cy.log("Username field found. Tag: " + $el[0].tagName + ", Name: " + $el.attr("name"));
      });
    });

    it("TC_UT_51 - cy.debug() — Print subject to console (for debugging)", () => {
      cy.visit("/web/index.php/auth/login");

      // .debug() logs the current subject to the browser devtools console
      // It does not pause execution like .pause()
      cy.get('[name="username"]')
        .debug() // Logs element details to console
        .should("be.visible");

      cy.log("cy.debug() printed element details to the browser console");
    });

    it("TC_UT_52 - cy.pause() — Pause execution for manual inspection (commented for CI)", () => {
      cy.visit("/web/index.php/auth/login");
      cy.get('[name="username"]').should("be.visible");

      // cy.pause() is useful for debugging in the Test Runner (interactive mode)
      // Uncomment below when running locally in headed mode:
      // cy.pause();  // Test runner pauses here — press Play button to continue
      // cy.get('[name="username"]').type('Admin');

      cy.log("cy.pause() pauses execution in the Test Runner GUI for manual inspection");
      cy.log("Use it during development — remove from CI runs");
    });
  });

  // ══════════════════════════════════════════════════════════════════════════════
  // GROUP 11: Conditional Testing (Anti-Patterns Awareness)
  // ══════════════════════════════════════════════════════════════════════════════

  context("Conditional Testing — Handling Dynamic UI Safely", () => {
    it("TC_UT_53 - Conditional: Check if element exists before acting", () => {
      cy.loginBySession(Cypress.env("username"), Cypress.env("password"));
      cy.visit("/web/index.php/dashboard/index");

      // Safe conditional: check using DOM synchronously via .then()
      cy.get("body").then(($body) => {
        if ($body.find(".oxd-toast").length > 0) {
          cy.get(".oxd-toast").should("not.exist");
          cy.log("Toast was visible — waited for it to disappear");
        } else {
          cy.log("No toast present — continuing");
        }
      });
    });

    it("TC_UT_54 - Conditional: Handle optional cookie notice / popup", () => {
      cy.visit(`${HEROKU}/`);

      cy.get("body").then(($body) => {
        if ($body.find("#cookie-notice").length > 0) {
          cy.get("#cookie-notice button").click();
          cy.log("Cookie notice dismissed");
        } else {
          cy.log("No cookie notice — continuing normally");
        }
      });
    });

    it("TC_UT_55 - Conditional: Test based on browser type", () => {
      if (Cypress.browser.name === "firefox") {
        cy.log("Executing Firefox-specific test path");
      } else if (Cypress.browser.name === "chrome") {
        cy.log("Executing Chrome-specific test path");
      } else if (Cypress.browser.name === "edge") {
        cy.log("Executing Edge-specific test path");
      } else {
        cy.log("Executing default test path for: " + Cypress.browser.name);
      }

      // Generic assertion that works on all browsers
      cy.visit("/web/index.php/auth/login");
      cy.get('[name="username"]').should("be.visible");
    });

    it("TC_UT_56 - Conditional: Test based on environment", () => {
      const username = Cypress.env("username");

      if (username === "Admin") {
        cy.log("Running as Admin — full access tests");
      } else {
        cy.log("Running as limited user — restricted tests");
      }

      expect(username).to.be.a("string");
    });
  });

  // ══════════════════════════════════════════════════════════════════════════════
  // GROUP 12: Retry-Ability and Flake Prevention Patterns
  // ══════════════════════════════════════════════════════════════════════════════

  context("Retry-Ability — Avoiding Flaky Tests", () => {
    it("TC_UT_57 - Good: Use .should() instead of cy.wait() for dynamic content", () => {
      cy.visit(`${HEROKU}/dynamic_loading/1`);

      cy.contains("Start").click();

      // BAD pattern (avoid):
      // cy.wait(5000);  // Hard-coded wait — fragile
      // cy.get('#finish h4').should('be.visible');

      // GOOD pattern — Cypress retries this assertion for up to 15 seconds
      cy.get("#finish h4", { timeout: 15000 }).should("be.visible").and("contain", "Hello World!");
    });

    it("TC_UT_58 - Use .should() callback for complex retry logic", () => {
      cy.loginBySession(Cypress.env("username"), Cypress.env("password"));
      cy.visit("/web/index.php/pim/viewEmployeeList");

      // Retry until the table has at least 1 row
      cy.get(".oxd-table-body", { timeout: 15000 }).should(($tbody) => {
        const rowCount = $tbody.find(".oxd-table-row").length;
        expect(rowCount, "Table should have rows").to.be.greaterThan(0);
      });
    });

    it("TC_UT_59 - Use .invoke('text') to retry on text content", () => {
      cy.loginBySession(Cypress.env("username"), Cypress.env("password"));
      cy.visit("/web/index.php/dashboard/index");

      // This assertion auto-retries until the text matches
      cy.get(".oxd-topbar-header-breadcrumb h6")
        .invoke("text")
        .should("include", "Dashboard");
    });

    it("TC_UT_60 - Prevent test pollution with proper cleanup", () => {
      cy.visit("/web/index.php/auth/login");

      // Ensure no stale cookies interfere
      cy.clearCookies();
      cy.clearLocalStorage();

      cy.reload();
      cy.get('[name="username"]').should("be.visible");
      cy.log("Page state cleaned — no stale data from previous tests");
    });
  });

  // ══════════════════════════════════════════════════════════════════════════════
  // GROUP 13: cy.selectFile() — File Upload
  // ══════════════════════════════════════════════════════════════════════════════

  context("cy.selectFile() — File Upload", () => {
    it("TC_UT_61 - Upload file using selectFile with Buffer", () => {
      cy.visit(`${HEROKU}/upload`);

      cy.get("#file-upload").selectFile({
        contents: Cypress.Buffer.from("Hello from Cypress selectFile!"),
        fileName: "cypress-upload.txt",
        mimeType: "text/plain",
        lastModified: Date.now(),
      });

      cy.get("#file-submit").click();
      cy.get("#uploaded-files").should("contain", "cypress-upload");
    });

    it("TC_UT_62 - Upload a fixture file", () => {
      cy.visit(`${HEROKU}/upload`);

      // Upload an actual file from the fixtures folder
      cy.get("#file-upload").selectFile("cypress/fixtures/users.json");
      cy.get("#file-submit").click();
      cy.get("#uploaded-files").should("contain", "users.json");
    });

    it("TC_UT_63 - Upload file via drag-and-drop", () => {
      cy.visit(`${HEROKU}/upload`);

      cy.get("#drag-drop-upload").selectFile({
        contents: Cypress.Buffer.from("drag drop upload test content"),
        fileName: "drag-drop-file.txt",
      }, { action: "drag-drop" });

      cy.log("File uploaded via drag-and-drop action");
    });
  });
});
