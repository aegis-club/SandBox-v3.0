import { motion, useMotionValue, useMotionValueEvent, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { Strip } from "./Strip";

const ROWS: { tone: "ink" | "paper"; cap: string; shift: number }[] = [
  { tone: "paper", cap: "V3.0", shift: -30 },
  { tone: "ink", cap: "2027", shift: 36 },
];

/* Three facts, one line. Each fact appears once in the hero: the headline
   owns "24 hours", the strip caps own the edition and the year, the lead owns
   Aegis, and this bar owns the place, the team size and the fee. */
const FACTS: { v: string; k: string }[] = [
  { v: "DSCE", k: "Bengaluru" },
  { v: "2–4", k: "Per team" },
  { v: "₹0", k: "Entry fee" },
];

const smooth = (t: number) => t * t * (3 - 2 * t);
const START = 0.1;
const END = 0.86;

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const pin = useRef<HTMLDivElement>(null);
  const seed = useRef<Element | null>(null);
  const reduce = useReducedMotion();
  const [sealed, setSealed] = useState(!reduce);
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start start", "end end"] });

  useEffect(() => {
    const t = window.setTimeout(() => setSealed(false), 450);
    return () => window.clearTimeout(t);
  }, []);

  /* Rows start registered on one word. Scroll shears them in opposite directions. */
  const x0 = useTransform(p, [0, 1], ["0vw", `${ROWS[0].shift}vw`]);
  const x1 = useTransform(p, [0, 1], ["0vw", `${ROWS[1].shift}vw`]);
  const xs = [x0, x1];

  const copyOpacity = useTransform(p, [0, 0.2], [1, 0]);
  const copyY = useTransform(p, [0, 0.3], [0, -40]);

  /* The breach. One letter box in the second row seals shut, then grows until
     it fills the screen. The clip starts at that letter's rectangle. */
  const clip = useMotionValue("inset(50% 50% 50% 50%)");
  const visibility = useMotionValue<"hidden" | "visible">("hidden");
  const scale = useMotionValue(0.1);
  const origin = useMotionValue("50% 50%");
  const box = useRef({ top: 0, right: 0, bottom: 0, left: 0, w: 1 });

  const measured = useRef(false);

  /* Find the O nearest the screen centre in row two and record its rectangle
     as it stands when the breach starts. Past that point the row has sheared,
     so the live position is corrected back to the start position. */
  const measure = (v: number) => {
    const root = pin.current;
    const row = root?.querySelectorAll(".strip")[1];
    if (!root || !row) return;
    const vw = window.innerWidth;
    const fix = v > START ? (-ROWS[1].shift / 100) * vw * (v - START) : 0;
    let best: Element | null = null;
    let rect: DOMRect | null = null;
    let dist = Infinity;
    for (const g of Array.from(row.querySelectorAll(".wm__g:nth-child(6)"))) {
      const r = g.getBoundingClientRect();
      const left = r.left + fix;
      const d = Math.abs(left + r.width / 2 - vw / 2);
      if (left >= 0 && left + r.width <= vw && d < dist) {
        dist = d;
        best = g;
        rect = r;
      }
    }
    if (best !== seed.current) seed.current?.classList.remove("is-shut");
    seed.current = best;
    if (!rect) return;
    const r: DOMRect = rect;
    const host = root.getBoundingClientRect();
    const left = r.left + fix - host.left;
    box.current = {
      top: r.top - host.top,
      left,
      right: host.width - left - r.width,
      bottom: host.bottom - r.bottom,
      w: r.width / host.width,
    };
    origin.set(`${left + r.width / 2}px ${r.top - host.top + r.height / 2}px`);
    measured.current = true;
  };

  const update = (v: number) => {
    if (reduce || !pin.current) return;
    const t = smooth(Math.min(1, Math.max(0, (v - START) / (END - START))));
    if (t <= 0 || !measured.current) measure(v);
    seed.current?.classList.toggle("is-shut", v > START * 0.35);
    if (t <= 0) {
      visibility.set("hidden");
      return;
    }
    const b = box.current;
    const k = 1 - t;
    visibility.set("visible");
    clip.set(`inset(${b.top * k}px ${b.right * k}px ${b.bottom * k}px ${b.left * k}px)`);
    scale.set(b.w + (1 - b.w) * t);
  };

  useMotionValueEvent(p, "change", update);

  useEffect(() => {
    const again = () => {
      measured.current = false;
      update(p.get());
    };
    again();
    window.addEventListener("resize", again);
    return () => window.removeEventListener("resize", again);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <section className="hero" ref={ref} id="top" aria-labelledby="hero-title">
      <div className="hero__pin" ref={pin}>
        <div className="hero__field grid-field">
          <h1 id="hero-title" className="sr">
            SandBox v3.0
          </h1>
          <div className="strips">
            {ROWS.map((r, i) => (
              <Strip key={i} row={i} tone={r.tone} cap={r.cap} sealed={sealed} x={reduce ? undefined : xs[i]} />
            ))}
          </div>
          <motion.div className="hero__copy" style={reduce ? undefined : { opacity: copyOpacity, y: copyY }}>
            <div className="hero__main">
              <p className="hero__h">
                24 hours to break things and <span>build them back safer.</span>
              </p>
              <p className="lead">
                A cybersecurity hackathon by Aegis. Bring a team, pick a problem, and build something that survives
                your own attack.
              </p>
              <div className="hero__cta">
                <a className="btn btn--ink" href="#register">
                  <span>Registrations open soon</span>
                  <Arrow />
                </a>
                <a className="btn btn--line" href="#territories">
                  See problem statements
                </a>
              </div>
            </div>
            <ul className="tally" aria-label="At a glance">
              {FACTS.map((f) => (
                <li key={f.k}>
                  <b>{f.v}</b>
                  <span>{f.k}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
        {!reduce && (
          <motion.div className="hero__inside" style={{ clipPath: clip, visibility }} aria-hidden="true">
            <motion.p className="hero__inside-text" style={{ scale, transformOrigin: origin }}>
              <span>
                Not just a hackathon.
                <br />
                <em>An entire playground.</em>
              </span>
            </motion.p>
          </motion.div>
        )}
      </div>
    </section>
  );
}

export function Arrow() {
  return (
    <svg className="arrow" viewBox="0 0 16 16" aria-hidden="true">
      <path d="M9.3 3.7 13.1 7.5 1 7.5 1 8.5 13.1 8.5 9.3 12.3 10 13 15 8 10 3z" />
    </svg>
  );
}

/* A printer's registration mark. */
export function RegMark() {
  return (
    <svg className="reg" viewBox="0 0 20 20" aria-hidden="true">
      <circle cx="10" cy="10" r="5.5" />
      <path d="M10 0v20M0 10h20" />
    </svg>
  );
}
