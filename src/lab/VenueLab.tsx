import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "@fontsource-variable/archivo/wdth.css";
import "@fontsource-variable/martian-mono/wght.css";
import "../styles.css";
import "./venues.css";
import { VENUES } from "./venues";

function Lab() {
  return (
    <>
      <header className="vl-lab-head">
        <h1>SandBox venue lab</h1>
        <p>
          Five venue studies, all on the same OpenStreetMap poster map the site uses now. Each starts from a pattern seen
          on a current event site. Click the routes and the zoom levels; try them on a phone. Pick one, or name the parts
          to combine.
        </p>
        <nav aria-label="Studies" className="vl-lab-jump">
          {VENUES.map((v) => (
            <a key={v.id} href={`#venue-${v.id}`}>
              <b>{v.id}</b> {v.name}
            </a>
          ))}
        </nav>
      </header>
      <main>
        {VENUES.map(({ id, name, from, idea, C }) => (
          <section key={id} id={`venue-${id}`} aria-labelledby={`venue-${id}-t`}>
            <div className="vl-study__label">
              <h2 id={`venue-${id}-t`}>
                <b>{id}</b> {name} <small>from {from}</small>
              </h2>
              <p>{idea}</p>
            </div>
            <div className="vl-stage">
              <C />
            </div>
          </section>
        ))}
        <p className="vl-stage" style={{ paddingTop: 0, fontSize: "0.8125rem" }}>
          Map data ©{" "}
          <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noreferrer">
            OpenStreetMap contributors
          </a>
        </p>
      </main>
    </>
  );
}

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Lab />
  </StrictMode>,
);
