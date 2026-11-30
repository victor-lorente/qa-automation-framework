// Allure Report 3 configuration (Node CLI pinned in package.json).
// Results: pytest writes them to reports/allure-results (see pytest.ini).
// History: one JSONL file; in CI it is restored from the published report before generating.
import { defineConfig } from "allure";

export default defineConfig({
  name: "QA Automation Framework - Restful Booker Platform",
  output: "./reports/allure-report",
  historyPath: "./reports/history.jsonl",
  plugins: {
    awesome: {
      options: {
        reportName: "Restful Booker Platform - test report",
        reportLanguage: "en",
        groupBy: ["feature"],
      },
    },
  },
});
