const { Given, When, Then } = require("@cucumber/cucumber");
const { expect } = require("chai");

const HomePage = require("../pages/HomePage");
const RegisterPage = require("../pages/RegisterPage");
const DashboardPage = require("../pages/DashboardPage");
const TestDataGenerator = require("../utils/testDataGenerator");

const config = require("../config/playwright.config");

// ─────────────────────────────────────────────
//  GIVEN – Preconditions
// ─────────────────────────────────────────────

Given("I am on the ParaBank home page", async function () {
  this.homePage = new HomePage(this.page);
  await this.homePage.open(config.baseURL);
  const title = await this.homePage.getTitle();
  expect(title).to.include("ParaBank");
});

Given("a user account has been successfully registered", async function () {
  this.homePage = new HomePage(this.page);
  this.registerPage = new RegisterPage(this.page);
  this.dashboardPage = new DashboardPage(this.page);

  // Generate fresh user data
  const user = TestDataGenerator.attachUserToWorld(this);

  // Navigate and register
  await this.homePage.open(config.baseURL);
  await this.homePage.clickRegister();
  await this.registerPage.fillRegistrationForm(user);
  await this.registerPage.submitRegistration();

  const isSuccess = await this.registerPage.isRegistrationSuccessful();
  expect(isSuccess, "Registration should succeed before login test").to.be.true;

  // Registration auto-logs the user in. Log out here so the next
  // step (login) actually lands on the login form, not the dashboard.
  await this.dashboardPage.logout();
});

// ─────────────────────────────────────────────
//  WHEN – Actions
// ─────────────────────────────────────────────

When("I click on the {string} link", async function (linkText) {
  this.homePage = this.homePage || new HomePage(this.page);
  if (linkText.toLowerCase() === "register") {
    await this.homePage.clickRegister();
    this.registerPage = new RegisterPage(this.page);
  }
});

When("I fill in the registration form with valid user details", async function () {
  this.registerPage = this.registerPage || new RegisterPage(this.page);
  const user = TestDataGenerator.attachUserToWorld(this);
  console.log(`\n Registering user: ${user.username}`);
  await this.registerPage.fillRegistrationForm(user);
});

When("I submit the registration form", async function () {
  this.registerPage = this.registerPage || new RegisterPage(this.page);
  await this.registerPage.submitRegistration();
});

When("I submit the registration form without filling in any fields", async function () {
  this.registerPage = this.registerPage || new RegisterPage(this.page);
  await this.registerPage.submitRegistration();
});

When("I log in with the registered username and password", async function () {
  this.homePage = this.homePage || new HomePage(this.page);
  this.dashboardPage = new DashboardPage(this.page);

  const { username, password } = this.testUser;
  console.log(`\n Logging in as: ${username}`);

  await this.homePage.login(username, password);
});

When(
  "I attempt to log in with username {string} and password {string}",
  async function (username, password) {
    this.homePage = this.homePage || new HomePage(this.page);
    await this.homePage.login(username, password);
  }
);

When("I navigate to the account overview page", async function () {
  this.dashboardPage = this.dashboardPage || new DashboardPage(this.page);
  await this.dashboardPage.goToAccountsOverview();
});

// ─────────────────────────────────────────────
//  THEN – Assertions
// ─────────────────────────────────────────────

Then("I should see a successful registration message", async function () {
  this.registerPage = this.registerPage || new RegisterPage(this.page);
  const isSuccess = await this.registerPage.isRegistrationSuccessful();

  if (!isSuccess) {
    const errors = await this.registerPage.getErrorMessages();
    console.error("Registration errors:", errors);
  }

  expect(isSuccess, "Expected registration success message to be visible").to.be.true;
  console.log(" Registration successful");
});

Then("my account should be created with the provided username", async function () {
  const pageContent = await this.page.textContent("body");
  expect(pageContent).to.include(
    this.testUser.username,
    `Expected page to contain username "${this.testUser.username}"`
  );
});

Then("I should be redirected to the account dashboard", async function () {
  this.dashboardPage = this.dashboardPage || new DashboardPage(this.page);
  await this.dashboardPage.waitForDashboard();

  const isLoggedIn = await this.dashboardPage.isLoggedIn();
  expect(isLoggedIn, "User should be logged in and logout link should be visible").to.be.true;

  const currentUrl = await this.dashboardPage.getCurrentUrl();
  expect(currentUrl).to.satisfy(
    (url) => url.includes("overview") || url.includes("accounts") || url.includes("parabank"),
    `Expected to be on dashboard, got: ${currentUrl}`
  );
});

Then("I should see a welcome message on the dashboard", async function () {
  this.dashboardPage = this.dashboardPage || new DashboardPage(this.page);
  const welcomeMsg = await this.dashboardPage.getWelcomeMessage();
  console.log(`\n Welcome message: "${welcomeMsg}"`);
  expect(welcomeMsg).to.be.a("string").and.not.be.empty;
});

Then("the account balance should be displayed and logged to console", async function () {
  this.dashboardPage = this.dashboardPage || new DashboardPage(this.page);
  const { accounts, total } = await this.dashboardPage.logAccountSummary();

  // Attach summary to Cucumber report
  const summary = accounts
    .map((a) => `Account: ${a.accountId} | Balance: ${a.balance} | Available: ${a.availableBalance}`)
    .join("\n");

  this.attach(`Account Summary:\n${summary}\nTotal Balance: ${total}`, "text/plain");
});

Then("I should see an error message indicating invalid credentials", async function () {
  this.homePage = this.homePage || new HomePage(this.page);
  const isErrorVisible = await this.homePage.isLoginErrorVisible();
  expect(isErrorVisible, "Expected login error message to be displayed").to.be.true;

  const errorText = await this.homePage.getLoginErrorText();
  console.log(`\n Login error: "${errorText}"`);
  expect(errorText).to.be.a("string").and.not.be.empty;
});

Then("I should see validation error messages on the form", async function () {
  this.registerPage = this.registerPage || new RegisterPage(this.page);
  const hasErrors = await this.registerPage.hasValidationError();
  expect(hasErrors, "Expected validation errors to be present on empty form submission").to.be.true;

  const errors = await this.registerPage.getErrorMessages();
  console.log(`\n Validation errors found (${errors.length}):`);
  errors.forEach((e, i) => console.log(`   ${i + 1}. ${e}`));

  expect(errors.length).to.be.greaterThan(0);
});
