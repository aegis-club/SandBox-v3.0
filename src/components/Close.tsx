import { motion, useInView, useReducedMotion } from "motion/react";
import { useRef, type CSSProperties } from "react";
import { CONDUCT, EMAIL, NAV } from "../data";
import { SocialRow } from "./SocialIcon";
import { Arrow } from "./Hero";
import { Wordmark } from "./Wordmark";

export function Close() {
  const ref = useRef<HTMLElement>(null);
  const stripsRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const seen = useInView(stripsRef, { once: true, amount: 0.5 });

  return (
    <footer className="band band--ink close" ref={ref}>
      <div className="wrap">
        <motion.p
          className="close__big"
          initial={reduce ? false : "hidden"}
          whileInView="show"
          viewport={{ once: true, amount: 0.5 }}
        >
          <motion.span
            className="title__in"
            variants={{
              hidden: { clipPath: "inset(0 100% 0 0)" },
              show: { clipPath: "inset(0 0% 0 0)", transition: { duration: 1.1, ease: [0.16, 1, 0.3, 1] } },
            }}
          >
            Enter the playground. <em>Break the limits.</em>
          </motion.span>
        </motion.p>
      </div>
      {/* The dev2 footer: contact, links, a credit line, and the wordmark trimmed by the page edge. */}
      <div className="wrap close__in">
        <div className="close__contact">
          <p className="close__k">Questions</p>
          <a className="close__mail" href={`mailto:${EMAIL}`}>
            <span>{EMAIL}</span>
            <Arrow />
          </a>
        </div>
        <div className="close__side">
          <SocialRow />
          <nav aria-label="Footer" className="close__nav">
            {NAV.map((n) => (
              <a key={n.href} href={n.href}>
                {n.label}
              </a>
            ))}
            <a href={CONDUCT}>Code of conduct</a>
          </nav>
        </div>
        <div className="close__base">
          <p className="close__made">
            Made with
            <svg viewBox="0 0 8 6" role="img" aria-label="love">
              <path d="M1 0h2v1H1zM5 0h2v1H5zM0 1h8v2H0zM1 3h6v1H1zM2 4h4v1H2zM3 5h2v1H3z" />
            </svg>
            by Aegis
          </p>
          <p>© Aegis, Department of Cyber Security, DSCE</p>
        </div>
      </div>
      <div
        ref={stripsRef}
        className={`close__mark${seen || reduce ? "" : " is-sealed"}`}
        style={{ "--fg": "var(--y)", "--bg": "var(--ink)" } as CSSProperties}
        aria-hidden="true"
      >
        <Wordmark />
      </div>
    </footer>
  );
}
