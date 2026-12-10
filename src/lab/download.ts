/* Downloads for the logo lab. Each file is a copy of a mark the page has
   already drawn, so the file matches what the reviewer sees. */

export const FILE_SIZE = 1024;
const SVG_NS = "http://www.w3.org/2000/svg";

export function fileName(markId: string, ground: string, ext: "svg" | "png") {
  const slug = ground.toLowerCase().replace(/^on\s+/, "").replace(/[^a-z0-9]+/g, "-");
  return `sandbox-${markId}-${slug}.${ext}`;
}

/* A standalone SVG file: its own namespace and size, and no page-only
   attributes such as screen-reader labels. */
export function svgFile(svg: SVGSVGElement, size = FILE_SIZE): string {
  const copy = svg.cloneNode(true) as SVGSVGElement;
  for (const a of ["role", "aria-label", "aria-hidden", "class", "style"]) copy.removeAttribute(a);
  copy.setAttribute("width", String(size));
  copy.setAttribute("height", String(size));
  const text = new XMLSerializer().serializeToString(copy);
  return text.includes(`xmlns="${SVG_NS}"`) ? text : text.replace("<svg", `<svg xmlns="${SVG_NS}"`);
}

/* Draws the SVG onto a square canvas and returns it as a PNG. */
export async function pngFile(svg: string, size = FILE_SIZE): Promise<Blob> {
  const img = new Image(size, size);
  img.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
  await img.decode();
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("This browser cannot draw a PNG.");
  ctx.drawImage(img, 0, 0, size, size);
  return new Promise((resolve, reject) =>
    canvas.toBlob((blob) => (blob ? resolve(blob) : reject(new Error("This browser cannot save a PNG."))), "image/png"),
  );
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
