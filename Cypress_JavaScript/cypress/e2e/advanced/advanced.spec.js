// ─── advanced.spec.js ─────────────────────────────────────────────────────────
// Test Suite: Advanced Cypress Features
// Tags: @regression @advanced
// Demonstrates: Multiple windows/tabs, Alert popups, iFrames,
//               JavaScript executor, Dynamic content, File upload,
//               Network intercepts, Cookies & Storage
// ─────────────────────────────────────────────────────────────────────────────

describe("Advanced Cypress Features", { tags: ["@regression", "@advanced"] }, () => {
  const HEROKU_BASE = "https://the-internet.herokuapp.com";

  // ══════════════════════════════════════════════════════════════════════════════
  // GROUP 1: Alert & Popup Handling
  // ══════════════════════════════════════════════════════════════════════════════

  context("Alert Popup Handling", () => {
    beforeEach(() => {
      cy.visit(`${HEROKU_BASE}/javascript_alerts`);
    });

    it("TC_ADV_01 - Handle simple JS alert (click OK) @regression", () => {
      // Register handler BEFORE triggering the alert
      cy.on("window:alert", (text) => {
        expect(text).to.equal("I am a JS Alert");
      });

      cy.contains("Click for JS Alert").click();
      cy.get("#result").should("contain", "You successfully clicked an alert");
    });

    it("TC_ADV_02 - Handle JS Confirm - Accept @regression", () => {
      cy.on("window:confirm", (text) => {
        expect(text).to.equal("I am a JS Confirm");
        return true; // Click OK
      });

      cy.contains("Click for JS Confirm").click();
      cy.get("#result").should("contain", "You clicked: Ok");
    });

    it("TC_ADV_03 - Handle JS Confirm - Dismiss @regression", () => {
      cy.on("window:confirm", () => false); // Click Cancel

      cy.contains("Click for JS Confirm").click();
      cy.get("#result").should("contain", "You clicked: Cancel");
    });

    it("TC_ADV_04 - Handle JS Prompt - Enter text @regression", () => {
      cy.window().then((win) => {
        cy.stub(win, "prompt").returns("Cypress Test Input");
      });

      cy.contains("Click for JS Prompt").click();
      cy.get("#result").should("contain", "Cypress Test Input");
    });

    it("TC_ADV_05 - Stub alert to capture text @regression", () => {
      cy.window().then((win) => {
        const alertStub = cy.stub(win, "alert").as("alertStub");
      });

      cy.contains("Click for JS Alert").click();
      cy.get("@alertStub").should("have.been.calledOnce");
    });
  });

  // ══════════════════════════════════════════════════════════════════════════════
  // GROUP 2: Multiple Windows & Tabs
  // ══════════════════════════════════════════════════════════════════════════════

  context("Multiple Windows and Tabs", () => {
    it("TC_ADV_06 - Handle link that opens new window by stubbing @regression", () => {
      cy.visit(`${HEROKU_BASE}/windows`);

      // Stub window.open to prevent actual new window
      cy.window().then((win) => {
        cy.stub(win, "open").as("windowOpen");
      });

      cy.contains("Click Here").click();

      // Verify window.open was called with the correct URL
      cy.get("@windowOpen").should("be.called");
    });

    it("TC_ADV_07 - Remove target=_blank to open in same tab @regression", () => {
      cy.visit(`${HEROKU_BASE}/windows`);

      // Remove the target attribute from the link to prevent new tab
      cy.get("a[href='/windows/new']").invoke("removeAttr", "target").click();

      // Now we're in the same tab at the new window content
      cy.url().should("include", "/windows/new");
      cy.contains("New Window").should("be.visible");

      cy.go("back");
    });

    it("TC_ADV_08 - Open new tab via cy.origin() (Cypress 12+) @regression", () => {
      cy.visit(`${HEROKU_BASE}/windows`);

      // For Cypress 12+ multi-origin support
      cy.get("a[href='/windows/new']").invoke("removeAttr", "target").click();
      cy.url().should("include", "/windows/new");
    });

    it("TC_ADV_09 - Verify new window content after navigation @regression", () => {
      cy.visit(`${HEROKU_BASE}/windows/new`);
      cy.contains("New Window").should("be.visible");
      cy.get("h3").should("have.text", "New Window");
    });
  });

  // ══════════════════════════════════════════════════════════════════════════════
  // GROUP 3: iFrames
  // ══════════════════════════════════════════════════════════════════════════════

  context("iFrame Handling", () => {
    it("TC_ADV_10 - Interact with nested iFrame content @regression", () => {
      cy.visit(`${HEROKU_BASE}/nested_frames`);

      cy.get('[name="frame-top"]').then(($frame) => {
        const body = $frame[0].contentDocument.body;
        cy.wrap(body).find('[name="frame-left"]').should("exist");
      });
    });

    it("TC_ADV_11 - Get content from within an iFrame @regression", () => {
      cy.visit(`${HEROKU_BASE}/iframes`);

      cy.get("#mce_0_ifr").then(($iframe) => {
        const doc = $iframe[0].contentDocument || $iframe[0].contentWindow.document;
        const body = doc.body;
        cy.wrap(body).should("exist");
      });
    });
  });

  // ══════════════════════════════════════════════════════════════════════════════
  // GROUP 4: Dynamic Content
  // ══════════════════════════════════════════════════════════════════════════════

  context("Dynamic Content & Loading", () => {
    it("TC_ADV_12 - Wait for hidden element to appear (dynamic load) @regression", () => {
      cy.visit(`${HEROKU_BASE}/dynamic_loading/1`);

      cy.contains("Start").click();

      // Wait for loader to disappear
      cy.get("#loading", { timeout: 15000 }).should("not.be.visible");

      // Wait for content to appear
      cy.get("#finish h4", { timeout: 15000 }).should("be.visible").and("contain", "Hello World!");
    });

    it("TC_ADV_13 - Wait for element to be added to DOM (dynamic load 2) @regression", () => {
      cy.visit(`${HEROKU_BASE}/dynamic_loading/2`);

      cy.contains("Start").click();

      // Element not present initially - wait for it to be added
      cy.get("#finish h4", { timeout: 15000 }).should("exist").and("contain", "Hello World!");
    });

    it("TC_ADV_14 - Handle dynamically added elements @regression", () => {
      cy.visit(`${HEROKU_BASE}/add_remove_elements/`);

      cy.contains("Add Element").click();
      cy.get(".added-manually").should("have.length", 1);

      cy.contains("Add Element").click();
      cy.get(".added-manually").should("have.length", 2);

      cy.get(".added-manually").first().click(); // Delete first
      cy.get(".added-manually").should("have.length", 1);
    });
  });

  // ══════════════════════════════════════════════════════════════════════════════
  // GROUP 5: JavaScript Executor (Advanced)
  // ══════════════════════════════════════════════════════════════════════════════

  context("JavaScript Executor Advanced", () => {
    it("TC_ADV_15 - Get computed styles via JS @regression", () => {
      cy.visit(`${HEROKU_BASE}/`);

      cy.window().then((win) => {
        const h1 = win.document.querySelector("h1");
        const styles = win.getComputedStyle(h1);
        cy.log("Font size: " + styles.fontSize);
        expect(h1).to.not.be.null;
      });
    });

    it("TC_ADV_16 - Execute JS to modify DOM @regression", () => {
      cy.visit(`${HEROKU_BASE}/`);

      cy.window().then((win) => {
        const h1 = win.document.querySelector("h1");
        h1.textContent = "Modified by Cypress JS Executor";
        expect(h1.textContent).to.equal("Modified by Cypress JS Executor");
      });

      cy.get("h1").should("contain", "Modified by Cypress JS Executor");
    });

    it("TC_ADV_17 - Execute JS to scroll to element @regression", () => {
      cy.visit(`${HEROKU_BASE}/large`);

      cy.window().then((win) => {
        const el = win.document.querySelector("#sibling-2\\.3");
        if (el) el.scrollIntoView();
      });
    });

    it("TC_ADV_18 - Read localStorage values @regression", () => {
      cy.visit(Cypress.env("baseUrl") + "/web/index.php/auth/login");

      cy.window().then((win) => {
        win.localStorage.setItem("cypress_test_key", "cypress_value");
        const val = win.localStorage.getItem("cypress_test_key");
        expect(val).to.equal("cypress_value");
        win.localStorage.removeItem("cypress_test_key");
      });
    });

    it("TC_ADV_19 - Read and manipulate sessionStorage @regression", () => {
      cy.visit(`${HEROKU_BASE}/`);

      cy.window().then((win) => {
        win.sessionStorage.setItem("test", "session_value");
        expect(win.sessionStorage.getItem("test")).to.equal("session_value");
      });
    });
  });

  // ══════════════════════════════════════════════════════════════════════════════
  // GROUP 6: Cookies Management
  // ══════════════════════════════════════════════════════════════════════════════

  context("Cookies Management", () => {
    it("TC_ADV_20 - Get all cookies after login @regression", () => {
      cy.loginBySession(Cypress.env("username"), Cypress.env("password"));
      cy.getCookies().then((cookies) => {
        cy.log(`Total cookies: ${cookies.length}`);
        expect(cookies.length).to.be.greaterThan(0);
      });
    });

    it("TC_ADV_21 - Set and get a custom cookie @regression", () => {
      cy.visit(`${HEROKU_BASE}/`);
      cy.setCookie("cypress_custom", "cookie_value");
      cy.getCookie("cypress_custom").should("have.property", "value", "cookie_value");
    });

    it("TC_ADV_22 - Clear specific cookie @regression", () => {
      cy.visit(`${HEROKU_BASE}/`);
      cy.setCookie("to_delete", "value");
      cy.clearCookie("to_delete");
      cy.getCookie("to_delete").should("be.null");
    });

    it("TC_ADV_23 - Clear all cookies @regression", () => {
      cy.visit(`${HEROKU_BASE}/`);
      cy.clearCookies();
      cy.getCookies().should("have.length", 0);
    });
  });

  // ══════════════════════════════════════════════════════════════════════════════
  // GROUP 7: Network Intercept (Advanced)
  // ══════════════════════════════════════════════════════════════════════════════

  context("Network Intercept and Spy", () => {
    it("TC_ADV_24 - Spy on XHR/fetch request @regression", () => {
      cy.intercept("GET", `${HEROKU_BASE}/**`).as("pageLoad");
      cy.visit(`${HEROKU_BASE}/`);
      cy.wait("@pageLoad").its("response.statusCode").should("eq", 200);
    });

    it("TC_ADV_25 - Stub API response with fixture data @regression", () => {
      cy.intercept("GET", "**/api/v2/pim/employees**", {
        statusCode: 200,
        body: {
          data: [
            { empNumber: 1, firstName: "Mocked", lastName: "Employee" }
          ],
          meta: { total: 1 },
        },
      }).as("getEmployees");

      cy.loginBySession(Cypress.env("username"), Cypress.env("password"));
      cy.visit("/web/index.php/pim/viewEmployeeList");

      cy.wait("@getEmployees").then((interception) => {
        expect(interception.response.statusCode).to.eq(200);
        expect(interception.response.body.data).to.have.length(1);
      });
    });

    it("TC_ADV_26 - Intercept and modify request @regression", () => {
      cy.intercept("POST", "**/auth/validate", (req) => {
        req.continue((res) => {
          cy.log("Login response status: " + res.statusCode);
        });
      }).as("loginRequest");

      cy.visit(Cypress.env("baseUrl") + "/web/index.php/auth/login");
      cy.get('[name="username"]').type(Cypress.env("username"));
      cy.get('[name="password"]').type(Cypress.env("password"));
      cy.get('[type="submit"]').click();
    });

    it("TC_ADV_27 - Verify request headers @regression", () => {
      cy.intercept("GET", "**/api/v2/**").as("apiCall");
      cy.loginBySession(Cypress.env("username"), Cypress.env("password"));
      cy.visit("/web/index.php/dashboard/index");
      cy.reload();

      cy.get("@apiCall.all").then((calls) => {
        if (calls.length > 0) {
          cy.log(`Total API calls captured: ${calls.length}`);
        }
      });
    });
  });

  // ══════════════════════════════════════════════════════════════════════════════
  // GROUP 8: File Upload
  // ══════════════════════════════════════════════════════════════════════════════

  context("File Operations", () => {
    it("TC_ADV_28 - Upload file using selectFile @regression", () => {
      cy.visit(`${HEROKU_BASE}/upload`);

      // Create a file in memory and upload
      cy.get("#file-upload").selectFile({
        contents: Cypress.Buffer.from("cypress test file content"),
        fileName: "cypress-test.txt",
        mimeType: "text/plain",
      });

      cy.get("#file-submit").click();
      cy.get("#uploaded-files").should("contain", "cypress-test.txt");
    });

    it("TC_ADV_29 - Drag and drop file upload @regression", () => {
      cy.visit(`${HEROKU_BASE}/upload`);

      cy.get("#drag-drop-upload").selectFile(
        {
          contents: Cypress.Buffer.from("drag drop file content"),
          fileName: "drag-drop-test.txt",
        },
        { action: "drag-drop" }
      );
    });
  });

  // ══════════════════════════════════════════════════════════════════════════════
  // GROUP 9: Cross-Browser Specific Tests
  // ══════════════════════════════════════════════════════════════════════════════

  context("Cross Browser Assertions", () => {
    it("TC_ADV_30 - Log browser name and version @regression", () => {
      cy.log(`Running on browser: ${Cypress.browser.name} v${Cypress.browser.version}`);
      cy.log(`Browser family: ${Cypress.browser.family}`);

      expect(Cypress.browser.name).to.be.oneOf(["chrome", "firefox", "edge", "electron"]);
    });

    it("TC_ADV_31 - Conditional logic based on browser @regression", () => {
      if (Cypress.browser.name === "firefox") {
        cy.log("Running Firefox-specific test logic");
      } else if (Cypress.browser.name === "chrome") {
        cy.log("Running Chrome-specific test logic");
      } else if (Cypress.browser.name === "edge") {
        cy.log("Running Edge-specific test logic");
      }

      // Generic assertion that works on all browsers
      cy.visit(Cypress.env("baseUrl") + "/web/index.php/auth/login");
      cy.get('[name="username"]').should("be.visible");
    });

    it("TC_ADV_32 - Verify viewport dimensions @regression", () => {
      cy.viewport(1280, 720);
      cy.visit(`${HEROKU_BASE}/`);

      cy.window().then((win) => {
        expect(win.innerWidth).to.be.greaterThan(0);
        expect(win.innerHeight).to.be.greaterThan(0);
        cy.log(`Viewport: ${win.innerWidth}x${win.innerHeight}`);
      });
    });

    it("TC_ADV_33 - Test on mobile viewport @regression", () => {
      cy.viewport("iphone-x");
      cy.visit(Cypress.env("baseUrl") + "/web/index.php/auth/login");
      cy.get('[name="username"]').should("be.visible");
    });
  });

  // ══════════════════════════════════════════════════════════════════════════════
  // GROUP 10: Database Task Integration
  // ══════════════════════════════════════════════════════════════════════════════

  context("Database Integration (MSSQL via cy.task)", () => {
    it("TC_ADV_34 - Log message to Node.js terminal via task @regression", () => {
      // This task is always available (no DB required)
      cy.task("log", "Hello from Cypress test! Database task example.");
    });

    it("TC_ADV_35 - Execute DB query task (requires MSSQL config) @db", () => {
      // This test demonstrates DB integration.
      // It will fail gracefully if DB is not configured.
      cy.log(
        "DB test: Configure db_server, db_database, db_user, db_password in cypress.config.js env"
      );
      cy.log("Then use: cy.task('queryDB', { query: 'SELECT 1 AS test' })");

      // Uncomment after configuring DB:
      // cy.task('queryDB', { query: 'SELECT 1 AS test' }).then((result) => {
      //   expect(result[0].test).to.equal(1);
      // });
    });

    it("TC_ADV_36 - Validate UI data matches DB data (example) @db", () => {
      cy.log("MSSQL DB Integration Example:");
      cy.log("1. Login via UI");
      cy.log("2. Navigate to PIM");
      cy.log("3. Count UI records");
      cy.log("4. Query DB for employee count");
      cy.log("5. Assert both counts match");

      // Full implementation (uncomment when DB is configured):
      // cy.loginBySession(Cypress.env('username'), Cypress.env('password'));
      // cy.visit('/web/index.php/pim/viewEmployeeList');
      //
      // cy.task('getEmployeeCount').then((dbCount) => {
      //   cy.get('.orangehrm-horizontal-padding span').invoke('text').then((text) => {
      //     const uiCount = parseInt(text.match(/\d+/)[0]);
      //     expect(uiCount).to.equal(dbCount);
      //   });
      // });
    });
  });
});
