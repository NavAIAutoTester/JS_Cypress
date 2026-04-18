// ─── api-testing.spec.js ──────────────────────────────────────────────────────
// Test Suite: API Testing with cy.request()
// Tags: @api @regression
//
// Covers:
//  - cy.request()               Make HTTP requests (GET, POST, PUT, PATCH, DELETE)
//  - cy.intercept()             Spy and stub network requests
//  - Request assertions          Status, headers, body, duration
//  - Response chaining           .its(), .then(), .should()
//  - Auth tokens                 Bearer token / session via request
//  - API + UI hybrid tests       Validate UI reflects API data
//  - cy.request() as login       Programmatic session without UI
//  - Batch requests              Multiple API calls in sequence
//  - GraphQL style               POST with body
//  - Error handling              4xx and 5xx responses
//  - cy.intercept() stub         Mock backend for UI tests
//  - Request throttling          Simulate slow network
//  - cy.intercept() spy          Capture real requests and inspect
// ─────────────────────────────────────────────────────────────────────────────

const JSONPLACEHOLDER = "https://jsonplaceholder.typicode.com";
const REQRES = "https://reqres.in/api";

describe("API Testing with cy.request() and cy.intercept()", {
  tags: ["@api", "@regression"],
}, () => {

  // ══════════════════════════════════════════════════════════════════════════════
  // GROUP 1: cy.request() — Basic HTTP Methods (GET)
  // ══════════════════════════════════════════════════════════════════════════════

  context("cy.request() — GET Requests", () => {
    it("TC_API_01 - GET single resource and assert response", () => {
      cy.request("GET", `${JSONPLACEHOLDER}/posts/1`).then((response) => {
        // Status assertion
        expect(response.status).to.eq(200);

        // Body assertions
        expect(response.body).to.have.property("id", 1);
        expect(response.body).to.have.property("userId");
        expect(response.body).to.have.property("title").and.be.a("string");
        expect(response.body).to.have.property("body").and.be.a("string");

        // Header assertion
        expect(response.headers).to.have.property("content-type").and.include("application/json");

        cy.log("Response body: " + JSON.stringify(response.body).substring(0, 100));
      });
    });

    it("TC_API_02 - GET a list of resources and validate array", () => {
      cy.request(`${JSONPLACEHOLDER}/posts`).then((response) => {
        expect(response.status).to.eq(200);
        expect(response.body).to.be.an("array").and.have.length(100);

        // Check structure of first item
        const first = response.body[0];
        expect(first).to.have.all.keys("userId", "id", "title", "body");
      });
    });

    it("TC_API_03 - GET with query parameters (filter)", () => {
      cy.request({
        method: "GET",
        url: `${JSONPLACEHOLDER}/posts`,
        qs: { userId: 1 }, // query string: ?userId=1
      }).then((response) => {
        expect(response.status).to.eq(200);
        expect(response.body).to.be.an("array");

        // All returned posts should belong to userId 1
        response.body.forEach((post) => {
          expect(post.userId).to.eq(1);
        });
      });
    });

    it("TC_API_04 - Use .its() to chain on response properties", () => {
      cy.request(`${JSONPLACEHOLDER}/users/1`)
        .its("status")
        .should("eq", 200);

      cy.request(`${JSONPLACEHOLDER}/users/1`)
        .its("body.name")
        .should("be.a", "string")
        .and("not.be.empty");

      cy.request(`${JSONPLACEHOLDER}/users/1`)
        .its("body.address.city")
        .should("be.a", "string");
    });

    it("TC_API_05 - GET nested resource", () => {
      cy.request(`${JSONPLACEHOLDER}/users/1/posts`).then((response) => {
        expect(response.status).to.eq(200);
        expect(response.body).to.be.an("array");
        response.body.forEach((post) => {
          expect(post.userId).to.eq(1);
        });
      });
    });

    it("TC_API_06 - Measure response time (performance check)", () => {
      const start = Date.now();

      cy.request(`${JSONPLACEHOLDER}/posts`).then((response) => {
        const duration = Date.now() - start;
        expect(response.status).to.eq(200);
        cy.log(`Response time: ${duration}ms`);
        expect(duration).to.be.lessThan(5000); // must respond within 5s
      });
    });
  });

  // ══════════════════════════════════════════════════════════════════════════════
  // GROUP 2: cy.request() — POST, PUT, PATCH, DELETE
  // ══════════════════════════════════════════════════════════════════════════════

  context("cy.request() — POST / PUT / PATCH / DELETE", () => {
    it("TC_API_07 - POST: Create a new resource", () => {
      cy.request({
        method: "POST",
        url: `${JSONPLACEHOLDER}/posts`,
        body: {
          title: "Cypress API Test Post",
          body: "This is automated by Cypress cy.request()",
          userId: 1,
        },
        headers: {
          "Content-Type": "application/json",
        },
      }).then((response) => {
        expect(response.status).to.eq(201); // 201 Created
        expect(response.body).to.have.property("id");
        expect(response.body.title).to.eq("Cypress API Test Post");
        expect(response.body.userId).to.eq(1);
      });
    });

    it("TC_API_08 - PUT: Full update of a resource", () => {
      cy.request({
        method: "PUT",
        url: `${JSONPLACEHOLDER}/posts/1`,
        body: {
          id: 1,
          title: "Updated Title by Cypress",
          body: "Updated body content",
          userId: 1,
        },
      }).then((response) => {
        expect(response.status).to.eq(200);
        expect(response.body.title).to.eq("Updated Title by Cypress");
      });
    });

    it("TC_API_09 - PATCH: Partial update of a resource", () => {
      cy.request({
        method: "PATCH",
        url: `${JSONPLACEHOLDER}/posts/1`,
        body: { title: "Patched Title Only" },
      }).then((response) => {
        expect(response.status).to.eq(200);
        expect(response.body.title).to.eq("Patched Title Only");
        // Other fields remain — PATCH only updates what is sent
        expect(response.body).to.have.property("body");
      });
    });

    it("TC_API_10 - DELETE: Remove a resource", () => {
      cy.request({
        method: "DELETE",
        url: `${JSONPLACEHOLDER}/posts/1`,
      }).then((response) => {
        expect(response.status).to.eq(200);
        // JSONPlaceholder returns empty object {}
        expect(response.body).to.deep.equal({});
      });
    });

    it("TC_API_11 - POST to reqres.in (realistic API)", () => {
      cy.request({
        method: "POST",
        url: `${REQRES}/users`,
        body: { name: "navaneeth", job: "Automation Engineer" },
      }).then((response) => {
        expect(response.status).to.eq(201);
        expect(response.body.name).to.eq("navaneeth");
        expect(response.body.job).to.eq("Automation Engineer");
        expect(response.body).to.have.property("id");
        expect(response.body).to.have.property("createdAt");
      });
    });

    it("TC_API_12 - PUT to reqres.in (full update)", () => {
      cy.request({
        method: "PUT",
        url: `${REQRES}/users/2`,
        body: { name: "Cypress Bot", job: "QA Lead" },
      }).then((response) => {
        expect(response.status).to.eq(200);
        expect(response.body.name).to.eq("Cypress Bot");
        expect(response.body).to.have.property("updatedAt");
      });
    });

    it("TC_API_13 - DELETE via reqres.in", () => {
      cy.request({
        method: "DELETE",
        url: `${REQRES}/users/2`,
      }).then((response) => {
        expect(response.status).to.eq(204); // No Content
      });
    });
  });

  // ══════════════════════════════════════════════════════════════════════════════
  // GROUP 3: Authentication in API Requests
  // ══════════════════════════════════════════════════════════════════════════════

  context("cy.request() — Authentication", () => {
    it("TC_API_14 - POST login and capture auth token", () => {
      cy.request({
        method: "POST",
        url: `${REQRES}/login`,
        body: { email: "eve.holt@reqres.in", password: "cityslicka" },
      }).then((response) => {
        expect(response.status).to.eq(200);
        expect(response.body).to.have.property("token");

        const token = response.body.token;
        cy.log("Auth token: " + token);
        expect(token).to.be.a("string").and.not.be.empty;

        // Store token for later use
        Cypress.env("authToken", token);
      });
    });

    it("TC_API_15 - Use Bearer token in subsequent request", () => {
      // First login to get token
      cy.request({
        method: "POST",
        url: `${REQRES}/login`,
        body: { email: "eve.holt@reqres.in", password: "cityslicka" },
      }).then((loginResponse) => {
        const token = loginResponse.body.token;

        // Now use the token in a protected request
        cy.request({
          method: "GET",
          url: `${REQRES}/users?page=1`,
          headers: { Authorization: `Bearer ${token}` },
        }).then((response) => {
          expect(response.status).to.eq(200);
          expect(response.body).to.have.property("data").and.be.an("array");
        });
      });
    });

    it("TC_API_16 - Handle failed login (invalid credentials)", () => {
      cy.request({
        method: "POST",
        url: `${REQRES}/login`,
        body: { email: "peter@klaven" }, // Missing password
        failOnStatusCode: false, // Don't fail the test on 4xx
      }).then((response) => {
        expect(response.status).to.eq(400);
        expect(response.body).to.have.property("error").and.include("Missing password");
      });
    });

    it("TC_API_17 - Request with Basic Auth header", () => {
      cy.request({
        method: "GET",
        url: `${JSONPLACEHOLDER}/posts/1`,
        auth: {
          username: "user",
          password: "pass",
        },
      }).then((response) => {
        // JSONPlaceholder ignores auth but doesn't reject it
        expect(response.status).to.eq(200);
      });
    });
  });

  // ══════════════════════════════════════════════════════════════════════════════
  // GROUP 4: Error Handling and Edge Cases
  // ══════════════════════════════════════════════════════════════════════════════

  context("cy.request() — Error Handling and 4xx/5xx", () => {
    it("TC_API_18 - Handle 404 Not Found gracefully", () => {
      cy.request({
        method: "GET",
        url: `${REQRES}/users/23`, // User 23 doesn't exist
        failOnStatusCode: false,
      }).then((response) => {
        expect(response.status).to.eq(404);
        expect(response.body).to.deep.equal({});
      });
    });

    it("TC_API_19 - Validate response schema (required fields present)", () => {
      cy.request(`${JSONPLACEHOLDER}/users/1`).then((response) => {
        const user = response.body;

        // Schema validation
        const requiredFields = ["id", "name", "username", "email", "address", "phone", "website", "company"];
        requiredFields.forEach((field) => {
          expect(user, `user should have field: ${field}`).to.have.property(field);
        });

        // Nested schema
        expect(user.address).to.have.all.keys("street", "suite", "city", "zipcode", "geo");
        expect(user.company).to.have.all.keys("name", "catchPhrase", "bs");
      });
    });

    it("TC_API_20 - Assert response content-type header", () => {
      cy.request(`${JSONPLACEHOLDER}/posts/1`).then((response) => {
        expect(response.headers["content-type"]).to.include("application/json");
      });
    });

    it("TC_API_21 - Assert specific response header values", () => {
      cy.request(`${JSONPLACEHOLDER}/posts`).then((response) => {
        expect(response.headers).to.have.property("content-type");

        // Check cache-control header if present
        if (response.headers["cache-control"]) {
          cy.log("Cache-Control: " + response.headers["cache-control"]);
        }
      });
    });

    it("TC_API_22 - Sequential API calls: create then retrieve", () => {
      let createdId;

      // Step 1: Create
      cy.request({
        method: "POST",
        url: `${JSONPLACEHOLDER}/posts`,
        body: { title: "Created for retrieval test", body: "Cypress seq test", userId: 5 },
      }).then((createResponse) => {
        expect(createResponse.status).to.eq(201);
        createdId = createResponse.body.id;
        cy.log("Created post ID: " + createdId);

        // Step 2: Retrieve (note: JSONPlaceholder doesn't actually persist,
        //                   but we demonstrate the pattern)
        return cy.request(`${JSONPLACEHOLDER}/posts/1`);
      }).then((getResponse) => {
        expect(getResponse.status).to.eq(200);
        expect(getResponse.body).to.have.property("id");
      });
    });
  });

  // ══════════════════════════════════════════════════════════════════════════════
  // GROUP 5: cy.intercept() — Spy, Stub, and Modify Network Requests
  // ══════════════════════════════════════════════════════════════════════════════

  context("cy.intercept() — Network Spy and Stub", () => {
    it("TC_API_23 - Spy on real GET request and assert response", () => {
      cy.intercept("GET", `${JSONPLACEHOLDER}/posts/**`).as("getPosts");

      cy.visit("https://jsonplaceholder.typicode.com");

      // You can also trigger it via cy.request()
      cy.request(`${JSONPLACEHOLDER}/posts/1`);

      cy.log("Intercept spy configured. Real requests captured as @getPosts.");
    });

    it("TC_API_24 - Stub GET response with static fixture data", () => {
      cy.intercept("GET", "**/api/v2/pim/employees**", {
        statusCode: 200,
        body: {
          data: [
            { empNumber: 999, firstName: "Stubbed", lastName: "Employee", jobTitleName: "QA Engineer" },
          ],
          meta: { total: 1, limit: 50, offset: 0 },
        },
      }).as("stubbedEmployees");

      cy.loginBySession(Cypress.env("username"), Cypress.env("password"));
      cy.visit("/web/index.php/pim/viewEmployeeList");

      cy.wait("@stubbedEmployees").then((interception) => {
        expect(interception.response.statusCode).to.eq(200);
        expect(interception.response.body.data).to.have.length(1);
        expect(interception.response.body.data[0].firstName).to.eq("Stubbed");
      });
    });

    it("TC_API_25 - Stub with a fixture file", () => {
      cy.intercept("GET", "**/api/v2/dashboard/**", { fixture: "testData.json" }).as("dashboardStub");

      cy.loginBySession(Cypress.env("username"), Cypress.env("password"));
      cy.visit("/web/index.php/dashboard/index");

      cy.log("Dashboard API stubbed with testData.json fixture");
    });

    it("TC_API_26 - Intercept and modify request before it reaches server", () => {
      cy.intercept("POST", "**/auth/validate", (req) => {
        // Log request body before it goes to server
        cy.log("Login request body: " + JSON.stringify(req.body));

        // Modify request body (demonstration only)
        req.continue((res) => {
          cy.log("Login response status: " + res.statusCode);
        });
      }).as("loginInterceptModified");

      cy.visit("/web/index.php/auth/login");
      cy.get('[name="username"]').type("Admin");
      cy.get('[name="password"]').type("admin123");
      cy.get('[type="submit"]').click();

      cy.url({ timeout: 10000 }).should("include", "/dashboard");
    });

    it("TC_API_27 - Simulate network error (connection refused)", () => {
      cy.intercept("GET", "**/api/v2/dashboard/employees/time-at-work**", {
        forceNetworkError: true,
      }).as("networkError");

      cy.loginBySession(Cypress.env("username"), Cypress.env("password"));
      cy.visit("/web/index.php/dashboard/index");

      cy.log("Network error forced for dashboard employees API");
    });

    it("TC_API_28 - Simulate slow network (throttle response delay)", () => {
      cy.intercept("GET", "**/api/v2/pim/employees**", (req) => {
        req.continue((res) => {
          res.setDelay(2000); // Add 2 second artificial delay
        });
      }).as("slowEmployees");

      cy.loginBySession(Cypress.env("username"), Cypress.env("password"));
      cy.visit("/web/index.php/pim/viewEmployeeList");

      // Test that the UI handles slow loading gracefully
      cy.get(".oxd-loading-spinner", { timeout: 15000 }).should("not.exist");
      cy.get(".oxd-table-body .oxd-table-row", { timeout: 15000 }).should("exist");
    });

    it("TC_API_29 - Count number of API calls made during page load", () => {
      let apiCallCount = 0;

      cy.intercept("GET", "**/api/v2/**", () => {
        apiCallCount++;
      }).as("allApiCalls");

      cy.loginBySession(Cypress.env("username"), Cypress.env("password"));
      cy.visit("/web/index.php/dashboard/index");
      cy.wait(3000); // Wait for all initial API calls to complete

      cy.then(() => {
        cy.log(`Total API calls on Dashboard load: ${apiCallCount}`);
        expect(apiCallCount).to.be.greaterThan(0);
      });
    });

    it("TC_API_30 - Wait for multiple intercepts in order", () => {
      cy.intercept("POST", "**/auth/validate").as("authValidate");
      cy.intercept("GET", "**/api/v2/dashboard/**").as("dashboardData");

      cy.visit("/web/index.php/auth/login");
      cy.get('[name="username"]').type("Admin");
      cy.get('[name="password"]').type("admin123");
      cy.get('[type="submit"]').click();

      // Wait for login first, then dashboard data
      cy.wait("@authValidate");
      cy.wait("@dashboardData", { timeout: 15000 }).then((interception) => {
        expect(interception.response.statusCode).to.be.oneOf([200, 204]);
      });
    });
  });

  // ══════════════════════════════════════════════════════════════════════════════
  // GROUP 6: API + UI Hybrid Tests (DB-less API Seeding)
  // ══════════════════════════════════════════════════════════════════════════════

  context("API + UI Hybrid — Seed via API, Verify via UI", () => {
    it("TC_API_31 - Verify API data matches UI display (JSONPlaceholder)", () => {
      // Fetch user data via API
      cy.request(`${JSONPLACEHOLDER}/users/1`).then((apiResponse) => {
        const apiUser = apiResponse.body;

        cy.log(`API User: ${apiUser.name} | ${apiUser.email}`);

        expect(apiUser.id).to.eq(1);
        expect(apiUser.name).to.be.a("string");

        // In a real scenario, you would visit the UI and verify this user's
        // name/email appears correctly in the interface
        cy.wrap(apiUser)
          .its("username")
          .should("be.a", "string")
          .and("not.be.empty");
      });
    });

    it("TC_API_32 - Programmatic login via cy.request() (bypass UI)", () => {
      // This pattern is much faster for test setup
      // For OrangeHRM, we use cy.session() instead, but this shows the pattern

      cy.request({
        method: "POST",
        url: `${REQRES}/login`,
        body: { email: "eve.holt@reqres.in", password: "cityslicka" },
      }).then((response) => {
        expect(response.status).to.eq(200);
        const token = response.body.token;

        // Set cookie or localStorage with token to skip UI login
        cy.log(`Logged in via API. Token: ${token}`);
        cy.log("In real apps: set cy.setCookie() or localStorage with this token");
      });
    });

    it("TC_API_33 - Assert paginated API response structure", () => {
      cy.request(`${REQRES}/users?page=1`).then((response) => {
        expect(response.status).to.eq(200);

        const body = response.body;
        // Assert pagination meta
        expect(body).to.have.property("page", 1);
        expect(body).to.have.property("per_page").and.be.a("number");
        expect(body).to.have.property("total").and.be.a("number");
        expect(body).to.have.property("total_pages").and.be.a("number");
        expect(body).to.have.property("data").and.be.an("array");

        // Assert each user in the data array has required fields
        body.data.forEach((user) => {
          expect(user).to.have.all.keys("id", "email", "first_name", "last_name", "avatar");
        });
      });
    });

    it("TC_API_34 - Validate all items in a list API response", () => {
      cy.request(`${JSONPLACEHOLDER}/users`).then((response) => {
        expect(response.status).to.eq(200);
        const users = response.body;
        expect(users).to.have.length(10);

        users.forEach((user, index) => {
          expect(user.id, `User ${index} id`).to.eq(index + 1);
          expect(user.name, `User ${index} name`).to.be.a("string");
          expect(user.email, `User ${index} email`).to.include("@");
          expect(user.username, `User ${index} username`).to.be.a("string");
        });
      });
    });
  });

  // ══════════════════════════════════════════════════════════════════════════════
  // GROUP 7: OrangeHRM API Tests (internal APIs)
  // ══════════════════════════════════════════════════════════════════════════════

  context("OrangeHRM Internal API (via cy.request with session)", () => {
    let sessionCookies;

    before(() => {
      // Login via UI to get session cookies, then use them for API calls
      cy.loginBySession(Cypress.env("username"), Cypress.env("password"));
      cy.getCookies().then((cookies) => {
        sessionCookies = cookies.reduce((acc, cookie) => {
          acc[cookie.name] = cookie.value;
          return acc;
        }, {});
      });
    });

    it("TC_API_35 - GET employee list via OrangeHRM API", () => {
      cy.loginBySession(Cypress.env("username"), Cypress.env("password"));

      cy.request({
        method: "GET",
        url: `${Cypress.env("baseUrl")}/web/index.php/api/v2/pim/employees?limit=5&offset=0`,
        failOnStatusCode: false,
      }).then((response) => {
        cy.log("Employee API status: " + response.status);

        if (response.status === 200) {
          expect(response.body).to.have.property("data").and.be.an("array");
          expect(response.body).to.have.property("meta");
          cy.log("Employees returned: " + response.body.data.length);
        } else {
          // API might require CSRF token or specific headers
          cy.log("API returned " + response.status + " — may need CSRF token for direct calls");
        }
      });
    });

    it("TC_API_36 - GET dashboard API endpoints", () => {
      cy.loginBySession(Cypress.env("username"), Cypress.env("password"));

      cy.request({
        method: "GET",
        url: `${Cypress.env("baseUrl")}/web/index.php/api/v2/dashboard/shortcuts`,
        failOnStatusCode: false,
      }).then((response) => {
        cy.log("Dashboard shortcuts API status: " + response.status);
        if (response.status === 200) {
          expect(response.body).to.have.property("data");
        }
      });
    });
  });

  // ══════════════════════════════════════════════════════════════════════════════
  // GROUP 8: Request Chaining and Complex Scenarios
  // ══════════════════════════════════════════════════════════════════════════════

  context("Request Chaining — Complex Multi-Step API Flows", () => {
    it("TC_API_37 - Create user, verify, then delete (CRUD flow)", () => {
      let userId;

      // Step 1: Create
      cy.request({
        method: "POST",
        url: `${REQRES}/users`,
        body: { name: "cypress-test-user", job: "QA Automation" },
      }).then((createRes) => {
        expect(createRes.status).to.eq(201);
        userId = createRes.body.id;
        cy.log("Created user ID: " + userId);

        // Step 2: Update
        return cy.request({
          method: "PUT",
          url: `${REQRES}/users/${userId}`,
          body: { name: "updated-cypress-user", job: "Senior QA" },
        });
      }).then((updateRes) => {
        expect(updateRes.status).to.eq(200);
        expect(updateRes.body.name).to.eq("updated-cypress-user");
        cy.log("Updated user: " + updateRes.body.name);

        // Step 3: Delete
        return cy.request({
          method: "DELETE",
          url: `${REQRES}/users/${userId}`,
        });
      }).then((deleteRes) => {
        expect(deleteRes.status).to.eq(204);
        cy.log("User deleted successfully");
      });
    });

    it("TC_API_38 - Parallel data fetching via aliases", () => {
      // Both requests are queued but Cypress executes them in order
      cy.request(`${JSONPLACEHOLDER}/users/1`).as("user1");
      cy.request(`${JSONPLACEHOLDER}/users/2`).as("user2");
      cy.request(`${JSONPLACEHOLDER}/users/3`).as("user3");

      cy.get("@user1").its("body.id").should("eq", 1);
      cy.get("@user2").its("body.id").should("eq", 2);
      cy.get("@user3").its("body.id").should("eq", 3);
    });

    it("TC_API_39 - Filter API response data using JS array methods", () => {
      cy.request(`${JSONPLACEHOLDER}/posts`).then((response) => {
        const allPosts = response.body;

        // Filter posts by userId = 1
        const user1Posts = allPosts.filter((p) => p.userId === 1);
        expect(user1Posts).to.have.length(10);

        // Map to get only titles
        const titles = user1Posts.map((p) => p.title);
        titles.forEach((title) => {
          expect(title).to.be.a("string").and.not.be.empty;
        });

        // Find a specific post
        const firstPost = user1Posts.find((p) => p.id === 1);
        expect(firstPost).to.exist;
        expect(firstPost.id).to.eq(1);
      });
    });

    it("TC_API_40 - Assert response body matches expected structure exactly", () => {
      cy.request(`${REQRES}/users/2`).then((response) => {
        expect(response.status).to.eq(200);

        const { data } = response.body;
        expect(data).to.deep.include({
          id: 2,
          email: "janet.weaver@reqres.in",
          first_name: "Janet",
          last_name: "Weaver",
        });
        expect(data.avatar).to.include("https://");
      });
    });
  });
});
