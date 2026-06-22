const BasePage = require("./BasePage");

/**
 * DashboardPage - Represents the post-login account overview / dashboard page.
 * Encapsulates all selectors and actions for extracting account information.
 */
class DashboardPage extends BasePage {
  constructor(page) {
    super(page);

    // --- Selectors ---
    this.selectors = {
      welcomeMessage: "#leftPanel p.smallText",
      accountsOverviewLink: "a[href*='overview']",
      accountTable: "#accountTable",
      accountRow: "#accountTable tbody tr",
      accountId: "#accountTable tbody tr td:first-child a",
      accountBalance: "#accountTable tbody tr td:nth-child(2)",
      accountAvailableBalance: "#accountTable tbody tr td:nth-child(3)",
      totalBalance: "#accountTable tfoot tr td:nth-child(2)",
      totalAvailableBalance: "#accountTable tfoot tr td:nth-child(3)",
      logoutLink: "a[href*='logout']",
      leftPanelWelcome: "#leftPanel .smallText",
      rightPanelWelcome: "#rightPanel h1.title",
      pageContent: "#rightPanel",
    };
  }

  /**
   * Wait for the dashboard to fully load
   */
  async waitForDashboard() {
    await this.waitForElement(this.selectors.rightPanelWelcome);
  }

  /**
   * Get the welcome/greeting text shown after login
   * @returns {Promise<string>}
   */
  async getWelcomeMessage() {
    try {
      return await this.getText(this.selectors.rightPanelWelcome);
    } catch {
      return await this.getText(this.selectors.pageContent);
    }
  }

  /**
   * Navigate to the Accounts Overview section
   */
  async goToAccountsOverview() {
    await this.click(this.selectors.accountsOverviewLink);
    await this.waitForNavigation();
    await this.waitForElement(this.selectors.accountTable);
  }

  /**
   * Get all account balances displayed in the accounts overview table.
   * @returns {Promise<Array<{accountId: string, balance: string, availableBalance: string}>>}
   */
  async getAllAccountBalances() {
    const rows = await this.page.$$(this.selectors.accountRow);
    const accounts = [];

    for (const row of rows) {
      const cells = await row.$$("td");
      if (cells.length >= 2) {
        const accountId = (await cells[0].textContent()).trim();
        const balance = (await cells[1].textContent()).trim();
        const availableBalance = cells[2] ? (await cells[2].textContent()).trim() : "N/A";

        if (accountId && !accountId.toLowerCase().includes("total")) {
          accounts.push({ accountId, balance, availableBalance });
        }
      }
    }

    return accounts;
  }

  /**
   * Get the total balance shown in the account overview footer
   * @returns {Promise<string>}
   */
  async getTotalBalance() {
  const rows = await this.page.$$(this.selectors.accountRow);
  if (rows.length === 0) return "N/A";

  const lastRow = rows[rows.length - 1];
  const cells = await lastRow.$$("td");
  const label = (await cells[0].textContent()).trim();

  return label.toLowerCase().includes("total")
    ? (await cells[1].textContent()).trim()
    : "N/A";
}
  /**
   * Log the full account summary to console
   */
  async logAccountSummary() {
    const accounts = await this.getAllAccountBalances();
    const total = await this.getTotalBalance();

    console.log("\n" + "=".repeat(60));
    console.log("  📊 POST-LOGIN ACCOUNT SUMMARY");
    console.log("=".repeat(60));

    if (accounts.length === 0) {
      console.log("  No accounts found.");
    } else {
      console.log(`  ${"Account ID".padEnd(15)} ${"Balance".padEnd(15)} ${"Available".padEnd(15)}`);
      console.log("  " + "-".repeat(45));
      accounts.forEach(({ accountId, balance, availableBalance }) => {
        console.log(`  ${accountId.padEnd(15)} ${balance.padEnd(15)} ${availableBalance.padEnd(15)}`);
      });
      console.log("  " + "-".repeat(45));
      console.log(`  ${"TOTAL".padEnd(15)} ${total}`);
    }

    console.log("=".repeat(60) + "\n");

    return { accounts, total };
  }

  /**
   * Check if the user is logged in by verifying a dashboard-specific element
   * @returns {Promise<boolean>}
   */
  async isLoggedIn() {
    return this.isVisible(this.selectors.logoutLink);
  }

  /**
   * Log out of the application
   */
  async logout() {
    await this.click(this.selectors.logoutLink);
    await this.waitForNavigation();
  }
}

module.exports = DashboardPage;
