import assert from "node:assert/strict";
import { check, withPage, text, until, observeErrors, baseURL } from "./harness.mjs";

const stampText = (gate) => text(gate.locator(".stamp"));

export async function gateChecks(browser) {
  await check("gate (reduced motion): blocked, apply fix, revert, replay, step x6", () =>
    withPage(browser, {}, async (page) => {
      const gate = page.getByTestId("gate-run");
      const announcement = page.getByTestId("gate-announcement");
      const applyFix = gate.getByRole("button", { name: "Apply fix" });
      assert.equal(await gate.getAttribute("data-verdict"), "blocked");
      assert((await text(gate)).includes("expected 400 · got 201"));
      assert.equal(await stampText(gate), "Blocked");
      assert.equal(await applyFix.getAttribute("aria-pressed"), "false");

      await applyFix.focus();
      await page.keyboard.press("Enter");
      await until(page, () => document.querySelector('[data-testid="gate-run"]').dataset.verdict === "verified");
      assert.equal(await applyFix.getAttribute("aria-pressed"), "true");
      assert((await text(gate)).includes("got 400"));
      assert.equal(await stampText(gate), "Verified");
      assert((await text(announcement)).includes("Verified"));

      await page.keyboard.press("Enter");
      await until(page, () => document.querySelector('[data-testid="gate-run"]').dataset.verdict === "blocked");
      assert.equal(await applyFix.getAttribute("aria-pressed"), "false");
      assert.equal(await stampText(gate), "Blocked");

      await gate.getByRole("button", { name: "Replay" }).click();
      assert.equal(await gate.getAttribute("data-verdict"), "pending");
      assert.equal(await gate.locator('.gate__row[data-shown="true"]').count(), 0, "rows hidden after replay");
      assert.equal(await gate.locator(".stamp").count(), 0);
      const step = gate.getByRole("button", { name: "Step" });
      for (let i = 0; i < 6; i++) {
        assert(await step.isEnabled(), `step ${i + 1} enabled`);
        await step.click();
      }
      assert.equal(await gate.locator('.gate__row[data-shown="true"]').count(), 6);
      assert.equal(await gate.getAttribute("data-verdict"), "blocked");
      assert(await step.isDisabled(), "Step disabled once complete");
    }),
  );

  await check("gate (motion allowed): run replays itself and ends blocked", async () => {
    const context = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: "no-preference" });
    try {
      // Record every verdict the gate passes through, from the first paint.
      await context.addInitScript(() => {
        window.__verdicts = [];
        new MutationObserver(() => {
          const el = document.querySelector('[data-testid="gate-run"]');
          const v = el?.dataset.verdict;
          if (v && window.__verdicts.at(-1) !== v) window.__verdicts.push(v);
        }).observe(document, { subtree: true, childList: true, attributes: true, attributeFilter: ["data-verdict"] });
      });
      const page = await context.newPage();
      observeErrors(page);
      await page.goto(baseURL, { waitUntil: "load" });
      const gate = page.getByTestId("gate-run");
      await until(page, () => window.__verdicts.includes("pending") && window.__verdicts.at(-1) === "blocked", undefined, 10000);
      assert.equal(await gate.getAttribute("data-verdict"), "blocked");
      assert((await text(gate)).includes("expected 400 · got 201"));
      assert.equal(await stampText(gate), "Blocked");
    } finally {
      await context.close();
    }
  });
}
