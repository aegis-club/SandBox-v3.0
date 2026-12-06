import { renderToString } from "react-dom/server";
import App from "./App";

/* The build renders <App /> to HTML once (scripts/prerender.mjs), so the page
   has real text, headings and links before any JavaScript runs. */
export function render() {
  return renderToString(<App />);
}
