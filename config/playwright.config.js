require("dotenv").config();

const config = {
  baseURL: process.env.BASE_URL || "https://parabank.parasoft.com/parabank/index.htm?ConnType=JDBC",
  headless: process.env.HEADLESS !== "false",
  browserType: process.env.BROWSER || "chromium",
  timeout: parseInt(process.env.TIMEOUT) || 30000,
  navigationTimeout: 60000,
  screenshotOnFail: process.env.SCREENSHOT_ON_FAIL === "true",
  viewport: { width: 1280, height: 720 },
  slowMo: 0,
  video: "retain-on-failure",
};

module.exports = config;
