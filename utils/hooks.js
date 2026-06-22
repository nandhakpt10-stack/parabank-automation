const { Before, After, AfterStep, setDefaultTimeout, BeforeAll, AfterAll } = require("@cucumber/cucumber");
const browserManager = require("./browserManager");
const config = require("../config/playwright.config");
const fs = require("fs");

setDefaultTimeout(config.navigationTimeout + 5000);

BeforeAll(async function () {
  const dirs = ["reports", "reports/screenshots", "reports/videos"];
  dirs.forEach((dir) => {
    if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
  });
});

Before(async function () {
  this.page = await browserManager.launch();
  this.browserManager = browserManager;
});

AfterStep(async function ({ result }) {
  if (result.status === "FAILED" && config.screenshotOnFail) {
    const scenarioName = this.pickle?.name?.replace(/\s+/g, "_") || "unknown";
    const screenshotPath = await browserManager.takeScreenshot(`FAIL_${scenarioName}`);
    if (screenshotPath && fs.existsSync(screenshotPath)) {
      const screenshot = fs.readFileSync(screenshotPath);
      this.attach(screenshot, "image/png");
    }
  }
});

After(async function ({ result }) {
  if (result.status === "PASSED") {
    const scenarioName = this.pickle?.name?.replace(/\s+/g, "_") || "passed";
    await browserManager.takeScreenshot(`PASS_${scenarioName}`);
  }
  await browserManager.close();
});

AfterAll(async function () {
  console.log("\n✅ Test run complete. Reports saved to ./reports/");
});
