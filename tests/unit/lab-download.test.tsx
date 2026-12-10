import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { FILE_SIZE, fileName, svgFile } from "../../src/lab/download";
import { MARKS, MarkSvg } from "../../src/lab/marks";

const GROUNDS = [
  { name: "On yellow", fg: "#14120b", bg: "#ffd400" },
  { name: "On ink", fg: "#ffd400", bg: "#14120b" },
];

describe("logo lab downloads", () => {
  it("names each file after the mark and the ground", () => {
    expect(fileName("breach", "On yellow", "svg")).toBe("sandbox-breach-yellow.svg");
    expect(fileName("sbv3", "On ink", "png")).toBe("sandbox-sbv3-ink.png");
  });

  it("gives every mark a standalone SVG file that matches the drawn mark", () => {
    for (const mark of MARKS) {
      for (const g of GROUNDS) {
        const { container, unmount } = render(<MarkSvg mark={mark} fg={g.fg} bg={g.bg} size={120} title={`${mark.name}, ${g.name}`} />);
        const drawn = container.querySelector("svg")!;
        const text = svgFile(drawn);

        expect(text.startsWith('<svg xmlns="http://www.w3.org/2000/svg"'), mark.id).toBe(true);
        const file = new DOMParser().parseFromString(text, "image/svg+xml");
        expect(file.querySelector("parsererror"), mark.id).toBeNull();
        const root = file.documentElement;
        expect(root.getAttribute("width")).toBe(String(FILE_SIZE));
        expect(root.getAttribute("height")).toBe(String(FILE_SIZE));
        expect(root.getAttribute("viewBox")).toBe("0 0 100 100");
        for (const a of ["role", "aria-label", "aria-hidden"]) expect(root.hasAttribute(a), `${mark.id} ${a}`).toBe(false);
        expect(text).toContain(g.fg);
        expect(text).toContain(g.bg);
        // The page's own copy keeps its size and its label.
        expect(drawn.getAttribute("width")).toBe("120");
        expect(drawn.getAttribute("aria-label")).toBe(`${mark.name}, ${g.name}`);
        unmount();
      }
    }
  });
});
