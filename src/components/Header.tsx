import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { NAV } from "../data";
import { goTo } from "../scroll";
import { hplus, START, useClock } from "./Clock";
import { Mark } from "./Mark";
import { Wordmark } from "./Wordmark";
import { EASE } from "./Reveal";

/* The section whose body crosses the middle of the screen. */
function useActive(ids: string[]) {
  const [active, setActive] = useState<string | null>(null);
  useEffect(() => {
    const seen = new Map<string, boolean>();
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) seen.set(e.target.id, e.isIntersecting);
        setActive(ids.find((id) => seen.get(id)) ?? null);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    for (const id of ids) {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    }
    return () => io.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return active;
}

const IDS = NAV.map((n) => n.href.slice(1));

export function Header() {
  const [open, setOpen] = useState(false);
  const { now, stage } = useClock();
  const active = useActive(IDS);

  /* A menu link closes the menu first, then scrolls once the page is
     unlocked; scrolling while locked lands short of the section. */
  const pending = useRef<string | null>(null);

  useEffect(() => {
    document.documentElement.classList.toggle("is-locked", open);
    if (!open && pending.current) {
      const hash = pending.current;
      pending.current = null;
      requestAnimationFrame(() => goTo(hash));
    }
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <header className="header">
        <a className="brand" href="#top" aria-label="SandBox v3.0, back to top">
          <Mark className="brand__mark" />
          <Wordmark className="brand__wm" />
          <em>v3.0</em>
        </a>
        <nav className="nav" aria-label="Sections">
          {NAV.map((n) => (
            <a key={n.href} href={n.href} aria-current={active === n.href.slice(1) ? "location" : undefined}>
              {n.label}
            </a>
          ))}
        </nav>
        <AnimatePresence>
          {stage === "live" && (
            <motion.a
              className="live-chip"
              href="#live"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
            >
              <i aria-hidden="true" />
              Live <span>{hplus(now - START).slice(0, 7)}</span>
            </motion.a>
          )}
        </AnimatePresence>
        <a className="btn btn--ink btn--sm" href="#register">
          Opening soon
        </a>
        <button
          className="menu-btn"
          type="button"
          aria-expanded={open}
          aria-controls="menu"
          onClick={() => setOpen((v) => !v)}
        >
          <span className="sr">{open ? "Close menu" : "Open menu"}</span>
          <i data-open={open} />
        </button>
      </header>
      <AnimatePresence>
        {open && (
          <motion.div
            id="menu"
            className="menu"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.55, ease: EASE }}
          >
            <nav aria-label="Sections">
              {[...NAV, { href: "#register", label: "Opening soon" }].map((n, i) => (
                <motion.a
                  key={n.href}
                  href={n.href}
                  aria-current={active === n.href.slice(1) ? "location" : undefined}
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    pending.current = n.href;
                    setOpen(false);
                  }}
                  initial={{ opacity: 0, x: -24 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.12 + i * 0.05, duration: 0.5, ease: EASE }}
                >
                  {n.label}
                </motion.a>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
