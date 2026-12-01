import { useEffect, useState, type ReactNode } from "react";
import { LOOP, ZONES } from "../data";
import { Arrow, RegMark } from "../components/Hero";
import { SocialRow } from "../components/SocialIcon";
import { Strip } from "../components/Strip";

/* Five hero studies. All share the shipped hero's top: the yellow grid, the
   same two strips at the same size, and the edition line. Only the content
   between the strips and the edition line changes. Lab only. */

function useOpen(delay = 350) {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const t = window.setTimeout(() => setOpen(true), delay);
    return () => window.clearTimeout(t);
  }, [delay]);
  return open;
}

function Shell({ children }: { children: ReactNode }) {
  const open = useOpen();
  return (
    <div className="hx grid-field">
      <div className="strips">
        <Strip tone="paper" cap="V3.0" row={0} sealed={!open} />
        <Strip tone="ink" cap="24H" row={1} sealed={!open} />
      </div>
      <div className="hx__body">{children}</div>
      <p className="edition hx__edition" aria-hidden="true">
        <RegMark />
        <span>Edition 03</span>
        <span>Aegis</span>
        <span>DSCE Bengaluru</span>
        <span>2027</span>
        <RegMark />
      </p>
    </div>
  );
}

function Headline() {
  return (
    <p className="hero__h">
      24 hours to break things and <span>build them back safer.</span>
    </p>
  );
}

function Ctas({ center }: { center?: boolean }) {
  return (
    <div className={`hero__cta${center ? " hx-center" : ""}`}>
      <a className="btn btn--ink" href="#register">
        <span>Registrations open soon</span>
        <Arrow />
      </a>
      <a className="btn btn--line" href="#territories">
        Explore territories
      </a>
    </div>
  );
}

const LEAD = "A cybersecurity hackathon by Aegis, back for its third edition at Dayananda Sagar College of Engineering, Bengaluru.";

/* A. Facts panel: the shipped content. Headline, lead and actions on the
   left; six facts in a ruled panel on the right. */
const FACTS = [
  ["Duration", "24 hours, non-stop"],
  ["Where", "In person, DSCE Bengaluru"],
  ["Territories", "Six, in draft"],
  ["Teams", "Two to four"],
  ["Fee", "None"],
  ["Registration", "Opens soon"],
];
function FactsPanel() {
  return (
    <Shell>
      <div className="hx-split">
        <div className="hx-stack">
          <Headline />
          <p className="lead">{LEAD}</p>
          <Ctas />
        </div>
        <dl className="facts">
          {FACTS.map(([k, v]) => (
            <div key={k}>
              <dt>{k}</dt>
              <dd>{v}</dd>
            </div>
          ))}
        </dl>
      </div>
    </Shell>
  );
}

/* B. Centred statement: the headline alone in the middle, one line of facts
   under it, the actions under that. The calmest of the five. */
function Statement() {
  return (
    <Shell>
      <div className="hx-stack hx-center hx-statement">
        <Headline />
        <p className="hx-facts-line">
          <span>24 hours</span>
          <i />
          <span>In person at DSCE</span>
          <i />
          <span>Teams of 2–4</span>
          <i />
          <span>No fee</span>
        </p>
        <Ctas center />
      </div>
    </Shell>
  );
}

/* C. Status first, after HackMIT and LA Hacks: registration's state is the
   headline; the tagline and the follow icons sit under it. */
function StatusFirst() {
  return (
    <Shell>
      <div className="hx-split">
        <div className="hx-stack">
          <p className="hx-status">
            <i aria-hidden="true" /> Not open yet
          </p>
          <p className="hx-big">Registrations open soon.</p>
          <p className="lead">24 hours to break things and build them back safer. {LEAD}</p>
        </div>
        <div className="hx-stack hx-aside">
          <p className="hx-k">Hear it first</p>
          <p>Follow Aegis for the opening and the 2027 dates.</p>
          <SocialRow className="icons--ink" />
          <a className="btn btn--line" href="#territories">
            Explore territories
          </a>
        </div>
      </div>
    </Shell>
  );
}

/* D. Ruled index, after GitHub Universe: headline and actions, then a row of
   ruled cells across the full width, like the info boxes of a poster. */
const CELLS = [
  ["Format", "24 hours, in person"],
  ["Where", "DSCE, Bengaluru"],
  ["Teams", "Two to four"],
  ["Registration", "Opens soon"],
];
function RuledIndex() {
  return (
    <Shell>
      <div className="hx-stack hx-index">
        <div className="hx-split hx-split--end">
          <Headline />
          <Ctas />
        </div>
        <dl className="hx-cells">
          {CELLS.map(([k, v]) => (
            <div key={k}>
              <dt>{k}</dt>
              <dd>{v}</dd>
            </div>
          ))}
        </dl>
      </div>
    </Shell>
  );
}

/* E. The loop: the headline and actions on the left; on the right the four
   loop words cycle, previewing the section below, with the territories
   counted under them. */
function LoopPreview() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = window.setInterval(() => setI((v) => (v + 1) % LOOP.length), 1600);
    return () => window.clearInterval(t);
  }, []);
  return (
    <Shell>
      <div className="hx-split">
        <div className="hx-stack">
          <Headline />
          <p className="lead">{LEAD}</p>
          <Ctas />
        </div>
        <div className="hx-loop">
          <ol>
            {LOOP.map((l, k) => (
              <li key={l.word} className={k === i ? "is-on" : undefined}>
                {l.word}
              </li>
            ))}
          </ol>
          <p className="hx-k">{ZONES.length} security territories · 24 hours · one campus</p>
        </div>
      </div>
    </Shell>
  );
}

export const HEROES = [
  { id: "A", name: "Facts panel", from: "On the site now", C: FactsPanel, idea: "Headline, lead and actions on the left; six facts in a ruled panel on the right." },
  { id: "B", name: "Centred statement", from: "Calmest", C: Statement, idea: "Only the headline in the middle, one line of facts, then the two actions. Nothing else competes with the strips." },
  { id: "C", name: "Status first", from: "HackMIT, LA Hacks", C: StatusFirst, idea: "\"Registrations open soon.\" is the headline; the tagline sits under it, and the follow icons ask visitors to hear it first." },
  { id: "D", name: "Ruled index", from: "GitHub Universe", C: RuledIndex, idea: "Headline and actions in one row, then four ruled cells across the full width: format, where, teams, registration." },
  { id: "E", name: "The loop", from: "Previews the next section", C: LoopPreview, idea: "Headline and actions on the left; Build, Break, Experiment, Repeat cycle on the right, with the territories counted under them." },
] as const;
