import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";

/* Disaster checks on the real production build, in a real browser,
   on desktop, tablet, and phone sizes. */

import { EVENT_ANNOUNCED } from "../../src/data";
// The live board is hidden until the event date is announced.
const SECTIONS = ["top", "experience", "territories", "journey", ...(EVENT_ANNOUNCED ? ["live"] : []), "rules", "archive", "venue", "faq", "sponsors", "register"];

// Vercel serves its analytics scripts only on its own hosting, so the local
// preview server stands in for them with empty scripts. Every other request
// still has to succeed.
test.beforeEach(async ({ page }) => {
  await page.route("**/_vercel/**", (route) => route.fulfill({ status: 200, contentType: "application/javascript", body: "" }));
});

async function streamBytes(stream: NodeJS.ReadableStream) {
  const chunks: Buffer[] = [];
  for await (const chunk of stream) chunks.push(Buffer.from(chunk));
  return Buffer.concat(chunks);
}

function watchErrors(page: Page) {
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(`pageerror: ${e.message}`));
  page.on("console", (m) => {
    if (m.type() === "error") errors.push(`console: ${m.text()}`);
  });
  page.on("response", (r) => {
    const url = r.url();
    if (url.startsWith("http://localhost") && r.status() >= 400) errors.push(`${r.status()} ${url}`);
  });
  return errors;
}

async function scrollThrough(page: Page) {
  const height = await page.evaluate(() => document.documentElement.scrollHeight);
  const step = (page.viewportSize()?.height ?? 800) * 0.7;
  for (let y = 0; y < height; y += step) {
    await page.evaluate((top) => window.scrollTo(0, top), y);
    await page.waitForTimeout(60);
  }
  await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
  await page.waitForTimeout(300);
}

const overflowX = (page: Page) =>
  page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);

test.describe("home page", () => {
  test("loads with no errors, failed requests, or sideways scroll", async ({ page }) => {
    const errors = watchErrors(page);
    await page.goto("/");
    await expect(page.locator("#hero-title")).toHaveText("SandBox v3.0: a 24-hour cybersecurity hackathon in Bengaluru");
    expect(await overflowX(page)).toBeLessThanOrEqual(0);
    await scrollThrough(page);
    expect(await overflowX(page)).toBeLessThanOrEqual(0);
    expect(errors).toEqual([]);
  });

  test("renders every section, in order", async ({ page }) => {
    await page.goto("/");
    const ids = await page.locator("main > section[id]").evaluateAll((els) => els.map((e) => e.id));
    expect(ids).toEqual(SECTIONS);
    for (const id of SECTIONS) await expect(page.locator(`#${id}`)).toBeAttached();
  });

  test("shows the hero headline and primary action in the first screen", async ({ page }) => {
    await page.goto("/");
    const cta = page.locator(".hero__cta a.btn--ink");
    await expect(cta).toBeInViewport();
    await expect(page.locator(".hero__h")).toBeInViewport();
    await expect(page.locator(".strips").first()).toBeInViewport();
  });

  test("moves to the register section from the primary action", async ({ page }) => {
    await page.goto("/");
    await page.locator(".hero__cta a.btn--ink").click();
    await expect(page.locator("#register")).toBeInViewport({ timeout: 5000 });
  });

  test("draws every section heading with real size", async ({ page }) => {
    await page.goto("/");
    await scrollThrough(page);
    for (const id of SECTIONS.filter((s) => s !== "top" && s !== "experience")) {
      const box = await page.locator(`#${id} h2`).first().boundingBox();
      expect(box, `#${id} heading has no box`).not.toBeNull();
      expect(box!.width).toBeGreaterThan(80);
      expect(box!.height).toBeGreaterThan(16);
    }
  });

  test("loads the venue map streets", async ({ page }) => {
    await page.goto("/");
    await page.locator("#venue").scrollIntoViewIfNeeded();
    await expect(page.locator(".vmap__major")).toHaveAttribute("d", /^M/, { timeout: 10_000 });
  });

  test("switches the live board through every stage", async ({ page }) => {
    test.skip(!EVENT_ANNOUNCED, "The live board is hidden until the event date is announced.");
    await page.goto("/");
    const group = page.getByRole("group", { name: "Preview the live board" });
    await group.scrollIntoViewIfNeeded();
    await group.getByRole("button", { name: "Live" }).click();
    await expect(page.getByText("Announcements")).toBeVisible();
    await group.getByRole("button", { name: "After" }).click();
    await expect(page.getByText(/Winners are announced/)).toBeVisible();
  });

  test("has no serious accessibility problems", async ({ page }) => {
    await page.goto("/");
    await scrollThrough(page);
    await page.evaluate(() => window.scrollTo(0, 0));
    const results = await new AxeBuilder({ page })
      .exclude(".vmap__gmap")
      .disableRules(["color-contrast"])
      .analyze();
    const serious = results.violations.filter((v) => v.impact === "serious" || v.impact === "critical");
    expect(serious.map((v) => `${v.id}: ${v.help} (${v.nodes.length})`)).toEqual([]);
  });
});

test.describe("navigation", () => {
  test("reaches each section from the header or the menu", async ({ page }, info) => {
    await page.goto("/");
    const narrow = (page.viewportSize()?.width ?? 1440) < 1152;
    for (const id of ["territories", "journey", "venue", "faq"]) {
      if (narrow) {
        await page.locator(".menu-btn").click();
        await page.locator(`#menu a[href="#${id}"]`).click();
      } else {
        await page.locator(`.nav a[href="#${id}"]`).click();
      }
      await expect(page.locator(`#${id}`), `${info.project.name}: #${id}`).toBeInViewport({ timeout: 5000 });
      // The section starts right under the fixed header, with no slice of the section above.
      const header = await page.locator("header.header").evaluate((h) => h.getBoundingClientRect().bottom);
      await expect.poll(() => page.locator(`#${id}`).evaluate((el) => Math.round(el.getBoundingClientRect().top)), { timeout: 5000 }).toBeLessThanOrEqual(Math.round(header) + 2);
    }
  });
});

test.describe("reduced motion", () => {
  test.use({ reducedMotion: "reduce" });

  test("shows all content without animation", async ({ page }) => {
    const errors = watchErrors(page);
    await page.goto("/");
    await expect(page.locator(".hero__h")).toBeVisible();
    await page.locator("#experience").scrollIntoViewIfNeeded();
    await expect(page.locator("#loop-title")).toBeVisible();
    expect(errors).toEqual([]);
  });
});

// The palette picker is switched off (theme locked to Signal). Restore these with it.
// test.describe("palettes", () => {
//   for (const palette of ["signal", "honey", "cobalt"]) {
//     test(`renders the ${palette} palette`, async ({ page }) => {
//       const errors = watchErrors(page);
//       await page.goto(`/?palette=${palette}`);
//       await expect(page.locator("html")).toHaveAttribute("data-palette", palette);
//       expect(await overflowX(page)).toBeLessThanOrEqual(0);
//       expect(errors).toEqual([]);
//     });
//   }
// });


test.describe("other pages and files", () => {
  test("serves the logo lab", async ({ page }) => {
    const errors = watchErrors(page);
    await page.goto("/logo-lab.html");
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("SandBox logo lab");
    expect(errors).toEqual([]);
  });

  test("downloads every logo lab mark as SVG and PNG", async ({ page }) => {
    const errors = watchErrors(page);
    await page.goto("/logo-lab.html");
    const svgButtons = page.getByRole("button", { name: /(yellow|ink|paper) as SVG$/ });
    const pngButtons = page.getByRole("button", { name: /(yellow|ink|paper) as a 1024 px PNG$/ });
    // Every mark on all three grounds.
    const marks = await page.locator(".lab-row").count();
    await expect(svgButtons).toHaveCount(marks * 3);
    await expect(pngButtons).toHaveCount(marks * 3);

    const [svg] = await Promise.all([page.waitForEvent("download"), page.getByRole("button", { name: "Download 1 · Breach on ink as SVG" }).click()]);
    expect(svg.suggestedFilename()).toBe("sandbox-breach-ink.svg");
    const svgText = (await streamBytes(await svg.createReadStream())).toString("utf8");
    expect(svgText).toMatch(/^<svg xmlns="http:\/\/www.w3.org\/2000\/svg"/);
    expect(svgText).toContain('width="1024"');

    const [png] = await Promise.all([page.waitForEvent("download"), page.getByRole("button", { name: "Download 1 · Breach on ink as a 1024 px PNG" }).click()]);
    expect(png.suggestedFilename()).toBe("sandbox-breach-ink.png");
    const bytes = await streamBytes(await png.createReadStream());
    expect(bytes.subarray(1, 4).toString("latin1")).toBe("PNG");
    // The PNG header stores the width and height at bytes 16 and 20.
    expect([bytes.readUInt32BE(16), bytes.readUInt32BE(20)]).toEqual([1024, 1024]);
    expect(errors).toEqual([]);
  });

  test("downloads the event splash at every listing size, and the square event background", async ({ page }) => {
    const errors = watchErrors(page);
    await page.goto("/logo-lab.html");
    const marks = await page.locator(".lab-row").count();
    await expect(page.getByRole("button", { name: /event splash as SVG$/ })).toHaveCount(marks);
    await expect(page.getByRole("button", { name: /event splash as PNG 2560 × 1440 px$/ })).toHaveCount(marks);

    const download = async (name: string) => {
      const [file] = await Promise.all([page.waitForEvent("download"), page.getByRole("button", { name, exact: true }).click()]);
      return { name: file.suggestedFilename(), bytes: await streamBytes(await file.createReadStream()) };
    };
    const pngSize = (bytes: Buffer) => [bytes.readUInt32BE(16), bytes.readUInt32BE(20)];

    for (const [w, h] of [
      [2560, 1440],
      [1920, 1080],
      [1280, 720],
    ]) {
      const png = await download(`Download 1 · Breach event splash as PNG ${w} × ${h} px`);
      expect(png.name).toBe(`sandbox-breach-event-splash-${w}x${h}.png`);
      expect(pngSize(png.bytes)).toEqual([w, h]);
    }

    // The SVG carries its font, so its text looks the same on any computer.
    const svg = await download("Download 1 · Breach event splash as SVG");
    expect(svg.name).toBe("sandbox-breach-event-splash.svg");
    const text = svg.bytes.toString("utf8");
    expect(text).toContain('viewBox="0 0 1920 1080"');
    expect(text).toContain('@font-face{font-family:"Archivo Variable";src:url(data:font/woff2;base64,');
    expect(text).toContain("THEM BACK SAFER.");

    const bg = await download("Download the event background as a 300 px PNG");
    expect(bg.name).toBe("sandbox-event-background.png");
    expect(pngSize(bg.bytes)).toEqual([300, 300]);
    expect(errors).toEqual([]);
  });

  test("serves the Hive privacy policy that Google sign-in links to", async ({ page }) => {
    const res = await page.goto("/hive/privacy.html");
    expect(res?.status()).toBe(200);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("Hive privacy policy");
    await expect(page.getByText("Limited Use requirements")).toBeVisible();
  });

  test("serves the favicon, the share image, and the files crawlers read", async ({ request }) => {
    for (const path of ["/favicon.svg", "/og.png", "/robots.txt", "/sitemap.xml", "/llms.txt"]) {
      const res = await request.get(path);
      expect(res.status(), path).toBe(200);
    }
  });
});

/* Crawlers, link previews and AI fetchers read the HTML without running
   JavaScript, so the build prerenders the page (scripts/prerender.mjs). */
test.describe("search engines and link previews", () => {
  test("get the whole page as HTML, before any JavaScript runs", async ({ request }) => {
    const html = await (await request.get("/")).text();
    expect(html).toContain('<h1 id="hero-title" class="sr">SandBox v3.0: a 24-hour cybersecurity hackathon in Bengaluru</h1>');
    for (const text of ["24 hours to break things", "Know before you enter", "Dayananda Sagar College of Engineering"]) expect(html, text).toContain(text);
    expect(html).toContain('<link rel="canonical" href="https://sandbox.aegisclub.site/" />');
  });

  test("see the same page after hydration, with no hydration errors", async ({ page }) => {
    const errors = watchErrors(page);
    await page.goto("/");
    await expect(page.locator("#hero-title")).toHaveText("SandBox v3.0: a 24-hour cybersecurity hackathon in Bengaluru");
    await page.waitForLoadState("networkidle");
    expect(errors).toEqual([]);
  });
});
