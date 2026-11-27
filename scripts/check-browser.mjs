import fs from "node:fs";
import { launchBrowser, report, baseURL } from "./browser/harness.mjs";
import { staticChecks, errorChecks } from "./browser/static.mjs";
import { contentChecks } from "./browser/content.mjs";
import { gateChecks } from "./browser/gate.mjs";
import { figureChecks } from "./browser/figures.mjs";
import { navChecks, motionChecks } from "./browser/nav.mjs";
import { layoutChecks } from "./browser/layout.mjs";

fs.mkdirSync("test-results", { recursive: true });
console.log(`Browser checks against ${baseURL}`);

const browser = await launchBrowser();
try {
  await staticChecks(browser);
  await contentChecks(browser);
  await gateChecks(browser);
  await figureChecks(browser);
  await navChecks(browser);
  await motionChecks(browser);
  await layoutChecks(browser);
  await errorChecks();
} finally {
  await browser.close();
}

const failed = report.checks.filter((c) => !c.ok);
fs.writeFileSync("test-results/browser-report.json", JSON.stringify(report, null, 2));
console.log(`\n${report.checks.length - failed.length}/${report.checks.length} checks passed`);
if (failed.length) {
  console.log(failed.map((c) => `  FAIL ${c.name}`).join("\n"));
  process.exit(1);
}
