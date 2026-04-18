// ─── dashboard.spec.js ────────────────────────────────────────────────────────
// Test Suite: OrangeHRM Dashboard Navigation & UI Assertions
// Tags: @smoke @regression @dashboard
// Demonstrates: Navigation, BDD assertions, API intercepts, JS executor,
//               scroll operations, cross-browser assertions
// ─────────────────────────────────────────────────────────────────────────────

import DashboardPage from "../../pages/DashboardPage";

const dashboardPage = new DashboardPage();

describe("OrangeHRM Dashboard Tests", { tags: ["@smoke", "@regression", "@dashboard"] }, () => {
  let testData;

  before(() => {
    cy.fixture("testData").then((data) => (testData = data));
  });

  beforeEach(() => {
    // Programmatic login using session (faster - reuses session across tests)
    cy.loginBySession(Cypress.env("username"), Cypress.env("password"));
    cy.visit("/web/index.php/dashboard/index");
    cy.waitForLoader();
  });

  // ══════════════════════════════════════════════════════════════════════════════
  // GROUP 1: Dashboard Load Validation
  // ══════════════════════════════════════════════════════════════════════════════

  context("Dashboard Load", () => {
    it("TC_D_01 - Should load dashboard page successfully @smoke", () => {
      dashboardPage.assertDashboardLoaded();
      cy.get(".oxd-topbar-header-breadcrumb h6").should("contain", "Dashboard");
    });

    it("TC_D_02 - Should display all menu items @smoke", () => {
      dashboardPage.assertAllMenuItemsVisible();
    });

    it("TC_D_03 - Should have correct page title in browser @sanity", () => {
      cy.title().should("eq", "OrangeHRM");
    });

    it("TC_D_04 - Should display user dropdown @sanity", () => {
      dashboardPage.assertUserDropdownVisible();
      cy.get(".oxd-userdropdown-tab").should("contain", "Admin");
    });
  });

  // ══════════════════════════════════════════════════════════════════════════════
  // GROUP 2: Navigation Tests
  // ══════════════════════════════════════════════════════════════════════════════

  context("Module Navigation", () => {
    it("TC_D_05 - Should navigate to Admin module @regression", () => {
      dashboardPage.navigateToAdmin();
      cy.url().should("include", "/admin");
      cy.get(".oxd-topbar-header-breadcrumb h6").should("contain", "Admin");
    });

    it("TC_D_06 - Should navigate to PIM module @regression", () => {
      dashboardPage.navigateToPIM();
      cy.url().should("include", "/pim");
      cy.get(".oxd-topbar-header-breadcrumb h6").should("contain", "PIM");
    });

    it("TC_D_07 - Should navigate to Leave module @regression", () => {
      dashboardPage.navigateToLeave();
      cy.url().should("include", "/leave");
    });

    it("TC_D_08 - Should navigate to Directory module @regression", () => {
      dashboardPage.navigateToDirectory();
      cy.url().should("include", "/directory");
    });

    it("TC_D_09 - Should navigate back to Dashboard from any module", () => {
      dashboardPage.navigateToAdmin();
      cy.url().should("include", "/admin");

      dashboardPage.navigateToMenuItem("Dashboard");
      cy.url().should("include", "/dashboard");
    });
  });

  // ══════════════════════════════════════════════════════════════════════════════
  // GROUP 3: JavaScript Executor
  // ══════════════════════════════════════════════════════════════════════════════

  context("JavaScript Executor", () => {
    it("TC_D_10 - Click element using JavaScript @regression", () => {
      // Use window.eval / document.querySelector with JS
      cy.window().then((win) => {
        const el = win.document.querySelector(".oxd-main-menu-item--name");
        expect(el).to.not.be.null;
        cy.log("Menu item found via JS: " + el.textContent.trim());
      });
    });

    it("TC_D_11 - Get page title using JavaScript", () => {
      cy.window().then((win) => {
        const title = win.document.title;
        expect(title).to.equal("OrangeHRM");
      });
    });

    it("TC_D_12 - Scroll page to bottom using JavaScript", () => {
      cy.window().then((win) => {
        win.scrollTo(0, win.document.body.scrollHeight);
      });
      cy.wait(500);

      // Scroll back to top
      cy.window().then((win) => {
        win.scrollTo(0, 0);
      });
    });

    it("TC_D_13 - Get element attribute using JavaScript", () => {
      cy.get(".oxd-userdropdown-tab").then(($el) => {
        const className = $el.attr("class");
        expect(className).to.include("oxd-userdropdown-tab");
      });
    });

    it("TC_D_14 - Change element style using JavaScript", () => {
      // Highlight an element with JS (useful for debugging)
      cy.get(".oxd-topbar-header-breadcrumb").then(($el) => {
        $el[0].style.border = "3px solid red";
        $el[0].style.backgroundColor = "yellow";
      });
      cy.wait(500);

      // Reset the style
      cy.get(".oxd-topbar-header-breadcrumb").then(($el) => {
        $el[0].style.border = "";
        $el[0].style.backgroundColor = "";
      });
    });

    it("TC_D_15 - Execute jQuery-style operations via $() in Cypress", () => {
      // Cypress wraps elements in jQuery-like interface
      cy.get(".oxd-main-menu-item--name").then(($items) => {
        const count = $items.length;
        cy.log(`Total menu items: ${count}`);
        expect(count).to.be.greaterThan(5);

        // Get text of each item using $.each equivalent
        const menuTexts = [];
        $items.each((i, el) => menuTexts.push(Cypress.$(el).text().trim()));
        cy.log("Menu items: " + menuTexts.join(", "));
        expect(menuTexts).to.include("Admin");
        expect(menuTexts).to.include("PIM");
      });
    });
  });

  // ══════════════════════════════════════════════════════════════════════════════
  // GROUP 4: Scroll Operations
  // ══════════════════════════════════════════════════════════════════════════════

  context("Scroll Operations", () => {
    it("TC_D_16 - Scroll to top of page @regression", () => {
      cy.scrollTo("top");
      cy.get(".oxd-topbar").should("be.visible");
    });

    it("TC_D_17 - Scroll to bottom of page @regression", () => {
      cy.scrollTo("bottom");
    });

    it("TC_D_18 - Scroll to center of page @regression", () => {
      cy.scrollTo("center");
    });

    it("TC_D_19 - Scroll to specific element @regression", () => {
      cy.get(".oxd-main-menu-item--name").last().scrollIntoView().should("be.visible");
    });

    it("TC_D_20 - Scroll to specific pixel position @regression", () => {
      cy.scrollTo(0, 300);
      cy.wait(300);
      cy.scrollTo(0, 0);
    });
  });

  // ══════════════════════════════════════════════════════════════════════════════
  // GROUP 5: API Intercept & Network Assertions
  // ══════════════════════════════════════════════════════════════════════════════

  context("API Intercept", () => {
    it("TC_D_21 - Intercept API call and verify response @regression", () => {
      cy.intercept("GET", "**/api/v2/dashboard/**").as("dashboardApi");
      cy.reload();
      cy.wait("@dashboardApi", { timeout: 15000 }).then((interception) => {
        cy.log("API Status: " + interception.response.statusCode);
        expect(interception.response.statusCode).to.be.oneOf([200, 204]);
      });
    });

    it("TC_D_22 - Mock API response with stub @regression", () => {
      cy.intercept("GET", "**/api/v2/leave/holidays**", {
        statusCode: 200,
        body: { data: [], meta: { total: 0 } },
      }).as("holidaysApi");

      cy.reload();
      cy.log("API response stubbed successfully");
    });
  });

  // ══════════════════════════════════════════════════════════════════════════════
  // GROUP 6: Screenshots & Visual
  // ══════════════════════════════════════════════════════════════════════════════

  context("Screenshots", () => {
    it("TC_D_23 - Take full-page screenshot @smoke", () => {
      cy.screenshot("dashboard_full_page", { capture: "fullPage" });
    });

    it("TC_D_24 - Take viewport screenshot @smoke", () => {
      cy.screenshot("dashboard_viewport", { capture: "viewport" });
    });

    it("TC_D_25 - Take element-specific screenshot", () => {
      cy.get(".oxd-sidepanel").screenshot("sidebar_element");
    });
  });

  // ══════════════════════════════════════════════════════════════════════════════
  // GROUP 7: BDD and TDD Assertion Styles
  // ══════════════════════════════════════════════════════════════════════════════

  context("Assertion Styles", () => {
    it("TC_D_26 - BDD style assertions (expect / should)", () => {
      cy.get(".oxd-topbar").then(($topbar) => {
        // BDD with expect
        expect($topbar).to.exist;
        expect($topbar).to.be.visible;
        expect($topbar.length).to.equal(1);
      });

      // BDD with should (Cypress chaining)
      cy.get(".oxd-sidepanel")
        .should("be.visible")
        .and("have.class", "oxd-sidepanel");
    });

    it("TC_D_27 - TDD style assertions (assert)", () => {
      cy.get(".oxd-topbar-header-breadcrumb h6").then(($el) => {
        // TDD with assert
        assert.exists($el[0], "Dashboard title exists");
        assert.include($el.text(), "Dashboard", "Title contains Dashboard");
        assert.isTrue($el.is(":visible"), "Title is visible");
      });
    });

    it("TC_D_28 - Multiple chained assertions", () => {
      cy.get(".oxd-userdropdown-tab")
        .should("be.visible")
        .and("not.be.disabled")
        .and("contain.text", "Admin");
    });
  });

  // ══════════════════════════════════════════════════════════════════════════════
  // GROUP 8: Logout
  // ══════════════════════════════════════════════════════════════════════════════

  context("Logout", () => {
    it("TC_D_29 - Should logout successfully @smoke", () => {
      cy.logout();
      cy.url().should("include", "/auth/login");
      cy.get('[name="username"]').should("be.visible");
    });

    it("TC_D_30 - Should not access dashboard after logout @security", () => {
      cy.logout();
      cy.visit("/web/index.php/dashboard/index");
      cy.url().should("include", "/auth/login");
    });
  });
});
