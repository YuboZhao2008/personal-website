import assert from "node:assert/strict";
import fs from "node:fs";
import { publicHref } from "../../src/data/links.ts";
import { site } from "../../src/data/site.ts";
import { baseURL, check, withPage, report } from "./harness.mjs";

const GITHUB_PROFILE = "https://github.com/YuboZhao2008";

export function publicHrefChecks() {
  // Test-only fixtures: these URLs are never included in portfolio content.
  for (const invalid of [null, "", "#", "javascript:alert(1)", "file:///resume.pdf", "C:/private/resume.pdf", "https://user:pass@example.test", "not-a-url"]) {
    assert.equal(publicHref(invalid), null, String(invalid));
    assert.equal(publicHref(invalid, true), null, String(invalid));
  }
  assert.equal(publicHref("/resume.pdf", true), "/resume.pdf");
  assert.equal(publicHref("//example.test/resume.pdf", true), null);
  assert.equal(publicHref("https://example.test/resume.pdf", true), "https://example.test/resume.pdf");
}

async function linkSafety(page) {
  const links = await page.locator("a").evaluateAll((nodes) =>
    nodes.map((a) => ({ href: a.getAttribute("href"), target: a.target, rel: a.rel, text: a.textContent.trim() })),
  );
  assert(links.length > 0);
  for (const link of links) {
    const where = `${link.text} -> ${link.href}`;
    assert(link.href && !["#", "null", "undefined"].includes(link.href), `placeholder link: ${where}`);
    if (link.href.startsWith("#")) {
      assert.equal(await page.locator(`[id="${link.href.slice(1)}"]`).count(), 1, `broken anchor ${where}`);
      continue;
    }
    const allowed = link.href.startsWith("mailto:") || link.href === "/resume.pdf" || publicHref(link.href) === link.href;
    assert(allowed, `disallowed href: ${where}`);
    if (link.href.startsWith("https://github.com"))
      assert.equal(link.href, GITHUB_PROFILE, `only the GitHub profile may be linked: ${where}`);
    if (link.target === "_blank")
      assert(link.rel.includes("noopener") && link.rel.includes("noreferrer"), `_blank without noopener noreferrer: ${where}`);
    if (!link.href.startsWith("mailto:") && link.href.startsWith("http"))
      assert.equal(link.target, "_blank", `external link should open in a new tab: ${where}`);
  }
  assert(links.some((l) => l.href === GITHUB_PROFILE), "GitHub profile link present");
  assert.equal(await page.locator('a[href*="github.com/YuboZhao2008/"]').count(), 0, "no individual repository links");
}

async function metadata(page) {
  assert.equal(await page.title(), site.title);
  assert.equal(await page.locator('meta[name="description"]').getAttribute("content"), site.description);
  assert.equal(await page.locator('meta[property="og:title"]').count(), 1);
  assert.equal(await page.locator('meta[name="twitter:card"]').count(), 1);
  assert.equal(await page.locator("html").getAttribute("lang"), "en");
  const canonical = await page.locator('link[rel="canonical"]').count();
  const ogImage = await page.locator('meta[property="og:image"]').count();
  assert.equal(canonical > 0, ogImage > 0, "canonical and og:image are configured together");
  if (site.url) {
    assert.equal(await page.locator('meta[property="og:image"]').getAttribute("content"), `${site.url}/share-image`);
  }
}

async function assets(page) {
  const resume = await page.request.get(new URL("/resume.pdf", baseURL).href);
  assert.equal(resume.status(), 200);
  assert.match(resume.headers()["content-type"], /application\/pdf/);
  const body = await resume.body();
  assert.equal(body.subarray(0, 5).toString(), "%PDF-");
  assert(body.equals(fs.readFileSync(new URL("../../public/resume.pdf", import.meta.url))), "served resume matches file");
  for (const path of ["/icon.svg", "/robots.txt", "/sitemap.xml", "/share-image"]) {
    const res = await page.request.get(baseURL + path);
    assert.equal(res.status(), 200, path);
    if (path === "/share-image") {
      const png = await res.body();
      assert.equal(png.readUInt32BE(16), 1200);
      assert.equal(png.readUInt32BE(20), 630);
      fs.mkdirSync("test-results", { recursive: true });
      fs.writeFileSync("test-results/share-image.png", png);
    }
    if (path === "/sitemap.xml") {
      const xml = await res.text();
      assert(!xml.includes("localhost") && !xml.includes("127.0.0.1"), "sitemap must not leak local origins");
    }
  }
}

export async function staticChecks(browser) {
  await check("links: publicHref unit assertions", publicHrefChecks);
  await check("links: every href is safe, github profile only, rel on _blank", () => withPage(browser, {}, linkSafety));
  await check("metadata, share image, resume and static assets", () =>
    withPage(browser, {}, async (page) => {
      await metadata(page);
      await assets(page);
    }),
  );
}

export function errorChecks() {
  return check("zero console errors, page errors and failed requests", async () => {
    assert.deepEqual(report.consoleErrors, [], "console/page errors");
    assert.deepEqual(report.requestFailures, [], "failed requests");
  });
}
