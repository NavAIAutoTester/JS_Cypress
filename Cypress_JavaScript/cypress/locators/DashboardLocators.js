// ─── DashboardLocators.js ─────────────────────────────────────────────────────
// All UI element locators for the Dashboard page.
// ─────────────────────────────────────────────────────────────────────────────

const DashboardLocators = {
  // ── Top navigation bar ────────────────────────────────────────────────────
  topBar: ".oxd-topbar",
  breadcrumb: ".oxd-topbar-header-breadcrumb",
  pageTitle: ".oxd-topbar-header-breadcrumb h6",
  userDropdown: ".oxd-userdropdown-tab",
  userDropdownMenu: ".oxd-userdropdown-link",
  logoutLink: 'a[href="/web/index.php/auth/logout"]',

  // ── Side navigation menu ──────────────────────────────────────────────────
  sideMenu: ".oxd-sidepanel",
  menuItems: ".oxd-main-menu-item--name",
  activeMenuItem: ".oxd-main-menu-item.active",
  sideMenuBrand: ".oxd-brand-logo",

  // ── Dashboard widgets ──────────────────────────────────────────────────────
  dashboardGrid: ".oxd-grid-item",
  timeAtWork: ".time-at-work",
  myActions: ".oxd-sheet",

  // ── Quick Launch ───────────────────────────────────────────────────────────
  quickLaunchCards: ".dash-shortcuts-card",

  // ── Specific menu items by text (using CSS contain selector) ──────────────
  adminMenu: ".oxd-main-menu-item--name:contains('Admin')",
  pimMenu: ".oxd-main-menu-item--name:contains('PIM')",
  leaveMenu: ".oxd-main-menu-item--name:contains('Leave')",
  timeMenu: ".oxd-main-menu-item--name:contains('Time')",
  recruitmentMenu: ".oxd-main-menu-item--name:contains('Recruitment')",
  myInfoMenu: ".oxd-main-menu-item--name:contains('My Info')",
  performanceMenu: ".oxd-main-menu-item--name:contains('Performance')",
  dashboardMenu: ".oxd-main-menu-item--name:contains('Dashboard')",
  directoryMenu: ".oxd-main-menu-item--name:contains('Directory')",
  maintenanceMenu: ".oxd-main-menu-item--name:contains('Maintenance')",

  // ── Header ─────────────────────────────────────────────────────────────────
  header: ".oxd-topbar-header",
  searchBar: ".oxd-main-menu input",
};

module.exports = DashboardLocators;
