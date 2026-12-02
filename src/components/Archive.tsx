import { useEffect, useRef, useState, type CSSProperties, type PointerEvent as ReactPointerEvent } from "react";
import { cld, EDITIONS, type Frame } from "../data";
import { Title } from "./Reveal";

/* Frame treatments, tried side by side in frame-lab.html. */
export const FRAME_STYLES = ["print", "polaroid", "slide", "tape", "viewfinder"] as const;
export type FrameStyle = (typeof FRAME_STYLES)[number];
const SITE_FRAME: FrameStyle = "print";

/* A film strip that runs on its own. With a mouse, hovering stops it and the
   photo under the pointer steps forward. On touch screens, tapping a photo
   does the same; tapping it again, tapping anywhere else, or waiting a few
   seconds lets the strip run on. Keyboard focus stops it too. Every frame is the same
   4:3 size; tall photos are cropped toward the top to keep faces in. The run
   is drawn twice so the loop is seamless; the copy is hidden from assistive
   tech. With reduced motion the strip is a plain sideways scroller. */
export function Film({ frames, label, dir = 1, look = SITE_FRAME }: { frames: Frame[]; label: string; dir?: 1 | -1; look?: FrameStyle }) {
  const style = { "--dur": `${frames.length * 5}s` } as CSSProperties;
  const ref = useRef<HTMLDivElement>(null);
  const [seen, setSeen] = useState(true);

  // Run the strip only while it is on screen.
  useEffect(() => {
    const el = ref.current;
    if (!el || !("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver(([e]) => setSeen(e.isIntersecting));
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Touch: the tapped photo (by index in the doubled run), held for a while.
  const [picked, setPicked] = useState<number | null>(null);
  useEffect(() => {
    if (picked === null) return;
    const release = (e: PointerEvent) => {
      if (!(e.target instanceof Element) || !e.target.closest(".frame.is-picked")) setPicked(null);
    };
    const t = window.setTimeout(() => setPicked(null), 4000);
    document.addEventListener("pointerdown", release);
    return () => {
      window.clearTimeout(t);
      document.removeEventListener("pointerdown", release);
    };
  }, [picked]);

  const tap = (i: number) => (e: ReactPointerEvent) => {
    if (e.pointerType === "mouse") return;
    setPicked((p) => (p === i ? null : i));
  };

  // Mouse hover, tracked from real mouse events: CSS :hover sticks after a tap.
  const [hover, setHover] = useState(false);
  const mouse = (on: boolean) => (e: ReactPointerEvent) => {
    if (e.pointerType === "mouse") setHover(on);
  };

  return (
    <div
      ref={ref}
      className={`film film--${look}${dir === -1 ? " film--rev" : ""}${seen ? "" : " is-off"}${picked === null ? "" : " is-held"}${hover ? " is-hover" : ""}`}
      onPointerEnter={mouse(true)}
      onPointerLeave={mouse(false)}
      role="region"
      aria-label={label}
      tabIndex={0}
    >
      <ol className="film__run" style={style}>
        {[...frames, ...frames].map((f, i) => {
          const copy = i >= frames.length;
          const tall = (f.h ?? 0) > (f.w ?? 0);
          return (
            <li
              key={i}
              className={`frame${copy ? " frame--copy" : ""}${picked === i ? " is-picked" : ""}`}
              aria-hidden={copy || undefined}
              onPointerUp={tap(i)}
            >
              <div className={`frame__media${tall ? " frame__media--tall" : ""}`}>
                {f.src && (
                  <img
                    src={cld(f.src, 800)}
                    srcSet={`${cld(f.src, 480)} 480w, ${cld(f.src, 800)} 800w, ${cld(f.src, 1200)} 1200w`}
                    sizes="(min-width: 40rem) 21rem, 60vw"
                    alt={copy ? "" : (f.alt ?? f.cap)}
                    width={400}
                    height={300}
                    loading="lazy"
                    decoding="async"
                    draggable={false}
                    style={f.pos ? { objectPosition: f.pos } : undefined}
                  />
                )}
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

export function Archive() {
  return (
    <section className="band band--yellow grid-field archive" id="archive" aria-labelledby="archive-title">
      <div className="wrap">
        <div className="head">
          <Title id="archive-title">Two editions in.</Title>
          <p className="lead">SandBox has run twice at DSCE, and grown each time.</p>
        </div>
      </div>
      {EDITIONS.map((e, i) => (
        <article key={e.n} className="edition-row" aria-labelledby={`ed-${e.n}`}>
          <div className="wrap edition-row__meta">
            <h3 id={`ed-${e.n}`}>
              <span className="edition-row__n">Edition {e.n}</span>
              {e.name}
            </h3>
            <p className="edition-row__year">{e.year}</p>
            <p className="edition-row__line">{e.line}</p>
            <div className="edition-row__stats">
              <dl>
                {e.stats.map((s) => (
                  <div key={s.k}>
                    <dt>{s.k}</dt>
                    <dd>{s.v}</dd>
                  </div>
                ))}
              </dl>
              {!e.real && <p className="edition-row__sample">Sample figures</p>}
            </div>
          </div>
          <Film frames={e.frames} label={`${e.name} photos`} dir={i % 2 ? -1 : 1} />
        </article>
      ))}
    </section>
  );
}
