import { motion, useInView, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { LOOP, PILLARS } from "../data";
import { listParent, Rule } from "./Reveal";

/* "Break" breaks. Five horizontal slices jolt sideways in hard steps, like a
   corrupted signal, and the letters turn grainy: SVG noise roughens their
   edges and punches speckled holes through them, flickering between three
   seeds. When the word is not active it settles back, clean. */
const SLICES = [
  { t: 0, b: 78, x: -0.08 },
  { t: 22, b: 60, x: 0.12 },
  { t: 40, b: 42, x: -0.04 },
  { t: 58, b: 22, x: 0.09 },
  { t: 78, b: 0, x: -0.11 },
];

function GrainFilters() {
  return (
    <svg className="grain-defs" aria-hidden="true" focusable="false">
      {[3, 11, 27].map((seed, k) => (
        <filter key={seed} id={`grain-${k}`} x="-10%" y="-25%" width="120%" height="150%">
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="1" seed={seed} result="noise" />
          <feDisplacementMap in="SourceGraphic" in2="noise" scale="3" xChannelSelector="R" yChannelSelector="G" result="rough" />
          <feColorMatrix in="noise" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -3 2.25" result="speckle" />
          <feComposite in="rough" in2="speckle" operator="in" />
        </filter>
      ))}
    </svg>
  );
}

function Glitch({ word, broken }: { word: string; broken: boolean }) {
  return (
    <span className={`loop__word glitch${broken ? " is-broken" : ""}`}>
      <span className="glitch__base">{word}</span>
      {SLICES.map((s, k) => (
        <span
          key={k}
          className="glitch__slice"
          aria-hidden="true"
          style={{ clipPath: `inset(${s.t}% -20% ${s.b}% -20%)`, "--x": `${s.x}em`, "--i": k } as CSSProperties}
        >
          {word}
        </span>
      ))}
    </span>
  );
}

export function Loop() {
  const ref = useRef<HTMLOListElement>(null);
  const reduce = useReducedMotion();
  const inView = useInView(ref, { amount: 0.4 });
  const [active, setActive] = useState(0);
  const [held, setHeld] = useState(false);

  useEffect(() => {
    if (!inView || held || reduce) return;
    const t = window.setInterval(() => setActive((a) => (a + 1) % LOOP.length), 2200);
    return () => window.clearInterval(t);
  }, [inView, held, reduce]);

  return (
    <section className="band band--ink loop" id="experience" aria-labelledby="loop-title">
      <GrainFilters />
      <div className="wrap">
        <h2 id="loop-title" className={reduce ? "title loop__title" : "sr"}>
          Not just a hackathon. An entire playground.
        </h2>
        <p className="lead loop__lead">
          You get a contained environment, mentors on the floor and a full day to prove one idea. The loop never
          changes.
        </p>
        <ol className="loop__list" ref={ref} onPointerLeave={() => setHeld(false)} onBlur={() => setHeld(false)}>
          {LOOP.map((l, i) => (
            <li key={l.word} className={i === active ? "is-on" : undefined}>
              <button
                type="button"
                aria-pressed={i === active}
                onPointerEnter={(e) => {
                  if (e.pointerType !== "mouse") return;
                  setHeld(true);
                  setActive(i);
                }}
                onFocus={() => {
                  setHeld(true);
                  setActive(i);
                }}
                onClick={() => {
                  setHeld(true);
                  setActive(i);
                }}
              >
                {l.word === "Break" ? <Glitch word={l.word} broken={i === active} /> : <span className="loop__word">{l.word}</span>}
                <span className="loop__text">{l.text}</span>
              </button>
            </li>
          ))}
        </ol>
        <motion.ul
          className="pillars"
          variants={listParent}
          initial={reduce ? false : "hidden"}
          whileInView="show"
          viewport={{ once: true, amount: 0.4 }}
        >
          {PILLARS.map((p) => (
            <li key={p.name}>
              <Rule />
              <h3>{p.name}</h3>
              <p>{p.text}</p>
            </li>
          ))}
        </motion.ul>
      </div>
    </section>
  );
}
