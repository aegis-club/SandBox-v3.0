import { MLH } from "../data";
import { Arrow } from "./Hero";
import { StripTitle } from "./Strip";

export function Register() {
  return (
    <section className="band band--yellow grid-field" id="register" aria-labelledby="reg-title">
      <StripTitle id="reg-title" tone="paper" cap="2027">
        Request entry.
      </StripTitle>
      <div className="wrap register">
        <div>
          <p className="register__status">
            <i aria-hidden="true" />
            Registration dates are to be announced.
          </p>
          <p className="lead">
            Anyone can register; entry to the sandbox is by invitation. Until the form opens, three things are worth doing.
          </p>
        </div>
        <div className="register__body">
          <ol className="prep">
            <li>
              <a href="#territories">Pick a territory</a>
              <span>Eight zones are sealed for now. They open one by one, so keep an eye on this page.</span>
            </li>
            <li>
              <b>Find your people</b>
              <span>Teams of two to four. Start lining up your crew now.</span>
            </li>
            <li>
              <a href={MLH} target="_blank" rel="noreferrer">
                Read the code of conduct<span className="sr"> (opens in a new tab)</span>
              </a>
              <span>Every entrant agrees to the MLH Code of Conduct.</span>
            </li>
          </ol>
          <a className="btn btn--ink" href="#territories">
            <span>Explore territories</span>
            <Arrow />
          </a>
        </div>
      </div>
    </section>
  );
}
