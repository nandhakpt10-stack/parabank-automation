const { chromium, firefox, webkit } = require("playwright");
const config = require("../config/playwright.config");

class BrowserManager {
  constructor() {
    this.browser = null;
    this.context = null;
    this.page = null;
  }

  async launch() {
    const browsers = { chromium, firefox, webkit };
    const browserType = browsers[config.browserType] || chromium;

    this.browser = await browserType.launch({
      headless: config.headless,
      slowMo: config.slowMo,
      args: ["--no-sandbox", "--disable-setuid-sandbox"],
    });

    this.context = await this.browser.newContext({
      viewport: config.viewport,
      ignoreHTTPSErrors: true,
      recordVideo: config.video === "retain-on-failure" ? { dir: "reports/videos/" } : undefined,
    });

    this.context.setDefaultTimeout(config.timeout);
    this.context.setDefaultNavigationTimeout(config.navigationTimeout);

    this.page = await this.context.newPage();

    this.page.on("pageerror", (error) => {
      console.error(`[PAGE ERROR] ${error.message}`);
    });

    this.page.on("requestfailed", (request) => {
      console.warn(`[REQUEST FAILED] ${request.url()} - ${request.failure()?.errorText}`);
    });

    return this.page;
  }

  async takeScreenshot(name) {
    if (!this.page) return;
    const timestamp = new Date().toISOString().replace(/[:.]/g, "-");
    const path = `reports/screenshots/${name}-${timestamp}.png`;
    await this.page.screenshot({ path, fullPage: true });
    return path;
  }

  async close() {
    if (this.context) {
      await this.context.close();
    }
    if (this.browser) {
      await this.browser.close();
    }
  }
}

module.exports = new BrowserManager();
