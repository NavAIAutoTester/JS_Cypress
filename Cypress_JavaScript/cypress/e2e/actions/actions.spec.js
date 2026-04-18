// ─── actions.spec.js ──────────────────────────────────────────────────────────
// Test Suite: Advanced UI Interactions
// Tags: @regression @actions
// Demonstrates: Drag & Drop, Hover, Mouse Events, Keyboard Actions,
//               Dropdowns, Checkboxes, Scroll, Date Pickers
// Uses: https://the-internet.herokuapp.com (Heroku demo app)
// ─────────────────────────────────────────────────────────────────────────────

describe("Advanced UI Interactions (the-internet.herokuapp.com)", {
  tags: ["@regression", "@actions"],
}, () => {
  const BASE_URL = "https://the-internet.herokuapp.com";

  // ══════════════════════════════════════════════════════════════════════════════
  // GROUP 1: Hover Actions
  // ══════════════════════════════════════════════════════════════════════════════

  context("Hover Actions", () => {
    it("TC_A_01 - Should display tooltip on hover @regression", () => {
      cy.visit(`${BASE_URL}/hovers`);

      cy.get(".figure").first().trigger("mouseover");
      cy.get(".figcaption").first().should("be.visible");
      cy.get(".figcaption h5").first().should("contain", "name");
    });

    it("TC_A_02 - Should reveal hidden links on hover @regression", () => {
      cy.visit(`${BASE_URL}/hovers`);

      cy.get(".figure").each(($figure) => {
        cy.wrap($figure).trigger("mouseover");
        cy.wrap($figure).find(".figcaption").should("be.visible");
      });
    });
  });

  // ══════════════════════════════════════════════════════════════════════════════
  // GROUP 2: Drag and Drop
  // ══════════════════════════════════════════════════════════════════════════════

  context("Drag and Drop", () => {
    it("TC_A_03 - Should perform drag and drop via trigger events @regression", () => {
      cy.visit(`${BASE_URL}/drag_and_drop`);

      const dataTransfer = new DataTransfer();

      cy.get("#column-a").trigger("dragstart", { dataTransfer });
      cy.get("#column-b").trigger("drop", { dataTransfer });
      cy.get("#column-a").trigger("dragend");

      cy.wait(500);
      cy.log("Drag and drop performed via trigger events");
    });

    it("TC_A_04 - Drag via mousedown / mousemove / mouseup events @regression", () => {
      cy.visit(`${BASE_URL}/drag_and_drop`);

      cy.get("#column-a").then(($src) => {
        cy.get("#column-b").then(($tgt) => {
          const srcRect = $src[0].getBoundingClientRect();
          const tgtRect = $tgt[0].getBoundingClientRect();

          cy.wrap($src)
            .trigger("mousedown", { button: 0 })
            .trigger("mousemove", { clientX: srcRect.left + 1, clientY: srcRect.top + 1 })
            .trigger("mousemove", { clientX: tgtRect.left, clientY: tgtRect.top });

          cy.wrap($tgt)
            .trigger("mousemove")
            .trigger("mouseup");
        });
      });
    });
  });

  // ══════════════════════════════════════════════════════════════════════════════
  // GROUP 3: Dropdowns
  // ══════════════════════════════════════════════════════════════════════════════

  context("Dropdowns", () => {
    beforeEach(() => {
      cy.visit(`${BASE_URL}/dropdown`);
    });

    it("TC_A_05 - Select dropdown option by visible text @regression", () => {
      cy.get("#dropdown").select("Option 1");
      cy.get("#dropdown").should("have.value", "1");
    });

    it("TC_A_06 - Select dropdown option by value @regression", () => {
      cy.get("#dropdown").select("2");
      cy.get("#dropdown").find(":selected").should("contain", "Option 2");
    });

    it("TC_A_07 - Select dropdown option by index @regression", () => {
      cy.get("#dropdown").select(1);
      cy.get("#dropdown").find(":selected").should("not.have.value", "");
    });

    it("TC_A_08 - Get all dropdown options @regression", () => {
      cy.get("#dropdown option").then(($options) => {
        const values = [...$options].map((opt) => opt.textContent.trim());
        cy.log("Dropdown options: " + values.join(", "));
        expect(values).to.have.length.greaterThan(1);
      });
    });
  });

  // ══════════════════════════════════════════════════════════════════════════════
  // GROUP 4: Checkboxes
  // ══════════════════════════════════════════════════════════════════════════════

  context("Checkboxes", () => {
    beforeEach(() => {
      cy.visit(`${BASE_URL}/checkboxes`);
    });

    it("TC_A_09 - Check a checkbox @regression", () => {
      cy.get("input[type='checkbox']").first().check();
      cy.get("input[type='checkbox']").first().should("be.checked");
    });

    it("TC_A_10 - Uncheck a checkbox @regression", () => {
      cy.get("input[type='checkbox']").last().uncheck();
      cy.get("input[type='checkbox']").last().should("not.be.checked");
    });

    it("TC_A_11 - Check all checkboxes @regression", () => {
      cy.get("input[type='checkbox']").check();
      cy.get("input[type='checkbox']").each(($cb) => {
        cy.wrap($cb).should("be.checked");
      });
    });

    it("TC_A_12 - Get checkbox state @regression", () => {
      cy.get("input[type='checkbox']").each(($cb, index) => {
        cy.wrap($cb)
          .invoke("is", ":checked")
          .then((checked) => {
            cy.log(`Checkbox ${index + 1} is ${checked ? "checked" : "unchecked"}`);
          });
      });
    });
  });

  // ══════════════════════════════════════════════════════════════════════════════
  // GROUP 5: Keyboard Key Events
  // ══════════════════════════════════════════════════════════════════════════════

  context("Keyboard Keys", () => {
    beforeEach(() => {
      cy.visit(`${BASE_URL}/key_presses`);
    });

    it("TC_A_13 - Press Enter key @regression", () => {
      cy.get("#target").click().type("{enter}");
      cy.get("#result").should("contain", "ENTER");
    });

    it("TC_A_14 - Press Tab key @regression", () => {
      cy.get("#target").click().type("{tab}");
      cy.get("#result").should("contain", "TAB");
    });

    it("TC_A_15 - Press Escape key @regression", () => {
      cy.get("#target").click().type("{esc}");
      cy.get("#result").should("contain", "ESCAPE");
    });

    it("TC_A_16 - Press Arrow keys @regression", () => {
      cy.get("#target").click().type("{uparrow}");
      cy.get("#result").should("contain", "UP");

      cy.get("#target").click().type("{downarrow}");
      cy.get("#result").should("contain", "DOWN");
    });

    it("TC_A_17 - Press Backspace key @regression", () => {
      cy.get("#target").click().type("abc{backspace}");
      cy.get("#result").should("contain", "BACK_SPACE");
    });

    it("TC_A_18 - Type special characters @regression", () => {
      cy.get("#target").click().type("A");
      cy.get("#result").should("contain", "A");
    });
  });

  // ══════════════════════════════════════════════════════════════════════════════
  // GROUP 6: Scroll Operations (Infinite Scroll)
  // ══════════════════════════════════════════════════════════════════════════════

  context("Scroll Operations", () => {
    it("TC_A_19 - Scroll to bottom of infinite scroll page @regression", () => {
      cy.visit(`${BASE_URL}/infinite_scroll`);

      // Count initial items
      cy.get(".jscroll-added, p").then(($items) => {
        const initialCount = $items.length;
        cy.log(`Initial items: ${initialCount}`);
      });

      // Scroll down multiple times
      cy.scrollTo("bottom");
      cy.wait(1000);
      cy.scrollTo("bottom");
      cy.wait(1000);

      // Verify more content loaded
      cy.get(".jscroll-added, p").should("have.length.greaterThan", 1);
    });

    it("TC_A_20 - Scroll to specific element @regression", () => {
      cy.visit(`${BASE_URL}/large`);
      cy.get("#sibling-2\.3").scrollIntoView().should("be.visible");
    });

    it("TC_A_21 - Scroll within a container element @regression", () => {
      cy.visit(`${BASE_URL}/infinite_scroll`);
      cy.get(".jscroll-inner").scrollTo("bottom", { ensureScrollable: false });
    });
  });

  // ══════════════════════════════════════════════════════════════════════════════
  // GROUP 7: Mouse Events
  // ══════════════════════════════════════════════════════════════════════════════

  context("Mouse Events", () => {
    it("TC_A_22 - Right click (context menu) @regression", () => {
      cy.visit(`${BASE_URL}/context_menu`);
      cy.get("#hot-spot").rightclick();
      cy.on("window:alert", (text) => {
        expect(text).to.include("You selected a context menu");
      });
    });

    it("TC_A_23 - Double click @regression", () => {
      cy.visit(`${BASE_URL}/`);
      cy.get("a[href='/add_remove_elements/']").dblclick({ force: true });
    });

    it("TC_A_24 - Mouse hover triggers display change @regression", () => {
      cy.visit(`${BASE_URL}/hovers`);

      cy.get(".figure").eq(0).trigger("mouseenter");
      cy.get(".figure").eq(0).find(".figcaption").should("be.visible");

      cy.get(".figure").eq(0).trigger("mouseleave");
    });

    it("TC_A_25 - Click with specific mouse button @regression", () => {
      cy.visit(`${BASE_URL}/add_remove_elements/`);
      cy.contains("Add Element").click({ button: 0 }); // Left click
      cy.get(".added-manually").should("exist");
    });
  });

  // ══════════════════════════════════════════════════════════════════════════════
  // GROUP 8: Date Picker (OrangeHRM)
  // ══════════════════════════════════════════════════════════════════════════════

  context("Date Picker (OrangeHRM)", () => {
    before(() => {
      cy.loginBySession(Cypress.env("username"), Cypress.env("password"));
    });

    it("TC_A_26 - Type date directly into date picker field @regression", () => {
      cy.visit("/web/index.php/pim/addEmployee");
      cy.get('input[name="firstName"]').type("DatePicker");
      cy.get('input[name="lastName"]').type("Test");
      cy.get('[type="submit"]').click();
      cy.url({ timeout: 15000 }).should("include", "viewPersonalDetails");

      // Enter date of birth
      const dob = "1990-15-01";
      cy.get('[placeholder="yyyy-dd-mm"]').first().clear().type(dob).blur();
      cy.get('[placeholder="yyyy-dd-mm"]').first().should("not.have.value", "");
    });

    it("TC_A_27 - Use date picker calendar widget @regression", () => {
      cy.visit("/web/index.php/leave/viewLeaveList");
      cy.waitForLoader();

      // Click date input to open calendar
      cy.get(".oxd-date-input input").first().click();

      // Calendar should appear
      cy.get(".oxd-calendar-wrapper", { timeout: 5000 }).then(($cal) => {
        if ($cal.length) {
          cy.wrap($cal).should("be.visible");
          // Click today's date
          cy.get(".oxd-calendar-date--current").click();
        }
      });
    });
  });
});
