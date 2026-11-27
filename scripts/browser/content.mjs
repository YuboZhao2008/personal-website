import assert from "node:assert/strict";
import { projects } from "../../src/data/projects.ts";
import { check, withPage, text, textContent, noOverflow } from "./harness.mjs";

const FEATURED_FIGURES = ["gate-run", "tutor-fig", "pinch-fig", "roomread-fig", "tensor-fig", "warcraft-fig"];

async function assertProblems(page) {
  assert.equal(projects.length, 10);
  const articles = page.locator("article[id^='problem-']");
  assert.deepEqual(
    await articles.evaluateAll((nodes) => nodes.map((n) => n.id)),
    projects.map((p) => `problem-${p.number}`),
    "problem ids in data order",
  );
  for (const project of projects) {
    const heading = page.locator(`#problem-${project.number}-heading`);
    assert((await textContent(heading)).includes(project.title), `heading for problem ${project.number}`);
  }
}

export async function contentChecks(browser) {
  await check("content: h1, ten problems in order, six figures", () =>
    withPage(browser, {}, async (page) => {
      assert.equal(await page.locator("h1").count(), 1);
      assert.equal(await text(page.locator("h1")), "Yubo Zhao");
      await assertProblems(page);
      for (const id of FEATURED_FIGURES) assert.equal(await page.getByTestId(id).count(), 1, `figure ${id}`);
    }),
  );

  await check("content: status stamps (testbed, research prototype)", () =>
    withPage(browser, {}, async (page) => {
      const six = page.locator("#problem-6");
      assert.equal(await text(six.locator(".stamp").first()), "TESTBED");
      assert((await text(six)).toLowerCase().includes("not a trained agent"));
      const seven = page.locator("#problem-7");
      assert.equal(await text(seven.locator(".stamp").first()), "RESEARCH PROTOTYPE");
      assert((await text(seven)).toLowerCase().includes("not a diagnostic tool"));
    }),
  );

  await check("content: results table rows", () =>
    withPage(browser, {}, async (page) => {
      const rows = page.locator("#results tbody tr");
      const ftc = rows.filter({ hasText: "FTC World Championship" });
      assert.equal(await ftc.count(), 1);
      assert((await text(ftc)).includes("3×"));
      assert((await text(ftc)).includes("2024 World Championship finalist alliance"));
      const vex = rows.filter({ hasText: "VEX IQ" });
      assert.equal(await vex.count(), 1);
      assert((await text(vex)).includes("Dallas · Grade 8"));
    }),
  );

  await check("content: no mojibake in visible text", () =>
    withPage(browser, {}, async (page) => {
      const visible = await page.locator("body").innerText();
      assert(!/�|Ã.|Â.|â€/.test(visible), "corrupted punctuation");
    }),
  );

  await check("no-JS: hero, ten problem headings, static Blocked stamp are server-rendered", () =>
    withPage(
      browser,
      { javaScriptEnabled: false, viewport: { width: 390, height: 844 } },
      async (page) => {
        assert.equal(await text(page.locator("h1")), "Yubo Zhao");
        await assertProblems(page);
        await page.locator(".title-nav__fallback summary").click();
        await page.locator(".title-nav__fallback").getByRole("link", { name: "Projects" }).click();
        assert.equal(new URL(page.url()).hash, "#problems");
        const gate = page.getByTestId("gate-run");
        assert.equal(await gate.getAttribute("data-verdict"), "blocked");
        assert((await text(gate.locator(".stamp"))).includes("Blocked"));
        await noOverflow(page, "no-JS 390px");
      },
      { scriptsDisabled: true, waitUntil: "load" },
    ),
  );
}
