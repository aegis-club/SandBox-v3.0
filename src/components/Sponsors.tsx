import { motion, useReducedMotion } from "motion/react";
import { useState } from "react";
import { ORG, PARTNER_WAYS, SPONSOR_MAIL } from "../data";
import { Arrow } from "./Hero";
import { listParent, Rule } from "./Reveal";
import { StripTitle } from "./Strip";

/* The sponsor pitch: no tiers, the ways to partner, and one easy way to get
   in touch. The organisers build each package around the sponsor's goal. */
export function Sponsors() {
  const reduce = useReducedMotion();
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(ORG.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = SPONSOR_MAIL;
    }
  };

  return (
    <section className="band band--ink" id="sponsors" aria-labelledby="sponsors-title">
      <StripTitle id="sponsors-title" tone="yellow" cap="Open">
        The alliance.
      </StripTitle>
      <div className="wrap partner">
        <div className="partner__pitch">
          <p className="partner__line">Put your name in front of the next security engineers.</p>
          <p className="lead">
            Tell us what your team wants from SandBox v3.0, and we will build the partnership around it. Partner slots
            for 2027 are open.
          </p>
        </div>

        <motion.ul
          className="partner__ways"
          variants={listParent}
          initial={reduce ? false : "hidden"}
          whileInView="show"
          viewport={{ once: true, amount: 0.25 }}
        >
          {PARTNER_WAYS.map((w) => (
            <li key={w.name}>
              <Rule />
              <h3>{w.name}</h3>
              <p>{w.text}</p>
            </li>
          ))}
        </motion.ul>

        <div className="partner__ask">
          <div>
            <h3 className="partner__ask-k">Become a sponsor</h3>
            <p>Write to the organisers. We reply with the partnership options for 2027.</p>
          </div>
          <div className="partner__ask-do">
            <a className="btn btn--ink" href={SPONSOR_MAIL}>
              <span>Write to us</span>
              <Arrow />
            </a>
            <button type="button" className="btn btn--line" onClick={copy}>
              <span>{copied ? "Email copied" : "Copy email"}</span>
            </button>
            <p className="partner__mail">
              {ORG.email}
              <span className="sr" aria-live="polite">
                {copied ? "Email address copied" : ""}
              </span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
