const BasePage = require("./BasePage");

/**
 * RegisterPage - Represents the ParaBank new account registration page.
 * Encapsulates all selectors and actions related to user registration.
 */
class RegisterPage extends BasePage {
  constructor(page) {
    super(page);

    // --- Selectors ---
    this.selectors = {
      firstNameInput: "input[id='customer.firstName']",
      lastNameInput: "input[id='customer.lastName']",
      addressInput: "input[id='customer.address.street']",
      cityInput: "input[id='customer.address.city']",
      stateInput: "input[id='customer.address.state']",
      zipCodeInput: "input[id='customer.address.zipCode']",
      phoneInput: "input[id='customer.phoneNumber']",
      ssnInput: "input[id='customer.ssn']",
      usernameInput: "input[id='customer.username']",
      passwordInput: "input[id='customer.password']",
      confirmPasswordInput: "input[id='repeatedPassword']",
      registerButton: "input[value='Register']",
      successMessage: ".title",
      errorMessage: ".error",
      pageHeading: "h1.title",
    };
  }

  /**
   * Fill the registration form with user data
   * @param {Object} user - User registration data
   * @param {string} user.firstName
   * @param {string} user.lastName
   * @param {string} user.address
   * @param {string} user.city
   * @param {string} user.state
   * @param {string} user.zipCode
   * @param {string} user.phone
   * @param {string} user.ssn
   * @param {string} user.username
   * @param {string} user.password
   */
  async fillRegistrationForm(user) {
    await this.fill(this.selectors.firstNameInput, user.firstName);
    await this.fill(this.selectors.lastNameInput, user.lastName);
    await this.fill(this.selectors.addressInput, user.address);
    await this.fill(this.selectors.cityInput, user.city);
    await this.fill(this.selectors.stateInput, user.state);
    await this.fill(this.selectors.zipCodeInput, user.zipCode);
    await this.fill(this.selectors.phoneInput, user.phone);
    await this.fill(this.selectors.ssnInput, user.ssn);
    await this.fill(this.selectors.usernameInput, user.username);
    await this.fill(this.selectors.passwordInput, user.password);
    await this.fill(this.selectors.confirmPasswordInput, user.password);
  }

  /**
   * Submit the registration form
   */
  async submitRegistration() {
    await this.click(this.selectors.registerButton);
    await this.waitForNavigation();
  }

  /**
   * Get the success/result message after registration
   * @returns {Promise<string>}
   */
  async getResultMessage() {
    return this.getText(this.selectors.successMessage);
  }

  /**
   * Check if registration was successful
   * @returns {Promise<boolean>}
   */
  async isRegistrationSuccessful() {
    const message = await this.getResultMessage();
    return message.toLowerCase().includes("welcome") || message.toLowerCase().includes("registered");
  }

  /**
   * Check if a validation error is displayed
   * @returns {Promise<boolean>}
   */
  async hasValidationError() {
    return this.isVisible(this.selectors.errorMessage);
  }

  /**
   * Get all visible error messages
   * @returns {Promise<string[]>}
   */
  async getErrorMessages() {
    const errorEls = await this.page.$$(this.selectors.errorMessage);
    const texts = await Promise.all(errorEls.map((el) => el.textContent()));
    return texts.map((t) => t.trim()).filter(Boolean);
  }
}

module.exports = RegisterPage;
