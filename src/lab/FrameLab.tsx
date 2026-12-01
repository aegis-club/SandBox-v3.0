import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "@fontsource-variable/archivo/wdth.css";
import "@fontsource-variable/martian-mono/wght.css";
import "../styles.css";
import { Film, FRAME_STYLES, type FrameStyle } from "../components/Archive";
import { EDITIONS } from "../data";

/* Five frame treatments for the archive photos, on the real strip. Lab only. */
const NOTES: Record<FrameStyle, [string, string]> = {
  print: ["Print", "A thin paper border, like a photo print. Quietest of the five."],
  polaroid: ["Polaroid", "Paper all round with a deep bottom edge, each frame tilted a little. Straightens on hover."],
  slide: ["Slide mount", "A 35 mm slide mount with rounded corners and a small SANDBOX stamp."],
  tape: ["Taped", "No border; two strips of yellow tape hold each photo to the film."],
  viewfinder: ["Viewfinder", "Yellow camera corner marks, no border. A crosshair shows on hover."],
};

const frames = [...EDITIONS[0].frames.slice(0, 5), ...EDITIONS[1].frames.slice(0, 5)];

function Lab() {
  return (
    <main className="band band--yellow" style={{ paddingBlock: "2rem 4rem" }}>
      <div className="wrap">
        <h1 style={{ fontWeight: 900, fontStretch: "125%", textTransform: "uppercase", fontSize: "1.75rem" }}>SandBox frame lab</h1>
        <p style={{ maxWidth: "40em", marginTop: "0.5rem" }}>
          Five frames for the archive photos. Every frame is the same size. Hover a strip to stop it and lift a photo. Pick one by number.
        </p>
      </div>
      {FRAME_STYLES.map((look, i) => (
        <section key={look} style={{ marginTop: "2.5rem" }} aria-labelledby={`fl-${look}`}>
          <div className="wrap" style={{ marginBottom: "0.9rem" }}>
            <h2 id={`fl-${look}`} style={{ fontWeight: 900, fontStretch: "112%", fontSize: "1.15rem" }}>
              {i + 1}. {NOTES[look][0]}
            </h2>
            <p style={{ fontSize: "0.9375rem" }}>{NOTES[look][1]}</p>
          </div>
          <Film frames={frames} label={`${NOTES[look][0]} frame`} dir={i % 2 ? -1 : 1} look={look} />
        </section>
      ))}
    </main>
  );
}

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Lab />
  </StrictMode>,
);
