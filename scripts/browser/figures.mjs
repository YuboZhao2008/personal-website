import assert from "node:assert/strict";
import { check, withPage, text, textContent, until } from "./harness.mjs";

const pollText = (page, testId, expected) =>
  until(
    page,
    ({ testId, expected }) =>
      document.querySelector(`[data-testid="${testId}"]`)?.textContent.trim() === expected,
    { testId, expected },
  );

async function tutor(page) {
  const fig = page.getByTestId("tutor-fig");
  await fig.scrollIntoViewIfNeeded();
  const ask = fig.getByRole("button", { name: /^Ask/ });
  const equation = fig.locator("button.tutor__formula");
  assert(await ask.isDisabled(), "Ask disabled before selecting the equation");
  assert.equal(await equation.getAttribute("aria-pressed"), "false");
  await equation.focus();
  await page.keyboard.press("Enter");
  assert.equal(await equation.getAttribute("aria-pressed"), "true");
  assert(await ask.isEnabled(), "Ask enabled after selecting");
  await ask.focus();
  await page.keyboard.press("Enter");
  const answer = fig.getByTestId("tutor-answer");
  await answer.waitFor();
  const cites = (await answer.locator("button.cite").allTextContents()).map((t) => t.match(/\[p\. \d+\]/)?.[0]);
  assert.deepEqual(cites, ["[p. 14]", "[p. 16]"]);
  await answer.locator("button.cite", { hasText: "[p. 16]" }).click();
  const pageEl = fig.getByTestId("tutor-page");
  assert.equal(await pageEl.getAttribute("data-cited"), "true");
  assert(await pageEl.evaluate((el) => el === document.activeElement), "cited page is focused");
  assert((await pageEl.getAttribute("aria-label")).includes("page 16"));
}

async function pinch(page) {
  const fig = page.getByTestId("pinch-fig");
  await fig.scrollIntoViewIfNeeded();
  const button = fig.getByTestId("pinch-button");
  const log = fig.getByTestId("pinch-log");
  const drop = fig.getByRole("button", { name: "Drop tracking" });
  assert.equal(await textContent(button), "UP");
  await fig.locator('input[type="range"]').fill("20");
  await pollText(page, "pinch-button", "HELD");
  assert((await text(log)).includes("mouse down"));
  await drop.click();
  await pollText(page, "pinch-button", "UP");
  const entries = (await log.locator("li").allTextContents()).filter((t) => t.includes("SAFEGUARD: held button released"));
  assert.equal(entries.length, 1, `exactly one safeguard entry, got ${entries.length}`);
  assert(await drop.isDisabled(), "Drop tracking disabled while tracking is lost");
  await fig.getByRole("button", { name: "Restore" }).click();
  assert(await drop.isEnabled(), "Restore re-enables Drop tracking");
}

async function tensor(page) {
  const fig = page.getByTestId("tensor-fig");
  await fig.scrollIntoViewIfNeeded();
  const logical = fig.getByTestId("tensor-logical");
  const retained = fig.getByTestId("tensor-retained");
  const row = (expr) => fig.getByRole("checkbox", { name: new RegExp(expr.replace(/[()[\]\\.]/g, "\\$&")) });
  assert.equal(await textContent(logical), "14 MiB");
  assert.equal(await textContent(retained), "8 MiB");
  await row("d = a.clone()").uncheck();
  assert.equal(await textContent(logical), "10 MiB");
  assert.equal(await textContent(retained), "4 MiB");
  await row("a = torch.zeros(1024, 1024)").uncheck();
  await row("c = a[::2]").uncheck();
  assert.equal(await row("b = a.view(-1)").isChecked(), true);
  assert.equal(await textContent(retained), "4 MiB");
}

async function roomread(page) {
  const fig = page.getByTestId("roomread-fig");
  await fig.scrollIntoViewIfNeeded();
  const verdict = fig.getByTestId("roomread-verdict");
  const claim = (id) => fig.locator("button.roomread__claim", { hasText: id });
  await claim("C3").click();
  assert.equal(await claim("C3").getAttribute("aria-pressed"), "true");
  assert((await text(verdict)).includes("Abstained"));
  await claim("C2").click();
  assert((await text(verdict)).includes("Contradicted"));
}

async function warcraft(page) {
  const fig = page.getByTestId("warcraft-fig");
  await fig.scrollIntoViewIfNeeded();
  const packet = fig.getByTestId("warcraft-packet");
  assert.equal(await textContent(packet), "—");
  await fig.getByRole("button", { name: "Run one tick" }).click();
  assert.equal(await textContent(packet), "attack → in-game Lua controller");
}

async function materials(page) {
  const skill = page.getByRole("button", { name: "PyTorch", exact: true }).first();
  await skill.scrollIntoViewIfNeeded();
  const five = page.getByTestId("bom-index").locator("li", { has: page.locator('a[href="#problem-5"]') });
  assert.equal(await five.getAttribute("data-circled"), "false");
  await skill.focus();
  assert.equal(await five.getAttribute("data-circled"), "true");
  await page.keyboard.press("Tab");
  assert.equal(await five.getAttribute("data-circled"), "false", "circle clears on blur");
}

export async function figureChecks(browser) {
  const flows = { tutor, pinch, tensor, roomread, warcraft, materials };
  for (const [name, flow] of Object.entries(flows))
    await check(`figure: ${name}`, () => withPage(browser, {}, flow));
}
