import { AnimatePresence, motion } from "motion/react";
import { useRef, useState, type KeyboardEvent } from "react";
import { ZONES } from "../data";
import { EASE, Title } from "./Reveal";

const pad = (n: number) => String(n).padStart(2, "0");

export function Territories() {
  const [i, setI] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const brief = useRef<HTMLElement>(null);

  /* On a phone the briefing sits under the map. A tap brings it into view. */
  const pick = (k: number) => {
    setI(k);
    const el = brief.current;
    if (!el || !window.matchMedia("(max-width: 68rem)").matches) return;
    window.requestAnimationFrame(() => {
      if (el.getBoundingClientRect().bottom > window.innerHeight) {
        const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        el.scrollIntoView({ block: "end", behavior: calm ? "auto" : "smooth" });
      }
    });
  };

  const onKey = (e: KeyboardEvent) => {
    const map: Record<string, number> = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 };
    let next = i;
    if (e.key in map) next = (i + map[e.key] + ZONES.length) % ZONES.length;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = ZONES.length - 1;
    else return;
    e.preventDefault();
    setI(next);
    tabs.current[next]?.focus();
  };

  return (
    <section className="band band--paper" id="territories" aria-labelledby="terr-title">
      <div className="wrap">
        <div className="head">
          <Title id="terr-title">Problem statements.</Title>
          <p className="lead">Six statements to build against. Select one to read its brief and the ideas it starts from.</p>
        </div>
        <div className="zones">
          <div className="zones__map" role="tablist" aria-label="Problem statements" onKeyDown={onKey}>
            {ZONES.map((zone, k) => (
              <button
                key={zone.name}
                ref={(el) => {
                  tabs.current[k] = el;
                }}
                className="zone"
                role="tab"
                id={`z-${k}`}
                aria-controls="brief"
                aria-selected={k === i}
                tabIndex={k === i ? 0 : -1}
                onClick={() => pick(k)}
              >
                {k === i && (
                  <motion.span
                    className="zone__fill"
                    layoutId="zone-fill"
                    transition={{ type: "spring", stiffness: 380, damping: 34 }}
                  />
                )}
                <span className="zone__top">
                  <span className="zone__code">PS-{pad(k + 1)}</span>
                  <svg className="zone__go" viewBox="0 0 16 16" aria-hidden="true">
                    <path d="M9.3 3.7 13.1 7.5 1 7.5 1 8.5 13.1 8.5 9.3 12.3 10 13 15 8 10 3z" />
                  </svg>
                </span>
                <span className="zone__name">{zone.short}</span>
              </button>
            ))}
          </div>
          <article className="brief" ref={brief} id="brief" role="tabpanel" aria-labelledby={`z-${i}`} tabIndex={0}>
            <span className="brief__mark" aria-hidden="true">
              {pad(i + 1)}
            </span>
            {/* Every brief sits in the same grid cell. The hidden copies size the
                panel to the longest one, so switching never resizes the section. */}
            <div className="brief__stack">
              {ZONES.map((zone, k) => (
                <div key={zone.name} className="brief__ghost" aria-hidden="true" inert>
                  <BriefBody k={k} />
                </div>
              ))}
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={i}
                  className="brief__in"
                  initial={{ clipPath: "inset(0 0 100% 0)", y: 12 }}
                  animate={{ clipPath: "inset(0 0 0% 0)", y: 0 }}
                  exit={{ opacity: 0, transition: { duration: 0.12 } }}
                  transition={{ duration: 0.5, ease: EASE }}
                >
                  <BriefBody k={i} />
                </motion.div>
              </AnimatePresence>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}

function BriefBody({ k }: { k: number }) {
  const z = ZONES[k];
  return (
    <>
      <p className="brief__meta">
        <span className="brief__code">PS-{pad(k + 1)}</span>
        <span>
          {pad(k + 1)} of {pad(ZONES.length)}
        </span>
      </p>
      <h3 className="brief__name">{z.name}</h3>
      <p className="brief__body">{z.body}</p>
      <div className="brief__ideas">
        <h4>Ideas to start from</h4>
        <ul>
          {z.tags.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
      </div>
    </>
  );
}
