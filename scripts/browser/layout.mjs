import assert from "node:assert/strict";
import fs from "node:fs";
import {
  baseURL, WIDTHS, AXE_WIDTHS, SHOT_WIDTHS, check, withPage, noOverflow, axeViolations,
} from "./harness.mjs";

const SCREENSHOT_DIR = "test-results";
const CLS_LIMIT = 0.1;
const HIDE_FIXED = ".title-nav, nextjs-portal { visibility: hidden !important; }";

const frames = (page) =>
  page.evaluate(() => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))));

async function scrollThrough(page) {
  const height = await page.evaluate(() => document.documentElement.scrollHeight);
  const step = await page.evaluate(() => Math.round(innerHeight * 0.8));
  for (let y = 0; y < height; y += step) {
    await page.evaluate((top) => scrollTo(0, top), y);
    await frames(page);
  }
  await page.evaluate(() => scrollTo(0, 0));
  await frames(page);
}

async function expandAll(page) {
  // Native disclosures (if any) are opened so overflow and axe cover hidden copy.
  await page.evaluate(() => document.querySelectorAll("details").forEach((d) => (d.open = true)));
}

export async function layoutChecks(browser) {
  fs.mkdirSync(SCREENSHOT_DIR, { recursive: true });
  for (const width of WIDTHS) {
    await check(`layout: ${width}px no horizontal overflow`, () =>
      withPage(browser, { viewport: { width, height: 900 } }, async (page) => {
        await noOverflow(page, `${width}px initial`);
        await scrollThrough(page);
        await expandAll(page);
        await noOverflow(page, `${width}px expanded`);
      }),
    );
  }

  for (const width of AXE_WIDTHS) {
    await check(`a11y: axe WCAG 2.2 A/AA clean at ${width}px`, () =>
      withPage(browser, { viewport: { width, height: 900 } }, async (page) => {
        await scrollThrough(page);
        await expandAll(page);
        const violations = await axeViolations(page);
        assert.deepEqual(violations, [], `axe at ${width}: ${JSON.stringify(violations, null, 1)}`);
      }),
    );
  }

  for (const width of SHOT_WIDTHS) {
    await check(`screenshots at ${width}px`, () =>
      withPage(browser, { viewport: { width, height: 900 } }, async (page) => {
        await page.screenshot({ path: `${SCREENSHOT_DIR}/hero-${width}.png` });
        await page.screenshot({ path: `${SCREENSHOT_DIR}/viewport-${width}.png`, fullPage: true, style: HIDE_FIXED });
      }),
    );
  }

  for (const [label, reducedMotion] of [["reduced", "reduce"], ["motion", "no-preference"]]) {
    for (const width of [390, 1440]) {
      await check(`layout: CLS < ${CLS_LIMIT} (${label}, ${width}px)`, async () => {
        const context = await browser.newContext({ viewport: { width, height: 900 }, reducedMotion });
        try {
          await context.addInitScript(() => {
            window.__cls = 0;
            new PerformanceObserver((list) => {
              for (const entry of list.getEntries()) if (!entry.hadRecentInput) window.__cls += entry.value;
            }).observe({ type: "layout-shift", buffered: true });
          });
          const page = await context.newPage();
          await page.goto(baseURL, { waitUntil: "networkidle" });
          await scrollThrough(page);
          const cls = await page.evaluate(() => window.__cls);
          assert(cls < CLS_LIMIT, `layout shift ${cls.toFixed(4)} at ${width}px (${label})`);
        } finally {
          await context.close();
        }
      });
    }
  }
}
