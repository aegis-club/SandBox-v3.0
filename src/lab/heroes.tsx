import { useEffect, useRef, useState, type CSSProperties, type PointerEvent } from "react";
import { ORG, SPONSOR_MAIL, ZONES } from "../data";
import { Arrow } from "../components/Hero";
import { Mark } from "../components/Mark";
import { SocialRow } from "../components/SocialIcon";
import { StripShell } from "../components/Strip";
import { Wordmark } from "../components/Wordmark";

/* Six hero studies for SandBox v3.0, each from a pattern seen on a current
   event site, rebuilt in the poster world. Lab only. */

const pad2 = (n: number) => String(n).padStart(2, "0");

function useOpen(delay = 350) {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const t = window.setTimeout(() => setOpen(true), delay);
    return () => window.clearTimeout(t);
  }, [delay]);
  return open;
}

function Ctas({ tone = "ink" }: { tone?: "ink" | "yellow" }) {
  return (
    <div className="hl-cta">
      <a className={`btn ${tone === "ink" ? "btn--ink" : "btn--yellow"}`} href="#register">
        <span>Registrations open soon</span>
        <Arrow />
      </a>
      <a className={`btn btn--line${tone === "yellow" ? " btn--line-paper" : ""}`} href="#territories">
        Explore territories
      </a>
    </div>
  );
}

/* ---- 1. Poster grid ------------------------------------------------------
   From GitHub Universe: the wordmark runs edge to edge, and the facts sit in
   ruled cells under it, like the info boxes of a printed poster. */
export function PosterGrid() {
  const open = useOpen();
  return (
    <div className="hl h1 grid-field">
      <div className={`h1__mark fl-wm${open ? "" : " is-sealed"}`} style={{ "--fg": "var(--ink)", "--bg": "var(--y)" } as CSSProperties}>
        <Wordmark />
      </div>
      <div className="h1__grid">
        <div className="h1__cell h1__lead">
          <p className="hl-h">
            24 hours to break things and <span>build them back safer.</span>
          </p>
        </div>
        <div className="h1__cell">
          <p className="hl-k">When</p>
          <p className="hl-v">2027, dates soon</p>
        </div>
        <div className="h1__cell">
          <p className="hl-k">Where</p>
          <p className="hl-v">DSCE, Bengaluru</p>
        </div>
        <div className="h1__cell">
          <p className="hl-k">Format</p>
          <p className="hl-v">24 hours, in person</p>
        </div>
        <div className="h1__cell">
          <p className="hl-k">Territories</p>
          <p className="hl-v">
            <span className="fl-code">Z-01 – Z-08</span>
          </p>
        </div>
        <a className="h1__cell h1__go" href="#register">
          <span>Registrations open soon</span>
          <Arrow />
        </a>
        <a className="h1__cell h1__alt" href="#territories">
          <span>Explore territories</span>
          <Arrow />
        </a>
      </div>
    </div>
  );
}

/* ---- 2. Stay in the loop -------------------------------------------------
   From HackMIT and LA Hacks: the edition, a soft date, the status as the
   headline, and one way to stay in the loop. A quiet sponsor line closes it. */
export function Loop() {
  return (
    <div className="hl h2 grid-field">
      <i className="h2__scan" aria-hidden="true" />
      <div className="h2__in">
        <div className="h2__lockup">
          <Mark size={56} fg="var(--ink)" bg="var(--y)" />
          <span className="h2__wm" style={{ "--fg": "var(--ink)", "--bg": "var(--y)" } as CSSProperties}>
            <Wordmark />
          </span>
          <em className="fl-code">v3.0</em>
        </div>
        <p className="h2__when">2027 · Dayananda Sagar College of Engineering, Bengaluru</p>
        <p className="h2__title">Registrations open soon.</p>
        <p className="h2__lead">A 24-hour cybersecurity hackathon by Aegis. Builders, mentors and judges: follow along to hear the moment it opens.</p>
        <SocialRow className="icons--ink h2__icons" />
      </div>
      <p className="h2__sponsor">
        Interested in sponsoring? Write to <a href={SPONSOR_MAIL}>{ORG.email}</a>
      </p>
    </div>
  );
}

/* ---- 3. Build it. Break it. ----------------------------------------------
   From Junction: one huge statement, one line of facts, the actions. The
   second line is cracked along its middle, the halves offset. */
export function Statement() {
  return (
    <div className="hl h3">
      <div className="h3__in">
        <p className="h3__big" aria-label="Build it. Break it.">
          <span className="h3__line" aria-hidden="true">Build it.</span>
          <span className="h3__line h3__crack" aria-hidden="true" data-text="Break it.">
            <span className="h3__top">Break it.</span>
            <span className="h3__bottom">Break it.</span>
          </span>
        </p>
        <p className="h3__facts">
          <span className="fl-code">24H</span>
          <i />
          <span className="fl-code">Z-01 – Z-08</span>
          <i />
          <span>DSCE Bengaluru</span>
          <i />
          <span className="fl-code">2027</span>
        </p>
        <p className="h3__lead">SandBox v3.0 is a 24-hour cybersecurity hackathon by Aegis. Teams build a working system, then attack it before the judges do.</p>
        <Ctas tone="yellow" />
      </div>
    </div>
  );
}

/* ---- 4. Break the seal ---------------------------------------------------
   From TreeHacks' single object: the wordmark is sealed solid. Each letter
   breaks open when the pointer comes near, and seals again after. On touch,
   the letters open one by one. */
export function Seal() {
  const ref = useRef<HTMLDivElement>(null);
  const [opened, setOpened] = useState<Set<number>>(new Set());
  const timers = useRef<Map<number, number>>(new Map());

  const openLetter = (i: number, hold = 1400) => {
    setOpened((s) => new Set(s).add(i));
    window.clearTimeout(timers.current.get(i));
    timers.current.set(
      i,
      window.setTimeout(() => setOpened((s) => {
        const n = new Set(s);
        n.delete(i);
        return n;
      }), hold),
    );
  };

  const onMove = (e: PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    const gs = ref.current?.querySelectorAll(".wm__g");
    gs?.forEach((g, i) => {
      const r = g.getBoundingClientRect();
      const d = Math.abs(e.clientX - (r.left + r.width / 2));
      if (d < r.width * 0.9 && e.clientY > r.top - r.height && e.clientY < r.bottom + r.height) openLetter(i);
    });
  };

  /* No hover: open the letters in turn, then keep them open. */
  useEffect(() => {
    if (window.matchMedia("(hover: hover)").matches) return;
    const ts = Array.from({ length: 7 }, (_, i) => window.setTimeout(() => setOpened((s) => new Set(s).add(i)), 600 + i * 260));
    return () => ts.forEach(window.clearTimeout);
  }, []);

  return (
    <div className="hl h4" onPointerMove={onMove}>
      <p className="h4__hint">Something is sealed in here. Move to break it open.</p>
      <div ref={ref} className="h4__mark fl-wm" style={{ "--fg": "var(--ink)", "--bg": "var(--y)" } as CSSProperties}>
        <Wordmark />
        <style>{[...Array(7).keys()].map((i) => `.h4__mark .wm__g:nth-child(${i + 1}) .wm__carve{transform:scale(${opened.has(i) ? 1 : 0})}`).join("")}</style>
      </div>
      <div className="h4__foot">
        <p className="hl-h">
          24 hours to break things and <span>build them back safer.</span>
        </p>
        <div className="h4__side">
          <p className="h4__meta">
            <b>2027</b> · DSCE Bengaluru · 24 hours · 8 territories
          </p>
          <Ctas />
        </div>
      </div>
    </div>
  );
}

/* ---- 5. Eight zones ------------------------------------------------------
   From Cal Hacks' labelled scene: the hero is the menu. Eight sealed boxes,
   one per territory; one lights up at a time, and each opens on hover. */
export function Zones() {
  const [on, setOn] = useState(0);
  const [held, setHeld] = useState(false);
  useEffect(() => {
    if (held) return;
    const t = window.setInterval(() => setOn((v) => (v + 1) % ZONES.length), 1800);
    return () => window.clearInterval(t);
  }, [held]);
  return (
    <div className="hl h5 grid-field">
      <div className="h5__text">
        <div className="h5__lockup" style={{ "--fg": "var(--ink)", "--bg": "var(--y)" } as CSSProperties}>
          <Wordmark />
          <em className="fl-code">v3.0</em>
        </div>
        <p className="hl-h">
          Eight territories. <span>24 hours.</span> Pick where you break in.
        </p>
        <p className="h5__lead">A cybersecurity hackathon by Aegis at DSCE, Bengaluru, in 2027. Registrations open soon.</p>
        <Ctas />
      </div>
      <ul className="h5__zones" onPointerLeave={() => setHeld(false)}>
        {ZONES.map((z, i) => (
          <li key={z.name}>
            <a
              href="#territories"
              className={i === on ? "is-on" : undefined}
              onPointerEnter={() => {
                setHeld(true);
                setOn(i);
              }}
              onFocus={() => {
                setHeld(true);
                setOn(i);
              }}
            >
              <span className="fl-code">Z-{pad2(i + 1)}</span>
              <b>{z.short}</b>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ---- 6. Current ----------------------------------------------------------
   The shipped hero, for comparison: one strip, the headline, the facts. */
export function Current() {
  const open = useOpen();
  const facts = [
    ["Duration", "24 hours, non-stop"],
    ["Where", "In person, DSCE Bengaluru"],
    ["Territories", "Eight security zones"],
    ["Teams", "Two to four"],
    ["Fee", "None"],
    ["Registration", "Opens soon"],
  ];
  return (
    <div className="hl h6 grid-field">
      <div className="h6__strip">
        <StripShell tone="ink" cap="V3.0" sealed={!open} decorative>
          <Wordmark />
        </StripShell>
      </div>
      <div className="h6__copy">
        <div className="h6__main">
          <p className="hl-h">
            24 hours to break things and <span>build them back safer.</span>
          </p>
          <Ctas />
        </div>
        <dl className="facts">
          {facts.map(([k, v]) => (
            <div key={k}>
              <dt>{k}</dt>
              <dd>{v}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
}

export const HEROES = [
  { id: "1", name: "Poster grid", from: "GitHub Universe", C: PosterGrid, idea: "The wordmark runs edge to edge and carves open. Under it, the facts sit in ruled cells like the info boxes of a printed poster; the action is one of the cells." },
  { id: "2", name: "Stay in the loop", from: "HackMIT, LA Hacks", C: Loop, idea: "Calm and centred. The edition and a soft date, then the status itself as the headline, one way to follow, and a quiet sponsor line, exactly the opening-soon moment." },
  { id: "3", name: "Build it. Break it.", from: "Junction", C: Statement, idea: "One giant statement on ink. The second line is cracked along its middle, the halves offset, so the page says break before you read it. One line of facts, then the actions." },
  { id: "4", name: "Break the seal", from: "TreeHacks", C: Seal, idea: "One object: the wordmark, sealed solid. Letters break open wherever the cursor goes and seal again behind it. On a phone they open one by one on load." },
  { id: "5", name: "Eight zones", from: "Cal Hacks", C: Zones, idea: "The hero is the menu. Eight boxes, one per territory, light up in turn; hover one to open it. The visitor sees what they will do before they scroll." },
  { id: "6", name: "Current", from: "Shipped now", C: Current, idea: "The current hero for comparison: one wordmark strip, the headline, the actions and the facts panel." },
] as const;
