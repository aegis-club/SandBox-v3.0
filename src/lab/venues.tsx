import { useEffect, useState, type CSSProperties, type ReactNode } from "react";
import { ADDRESS, DIRECTIONS, GMAP_LINK, PLACE } from "../data";
import { Arrow } from "../components/Hero";
import { StripShell } from "../components/Strip";

/* Five venue studies for SandBox v3.0, each from a pattern seen on a current
   event site, rebuilt on the poster map. Lab only. */

type MapData = {
  size: number;
  radiusMetres: number;
  centre: number[];
  layers: Record<"water" | "green" | "campus" | "rail" | "paths" | "minor" | "mid" | "major", string>;
};

const VENUE = PLACE.split(",")[0];
const DEST = encodeURIComponent(PLACE);
const route = (mode: string, origin?: string) =>
  `https://www.google.com/maps/dir/?api=1&destination=${DEST}&travelmode=${mode}${origin ? `&origin=${encodeURIComponent(origin)}` : ""}`;
const ext = { target: "_blank", rel: "noreferrer" } as const;
const NewTab = () => <span className="sr"> (opens in a new tab)</span>;

function useMap() {
  const [d, setD] = useState<MapData | null>(null);
  useEffect(() => {
    import("../assets/venue-map.json").then((m) => setD(m.default as MapData));
  }, []);
  return d;
}

/* The poster map. `metres` is the radius shown; the streets scale around the
   campus and keep their line weights. */
function PosterMap({ metres = 1500, rings = true, className }: { metres?: number; rings?: boolean; className?: string }) {
  const d = useMap();
  const S = d?.size ?? 1000;
  const R = d?.radiusMetres ?? 1500;
  const k = R / metres;
  const m = (S / (2 * R)) * k;
  return (
    <svg className={`vl-map ${className ?? ""}`} viewBox={`0 0 ${S} ${S}`} preserveAspectRatio="xMidYMid slice" role="img" aria-label={`Street map around ${VENUE}, Bengaluru`}>
      <rect width={S} height={S} className="vmap__ground" />
      {d && (
        <g className="vl-zoom" style={{ transform: `scale(${k})` } as CSSProperties}>
          <path d={d.layers.green} className="vmap__green" />
          <path d={d.layers.water} className="vmap__water" />
          <path d={d.layers.paths} className="vmap__paths" />
          <path d={d.layers.minor} className="vmap__minor" />
          <path d={d.layers.rail} className="vmap__rail" />
          <path d={d.layers.mid} className="vmap__mid" />
          <path d={d.layers.major} className="vmap__major" />
          <path d={d.layers.campus} className="vmap__campus" />
        </g>
      )}
      {rings &&
        [250, 500, 1000].filter((r) => r < metres).map((r) => (
          <g key={r} className="vmap__ring">
            <circle cx={S / 2} cy={S / 2} r={r * m} />
            <text x={S / 2 + 8} y={S / 2 - r * m - 8}>{r >= 1000 ? `${r / 1000} km` : `${r} m`}</text>
          </g>
        ))}
      <g className="vmap__pin">
        <circle className="vmap__ping" cx={S / 2} cy={S / 2} r="12" />
        <rect x={S / 2 - 9} y={S / 2 - 9} width="18" height="18" />
      </g>
    </svg>
  );
}

function Address() {
  return (
    <address className="vl-addr">
      {ADDRESS.map((l) => (
        <span key={l}>{l}</span>
      ))}
    </address>
  );
}

function Actions() {
  return (
    <div className="vl-cta">
      <a className="btn btn--ink" href={DIRECTIONS} {...ext}>
        <span>Get directions</span>
        <Arrow />
        <NewTab />
      </a>
      <a className="btn btn--line" href={GMAP_LINK} {...ext}>
        Open in Google Maps
        <NewTab />
      </a>
    </div>
  );
}

function Frame({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={`vl ${className ?? ""}`}>{children}</div>;
}

/* ---- 1. Wide print -------------------------------------------------------
   From Cal Hacks' venue-as-backdrop: the map runs the full width like a
   printed band, and an ink card carries the name, address and actions. */
export function WidePrint() {
  return (
    <Frame className="v1">
      <div className="v1__band">
        <PosterMap metres={1100} />
        <div className="v1__card">
          <h3 className="vl-title">Your destination.</h3>
          <p className="vl-name">{VENUE}</p>
          <Address />
          <a className="btn btn--yellow" href={DIRECTIONS} {...ext}>
            <span>Get directions</span>
            <Arrow />
            <NewTab />
          </a>
        </div>
      </div>
      <p className="v1__cap">
        <span className="v1__city">Bengaluru</span>
        <i />
        <span>India</span>
        <span className="fl-code">12.9095° N / 77.5660° E</span>
      </p>
    </Frame>
  );
}

/* ---- 2. Getting here -----------------------------------------------------
   From the travel notes that Cal Hacks and Config keep in their FAQs, moved
   next to the map. Each route opens Google Maps with that mode, so the times
   are always live and nothing is guessed. */
const ROUTES = [
  { k: "Metro and bus", v: "Public transport from wherever you are", href: route("transit") },
  { k: "Car or cab", v: "Driving directions to the campus gate", href: route("driving") },
  { k: "From the airport", v: "Kempegowda International Airport", href: route("driving", "Kempegowda International Airport Bengaluru") },
  { k: "From Majestic", v: "Kempegowda Bus Station, by public transport", href: route("transit", "Kempegowda Bus Station Bengaluru") },
];

export function GettingHere() {
  return (
    <Frame className="v2">
      <div className="v2__text">
        <h3 className="vl-title">Your destination.</h3>
        <p className="vl-name">{VENUE}</p>
        <Address />
        <ul className="v2__routes">
          {ROUTES.map((r) => (
            <li key={r.k}>
              <a href={r.href} {...ext}>
                <span>
                  <b>{r.k}</b>
                  {r.v}
                </span>
                <Arrow />
                <NewTab />
              </a>
            </li>
          ))}
        </ul>
      </div>
      <div className="v2__map">
        <PosterMap metres={1200} />
      </div>
    </Frame>
  );
}

/* ---- 3. Zoom in ----------------------------------------------------------
   From Config's map of the space: the visitor steps from the city to the
   neighbourhood to the campus, and the map zooms with them. */
const LEVELS = [
  { k: "Area", metres: 1500, note: "Kumaraswamy Layout, south Bengaluru" },
  { k: "Streets", metres: 700, note: "The roads around the campus" },
  { k: "Campus", metres: 300, note: "Dayananda Sagar College of Engineering" },
];

export function ZoomIn() {
  const [i, setI] = useState(0);
  const l = LEVELS[i];
  return (
    <Frame className="v3">
      <div className="v3__text">
        <h3 className="vl-title">Your destination.</h3>
        <p className="vl-name">{VENUE}</p>
        <Address />
        <Actions />
      </div>
      <div className="v3__map">
        <div className="v3__seg" role="group" aria-label="Map zoom">
          {LEVELS.map((x, k) => (
            <button key={x.k} type="button" aria-pressed={k === i} onClick={() => setI(k)}>
              {x.k}
            </button>
          ))}
        </div>
        <PosterMap metres={l.metres} />
        <p className="v3__note">
          <span className="fl-code">{l.metres >= 1000 ? `${l.metres / 1000} km` : `${l.metres} m`}</span> {l.note}
        </p>
      </div>
    </Frame>
  );
}

/* ---- 4. Coordinates ------------------------------------------------------
   From the poster's own caption: the coordinates become the headline, set
   large, with a small map tile like a stamp beside them. */
export function Coordinates() {
  return (
    <Frame className="v4">
      <div className="v4__text">
        <h3 className="vl-title">Your destination.</h3>
        <p className="v4__coords fl-code" aria-label="12.9095 degrees north, 77.5660 degrees east">
          <span>12.9095° N</span>
          <span>77.5660° E</span>
        </p>
        <p className="vl-name">{VENUE}</p>
        <Address />
        <Actions />
      </div>
      <div className="v4__tile">
        <PosterMap metres={800} rings={false} />
        <p>Bengaluru</p>
      </div>
    </Frame>
  );
}

/* ---- 5. Venue as headline ------------------------------------------------
   From Cal Hacks' "Our Venue" and LA Hacks' "Pauley Pavilion": the venue's
   name is the headline, in a strip, over a wide map and a ruled fact list. */
export function NameStrip() {
  return (
    <Frame className="v5">
      <div className="v5__strip">
        <StripShell tone="ink" cap="Venue">
          <h3 className="v5__name">DSCE, Bengaluru</h3>
        </StripShell>
      </div>
      <div className="v5__body">
        <div className="v5__map">
          <PosterMap metres={1000} />
        </div>
        <div className="v5__facts">
          <dl>
            <div>
              <dt>Campus</dt>
              <dd>{VENUE}</dd>
            </div>
            <div>
              <dt>Area</dt>
              <dd>{ADDRESS[0]}</dd>
            </div>
            <div>
              <dt>City</dt>
              <dd>Bengaluru, Karnataka</dd>
            </div>
            <div>
              <dt>PIN</dt>
              <dd className="fl-code">560078</dd>
            </div>
          </dl>
          <Actions />
        </div>
      </div>
    </Frame>
  );
}

export const VENUES = [
  { id: "1", name: "Wide print", from: "Cal Hacks", C: WidePrint, idea: "The map runs the full width as a printed band; an ink card sits on it with the name, the address and directions. The city caption runs underneath." },
  { id: "2", name: "Getting here", from: "Cal Hacks and Config FAQs", C: GettingHere, idea: "Four ways to arrive beside the map: metro and bus, car or cab, from the airport, from Majestic. Each opens Google Maps in that mode, so the routes and times are always live." },
  { id: "3", name: "Zoom in", from: "Figma Config", C: ZoomIn, idea: "Area, Streets, Campus: the map zooms from south Bengaluru to the campus gate as the visitor steps in, with a scale note under it." },
  { id: "4", name: "Coordinates", from: "The poster's own caption", C: Coordinates, idea: "The coordinates are the headline, set large; a small map tile sits beside them like a stamp. The most poster-like of the five." },
  { id: "5", name: "Venue as headline", from: "Cal Hacks, LA Hacks", C: NameStrip, idea: "DSCE, Bengaluru is the headline in a strip, over a wide map and a ruled list: campus, area, city, PIN, then the actions." },
] as const;
