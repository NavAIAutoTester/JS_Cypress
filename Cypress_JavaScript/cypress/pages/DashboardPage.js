// ─── DashboardPage.js ────────────────────────────────────────────────────────
// Page Object for the OrangeHRM Dashboard page.
// ─────────────────────────────────────────────────────────────────────────────

const BasePage = require("./BasePage");
const L = require("../locators/DashboardLocators");

class DashboardPage extends BasePage {
  // ── Navigate ───────────────────────────────────────────────────────────────

  navigate() {
    cy.visit("/web/index.php/dashboard/index");
    return this;
  }

  // ── Element Getters ────────────────────────────────────────────────────────

  getPageTitle() {
    return cy.get(L.pageTitle);
  }

  getSideMenu() {
    return cy.get(L.sideMenu);
  }

  getUserDropdown() {
    return cy.get(L.userDropdown);
  }

  getMenuItems() {
    return cy.get(L.menuItems);
  }

  // ── Navigation Actions ─────────────────────────────────────────────────────

  clickUserDropdown() {
    cy.get(L.userDropdown).click();
    return this;
  }

  clickLogout() {
    this.clickUserDropdown();
    cy.contains(L.userDropdownMenu, "Logout").click();
    return this;
  }

  navigateToMenuItem(menuName) {
    cy.get(L.menuItems).contains(menuName).click();
    return this;
  }

  navigateToPIM() {
    return this.navigateToMenuItem("PIM");
  }

  navigateToAdmin() {
    return this.navigateToMenuItem("Admin");
  }

  navigateToLeave() {
    return this.navigateToMenuItem("Leave");
  }

  navigateToDirectory() {
    return this.navigateToMenuItem("Directory");
  }

  // ── Assertions ─────────────────────────────────────────────────────────────

  assertDashboardLoaded() {
    cy.url().should("include", "/dashboard");
    cy.get(L.pageTitle).should("contain", "Dashboard");
    cy.get(L.sideMenu).should("be.visible");
    return this;
  }

  assertMenuItemVisible(menuName) {
    cy.get(L.menuItems).contains(menuName).should("be.visible");
    return this;
  }

  assertAllMenuItemsVisible() {
    const menus = [
      "Admin",
      "PIM",
      "Leave",
      "Time",
      "Recruitment",
      "My Info",
      "Performance",
      "Dashboard",
      "Directory",
    ];
    menus.forEach((menu) => {
      cy.get(L.menuItems).contains(menu).should("be.visible");
    });
    return this;
  }

  assertUserDropdownVisible() {
    cy.get(L.userDropdown).should("be.visible");
    return this;
  }

  assertPageTitleEquals(title) {
    cy.get(L.pageTitle).should("contain", title);
    return this;
  }

  assertSideMenuVisible() {
    cy.get(L.sideMenu).should("be.visible");
    return this;
  }
}

module.exports = DashboardPage;
