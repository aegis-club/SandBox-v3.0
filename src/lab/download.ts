/* Downloads for the logo lab. Each file is a copy of a mark the page has
   already drawn, so the file matches what the reviewer sees. */

export const FILE_SIZE = 1024;
const SVG_NS = "http://www.w3.org/2000/svg";

export function fileName(markId: string, kind: string, ext: "svg" | "png") {
  const slug = kind.toLowerCase().replace(/^on\s+/, "").replace(/[^a-z0-9]+/g, "-");
  return `sandbox-${markId}-${slug}.${ext}`;
}

/* A standalone SVG file: its own namespace and size, and no page-only
   attributes such as screen-reader labels. */
export function svgFile(svg: SVGSVGElement, width = FILE_SIZE, height = width): string {
  const copy = svg.cloneNode(true) as SVGSVGElement;
  for (const a of ["role", "aria-label", "aria-hidden", "class", "style"]) copy.removeAttribute(a);
  copy.setAttribute("width", String(width));
  copy.setAttribute("height", String(height));
  const text = new XMLSerializer().serializeToString(copy);
  return text.includes(`xmlns="${SVG_NS}"`) ? text : text.replace("<svg", `<svg xmlns="${SVG_NS}"`);
}

/* Draws the SVG onto a canvas and returns it as a PNG. */
export async function pngFile(svg: string, width = FILE_SIZE, height = width): Promise<Blob> {
  const img = new Image(width, height);
  img.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
  await img.decode();
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("This browser cannot draw a PNG.");
  ctx.drawImage(img, 0, 0, width, height);
  return new Promise((resolve, reject) =>
    canvas.toBlob((blob) => (blob ? resolve(blob) : reject(new Error("This browser cannot save a PNG."))), "image/png"),
  );
}

export type FontFile = { family: string; url: string; weight: string; stretch: string };

function base64(buffer: ArrayBuffer) {
  const bytes = new Uint8Array(buffer);
  let text = "";
  for (let i = 0; i < bytes.length; i += 0x8000) text += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
  return btoa(text);
}

/* Puts the fonts inside the SVG file. A PNG is drawn from the SVG as an
   image, and an image cannot load the page's fonts, so text needs this. */
export async function withFonts(svg: string, fonts: FontFile[]): Promise<string> {
  const faces = await Promise.all(
    fonts.map(async (f) => {
      const res = await fetch(f.url);
      if (!res.ok) throw new Error(`Font ${f.family} did not load (${res.status}).`);
      const data = base64(await res.arrayBuffer());
      return `@font-face{font-family:"${f.family}";src:url(data:font/woff2;base64,${data}) format("woff2");font-weight:${f.weight};font-stretch:${f.stretch};}`;
    }),
  );
  const open = svg.indexOf(">", svg.indexOf("<svg")) + 1;
  return `${svg.slice(0, open)}<style>${faces.join("")}</style>${svg.slice(open)}`;
}

export function save(blob: Blob, name: string) {
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = name;
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 10_000);
}
