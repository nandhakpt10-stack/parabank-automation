const common = [
  "features/**/*.feature",
  "--require-module @babel/register",
  "--require stepdefinitions/**/*.js",
  "--require utils/hooks.js",
  "--format progress",
  "--format json:reports/cucumber-report.json",
  "--format html:reports/cucumber-report.html",
  "--parallel 1",
  "--exit",
].join(" ");

module.exports = {
  default: common,
};
