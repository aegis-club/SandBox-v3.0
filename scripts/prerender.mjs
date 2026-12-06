// Build-time prerender: renders <App /> into dist/index.html, so crawlers, link
// previews and AI fetchers that do not run JavaScript still see the whole page.
// The browser hydrates this HTML (src/main.tsx). Run after both vite builds.
import { readFileSync, writeFileSync } from "node:fs";
import { render } from "../dist-ssr/entry-server.js";

const file = "dist/index.html";
const html = readFileSync(file, "utf8");
const empty = '<div id="root"></div>';
if (!html.includes(empty)) throw new Error(`${file} has no empty root to fill.`);
const app = render();
if (!app.includes("<h1")) throw new Error("The prerendered page has no <h1>.");
writeFileSync(file, html.replace(empty, `<div id="root">${app}</div>`));
console.log(`Prerendered ${(app.length / 1024).toFixed(0)} KB of HTML into ${file}.`);
