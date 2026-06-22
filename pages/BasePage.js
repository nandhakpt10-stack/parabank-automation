/**
 * BasePage - Contains common reusable browser interactions.
 * All Page Object classes extend this base.
 */
class BasePage {
  /**
   * @param {import('playwright').Page} page
   */
  constructor(page) {
    this.page = page;
  }

  /**
   * Navigate to a URL
   * @param {string} url
   */
  async navigate(url) {
    await this.page.goto(url, { waitUntil: "load" });
  }

  /**
   * Click an element after ensuring it is visible
   * @param {string} selector
   */
  async click(selector) {
    await this.page.waitForSelector(selector, { state: "visible" });
    await this.page.click(selector);
  }

  /**
   * Fill a text field after clearing it
   * @param {string} selector
   * @param {string} value
   */
  async fill(selector, value) {
    await this.page.waitForSelector(selector, { state: "visible" });
    await this.page.fill(selector, value);
  }

  /**
   * Get trimmed text content of an element
   * @param {string} selector
   * @returns {Promise<string>}
   */
  async getText(selector) {
    await this.page.waitForSelector(selector, { state: "visible" });
    return (await this.page.textContent(selector)).trim();
  }

  /**
   * Wait for an element to be visible
   * @param {string} selector
   * @param {number} [timeout]
   */
  async waitForElement(selector, timeout) {
    await this.page.waitForSelector(selector, { state: "visible", timeout });
  }

  /**
   * Check if an element is visible on the page
   * @param {string} selector
   * @returns {Promise<boolean>}
   */
  async isVisible(selector) {
    try {
      return await this.page.isVisible(selector);
    } catch {
      return false;
    }
  }

  /**
   * Get current page URL
   * @returns {Promise<string>}
   */
  async getCurrentUrl() {
    return this.page.url();
  }

  /**
   * Get current page title
   * @returns {Promise<string>}
   */
  async getTitle() {
    return this.page.title();
  }

  /**
   * Wait for navigation to complete
   */
  async waitForNavigation() {
    await this.page.waitForLoadState("load");
  }
}

module.exports = BasePage;