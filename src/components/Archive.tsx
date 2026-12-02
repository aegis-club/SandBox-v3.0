import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { cld, EDITIONS, type Frame } from "../data";
import { StripTitle } from "./Strip";

const WIDE = "(min-width: 60rem) and (hover: hover)";

/* A film strip of photo frames. On wide screens scroll moves the film.
   On phones the film scrolls sideways under the thumb. */
function Film({ frames, edition, dir }: { frames: Frame[]; edition: string; dir: 1 | -1 }) {
  const ref = useRef<HTMLDivElement>(null);
  const run = useRef<HTMLOListElement>(null);
  const reduce = useReducedMotion();
  const [wide, setWide] = useState(false);
  const [dist, setDist] = useState(0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const x = useTransform(scrollYProgress, [0.1, 0.9], dir === 1 ? [0, -dist] : [-dist, 0]);

  useEffect(() => {
    const mq = window.matchMedia(WIDE);
    const measure = () => {
      setWide(mq.matches && !reduce);
      if (ref.current && run.current) setDist(Math.max(0, run.current.scrollWidth - ref.current.clientWidth));
    };
    measure();
    mq.addEventListener("change", measure);
    window.addEventListener("resize", measure);
    return () => {
      mq.removeEventListener("change", measure);
      window.removeEventListener("resize", measure);
    };
  }, [reduce]);

  return (
    <div
      className={`film${wide ? " film--driven" : ""}`}
      ref={ref}
      role="region"
      aria-label={`${edition} photos`}
      tabIndex={wide ? undefined : 0}
    >
      <motion.ol className="film__run" ref={run} style={wide ? { x } : undefined}>
        {frames.map((f, i) => (
          <li key={f.src} className="frame">
            {/* The whole photo shows inside the frame, never cropped. */}
            <div className="frame__ph">
              <img
                className="frame__img"
                src={cld(f.src, 800)}
                srcSet={`${cld(f.src, 400)} 400w, ${cld(f.src, 800)} 800w`}
                sizes="(min-width: 40rem) 25rem, 78vw"
                alt={f.alt}
                width={f.w * 100}
                height={f.h * 100}
                loading="lazy"
                decoding="async"
              />
              <span className="frame__no">{String(i + 1).padStart(2, "0")}</span>
            </div>
            <p className="frame__cap">{f.cap}</p>
          </li>
        ))}
      </motion.ol>
    </div>
  );
}

export function Archive() {
  return (
    <section className="band band--yellow grid-field archive" id="archive" aria-labelledby="archive-title">
      <StripTitle id="archive-title" tone="ink" cap="V1–V2">
        The archive.
      </StripTitle>
      <div className="wrap">
        <div className="head head--lead">
          <p className="lead">Two editions came before this one. Real numbers, and real photos from the floor.</p>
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
            </div>
          </div>
          <Film frames={e.frames} edition={e.name} dir={i % 2 ? -1 : 1} />
        </article>
      ))}
    </section>
  );
}
