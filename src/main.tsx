import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import "@fontsource-variable/archivo/wdth.css";
import "@fontsource-variable/martian-mono/wght.css";
import "./styles.css";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/react";
import App from "./App";

const app = (
  <StrictMode>
    <App />
    {/* Vercel Web Analytics and Speed Insights: no cookies, no personal data. */}
    <Analytics />
    <SpeedInsights />
  </StrictMode>
);

/* The production build prerenders <App /> into index.html (scripts/prerender.mjs),
   so crawlers, link previews and AI fetchers read the page without JavaScript.
   The browser then hydrates that HTML.

   The page renders from scratch instead in two cases:
   - the dev server, which has no prerendered HTML;
   - visitors who prefer reduced motion. The prerendered HTML is the animated
     version, and several sections render different elements with reduced
     motion (Archive, Hero, Loop, VenueMap), so hydrating would fail (#418). */
const root = document.getElementById("root")!;
const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
if (root.hasChildNodes() && !reduced) hydrateRoot(root, app);
else createRoot(root).render(app);
