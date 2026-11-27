import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { chromium } from "playwright-core";

const require = createRequire(import.meta.url);

export const baseURL = process.env.BASE_URL || "http://localhost:3000";
export const WIDTHS = [320, 375, 390, 430, 600, 768, 800, 1024, 1280, 1440, 1920];
export const AXE_WIDTHS = [320, 768, 1440];
export const SHOT_WIDTHS = [320, 390, 768, 1440];
const POLL_MS = 8000;

export const report = { checks: [], consoleErrors: [], requestFailures: [] };

/** Run one named check; failures are recorded so the whole suite still reports. */
export async function check(name, fn) {
  try {
    await fn();
    report.checks.push({ name, ok: true });
    console.log(`PASS ${name}`);
  } catch (error) {
    report.checks.push({ name, ok: false, error: String(error?.message ?? error).slice(0, 1500) });
    console.log(`FAIL ${name}\n     ${String(error?.message ?? error).split("\n").slice(0, 8).join("\n     ")}`);
  }
}

export async function launchBrowser() {
  try {
    return await chromium.launch({ channel: "chrome", headless: true });
  } catch {
    return chromium.launch({ headless: true });
  }
}

export function observeErrors(page, { scriptsDisabled = false } = {}) {
  page.on("pageerror", (error) => report.consoleErrors.push(error.message));
  page.on("console", (message) => {
    if (message.type() === "error") report.consoleErrors.push(message.text());
  });
  page.on("requestfailed", (request) => {
    // Chromium blocks script requests itself when JavaScript is disabled.
    if (scriptsDisabled && request.resourceType() === "script" && request.failure()?.errorText === "csp") return;
    report.requestFailures.push({ url: request.url(), error: request.failure()?.errorText });
  });
}

/** Open the page in a fresh context, run fn, always close the context. */
export async function withPage(browser, options, fn, { scriptsDisabled = false, waitUntil = "networkidle" } = {}) {
  const context = await browser.newContext({
    viewport: { width: 1440, height: 900 },
    reducedMotion: "reduce",
    ...options,
  });
  const page = await context.newPage();
  observeErrors(page, { scriptsDisabled });
  try {
    const response = await page.goto(baseURL, { waitUntil });
    assert.equal(response?.status(), 200, "home page status");
    return await fn(page, context);
  } finally {
    await context.close();
  }
}

export async function noOverflow(page, label) {
  const result = await page.evaluate(() => {
    const width = document.documentElement.clientWidth;
    return {
      width,
      scrollWidth: document.documentElement.scrollWidth,
      overflowing: [...document.querySelectorAll("main *")]
        .filter((el) => {
          if (el instanceof SVGElement) return false;
          if (el.closest(".table-wrap, .visually-hidden")) return false; // intentional scrollers
          const r = el.getBoundingClientRect();
          return r.width > 0 && (r.right > width + 1 || r.left < -1);
        })
        .map((el) => `${el.tagName.toLowerCase()}.${String(el.className).slice(0, 60)}`)
        .slice(0, 10),
    };
  });
  assert(result.scrollWidth <= result.width, `${label} horizontal overflow: ${JSON.stringify(result)}`);
  assert.equal(result.overflowing.length, 0, `${label} clipped content: ${JSON.stringify(result)}`);
}

export async function axeViolations(page) {
  await page.addScriptTag({ path: require.resolve("axe-core/axe.min.js") });
  return page.evaluate(async () => {
    const result = await window.axe.run(document.body, {
      runOnly: { type: "tag", values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"] },
    });
    return result.violations.map((v) => ({
      id: v.id,
      impact: v.impact,
      nodes: v.nodes.slice(0, 5).map((n) => ({ target: n.target, reason: n.failureSummary })),
    }));
  });
}

/** Poll a page-side predicate; no fixed sleeps. */
export function until(page, fn, arg, timeout = POLL_MS) {
  return page.waitForFunction(fn, arg, { timeout });
}

/** textContent, not innerText: CSS text-transform must not change what we compare. */
export async function text(locator) {
  return ((await locator.textContent()) ?? "").replace(/\s+/g, " ").trim();
}

export async function textContent(locator) {
  return ((await locator.textContent()) ?? "").replace(/\s+/g, " ").trim();
}

export function scrollToSelector(page, selector) {
  return page.locator(selector).first().scrollIntoViewIfNeeded();
}
