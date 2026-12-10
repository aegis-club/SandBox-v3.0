import { StrictMode, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import "@fontsource-variable/archivo/wdth.css";
import "@fontsource-variable/martian-mono/wght.css";
import "../styles.css";
import { Wordmark } from "../components/Wordmark";
import { MARKS, MarkSvg, type Mark } from "./marks";
import archivoLatin from "../../node_modules/@fontsource-variable/archivo/files/archivo-latin-wdth-normal.woff2?url";
import { FILE_SIZE, fileName, pngFile, save, svgFile, withFonts, type FontFile } from "./download";
import { BACKGROUND_SIZE, EventBackground, EventSplash, SPLASH_H, SPLASH_SIZES, SPLASH_W } from "./eventArt";

const Y = "#ffd400";
const INK = "#14120b";
const PAPER = "#fffef8";

const GROUNDS = [
  { name: "On yellow", bg: Y, fg: INK },
  { name: "On ink", bg: INK, fg: Y },
  { name: "On paper", bg: PAPER, fg: INK },
];

function Lockup({ id, ground }: { id: string; ground: (typeof GROUNDS)[number] }) {
  const mark = MARKS.find((m) => m.id === id)!;
  return (
    <div className="lab-lockup" style={{ background: ground.bg, color: ground.fg, ["--fg" as string]: ground.fg, ["--bg" as string]: ground.bg }}>
      <MarkSvg mark={mark} fg={ground.fg} bg={ground.bg} size={26} />
      <span className="lab-lockup__wm">
        <Wordmark />
      </span>
      <span className="lab-lockup__v">v3.0</span>
    </div>
  );
}

function DownloadIcon() {
  return (
    <svg className="lab-dl__icon" viewBox="0 0 16 16" aria-hidden="true">
      <path d="M7.5 1h1v9.1l3.8-3.8.7.7L8 12 3 7l.7-.7 3.8 3.8zM2 14h12v1H2z" />
    </svg>
  );
}

type Size = [number, number];

/* An SVG button and one PNG button per size. `svg` returns the file's text,
   sized for the file it goes into. */
function Downloads({ what, name, svg, base, pngs }: { what: string; name: (ext: "svg" | "png", size: Size) => string; svg: (size: Size) => Promise<string>; base: Size; pngs: Size[] }) {
  const [busy, setBusy] = useState<string | null>(null);
  const [failed, setFailed] = useState<string | null>(null);
  const one = pngs.length === 1;
  const buttons = [
    { key: "svg", ext: "svg" as const, size: base, text: "SVG", action: `download ${what} as SVG` },
    ...pngs.map(([w, h]) => ({
      key: `png-${w}`,
      ext: "png" as const,
      size: [w, h] as Size,
      text: one ? "PNG" : `PNG ${w}`,
      action: one ? `download ${what} as a ${w === h ? `${w} px` : `${w} × ${h} px`} PNG` : `download ${what} as PNG ${w} × ${h} px`,
    })),
  ];

  const run = async (b: (typeof buttons)[number]) => {
    setBusy(b.key);
    setFailed(null);
    try {
      const text = await svg(b.size);
      save(b.ext === "svg" ? new Blob([text], { type: "image/svg+xml" }) : await pngFile(text, ...b.size), name(b.ext, b.size));
    } catch {
      setFailed(b.key);
    } finally {
      setBusy(null);
    }
  };

  return (
    <div className="lab-dl">
      {buttons.map((b) => (
        <button
          key={b.key}
          type="button"
          onClick={() => void run(b)}
          disabled={busy !== null}
          aria-busy={busy === b.key}
          aria-label={failed === b.key ? `${b.text} download failed. Retry: ${b.action}` : `D${b.action.slice(1)}`}
        >
          <DownloadIcon />
          {failed === b.key ? `Retry ${b.text}` : b.text}
        </button>
      ))}
    </div>
  );
}

/* One mark on one ground, with downloads of the 120 px mark drawn here. */
function Ground({ mark, ground }: { mark: Mark; ground: (typeof GROUNDS)[number] }) {
  const art = useRef<HTMLDivElement>(null);
  return (
    <div className="lab-ground" style={{ background: ground.bg, color: ground.fg, ["--fg" as string]: ground.fg, ["--bg" as string]: ground.bg }}>
      <div className="lab-ground__art" ref={art}>
        <MarkSvg mark={mark} fg={ground.fg} bg={ground.bg} size={120} title={`${mark.name}, ${ground.name.toLowerCase()}`} />
        <div className="lab-sizes">
          <MarkSvg mark={mark} fg={ground.fg} bg={ground.bg} size={48} />
          <MarkSvg mark={mark} fg={ground.fg} bg={ground.bg} size={24} />
          <MarkSvg mark={mark} fg={ground.fg} bg={ground.bg} size={16} />
        </div>
      </div>
      <span className="lab-ground__name">{ground.name}</span>
      <Downloads
        what={`${mark.name} ${ground.name.toLowerCase()}`}
        name={(ext) => fileName(mark.id, ground.name, ext)}
        svg={async ([w, h]) => svgFile(art.current!.querySelector("svg")!, w, h)}
        base={[FILE_SIZE, FILE_SIZE]}
        pngs={[[FILE_SIZE, FILE_SIZE]]}
      />
    </div>
  );
}

/* The event art draws its text in Archivo, so downloads carry the font. */
const FONTS: FontFile[] = [{ family: "Archivo Variable", url: archivoLatin, weight: "100 900", stretch: "62% 125%" }];

/* The splash for one mark, with every size the listing accepts. */
function Splash({ mark }: { mark: Mark }) {
  const art = useRef<HTMLDivElement>(null);
  return (
    <figure className="lab-event">
      <div className="lab-event__art" ref={art}>
        <EventSplash mark={mark} title={`${mark.name}, event splash`} />
      </div>
      <figcaption className="lab-event__cap">
        <span>
          <strong>Event splash</strong>
          16:9, for the event listing.
        </span>
        <Downloads
          what={`${mark.name} event splash`}
          name={(ext, [w, h]) => (ext === "svg" ? fileName(mark.id, "event splash", ext) : fileName(mark.id, `event splash ${w}x${h}`, ext))}
          svg={([w, h]) => withFonts(svgFile(art.current!.querySelector("svg")!, w, h), FONTS)}
          base={[SPLASH_W, SPLASH_H]}
          pngs={SPLASH_SIZES}
        />
      </figcaption>
    </figure>
  );
}

/* The square background is the same for every mark, so the lab shows it once. */
function Background() {
  const art = useRef<HTMLDivElement>(null);
  const size: [number, number] = [BACKGROUND_SIZE, BACKGROUND_SIZE];
  return (
    <section className="lab-group" aria-labelledby="event-background">
      <h2 className="lab-group__title" id="event-background">
        Event background
      </h2>
      <p className="lab-group__text">
        Square, {BACKGROUND_SIZE} × {BACKGROUND_SIZE}, for the event listing. It carries no mark, so it suits every candidate, and the centre stays clear for a logo.
      </p>
      <figure className="lab-bg">
        <div className="lab-event__art lab-bg__art" ref={art}>
          <EventBackground title="Event background" />
        </div>
        <Downloads
          what="the event background"
          name={(ext) => `sandbox-event-background.${ext}`}
          svg={([w, h]) => withFonts(svgFile(art.current!.querySelector("svg")!, w, h), FONTS)}
          base={size}
          pngs={[size]}
        />
      </figure>
    </section>
  );
}

const GROUPS = [
  { id: "letters", title: "Letter marks", text: "Letters carved from boxes, in the wordmark's grammar." },
  { id: "symbols", title: "Symbols", text: "Pictures, not letters. Each uses the same parts: square boxes, carves, ink on yellow." },
] as const;

function Lab() {
  return (
    <main className="lab">
      <header className="lab-head">
        <h1>SandBox logo lab</h1>
        <p>Each row shows a mark at favicon, header and poster sizes, on the three grounds, and as a header lockup with the carved wordmark.</p>
        <p>
          Download any mark on any ground as an SVG, or as a {FILE_SIZE} px PNG. Each mark also has a 16:9 event splash, and every mark shares one square event
          background.
        </p>
      </header>
      <Background />
      {GROUPS.map((g) => (
        <div key={g.id} className="lab-group">
          <h2 className="lab-group__title">{g.title}</h2>
          <p className="lab-group__text">{g.text}</p>
          {MARKS.filter((m) => m.group === g.id).map((m) => (
        <section key={m.id} className="lab-row" aria-labelledby={`m-${m.id}`}>
          <div className="lab-row__text">
            <h3 id={`m-${m.id}`}>{m.name}</h3>
            <p>{m.idea}</p>
          </div>
          <div className="lab-grounds">
            {GROUNDS.map((g) => (
              <Ground key={g.name} mark={m} ground={g} />
            ))}
          </div>
          <div className="lab-tab" aria-hidden="true">
            <MarkSvg mark={m} fg={INK} bg={Y} size={16} />
            <span>SandBox v3.0, a 24-hour…</span>
          </div>
          <Lockup id={m.id} ground={GROUNDS[0]} />
          <Lockup id={m.id} ground={GROUNDS[1]} />
          <Splash mark={m} />
        </section>
          ))}
        </div>
      ))}
    </main>
  );
}

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Lab />
  </StrictMode>,
);
