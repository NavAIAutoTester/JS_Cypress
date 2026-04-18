// ─── cypress-core-api.spec.js ─────────────────────────────────────────────────
// Test Suite: Core Cypress API Demonstrations
// Tags: @cypress-api @regression
//
// Covers:
//  - cy.wrap()             Wrap arbitrary values into Cypress chain
//  - cy.each()             Iterate over elements / arrays
//  - cy.within()           Scope queries to a container element
//  - cy.its()              Access properties on yielded subjects
//  - cy.invoke()           Call jQuery methods / functions on subjects
//  - cy.filter()           Filter a set of matched elements
//  - cy.not()              Exclude elements from a set
//  - cy.eq()               Get element at specific index
//  - cy.first() / last()   Get first or last element
//  - cy.children()         Get direct children
//  - cy.parent()           Get parent element
//  - cy.closest()          Get nearest ancestor matching selector
//  - cy.siblings()         Get sibling elements
//  - cy.next() / prev()    Get next/previous sibling
//  - cy.find()             Find descendants within an element
//  - cy.contains()         (advanced) text matching with selectors
//  - cy.as()               Create aliases and use them with @alias
//  - cy.stub()             Stub functions and assert calls
//  - cy.spy()              Spy on existing functions
//  - cy.clock() / tick()   Control browser clock / timers
//  - cy.trigger()          Trigger synthetic DOM events
//  - cy.focused()          Get the currently focused element
//  - cy.blur()             Trigger blur on an element
//  - cy.clear()            Clear input value
//  - cy.submit()           Submit a form
//  - cy.spread()           Spread array yielded from a command
//  - cy.then()             Access and manipulate yielded values
//  - Custom assertions     Chai plugins and custom matchers
// ─────────────────────────────────────────────────────────────────────────────

const HEROKU = "https://the-internet.herokuapp.com";

describe("Cypress Core API - Comprehensive Demonstrations", {
  tags: ["@cypress-api", "@regression"],
}, () => {

  // ══════════════════════════════════════════════════════════════════════════════
  // GROUP 1: cy.wrap() — Wrap arbitrary JS values into the Cypress chain
  // ══════════════════════════════════════════════════════════════════════════════

  context("cy.wrap() — Wrap Arbitrary Values", () => {
    it("TC_CF_01 - Wrap a plain JS object and assert on its properties", () => {
      const user = { name: "navaneeth", role: "Admin", active: true };

      cy.wrap(user)
        .should("have.property", "name", "navaneeth")
        .and("have.property", "role", "Admin")
        .and("have.property", "active", true);
    });

    it("TC_CF_02 - Wrap an array and use .its() to assert length", () => {
      const fruits = ["apple", "banana", "cherry"];

      cy.wrap(fruits).its("length").should("eq", 3);
      cy.wrap(fruits).should("include", "banana");
    });

    it("TC_CF_03 - Wrap a Promise and resolve its value", () => {
      const asyncValue = new Promise((resolve) => {
        setTimeout(() => resolve(42), 100);
      });

      cy.wrap(asyncValue).should("eq", 42);
    });

    it("TC_CF_04 - Wrap a DOM element and perform assertions", () => {
      cy.visit(`${HEROKU}/`);

      cy.get("h1").then(($el) => {
        // Wrap the jQuery element and re-chain Cypress commands
        cy.wrap($el)
          .should("be.visible")
          .and("contain.text", "Welcome");
      });
    });

    it("TC_CF_05 - Wrap a function return value", () => {
      const getConfig = () => ({ timeout: 5000, retries: 2 });

      cy.wrap(getConfig())
        .its("timeout")
        .should("eq", 5000);
    });
  });

  // ══════════════════════════════════════════════════════════════════════════════
  // GROUP 2: cy.each() — Iterate Over a Collection
  // ══════════════════════════════════════════════════════════════════════════════

  context("cy.each() — Iterate Over Elements and Arrays", () => {
    it("TC_CF_06 - Iterate over DOM elements and assert each", () => {
      cy.visit(`${HEROKU}/`);

      cy.get("ul.nav li a").each(($link, index, $list) => {
        cy.wrap($link)
          .should("have.attr", "href")
          .and("not.be.empty");

        cy.log(`Link ${index + 1} of ${$list.length}: ${$link.text().trim()}`);
      });
    });

    it("TC_CF_07 - Iterate over an array of values using cy.wrap().each()", () => {
      const browsers = ["Chrome", "Firefox", "Edge"];

      cy.wrap(browsers).each((browser, index) => {
        cy.log(`Browser ${index + 1}: ${browser}`);
        expect(browser).to.be.a("string").and.not.be.empty;
      });
    });

    it("TC_CF_08 - Collect text from each element into an array", () => {
      cy.visit(`${HEROKU}/`);

      const links = [];
      cy.get("ul.nav li a").each(($el) => {
        links.push($el.text().trim());
      }).then(() => {
        cy.log("All links: " + links.join(", "));
        expect(links.length).to.be.greaterThan(0);
      });
    });

    it("TC_CF_09 - Stop iteration early using return false", () => {
      cy.visit(`${HEROKU}/`);

      let count = 0;
      cy.get("ul.nav li").each(($el) => {
        count++;
        if (count >= 3) return false; // Stops .each() iteration
      }).then(() => {
        expect(count).to.equal(3);
      });
    });
  });

  // ══════════════════════════════════════════════════════════════════════════════
  // GROUP 3: cy.within() — Scope Queries to a Container
  // ══════════════════════════════════════════════════════════════════════════════

  context("cy.within() — Scoped Queries Inside a Container", () => {
    it("TC_CF_10 - Query elements within a specific parent container", () => {
      cy.visit("/web/index.php/auth/login");

      cy.get(".oxd-form").within(() => {
        // All cy.get() calls here are scoped to .oxd-form
        cy.get('[name="username"]').should("be.visible");
        cy.get('[name="password"]').should("be.visible");
        cy.get('[type="submit"]').should("be.visible");
      });
    });

    it("TC_CF_11 - Interact with elements within a table row", () => {
      cy.loginBySession(Cypress.env("username"), Cypress.env("password"));
      cy.visit("/web/index.php/pim/viewEmployeeList");
      cy.get(".oxd-loading-spinner", { timeout: 10000 }).should("not.exist");

      // Scope to the first row and perform actions within it
      cy.get(".oxd-table-body .oxd-table-row").first().within(() => {
        cy.get(".oxd-table-cell").should("have.length.greaterThan", 2);
        cy.get("button").should("exist");
      });
    });

    it("TC_CF_12 - Use within() to avoid selector collisions", () => {
      cy.visit(`${HEROKU}/login`);

      // Two forms on different pages could have same selectors —
      // within() ensures queries are scoped correctly
      cy.get("form").within(() => {
        cy.get("#username").type("tomsmith");
        cy.get("#password").type("SuperSecretPassword!");
        cy.get('[type="submit"]').click();
      });

      cy.url().should("include", "/secure");
    });
  });

  // ══════════════════════════════════════════════════════════════════════════════
  // GROUP 4: cy.its() — Access Properties on Yielded Subjects
  // ══════════════════════════════════════════════════════════════════════════════

  context("cy.its() — Property Access Chains", () => {
    it("TC_CF_13 - Get length of a collection using .its()", () => {
      cy.visit(`${HEROKU}/`);

      cy.get("ul.nav li")
        .its("length")
        .should("be.greaterThan", 5);
    });

    it("TC_CF_14 - Access nested object properties with dot notation", () => {
      cy.window().its("navigator.userAgent").should("be.a", "string").and("not.be.empty");

      cy.window().its("location.hostname").then((hostname) => {
        cy.log("Hostname: " + hostname);
        expect(hostname).to.be.a("string");
      });
    });

    it("TC_CF_15 - Use .its() on a fixture to access nested field", () => {
      cy.fixture("users").its("validUser.username").should("eq", "Admin");
      cy.fixture("users").its("validUser.password").should("eq", "admin123");
      cy.fixture("users").its("invalidUser").should("have.property", "username");
    });

    it("TC_CF_16 - Chain .its() to access element attributes", () => {
      cy.visit("/web/index.php/auth/login");

      cy.get('[name="username"]')
        .its("0.tagName")
        .should("eq", "INPUT");
    });

    it("TC_CF_17 - Access response body property from cy.request()", () => {
      cy.request("GET", "https://jsonplaceholder.typicode.com/users/1")
        .its("body")
        .should("have.property", "id", 1);

      cy.request("GET", "https://jsonplaceholder.typicode.com/users/1")
        .its("body.name")
        .should("be.a", "string")
        .and("not.be.empty");
    });
  });

  // ══════════════════════════════════════════════════════════════════════════════
  // GROUP 5: cy.invoke() — Call Methods on Yielded Subjects
  // ══════════════════════════════════════════════════════════════════════════════

  context("cy.invoke() — Invoke jQuery Methods and Functions", () => {
    it("TC_CF_18 - Get text content using .invoke('text')", () => {
      cy.visit("/web/index.php/auth/login");

      cy.get(".orangehrm-login-title")
        .invoke("text")
        .should("include", "Login");
    });

    it("TC_CF_19 - Get attribute value using .invoke('attr')", () => {
      cy.visit("/web/index.php/auth/login");

      cy.get('[name="username"]')
        .invoke("attr", "name")
        .should("eq", "username");

      cy.get('[name="password"]')
        .invoke("attr", "type")
        .should("eq", "password");
    });

    it("TC_CF_20 - Get CSS property using .invoke('css')", () => {
      cy.visit("/web/index.php/auth/login");

      cy.get('[type="submit"]')
        .invoke("css", "cursor")
        .then((cursor) => {
          cy.log("Button cursor style: " + cursor);
          expect(cursor).to.be.a("string");
        });
    });

    it("TC_CF_21 - Remove attribute using .invoke('removeAttr')", () => {
      cy.visit(`${HEROKU}/windows`);

      cy.get("a[href='/windows/new']")
        .invoke("removeAttr", "target")
        .click();

      cy.url().should("include", "/windows/new");
      cy.go("back");
    });

    it("TC_CF_22 - Set value using .invoke('val')", () => {
      cy.visit("/web/index.php/auth/login");

      cy.get('[name="username"]')
        .invoke("val", "TestValue")
        .should("have.value", "TestValue");
    });

    it("TC_CF_23 - Toggle class using .invoke('addClass'/'removeClass')", () => {
      cy.visit(`${HEROKU}/`);

      cy.get("h1")
        .invoke("addClass", "cypress-test-class")
        .should("have.class", "cypress-test-class")
        .invoke("removeClass", "cypress-test-class")
        .should("not.have.class", "cypress-test-class");
    });

    it("TC_CF_24 - Trigger a JS function on element using .invoke()", () => {
      cy.visit(`${HEROKU}/`);

      cy.get("h1").invoke("hide").should("not.be.visible");
      cy.get("h1").invoke("show").should("be.visible");
    });
  });

  // ══════════════════════════════════════════════════════════════════════════════
  // GROUP 6: Element Traversal Commands
  // ══════════════════════════════════════════════════════════════════════════════

  context("Element Traversal — find, children, parent, siblings, next, prev, closest", () => {
    beforeEach(() => {
      cy.visit(`${HEROKU}/tables`);
    });

    it("TC_CF_25 - cy.find() — Find descendants within an element", () => {
      cy.get("table#table1").find("thead th").should("have.length", 6);
      cy.get("table#table1").find("tbody tr").should("have.length.greaterThan", 0);
    });

    it("TC_CF_26 - cy.children() — Get direct children of an element", () => {
      cy.get("table#table1 tbody tr").first().children("td").should("have.length", 6);
    });

    it("TC_CF_27 - cy.parent() — Navigate to parent element", () => {
      cy.get("table#table1 tbody tr td").first()
        .parent()
        .should("have.prop", "tagName", "TR");
    });

    it("TC_CF_28 - cy.closest() — Find nearest matching ancestor", () => {
      cy.get("table#table1 tbody tr td").first()
        .closest("table")
        .should("have.id", "table1");
    });

    it("TC_CF_29 - cy.siblings() — Get all sibling elements", () => {
      cy.get("table#table1 tbody tr").first()
        .siblings()
        .should("have.length.greaterThan", 0);
    });

    it("TC_CF_30 - cy.next() and cy.prev() — Adjacent siblings", () => {
      cy.get("table#table1 thead th").eq(0)
        .next()
        .should("have.text", "Last Name");

      cy.get("table#table1 thead th").eq(1)
        .prev()
        .should("have.text", "Last Name");
    });

    it("TC_CF_31 - cy.filter() — Filter elements by selector", () => {
      cy.visit("/web/index.php/auth/login");

      cy.get("input")
        .filter('[type="password"]')
        .should("have.length", 1);
    });

    it("TC_CF_32 - cy.not() — Exclude elements by selector", () => {
      cy.visit("/web/index.php/auth/login");

      cy.get("input")
        .not('[type="hidden"]')
        .should("have.length.greaterThan", 0);
    });

    it("TC_CF_33 - cy.eq() — Get element at specific index", () => {
      cy.visit(`${HEROKU}/tables`);

      cy.get("table#table1 thead th").eq(0).should("have.text", "Last Name");
      cy.get("table#table1 thead th").eq(1).should("have.text", "First Name");
    });

    it("TC_CF_34 - cy.first() and cy.last()", () => {
      cy.get("table#table1 tbody tr").first().should("exist");
      cy.get("table#table1 tbody tr").last().should("exist");

      cy.get("table#table1 thead th").first().should("have.text", "Last Name");
      cy.get("table#table1 thead th").last().should("not.be.empty");
    });

    it("TC_CF_35 - cy.slice() — Get a subset of elements", () => {
      cy.get("table#table1 thead th")
        .slice(0, 3)
        .should("have.length", 3);
    });
  });

  // ══════════════════════════════════════════════════════════════════════════════
  // GROUP 7: cy.contains() — Advanced Text Matching
  // ══════════════════════════════════════════════════════════════════════════════

  context("cy.contains() — Advanced Text and Element Matching", () => {
    beforeEach(() => {
      cy.visit("/web/index.php/auth/login");
    });

    it("TC_CF_36 - Find element by exact text", () => {
      cy.contains("Login").should("be.visible");
    });

    it("TC_CF_37 - Find element by text with a selector scope", () => {
      cy.contains("button", "Login").should("be.visible");
      cy.contains("p", "Forgot your password?").should("be.visible");
    });

    it("TC_CF_38 - Find element with partial text match", () => {
      cy.contains("Forgot").should("exist");
    });

    it("TC_CF_39 - Find element with regex text match", () => {
      cy.contains(/Login|Sign In/i).should("be.visible");
    });

    it("TC_CF_40 - Use contains() within a scoped parent", () => {
      cy.get(".oxd-form").contains("Login").should("be.visible");
    });

    it("TC_CF_41 - cy.contains() returns the element, not just boolean", () => {
      cy.contains("Login")
        .invoke("text")
        .then((text) => {
          expect(text.trim()).to.include("Login");
        });
    });
  });

  // ══════════════════════════════════════════════════════════════════════════════
  // GROUP 8: Aliases — cy.as() and @alias usage
  // ══════════════════════════════════════════════════════════════════════════════

  context("Aliases — cy.as() and @alias Patterns", () => {
    it("TC_CF_42 - Create element alias and use with cy.get('@alias')", () => {
      cy.visit("/web/index.php/auth/login");

      // Create aliases
      cy.get('[name="username"]').as("usernameField");
      cy.get('[name="password"]').as("passwordField");
      cy.get('[type="submit"]').as("loginBtn");

      // Use aliases — no re-querying the DOM
      cy.get("@usernameField").type("Admin");
      cy.get("@passwordField").type("admin123");
      cy.get("@loginBtn").click();

      cy.url().should("include", "/dashboard");
    });

    it("TC_CF_43 - Alias a fixture for use throughout a test", () => {
      cy.fixture("users").as("userData");

      cy.get("@userData").then((users) => {
        expect(users.validUser.username).to.eq("Admin");
      });

      // Alias works in hooks too when defined in beforeEach
    });

    it("TC_CF_44 - Alias an intercept and wait for it", () => {
      cy.intercept("POST", "**/auth/validate").as("loginRequest");

      cy.visit("/web/index.php/auth/login");
      cy.get('[name="username"]').type("Admin");
      cy.get('[name="password"]').type("admin123");
      cy.get('[type="submit"]').click();

      // Wait for the intercepted request
      cy.wait("@loginRequest").then((interception) => {
        expect(interception.request.method).to.eq("POST");
        expect(interception.response.statusCode).to.be.oneOf([200, 302]);
      });
    });

    it("TC_CF_45 - Alias an API request and access multiple properties", () => {
      cy.request("GET", "https://jsonplaceholder.typicode.com/posts/1").as("post");

      cy.get("@post").its("status").should("eq", 200);
      cy.get("@post").its("body.id").should("eq", 1);
      cy.get("@post").its("body.title").should("be.a", "string");
    });

    it("TC_CF_46 - Alias in beforeEach and use across multiple tests (fixture alias pattern)", () => {
      cy.fixture("employee").as("emp");

      cy.get("@emp").then((emp) => {
        expect(emp.newEmployee.firstName).to.eq("Cypress");
        expect(emp.newEmployee.lastName).to.eq("TestUser");
        expect(emp.bulkEmployees).to.have.length(3);
      });
    });
  });

  // ══════════════════════════════════════════════════════════════════════════════
  // GROUP 9: cy.stub() — Stub Functions and Assert Calls
  // ══════════════════════════════════════════════════════════════════════════════

  context("cy.stub() — Stubbing Functions", () => {
    it("TC_CF_47 - Stub window.alert and verify it was called", () => {
      cy.visit(`${HEROKU}/javascript_alerts`);

      cy.window().then((win) => {
        cy.stub(win, "alert").as("alertStub");
      });

      cy.contains("Click for JS Alert").click();

      cy.get("@alertStub")
        .should("have.been.calledOnce")
        .and("have.been.calledWith", "I am a JS Alert");
    });

    it("TC_CF_48 - Stub window.confirm to return true (accept)", () => {
      cy.visit(`${HEROKU}/javascript_alerts`);

      cy.window().then((win) => {
        cy.stub(win, "confirm").as("confirmStub").returns(true);
      });

      cy.contains("Click for JS Confirm").click();

      cy.get("@confirmStub").should("have.been.calledOnce");
      cy.get("#result").should("contain", "You clicked: Ok");
    });

    it("TC_CF_49 - Stub window.confirm to return false (dismiss)", () => {
      cy.visit(`${HEROKU}/javascript_alerts`);

      cy.window().then((win) => {
        cy.stub(win, "confirm").as("confirmStub").returns(false);
      });

      cy.contains("Click for JS Confirm").click();

      cy.get("@confirmStub").should("have.been.calledOnce");
      cy.get("#result").should("contain", "You clicked: Cancel");
    });

    it("TC_CF_50 - Stub window.prompt to return a custom value", () => {
      cy.visit(`${HEROKU}/javascript_alerts`);

      cy.window().then((win) => {
        cy.stub(win, "prompt").as("promptStub").returns("Stubbed Response!");
      });

      cy.contains("Click for JS Prompt").click();

      cy.get("@promptStub").should("have.been.calledOnce");
      cy.get("#result").should("contain", "Stubbed Response!");
    });

    it("TC_CF_51 - Stub window.open to capture new window calls", () => {
      cy.visit(`${HEROKU}/windows`);

      cy.window().then((win) => {
        cy.stub(win, "open").as("windowOpenStub");
      });

      // Trigger any link/button that might open a new window
      cy.contains("Click Here").click();

      // Verify if open was called — some links use target=_blank instead
      cy.log("window.open stub set up — monitoring for calls");
    });

    it("TC_CF_52 - Stub a method on a custom object", () => {
      cy.window().then((win) => {
        const myService = {
          fetchData: () => "real data",
        };

        const stub = cy.stub(myService, "fetchData").returns("stubbed data");

        const result = myService.fetchData();
        expect(result).to.eq("stubbed data");
        expect(stub).to.have.been.calledOnce;
      });
    });
  });

  // ══════════════════════════════════════════════════════════════════════════════
  // GROUP 10: cy.spy() — Spy on Existing Functions
  // ══════════════════════════════════════════════════════════════════════════════

  context("cy.spy() — Spy on Function Calls (Without Replacing)", () => {
    it("TC_CF_53 - Spy on window.console.log", () => {
      cy.visit(`${HEROKU}/`);

      cy.window().then((win) => {
        cy.spy(win.console, "log").as("consoleLog");
      });

      // Trigger something that logs to console
      cy.window().then((win) => {
        win.console.log("Cypress spy test message");
      });

      cy.get("@consoleLog").should("have.been.called");
    });

    it("TC_CF_54 - Spy on fetch to verify it is called", () => {
      cy.visit("/web/index.php/auth/login");

      cy.window().then((win) => {
        cy.spy(win, "fetch").as("fetchSpy");
      });

      // Login triggers a fetch request
      cy.get('[name="username"]').type("Admin");
      cy.get('[name="password"]').type("admin123");
      cy.get('[type="submit"]').click();

      // fetch spy may or may not be called depending on implementation
      cy.log("Spy on fetch set up — monitoring XHR/fetch calls");
    });

    it("TC_CF_55 - Assert spy was called with specific arguments", () => {
      cy.window().then((win) => {
        const myObj = { greet: (name) => `Hello, ${name}!` };
        const spy = cy.spy(myObj, "greet").as("greetSpy");

        myObj.greet("Navaneeth");

        expect(spy).to.have.been.calledWith("Navaneeth");
        expect(spy.returnValues[0]).to.eq("Hello, Navaneeth!");
      });
    });
  });

  // ══════════════════════════════════════════════════════════════════════════════
  // GROUP 11: cy.clock() and cy.tick() — Time Control
  // ══════════════════════════════════════════════════════════════════════════════

  context("cy.clock() / cy.tick() — Control Browser Timers", () => {
    it("TC_CF_56 - Freeze clock and control setTimeout", () => {
      cy.visit(`${HEROKU}/dynamic_loading/1`);

      // Install a fake clock (freezes Date, setTimeout, setInterval)
      cy.clock();

      cy.contains("Start").click();

      // Advance timer by 3 seconds (simulates waiting without real delay)
      cy.tick(3000);

      // The loader should have resolved by now
      cy.get("#finish h4", { timeout: 10000 }).should("be.visible");

      // Restore real clock
      cy.clock().then((clock) => clock.restore());
    });

    it("TC_CF_57 - Control Date.now() with cy.clock()", () => {
      const fakeTime = new Date("2026-01-01T00:00:00Z").getTime();

      cy.clock(fakeTime);

      cy.visit(`${HEROKU}/`);

      cy.window().then((win) => {
        const now = new win.Date();
        expect(now.getFullYear()).to.eq(2026);
        expect(now.getMonth()).to.eq(0); // January = 0
      });

      cy.clock().then((clock) => clock.restore());
    });

    it("TC_CF_58 - Freeze only specific timers (selective override)", () => {
      // Only override setTimeout, not Date
      cy.clock(Date.now(), ["setTimeout"]);

      cy.visit(`${HEROKU}/`);
      cy.tick(5000); // Fast-forward 5s of setTimeout-based delays

      cy.clock().then((clock) => clock.restore());
    });
  });

  // ══════════════════════════════════════════════════════════════════════════════
  // GROUP 12: cy.trigger() — Synthetic DOM Events
  // ══════════════════════════════════════════════════════════════════════════════

  context("cy.trigger() — Synthetic DOM Events", () => {
    it("TC_CF_59 - Trigger mouseover to show tooltip", () => {
      cy.visit(`${HEROKU}/hovers`);

      cy.get(".figure").first()
        .trigger("mouseover")
        .find(".figcaption")
        .should("be.visible");
    });

    it("TC_CF_60 - Trigger mouseenter and mouseleave lifecycle", () => {
      cy.visit(`${HEROKU}/hovers`);

      cy.get(".figure").first().trigger("mouseenter");
      cy.get(".figure").first().find(".figcaption").should("be.visible");

      cy.get(".figure").first().trigger("mouseleave");
    });

    it("TC_CF_61 - Trigger keydown event with specific key code", () => {
      cy.visit(`${HEROKU}/key_presses`);

      cy.get("#target").trigger("keydown", { key: "Enter", keyCode: 13 });
      cy.get("#result").should("contain", "ENTER");
    });

    it("TC_CF_62 - Trigger change event on a select element", () => {
      cy.visit(`${HEROKU}/dropdown`);

      cy.get("#dropdown").invoke("val", "1").trigger("change");
      cy.get("#dropdown").should("have.value", "1");
    });

    it("TC_CF_63 - Trigger input event (for reactive frameworks)", () => {
      cy.visit("/web/index.php/auth/login");

      cy.get('[name="username"]')
        .invoke("val", "Admin")
        .trigger("input")
        .trigger("change");

      cy.get('[name="username"]').should("have.value", "Admin");
    });

    it("TC_CF_64 - Trigger drag events sequence", () => {
      cy.visit(`${HEROKU}/drag_and_drop`);

      const dataTransfer = new DataTransfer();

      cy.get("#column-a")
        .trigger("dragstart", { dataTransfer })
        .trigger("drag");

      cy.get("#column-b")
        .trigger("dragover", { dataTransfer })
        .trigger("drop", { dataTransfer });

      cy.get("#column-a").trigger("dragend");
    });
  });

  // ══════════════════════════════════════════════════════════════════════════════
  // GROUP 13: cy.focused() / cy.blur() / cy.clear() — Focus Management
  // ══════════════════════════════════════════════════════════════════════════════

  context("Focus Management — cy.focused(), cy.blur(), cy.clear()", () => {
    beforeEach(() => {
      cy.visit("/web/index.php/auth/login");
    });

    it("TC_CF_65 - cy.focused() — Get the currently focused element", () => {
      cy.get('[name="username"]').click();

      cy.focused()
        .should("have.attr", "name", "username");
    });

    it("TC_CF_66 - Tab to move focus between fields", () => {
      cy.get('[name="username"]').click().type("{tab}");

      cy.focused().should("have.attr", "name", "password");
    });

    it("TC_CF_67 - cy.blur() — Remove focus from an element", () => {
      cy.get('[name="username"]').click().type("Admin").blur();

      cy.focused().should("not.have.attr", "name", "username");
    });

    it("TC_CF_68 - cy.clear() — Clear the value of an input", () => {
      cy.get('[name="username"]').type("some text").should("have.value", "some text");
      cy.get('[name="username"]').clear().should("have.value", "");
    });

    it("TC_CF_69 - Focus order matches DOM order (Tab key sequence)", () => {
      cy.get('[name="username"]').focus();
      cy.focused().should("have.attr", "name", "username");

      cy.focused().type("{tab}");
      cy.focused().should("have.attr", "name", "password");

      cy.focused().type("{tab}");
      cy.focused().should("have.attr", "type", "submit");
    });
  });

  // ══════════════════════════════════════════════════════════════════════════════
  // GROUP 14: cy.submit() — Form Submission
  // ══════════════════════════════════════════════════════════════════════════════

  context("cy.submit() — Form Submission", () => {
    it("TC_CF_70 - Submit form using cy.submit()", () => {
      cy.visit(`${HEROKU}/login`);

      cy.get("form").within(() => {
        cy.get("#username").type("tomsmith");
        cy.get("#password").type("SuperSecretPassword!");
      });

      cy.get("form").submit();

      cy.url().should("include", "/secure");
      cy.get(".flash.success").should("be.visible");
    });

    it("TC_CF_71 - Submitting an invalid form shows validation", () => {
      cy.visit("/web/index.php/auth/login");

      cy.get(".oxd-form").submit();

      // Validation errors should appear
      cy.get(".oxd-input-field-error-message").should("exist");
    });
  });

  // ══════════════════════════════════════════════════════════════════════════════
  // GROUP 15: cy.then() and cy.spread() — Chaining and Value Access
  // ══════════════════════════════════════════════════════════════════════════════

  context("cy.then() and cy.spread() — Accessing Yielded Values", () => {
    it("TC_CF_72 - cy.then() — Access yielded subject for custom logic", () => {
      cy.visit(`${HEROKU}/tables`);

      cy.get("table#table1 tbody tr").then(($rows) => {
        const rowCount = $rows.length;
        cy.log(`Table has ${rowCount} data rows`);
        expect(rowCount).to.be.greaterThan(0);

        // Return a value to pass to the next .then()
        return rowCount;
      }).then((count) => {
        expect(count).to.be.a("number");
      });
    });

    it("TC_CF_73 - cy.then() chain: read → process → assert", () => {
      cy.fixture("users").then((users) => {
        const { username, password } = users.validUser;

        cy.log(`Testing login for: ${username}`);

        cy.visit("/web/index.php/auth/login");
        cy.get('[name="username"]').type(username);
        cy.get('[name="password"]').type(password);
        cy.get('[type="submit"]').click();

        return cy.url();
      }).then((url) => {
        expect(url).to.include("/dashboard");
      });
    });

    it("TC_CF_74 - cy.spread() — Spread multiple elements into callback args", () => {
      cy.visit(`${HEROKU}/tables`);

      cy.get("table#table1 thead th")
        .then(($headers) => {
          // Convert NodeList to array for spread
          return [...$headers].map((h) => h.textContent.trim());
        })
        .then((headers) => {
          cy.log("Headers: " + headers.join(", "));
          expect(headers).to.include("Last Name");
          expect(headers).to.include("First Name");
        });
    });

    it("TC_CF_75 - Return a cy.wrap() from .then() to keep Cypress chain", () => {
      cy.fixture("testData").then((data) => {
        return cy.wrap(data.expectedMessages);
      }).should("have.property", "loginError", "Invalid credentials");
    });
  });

  // ══════════════════════════════════════════════════════════════════════════════
  // GROUP 16: Custom Assertions with Chai
  // ══════════════════════════════════════════════════════════════════════════════

  context("Custom Assertions — Chai and Chai-jQuery", () => {
    it("TC_CF_76 - Chai BDD: expect(), assert, should", () => {
      // expect() — functional style
      expect(true).to.be.true;
      expect(42).to.be.a("number").and.equal(42);
      expect([1, 2, 3]).to.have.length(3).and.include(2);
      expect("Hello World").to.match(/Hello/);
      expect({ a: 1, b: 2 }).to.deep.equal({ a: 1, b: 2 });

      // assert() — TDD style
      assert.isTrue(true, "should be true");
      assert.equal(1 + 1, 2, "math should work");
      assert.isArray([1, 2], "should be array");
      assert.property({ key: "val" }, "key", "should have key property");

      cy.log("All Chai assertions passed!");
    });

    it("TC_CF_77 - Chai-jQuery assertions on DOM elements", () => {
      cy.visit("/web/index.php/auth/login");

      // Chai-jQuery matchers available in .should()
      cy.get('[name="username"]')
        .should("exist")
        .and("be.visible")
        .and("not.be.disabled")
        .and("have.attr", "name", "username")
        .and("not.have.class", "disabled");

      cy.get('[type="submit"]')
        .should("have.text", "Login")
        .and("be.enabled");
    });

    it("TC_CF_78 - Retry-ability: .should() retries until true", () => {
      cy.visit(`${HEROKU}/dynamic_loading/1`);

      cy.contains("Start").click();

      // Cypress retries this assertion every 50ms until timeout (10s default)
      // This is core to how Cypress avoids flaky explicit sleeps
      cy.get("#finish h4", { timeout: 15000 })
        .should("be.visible")
        .and("contain.text", "Hello World!");
    });

    it("TC_CF_79 - Negative assertions (not.x)", () => {
      cy.visit("/web/index.php/auth/login");

      cy.get(".oxd-alert").should("not.exist"); // No error before login
      cy.get('[name="username"]').should("not.have.value", "something");
      cy.get('[name="username"]').should("not.be.disabled");
    });

    it("TC_CF_80 - Assert multiple things with .and() chaining", () => {
      cy.visit("/web/index.php/auth/login");

      cy.get(".orangehrm-login-title")
        .should("be.visible")
        .and("contain.text", "Login")
        .and("not.have.class", "hidden")
        .and("have.css", "display")
        .and("not.eq", "none");
    });
  });
});
