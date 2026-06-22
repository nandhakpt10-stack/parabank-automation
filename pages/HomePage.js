const BasePage = require("./BasePage");

/**
 * HomePage - Represents the ParaBank landing / login page.
 * Encapsulates all selectors and actions on the home page.
 */
class HomePage extends BasePage {
  constructor(page) {
    super(page);

    // --- Selectors ---
    this.selectors = {
      registerLink: "a[href*='register']",
      usernameInput: "input[name='username']",
      passwordInput: "input[name='password']",
      loginButton: "input[value='Log In']",
      loginError: ".error",
      welcomePanel: "#leftPanel",
    };
  }

  /**
   * Navigate to the ParaBank home page
   * @param {string} url
   */
  async open(url) {
    await this.navigate(url);
  }

  /**
   * Click the Register link to go to registration page
   */
  async clickRegister() {
    await this.click(this.selectors.registerLink);
    await this.waitForNavigation();
  }

  /**
   * Perform login with provided credentials
   * @param {string} username
   * @param {string} password
   */
  async login(username, password) {
    await this.fill(this.selectors.usernameInput, username);
    await this.fill(this.selectors.passwordInput, password);
    await this.click(this.selectors.loginButton);
    await this.waitForNavigation();
  }

  /**
   * Check if login error message is displayed
   * @returns {Promise<boolean>}
   */
  async isLoginErrorVisible() {
    return this.isVisible(this.selectors.loginError);
  }

  /**
   * Get the login error message text
   * @returns {Promise<string>}
   */
  async getLoginErrorText() {
    return this.getText(this.selectors.loginError);
  }
}

module.exports = HomePage;
