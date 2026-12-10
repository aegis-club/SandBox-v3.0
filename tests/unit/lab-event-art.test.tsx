import { render } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { fileName, svgFile, withFonts } from "../../src/lab/download";
import { BACKGROUND_SIZE, EventBackground, EventSplash, SPLASH_H, SPLASH_SIZES, SPLASH_W } from "../../src/lab/eventArt";
import { MARKS } from "../../src/lab/marks";

const parse = (text: string) => new DOMParser().parseFromString(text, "image/svg+xml");

describe("logo lab event art", () => {
  afterEach(() => vi.unstubAllGlobals());

  it("offers the three splash sizes the event listing accepts, all 16:9", () => {
    expect(SPLASH_SIZES).toEqual([
      [2560, 1440],
      [1920, 1080],
      [1280, 720],
    ]);
    for (const [w, h] of SPLASH_SIZES) expect(w * 9).toBe(h * 16);
    expect(SPLASH_W * 9).toBe(SPLASH_H * 16);
    expect(fileName("breach", "event splash 2560x1440", "png")).toBe("sandbox-breach-event-splash-2560x1440.png");
  });

  it("draws a standalone 16:9 splash for every mark, with the headline and the imprint", () => {
    for (const mark of MARKS) {
      const { container, unmount } = render(<EventSplash mark={mark} title={`${mark.name}, event splash`} />);
      const text = svgFile(container.querySelector("svg")!, 2560, 1440);
      const file = parse(text);
      expect(file.querySelector("parsererror"), mark.id).toBeNull();
      const root = file.documentElement;
      expect([root.getAttribute("width"), root.getAttribute("height"), root.getAttribute("viewBox")]).toEqual(["2560", "1440", "0 0 1920 1080"]);
      expect(root.hasAttribute("aria-label")).toBe(false);
      expect(root.textContent).toContain("24 HOURS TO BREAK");
      expect(root.textContent).toContain("DSCE BENGALURU");
      unmount();
    }
  });

  it("draws the square background at its real size, with no mark in it", () => {
    const { container } = render(<EventBackground title="Event background" />);
    const svg = container.querySelector("svg")!;
    expect(svg.getAttribute("viewBox")).toBe(`0 0 ${BACKGROUND_SIZE} ${BACKGROUND_SIZE}`);
    expect(BACKGROUND_SIZE).toBe(300);
    expect(parse(svgFile(svg, 300, 300)).querySelector("parsererror")).toBeNull();
  });

  it("puts the font inside the SVG file, after the opening tag", async () => {
    vi.stubGlobal("fetch", vi.fn(async () => new Response(new Uint8Array([1, 2, 3]))));
    const text = await withFonts('<svg xmlns="http://www.w3.org/2000/svg" width="300"><rect/></svg>', [
      { family: "Archivo Variable", url: "/archivo.woff2", weight: "100 900", stretch: "62% 125%" },
    ]);
    expect(text).toBe(
      '<svg xmlns="http://www.w3.org/2000/svg" width="300"><style>@font-face{font-family:"Archivo Variable";src:url(data:font/woff2;base64,AQID) format("woff2");font-weight:100 900;font-stretch:62% 125%;}</style><rect/></svg>',
    );
    expect(parse(text).querySelector("parsererror")).toBeNull();
  });

  it("stops with a clear error when the font does not load", async () => {
    vi.stubGlobal("fetch", vi.fn(async () => new Response("", { status: 404 })));
    await expect(withFonts("<svg></svg>", [{ family: "Archivo Variable", url: "/x.woff2", weight: "100 900", stretch: "62% 125%" }])).rejects.toThrow(
      "Font Archivo Variable did not load (404).",
    );
  });
});
