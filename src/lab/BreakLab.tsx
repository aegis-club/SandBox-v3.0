import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "@fontsource-variable/archivo/wdth.css";
import "@fontsource-variable/martian-mono/wght.css";
import "../styles.css";
import "./breaks.css";
import { BREAKS } from "./breaks";

function Lab() {
  return (
    <>
      <header className="bl-head">
        <h1>SandBox break lab</h1>
        <p>
          Six ways for BREAK to break in the loop section. Each one replays on its own every few seconds; put the pointer
          on it (or tap it) to hold it broken. Pick one by number.
        </p>
      </header>
      <main className="bl-grid">
        {BREAKS.map(({ id, name, note, idea, C }) => (
          <section key={id} className="bl-cell" aria-labelledby={`bk-${id}`}>
            <h2 id={`bk-${id}`}>
              <b>{id}</b> {name} <small>{note}</small>
            </h2>
            <p>{idea}</p>
            <C />
          </section>
        ))}
      </main>
    </>
  );
}

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Lab />
  </StrictMode>,
);
