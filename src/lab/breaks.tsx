import { useEffect, useState, type CSSProperties, type ReactNode } from "react";

/* Six ways for the word BREAK to break. Lab only. Each study plays when the
   pointer is on it (or on tap), and replays on a timer so it can be watched. */

const W = "Break";

function useAuto(on: boolean) {
  const [tick, setTick] = useState(false);
  useEffect(() => {
    if (on) return;
    const t = window.setInterval(() => setTick((v) => !v), 2400);
    return () => window.clearInterval(t);
  }, [on]);
  return tick;
}

function Stage({ children, id }: { children: (broken: boolean) => ReactNode; id: string }) {
  const [hover, setHover] = useState(false);
  const auto = useAuto(hover);
  const broken = hover || auto;
  return (
    <button
      type="button"
      className={`bk bk--${id}${broken ? " is-broken" : ""}`}
      onPointerEnter={() => setHover(true)}
      onPointerLeave={() => setHover(false)}
      onFocus={() => setHover(true)}
      onBlur={() => setHover(false)}
      aria-label="Break"
    >
      {children(broken)}
    </button>
  );
}

/* 1. Shards: the shipped one. Six pieces along jagged cracks. */
const SHARDS = [
  { clip: "polygon(-10% -30%, 38% -30%, 30% 46%, -10% 58%)", o: "16% 14%", dx: -0.05, dy: -0.06, r: -3 },
  { clip: "polygon(38% -30%, 71% -30%, 61% 38%, 30% 46%)", o: "50% 8%", dx: 0, dy: -0.09, r: 2 },
  { clip: "polygon(71% -30%, 110% -30%, 110% 54%, 61% 38%)", o: "86% 12%", dx: 0.06, dy: -0.05, r: 3 },
  { clip: "polygon(-10% 58%, 30% 46%, 44% 130%, -10% 130%)", o: "16% 86%", dx: -0.06, dy: 0.06, r: 2.5 },
  { clip: "polygon(30% 46%, 61% 38%, 75% 130%, 44% 130%)", o: "53% 84%", dx: 0.01, dy: 0.08, r: -2 },
  { clip: "polygon(61% 38%, 110% 54%, 110% 130%, 75% 130%)", o: "86% 84%", dx: 0.07, dy: 0.05, r: -3 },
];
function Shards() {
  return (
    <Stage id="shards">
      {() => (
        <span className="bk-word bk-layer">
          <span className="bk-ghost">{W}</span>
          {SHARDS.map((s, k) => (
            <span key={k} className="bk-piece" aria-hidden="true" style={{ clipPath: s.clip, transformOrigin: s.o, "--dx": `${s.dx}em`, "--dy": `${s.dy}em`, "--r": `${s.r}deg` } as CSSProperties}>
              {W}
            </span>
          ))}
        </span>
      )}
    </Stage>
  );
}

/* 2. Glitch: five horizontal slices jolt sideways in hard steps, like a
   corrupted signal, and settle a little out of line. */
const SLICES = [
  { t: 0, b: 78, x: -0.08 },
  { t: 22, b: 60, x: 0.12 },
  { t: 40, b: 42, x: -0.04 },
  { t: 58, b: 22, x: 0.09 },
  { t: 78, b: 0, x: -0.11 },
];
function Glitch() {
  return (
    <Stage id="glitch">
      {() => (
        <span className="bk-word bk-layer">
          <span className="bk-ghost">{W}</span>
          {SLICES.map((s, k) => (
            <span key={k} className="bk-piece" aria-hidden="true" style={{ clipPath: `inset(${s.t}% -20% ${s.b}% -20%)`, "--x": `${s.x}em`, "--i": k } as CSSProperties}>
              {W}
            </span>
          ))}
        </span>
      )}
    </Stage>
  );
}

/* 3. Topple: the letters lose their footing one after another, tip over and
   drop, then stand back up. */
const TOPPLE = [
  { r: -14, y: 0.18 },
  { r: 9, y: 0.32 },
  { r: -6, y: 0.12 },
  { r: 18, y: 0.4 },
  { r: -22, y: 0.26 },
];
function Topple() {
  return (
    <Stage id="topple">
      {() => (
        <span className="bk-word">
          {W.split("").map((c, k) => (
            <span key={k} className="bk-letter" style={{ "--r": `${TOPPLE[k].r}deg`, "--y": `${TOPPLE[k].y}em`, "--i": k } as CSSProperties}>
              {c}
            </span>
          ))}
        </span>
      )}
    </Stage>
  );
}

/* 4. Fault line: a jagged crack draws across the word, then the top half
   slips left and the bottom half slips right along it. */
const FAULT = "M0,52 L14,46 L22,58 L35,44 L47,55 L58,41 L70,57 L82,45 L91,53 L100,48";
function Fault() {
  return (
    <Stage id="fault">
      {() => (
        <span className="bk-word bk-layer">
          <span className="bk-ghost">{W}</span>
          <span className="bk-piece bk-top" aria-hidden="true">{W}</span>
          <span className="bk-piece bk-bottom" aria-hidden="true">{W}</span>
          <svg className="bk-crack" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
            <path d={FAULT} pathLength={1} />
          </svg>
        </span>
      )}
    </Stage>
  );
}

/* 5. Block burst: the word comes apart into the square blocks the SANDBOX
   wordmark is carved from, which fly out and fall back into place. */
const COLS = 8;
const ROWS = 3;
function Blocks() {
  const cells = Array.from({ length: COLS * ROWS }, (_, k) => {
    const c = k % COLS;
    const r = Math.floor(k / COLS);
    const cx = (c + 0.5) / COLS - 0.5;
    const cy = (r + 0.5) / ROWS - 0.5;
    const seed = Math.sin(k * 12.9898) * 43758.5453;
    const j = seed - Math.floor(seed);
    return { c, r, dx: cx * (0.5 + j * 0.6), dy: cy * (0.6 + j * 0.8) - 0.05, rot: (j - 0.5) * 24, d: j * 0.12 };
  });
  return (
    <Stage id="blocks">
      {() => (
        <span className="bk-word bk-layer">
          <span className="bk-ghost">{W}</span>
          {cells.map((b, k) => (
            <span
              key={k}
              className="bk-piece"
              aria-hidden="true"
              style={{
                clipPath: `inset(${(b.r / ROWS) * 100 - 0.5}% ${100 - ((b.c + 1) / COLS) * 100 - 0.5}% ${100 - ((b.r + 1) / ROWS) * 100 - 0.5}% ${(b.c / COLS) * 100 - 0.5}%)`,
                "--dx": `${b.dx * 0.8}em`,
                "--dy": `${b.dy * 0.7}em`,
                "--r": `${b.rot}deg`,
                "--d": `${b.d}s`,
              } as CSSProperties}
            >
              {W}
            </span>
          ))}
        </span>
      )}
    </Stage>
  );
}

/* 6. Snap: the word bends at its middle like a stick and snaps; the two
   halves hinge apart from the break point. */
function Snap() {
  return (
    <Stage id="snap">
      {() => (
        <span className="bk-word bk-layer">
          <span className="bk-ghost">{W}</span>
          <span className="bk-piece bk-left" aria-hidden="true">{W}</span>
          <span className="bk-piece bk-right" aria-hidden="true">{W}</span>
        </span>
      )}
    </Stage>
  );
}

export const BREAKS = [
  { id: "1", name: "Shards", note: "On the site now", C: Shards, idea: "The word cracks along jagged lines into six shards that jump apart and tilt, with a short impact shake, then snap back." },
  { id: "2", name: "Glitch", note: "Signal", C: Glitch, idea: "Five horizontal slices jolt sideways in hard steps, like a corrupted signal, and settle a little out of line. The most security-flavoured." },
  { id: "3", name: "Topple", note: "Physical", C: Topple, idea: "The letters lose their footing one after another, tip over and drop, then stand back up. Playful but still crisp." },
  { id: "4", name: "Fault line", note: "Geological", C: Fault, idea: "A jagged crack draws itself across the word, then the top half slips left and the bottom half slips right along it." },
  { id: "5", name: "Block burst", note: "From the wordmark", C: Blocks, idea: "The word comes apart into square blocks, the same boxes the SANDBOX wordmark is carved from, which fly out and fall back into place." },
  { id: "6", name: "Snap", note: "Mechanical", C: Snap, idea: "The word bends at its middle like a stick and snaps; the two halves hinge apart from the break point." },
] as const;
