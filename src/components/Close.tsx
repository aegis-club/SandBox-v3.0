import { useInView, useReducedMotion } from "motion/react";
import { useRef, type CSSProperties } from "react";
import { MAIL, ORG } from "../data";
import { Arrow } from "./Hero";
import { Wordmark } from "./Wordmark";

/* One quiet display: the contact, a credit line, and the wordmark trimmed by
   the bottom of the page. The social icons live in the section above. */
export function Close() {
  const markRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const seen = useInView(markRef, { once: true, amount: 0.5 });

  return (
    <footer className="close">
      <div className="wrap close__in">
        <div className="close__contact">
          <p className="close__k">Questions</p>
          <a className="close__mail" href={MAIL}>
            <span>{ORG.email}</span>
            <Arrow />
          </a>
        </div>

        <div className="close__base">
          <p className="close__made">
            Made with
            <svg viewBox="0 0 8 6" role="img" aria-label="love">
              <path d="M1 0h2v1H1zM5 0h2v1H5zM0 1h8v2H0zM1 3h6v1H1zM2 4h4v1H2zM3 5h2v1H3z" />
            </svg>
            by {ORG.club}
          </p>
          <p>© 2027 {ORG.club}, DSCE Bengaluru</p>
        </div>
      </div>

      <div
        ref={markRef}
        className={`close__mark${seen || reduce ? "" : " is-sealed"}`}
        style={{ "--fg": "var(--y)", "--bg": "var(--ink)" } as CSSProperties}
        aria-hidden="true"
      >
        <Wordmark />
      </div>
    </footer>
  );
}
