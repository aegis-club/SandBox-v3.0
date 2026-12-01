import { ADDRESS, DIRECTIONS, GMAP_LINK } from "../data";
import { Arrow } from "./Hero";
import { Title } from "./Reveal";
import { VenueMap } from "./VenueMap";

export function Venue() {
  return (
    <section className="band band--paper" id="venue" aria-labelledby="venue-title">
      <div className="wrap venue">
        <div className="venue__text">
          <Title id="venue-title" from="bottom">
            Your destination.
          </Title>
          <p className="venue__name">Dayananda Sagar College of Engineering</p>
          <address className="lead venue__addr">
            {ADDRESS.map((l) => (
              <span key={l}>{l}</span>
            ))}
          </address>
          <div className="venue__cta">
            <a className="btn btn--ink" href={DIRECTIONS} target="_blank" rel="noreferrer">
              <span>Get directions</span>
              <Arrow />
              <span className="sr">(opens in a new tab)</span>
            </a>
            <a className="btn btn--line" href={GMAP_LINK} target="_blank" rel="noreferrer">
              Open in Google Maps<span className="sr"> (opens in a new tab)</span>
            </a>
          </div>
        </div>
        <VenueMap />
      </div>
    </section>
  );
}
