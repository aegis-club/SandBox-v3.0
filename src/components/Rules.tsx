import { motion, useReducedMotion } from "motion/react";
import { CONDUCT, RULES } from "../data";
import { Arrow } from "./Hero";
import { listParent, Rule, Title } from "./Reveal";

export function Rules() {
  const reduce = useReducedMotion();
  return (
    <section className="band band--ink" id="rules" aria-labelledby="rules-title">
      <div className="wrap">
        <div className="head">
          <Title id="rules-title" from="bottom">Rules of the playground.</Title>
          <p className="lead">
            SandBox has a code of conduct, based on the MLH Code of Conduct. It covers participants, organisers, volunteers, sponsors,
            judges and mentors.
          </p>
        </div>
        <motion.ul
          className="rules"
          variants={listParent}
          initial={reduce ? false : "hidden"}
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
        >
          {RULES.map((r) => (
            <li key={r.name}>
              <Rule />
              <h3>{r.name}</h3>
              <p>{r.text}</p>
            </li>
          ))}
        </motion.ul>
        <p className="rules__foot">
          <a className="link" href={CONDUCT}>
            <span>Read the code of conduct</span>
            <Arrow />
          </a>
          <span className="note">To report a problem, write to Keshav Lath at aegis-cscyber@dayanandasagar.edu.</span>
        </p>
      </div>
    </section>
  );
}
