import { useLayoutEffect, useRef, useState } from "react";
import { GAP, GLYPHS, WORDMARK_W } from "../components/Wordmark";
import type { Mark } from "./marks";

/* Event art for the listing: a 16:9 splash for each logo candidate, and one
   square background. Both are plain SVG with fixed colours, so a download
   needs no page CSS. Each sits on the site's white grid of square cells. */

export const SPLASH_W = 1920;
export const SPLASH_H = 1080;
/* The listing takes any of these splash sizes. */
export const SPLASH_SIZES: [number, number][] = [
  [2560, 1440],
  [1920, 1080],
  [1280, 720],
];
export const BACKGROUND_SIZE = 300;

const Y = "#ffd400";
const INK = "#14120b";
const WHITE = "#ffffff";
const FONT = "'Archivo Variable', 'Helvetica Neue', Arial, sans-serif";

/* The splash uses the site's 12-cell grid: 144 px cells between 96 px gutters. */
const PAD = 96;
const CELL = 144;
const TOP = 36;

type Grid = { w: number; h: number; pad: number; top: number; cell: number; line: number };

/* The yellow field with its white grid. */
function Field({ w, h, pad, top, cell, line }: Grid) {
  const cols = Array.from({ length: Math.round((w - 2 * pad) / cell) + 1 }, (_, i) => pad + i * cell);
  const rows = Array.from({ length: Math.floor((h - top) / cell) + 1 }, (_, i) => top + i * cell);
  return (
    <>
      <rect width={w} height={h} fill={Y} />
      <g fill={WHITE} fillOpacity={0.42}>
        {cols.map((x) => (
          <rect key={`c${x}`} x={x - line / 2} width={line} height={h} />
        ))}
        {rows.map((y) => (
          <rect key={`r${y}`} y={y - line / 2} width={w} height={line} />
        ))}
      </g>
    </>
  );
}

/* One SANDBOX wordmark, h px tall, with its carves cut in the background colour. */
function Word({ x, h, fg, bg }: { x: number; h: number; fg: string; bg: string }) {
  let gx = 0;
  return (
    <g transform={`translate(${x} 0) scale(${h / 100})`}>
      {GLYPHS.map((g) => {
        const at = gx;
        gx += g.w + GAP;
        return (
          <g key={g.ch} transform={`translate(${at} 0)`}>
            <rect width={g.w} height={100} fill={fg} />
            <g transform={g.ch === "O" ? "rotate(32 45 50)" : undefined}>
              {g.carves.map((c, j) => (
                <path key={j} d={c.d} fill={bg} />
              ))}
            </g>
          </g>
        );
      })}
    </g>
  );
}

const TONES = {
  paper: { bg: WHITE, fg: INK },
  ink: { bg: INK, fg: WHITE },
} as const;

type StripProps = { x0: number; x1: number; y: number; h: number; tone: keyof typeof TONES; cap: string; shift: number };

/* A strip: fringe, end cap, wordmark run, end cap, fringe. The nested svg
   clips the run to its track. Fringe lines stay whole pixels at small sizes. */
function Strip({ x0, x1, y, h, tone, cap, shift }: StripProps) {
  const { bg, fg } = TONES[tone];
  const fringe = Math.round(h * 0.2);
  const capW = h * 0.4;
  const gap = Math.max(2, Math.round(h * 0.058));
  const line = Math.max(1, Math.round(h * 0.025));
  const period = Math.max(3, Math.round(h * 0.058));
  const trackX = x0 + fringe + capW + gap;
  const trackW = x1 - x0 - 2 * (fringe + capW + gap);
  const step = (h * WORDMARK_W) / 100 + h * 0.06;
  const words = Math.ceil((trackW - shift) / step) + 1;
  const lines = Array.from({ length: Math.floor(h / period) }, (_, i) => i * period + Math.floor((period - line) / 2));
  const label = (cx: number, turn: number) => (
    <text
      transform={`translate(${cx} ${y + h / 2}) rotate(${turn})`}
      textAnchor="middle"
      dominantBaseline="central"
      fill={bg}
      fontFamily={FONT}
      fontWeight={800}
      fontSize={h * 0.2}
      letterSpacing={h * 0.02}
      style={{ fontStretch: "125%" }}
    >
      {cap}
    </text>
  );
  return (
    <g>
      {[x0, x1 - fringe].map((fx) => (
        <g key={fx} fill={fg}>
          {lines.map((ly) => (
            <rect key={ly} x={fx} y={y + ly} width={fringe} height={line} />
          ))}
        </g>
      ))}
      <rect x={x0 + fringe} y={y} width={capW} height={h} fill={fg} />
      {label(x0 + fringe + capW / 2, 90)}
      <svg x={trackX} y={y} width={trackW} height={h} viewBox={`0 0 ${trackW} ${h}`}>
        <rect width={trackW} height={h} fill={bg} />
        {Array.from({ length: words }, (_, i) => (
          <Word key={i} x={shift + i * step} h={h} fg={fg} bg={bg} />
        ))}
      </svg>
      <rect x={x1 - fringe - capW} y={y} width={capW} height={h} fill={fg} />
      {label(x1 - fringe - capW / 2, -90)}
    </g>
  );
}

function RegMark({ x, y, size }: { x: number; y: number; size: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${size / 20})`} fill="none" stroke={INK} strokeWidth={1.4}>
      <circle cx={10} cy={10} r={5.5} />
      <path d="M10 0v20M0 10h20" />
    </g>
  );
}

/* The hero imprint: a rule, then the edition, the club, the venue and the year. */
function Imprint({ y }: { y: number }) {
  const size = 22;
  const base = y + 52;
  return (
    <g>
      <rect x={PAD} y={y} width={SPLASH_W - 2 * PAD} height={3} fill={INK} />
      <RegMark x={PAD} y={base - 19} size={26} />
      <g fontFamily={FONT} fontWeight={800} fill={INK} style={{ fontStretch: "125%" }} fontSize={size} letterSpacing={size * 0.1}>
        <text x={PAD + 48} y={base}>
          EDITION 03<tspan dx={40}>AEGIS</tspan>
          <tspan dx={40}>DSCE BENGALURU</tspan>
        </text>
        <text x={SPLASH_W - PAD - 48} y={base} textAnchor="end">
          2027
        </text>
      </g>
      <RegMark x={SPLASH_W - PAD - 26} y={base - 19} size={26} />
    </g>
  );
}

/* Headline lines. A marked line sits on an ink band, like the hero's last
   phrase. The band is measured once the font has loaded. */
function Headline({ x, y, size, lines }: { x: number; y: number; size: number; lines: { text: string; band?: boolean }[] }) {
  const refs = useRef<(SVGTextElement | null)[]>([]);
  const [widths, setWidths] = useState<number[]>([]);
  useLayoutEffect(() => {
    let live = true;
    const measure = () => {
      if (!live) return;
      setWidths(refs.current.map((t) => (t && typeof t.getComputedTextLength === "function" ? t.getComputedTextLength() : 0)));
    };
    measure();
    void document.fonts?.ready.then(measure);
    return () => {
      live = false;
    };
  }, []);
  const lead = size * 1.08;
  const padX = size * 0.18;
  return (
    <g>
      {lines.map((l, i) => {
        const base = y + size * 0.86 + i * lead;
        return (
          <g key={l.text}>
            {l.band && widths[i] ? <rect x={x - padX} y={base - size * 0.9} width={widths[i] + 2 * padX} height={size} fill={INK} /> : null}
            <text
              ref={(t) => {
                refs.current[i] = t;
              }}
              x={x}
              y={base}
              fill={l.band ? Y : INK}
              fontFamily={FONT}
              fontWeight={900}
              fontSize={size}
              letterSpacing={size * -0.025}
              style={{ fontStretch: "118%" }}
            >
              {l.text}
            </text>
          </g>
        );
      })}
    </g>
  );
}

/* The splash: hero strips across the top, the mark filling a 3 by 3 block of
   grid cells, the headline ending on the mark's baseline, and the imprint. */
export function EventSplash({ mark, title }: { mark: Mark; title: string }) {
  const size = 3 * CELL;
  const markY = TOP + 3 * CELL;
  const head = 88;
  const x0 = PAD;
  const x1 = SPLASH_W - PAD;
  return (
    <svg viewBox={`0 0 ${SPLASH_W} ${SPLASH_H}`} width={SPLASH_W} height={SPLASH_H} role="img" aria-label={title}>
      <Field w={SPLASH_W} h={SPLASH_H} pad={PAD} top={TOP} cell={CELL} line={2} />
      <Strip x0={x0} x1={x1} y={48} h={120} tone="paper" cap="V3.0" shift={-180} />
      <Strip x0={x0} x1={x1} y={184} h={120} tone="ink" cap="24H" shift={-560} />
      <Strip x0={x0} x1={x1} y={320} h={120} tone="paper" cap="2027" shift={-330} />
      <svg x={PAD} y={markY} width={size} height={size} viewBox="0 0 100 100">
        {mark.draw(INK, Y)}
      </svg>
      <Headline
        x={PAD + 4 * CELL}
        y={markY + size - 3.12 * head}
        size={head}
        lines={[{ text: "24 HOURS TO BREAK" }, { text: "THINGS AND BUILD" }, { text: "THEM BACK SAFER.", band: true }]}
      />
      <Imprint y={SPLASH_H - 112} />
    </svg>
  );
}

/* The square background. It carries no mark, so the listing can set any
   logo on it: a strip holds the top edge and another the bottom, and the
   centre stays clear. Drawn at its real size, 300 px. */
export function EventBackground({ title }: { title: string }) {
  const s = BACKGROUND_SIZE;
  const pad = 15;
  const h = 44;
  return (
    <svg viewBox={`0 0 ${s} ${s}`} width={s} height={s} role="img" aria-label={title}>
      <Field w={s} h={s} pad={pad} top={pad} cell={45} line={1} />
      <Strip x0={pad} x1={s - pad} y={pad} h={h} tone="paper" cap="V3.0" shift={-70} />
      <Strip x0={pad} x1={s - pad} y={s - pad - h} h={h} tone="ink" cap="24H" shift={-160} />
    </svg>
  );
}
