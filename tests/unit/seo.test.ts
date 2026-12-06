// @vitest-environment node
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import { render } from "../../src/entry-server";

/* The SEO audit of Dec 6 2026: crawlers saw an empty page, no robots.txt or
   sitemap, no canonical address, and no structured data. */
const root = resolve(__dirname, "../..");
const read = (p: string) => readFileSync(resolve(root, p), "utf8");
const SITE = "https://sandbox.aegisclub.site/";
const head = read("index.html");
const jsonLd = [...head.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map((m) => JSON.parse(m[1]));

describe("the home page head", () => {
  it("names one canonical address on the real domain", () => {
    expect(head).toContain(`<link rel="canonical" href="${SITE}" />`);
    expect(head).not.toMatch(/(content|href)="https:\/\/[^"]*vercel\.app/);
  });

  it("gives link previews a title, description, and the share image", () => {
    for (const p of ["og:title", "og:description", "og:url", "og:site_name", "og:image", "og:image:alt"]) expect(head, p).toContain(`property="${p}"`);
    expect(head).toContain(`content="${SITE}og.png"`);
    for (const n of ["twitter:card", "twitter:title", "twitter:description", "twitter:image"]) expect(head, n).toContain(`name="${n}"`);
  });

  it("keeps the title and description within search result limits", () => {
    const title = /<title>(.*?)<\/title>/.exec(head)![1];
    const description = /<meta name="description" content="(.*?)"/.exec(head)![1];
    expect(title.length).toBeLessThanOrEqual(60);
    expect(description.length).toBeLessThanOrEqual(160);
    expect(title).toContain("Bengaluru");
  });

  it("describes Aegis, the site, and the series of editions as structured data", () => {
    const types = jsonLd.flatMap((o) => (o["@graph"] ?? [o]).map((n: { "@type": string }) => n["@type"]));
    expect(types).toEqual(expect.arrayContaining(["Organization", "WebSite", "EventSeries"]));
    const series = jsonLd.find((o) => o["@type"] === "EventSeries");
    expect(series.subEvent.map((e: { name: string }) => e.name)).toEqual(["SandBox v1.0", "SandBox v2.0"]);
  });
});

describe("files crawlers read", () => {
  it("allows crawling and names the sitemap", () => {
    const robots = read("public/robots.txt");
    expect(robots).toMatch(/User-agent: \*\s+Allow: \//);
    expect(robots).toContain(`Sitemap: ${SITE}sitemap.xml`);
  });

  it("lists every public page in the sitemap, at its clean address", () => {
    const sitemap = read("public/sitemap.xml");
    for (const page of ["", "code-of-conduct", "hive/privacy"]) expect(sitemap).toContain(`<loc>${SITE}${page}</loc>`);
    expect(sitemap).not.toContain(".html");
  });

  it("gives AI assistants a plain summary with the facts the site states", () => {
    const llms = read("public/llms.txt");
    for (const fact of ["24-hour", "Dayananda Sagar College of Engineering", "1,190+", "1,540+", "aegis-cscyber@dayanandasagar.edu"]) expect(llms).toContain(fact);
  });
});

describe("Vercel settings", () => {
  const vercel = JSON.parse(read("vercel.json"));
  it("serves clean addresses and keeps the vercel.app copy out of search", () => {
    expect(vercel.cleanUrls).toBe(true);
    const noindex = vercel.headers.find((h: { has?: { value: string }[] }) => h.has?.[0]?.value.includes("vercel"));
    expect(noindex.headers).toEqual([{ key: "X-Robots-Tag", value: "noindex" }]);
  });

  it("sends the v2 site's old links to their sections", () => {
    expect(vercel.redirects).toEqual(
      expect.arrayContaining([
        expect.objectContaining({ source: "/brochure", destination: "/#sponsors" }),
        expect.objectContaining({ source: "/selected-participants", destination: "/#archive" }),
      ]),
    );
  });
});

describe("the prerendered page", () => {
  const html = render();
  it("has the topic in the only h1", () => {
    expect(html.match(/<h1[\s>]/g)).toHaveLength(1);
    expect(html).toContain("SandBox v3.0: a 24-hour cybersecurity hackathon in Bengaluru</h1>");
  });

  it("has the page's real text and links without JavaScript", () => {
    for (const text of ["24 hours to break things", "Know before you enter", "national-level"]) expect(html, text).toContain(text);
    expect(html).toContain('href="/code-of-conduct"');
  });
});
