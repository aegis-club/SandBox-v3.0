import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "@fontsource-variable/archivo/wdth.css";
import "@fontsource-variable/martian-mono/wght.css";
import "../styles.css";
import "./heroes.css";
import { HEROES } from "./heroes";

function Lab() {
  return (
    <>
      <header className="hl-lab-head">
        <h1>SandBox hero lab</h1>
        <p>
          Five hero studies. All keep the same yellow grid, the same two strips and the same edition line as the
          site; only the content under the strips changes. Pick a letter, or name the parts to combine.
        </p>
        <nav aria-label="Studies" className="hl-lab-jump">
          {HEROES.map((h) => (
            <a key={h.id} href={`#hero-${h.id}`}>
              <b>{h.id}</b> {h.name}
            </a>
          ))}
        </nav>
      </header>
      <main>
        {HEROES.map(({ id, name, from, idea, C }) => (
          <section key={id} id={`hero-${id}`} aria-labelledby={`hero-${id}-t`}>
            <div className="hl-study__label">
              <h2 id={`hero-${id}-t`}>
                <b>{id}</b> {name} <small>from {from}</small>
              </h2>
              <p>{idea}</p>
            </div>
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
