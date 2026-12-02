import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { goTo } from "../scroll";
import { EVENT_ANNOUNCED, NAV } from "../data";
import { hplus, START, useClock } from "./Clock";
import { Mark } from "./Mark";
import { Wordmark } from "./Wordmark";
import { EASE } from "./Reveal";

export function Header() {
  const [open, setOpen] = useState(false);
  const { now, stage } = useClock();

  const pending = useRef<string | null>(null);

  useEffect(() => {
    document.documentElement.classList.toggle("is-locked", open);
    // A menu link closes the menu first, then scrolls once the page is unlocked.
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
            <a key={n.href} href={n.href}>
              {n.label}
            </a>
          ))}
        </nav>
        <AnimatePresence>
          {EVENT_ANNOUNCED && stage === "live" && (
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
          Request entry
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
              {[...NAV, { href: "#register", label: "Request entry" }].map((n, i) => (
                <motion.a
                  key={n.href}
                  href={n.href}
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
