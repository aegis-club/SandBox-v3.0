import { motion, useReducedMotion } from "motion/react";
import { useState } from "react";
import { ORG, PARTNER_WAYS, PARTNER_WHY, SPONSOR_MAIL } from "../data";
import { Arrow } from "./Hero";
import { listParent, Rule } from "./Reveal";
import { StripTitle } from "./Strip";

/* The sponsor pitch: a short intro, what a partner can bring, what they get,
   and one closing ask. No tiers: each package is built around the sponsor. */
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

        <div className="partner__block">
          <h3 className="partner__k" id="partner-ways">Ways to partner</h3>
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
                <h4>{w.name}</h4>
                <p>{w.text}</p>
              </li>
            ))}
          </motion.ul>
        </div>

        <div className="partner__block">
          <h3 className="partner__k" id="partner-why">What you get</h3>
          <ul className="partner__why">
            {PARTNER_WHY.map((w) => (
              <li key={w.name}>
                <h4>{w.name}</h4>
                <p>{w.text}</p>
              </li>
            ))}
          </ul>
        </div>

        <div className="partner__ask">
          <div>
            <h3 className="partner__ask-k">Let's build something together.</h3>
            <p>Your tools. Your challenges. Their ideas.</p>
          </div>
          <div className="partner__ask-do">
            <a className="btn btn--ink" href={SPONSOR_MAIL}>
              <span>Become a sponsor</span>
              <Arrow />
            </a>
            <p className="partner__mail">
              {ORG.email}
              <button type="button" className="partner__copy" onClick={copy}>
                {copied ? "Copied" : "Copy"}
              </button>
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
