import assert from "node:assert/strict";
import { navigation, sheets } from "../../src/data/profile.ts";
import { check, withPage, text, textContent, until, observeErrors, baseURL } from "./harness.mjs";

const counterIs = (page, expected) =>
  until(
    page,
    (value) => document.querySelector('[data-testid="sheet-counter"]')?.textContent.trim() === value,
    expected,
  );

export async function navChecks(browser) {
  await check("nav: sheet counter and aria-current follow scroll (desktop)", () =>
    withPage(browser, {}, async (page) => {
      const total = String(sheets.length).padStart(2, "0");
      assert.equal(total, "08");
      assert.equal(await textContent(page.getByTestId("sheet-counter")), `01 of ${total}`);
      await page.locator("#results").evaluate((el) => el.scrollIntoView({ block: "start", behavior: "instant" }));
      await counterIs(page, `06 of ${total}`);
      const links = page.getByRole("navigation", { name: "Sheets", exact: true }).getByRole("link");
      assert.deepEqual(await links.allTextContents(), navigation.map((n) => n.label));
      const results = links.filter({ hasText: "Results" });
      await until(page, () => document.querySelector('.title-nav__links a[href="#results"]')?.getAttribute("aria-current") === "location");
      assert.equal(await links.evaluateAll((nodes) => nodes.filter((n) => n.hasAttribute("aria-current")).length), 1);
      assert.equal(await results.getAttribute("aria-current"), "location");
    }),
  );

  await check("nav: keyboard activation of a sheet link moves to the sheet", () =>
    withPage(browser, {}, async (page) => {
      const link = page.getByRole("navigation", { name: "Sheets", exact: true }).getByRole("link", { name: "Materials" });
      await link.focus();
      await page.keyboard.press("Enter");
      await until(page, () => location.hash === "#materials");
      await counterIs(page, `07 of ${String(sheets.length).padStart(2, "0")}`);
    }),
  );

  await check("nav: mobile menu is a modal dialog, Escape returns focus (390px)", () =>
    withPage(browser, { viewport: { width: 390, height: 844 } }, async (page) => {
      const trigger = page.getByRole("button", { name: "Open sheet index" });
      const dialog = page.getByRole("dialog", { name: "Sheet index" });
      assert(!(await dialog.isVisible()));
      await trigger.focus();
      await page.keyboard.press("Enter");
      await dialog.waitFor();
      assert.equal(await dialog.evaluate((el) => el.matches(":modal")), true, "dialog is modal");
      const links = dialog.getByRole("navigation").getByRole("link");
      assert.deepEqual(await links.allTextContents(), navigation.map((n) => n.label));
      await page.keyboard.press("Escape");
      await dialog.waitFor({ state: "hidden" });
      assert(await trigger.evaluate((el) => el === document.activeElement), "focus returns to menu button");
      await trigger.click();
      await dialog.getByRole("link", { name: "Results" }).click();
      await dialog.waitFor({ state: "hidden" });
      await until(page, () => location.hash === "#results");
    }),
  );
}

export async function motionChecks(browser) {
  await check("motion (reduced): no crosshair, footer toggle reads Motion reduced", () =>
    withPage(browser, { reducedMotion: "reduce" }, async (page) => {
      await page.mouse.move(400, 300);
      assert.equal(await page.locator(".crosshair").count(), 0);
      const toggle = page.locator(".motion-toggle");
      assert((await text(toggle)).includes("Motion reduced"));
    }),
  );

  await check("motion (no-preference, 1440): crosshair readout ends with mm", async () => {
    const context = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: "no-preference" });
    try {
      const page = await context.newPage();
      observeErrors(page);
      await page.goto(baseURL, { waitUntil: "networkidle" });
      await page.locator(".crosshair").waitFor({ state: "attached" });
      await page.mouse.move(500, 300);
      await page.mouse.move(640, 420);
      await until(page, () => /mm$/.test(document.querySelector(".crosshair__readout")?.textContent.trim() ?? ""));
      const toggle = page.locator(".motion-toggle");
      assert((await text(toggle)).includes("Pause motion"));
      await toggle.click();
      await until(page, () => document.documentElement.dataset.motion === "paused");
      assert((await text(toggle)).includes("Resume motion"));
    } finally {
      await context.close();
    }
  });
}
