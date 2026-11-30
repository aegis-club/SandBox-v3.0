import { motion, useInView, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { LOOP, PILLARS } from "../data";
import { listParent, Rule } from "./Reveal";

/* "Break" breaks. Six shards tile the word along jagged cracks; when the word
   is active they jump apart and tilt, and they snap back when it is not. */
const SHARDS = [
  { clip: "polygon(-10% -30%, 38% -30%, 30% 46%, -10% 58%)", o: "16% 14%", dx: -0.05, dy: -0.06, r: -3 },
  { clip: "polygon(38% -30%, 71% -30%, 61% 38%, 30% 46%)", o: "50% 8%", dx: 0, dy: -0.09, r: 2 },
  { clip: "polygon(71% -30%, 110% -30%, 110% 54%, 61% 38%)", o: "86% 12%", dx: 0.06, dy: -0.05, r: 3 },
  { clip: "polygon(-10% 58%, 30% 46%, 44% 130%, -10% 130%)", o: "16% 86%", dx: -0.06, dy: 0.06, r: 2.5 },
  { clip: "polygon(30% 46%, 61% 38%, 75% 130%, 44% 130%)", o: "53% 84%", dx: 0.01, dy: 0.08, r: -2 },
  { clip: "polygon(61% 38%, 110% 54%, 110% 130%, 75% 130%)", o: "86% 84%", dx: 0.07, dy: 0.05, r: -3 },
];

function Shatter({ word, broken }: { word: string; broken: boolean }) {
  return (
    <span className={`loop__word shatter${broken ? " is-broken" : ""}`}>
      <span className="shatter__base">{word}</span>
      {SHARDS.map((s, k) => (
        <span
          key={k}
          className="shatter__piece"
          aria-hidden="true"
          style={{ clipPath: s.clip, transformOrigin: s.o, "--dx": `${s.dx}em`, "--dy": `${s.dy}em`, "--r": `${s.r}deg` } as CSSProperties}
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
                {l.word === "Break" ? <Shatter word={l.word} broken={i === active} /> : <span className="loop__word">{l.word}</span>}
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
