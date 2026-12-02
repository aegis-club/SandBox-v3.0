import type Lenis from "lenis";

/* One place to scroll to an in-page section. Lenis (smooth scrolling) is
   registered by App when motion is allowed; otherwise the browser scrolls.
   Both honour the CSS scroll-margin-top that clears the fixed header. */
let lenis: Lenis | null = null;
export const setLenis = (l: Lenis | null) => {
  lenis = l;
};

export function goTo(hash: string) {
  const el = document.getElementById(hash.replace(/^#/, ""));
  if (!el) return;
  history.pushState(null, "", hash);
  if (lenis) lenis.scrollTo(el, { force: true });
  else el.scrollIntoView();
}
