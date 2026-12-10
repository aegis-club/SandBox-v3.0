import { StrictMode, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import "@fontsource-variable/archivo/wdth.css";
import "@fontsource-variable/martian-mono/wght.css";
import "../styles.css";
import { Wordmark } from "../components/Wordmark";
import { MARKS, MarkSvg, type Mark } from "./marks";
import { FILE_SIZE, fileName, pngFile, save, svgFile } from "./download";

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

/* One mark on one ground, with downloads of the 120 px mark drawn here. */
function Ground({ mark, ground }: { mark: Mark; ground: (typeof GROUNDS)[number] }) {
  const art = useRef<HTMLDivElement>(null);
  const [png, setPng] = useState<"idle" | "busy" | "failed">("idle");
  const what = `${mark.name} ${ground.name.toLowerCase()}`;
  const file = () => svgFile(art.current!.querySelector("svg")!);

  const downloadSvg = () => save(new Blob([file()], { type: "image/svg+xml" }), fileName(mark.id, ground.name, "svg"));
  const downloadPng = async () => {
    setPng("busy");
    try {
      save(await pngFile(file()), fileName(mark.id, ground.name, "png"));
      setPng("idle");
    } catch {
      setPng("failed");
    }
  };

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
      <div className="lab-dl">
        <button type="button" onClick={downloadSvg} aria-label={`Download ${what} as SVG`}>
          <DownloadIcon />
          SVG
        </button>
        <button
          type="button"
          onClick={downloadPng}
          disabled={png === "busy"}
          aria-busy={png === "busy"}
          aria-label={png === "failed" ? `PNG download failed. Retry: download ${what} as a ${FILE_SIZE} px PNG` : `Download ${what} as a ${FILE_SIZE} px PNG`}
        >
          <DownloadIcon />
          {png === "failed" ? "Retry PNG" : "PNG"}
        </button>
      </div>
    </div>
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
        <p>Download any mark on any ground as an SVG, or as a {FILE_SIZE} px PNG.</p>
      </header>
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
