import { useReducedMotion } from "motion/react";
import { useEffect, useRef } from "react";
import { cld, EDITIONS, type Frame } from "../data";
import { StripTitle } from "./Strip";

/* Auto-scroll speed in pixels per second, and how long a strip waits after
   the visitor stops touching it before it drifts again. */
const SPEED = 36;
const IDLE_MS = 1800;

/* A film strip of photo frames. It scrolls sideways on its own and loops; the
   visitor can swipe, drag, or use the trackpad or keyboard at any time, which
   pauses the drift. Scrolling the page never moves it. */
function Film({ frames, edition, dir }: { frames: Frame[]; edition: string; dir: 1 | -1 }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el || reduce) return;
    let raf = 0;
    let last = 0;
    let pausedUntil = 0;
    let hovering = false;
    let visible = false;
    // The strip holds two copies of the frames, so it can wrap without a jump.
    const half = () => el.scrollWidth / 2;
    // The strip's position is kept here, not read back from scrollLeft: browsers
    // round scrollLeft, which can swallow the sub-pixel steps of a slow drift
    // (most often when drifting backwards).
    let pos = dir === -1 ? half() : 0;
    el.scrollLeft = pos;
    const tick = (t: number) => {
      const dt = last ? Math.min(64, t - last) : 0;
      last = t;
      if (visible && !hovering && performance.now() > pausedUntil && half() > 0) {
        // Pick up wherever the visitor left the strip.
        if (Math.abs(el.scrollLeft - pos) > 2) pos = el.scrollLeft;
        pos += (dir * SPEED * dt) / 1000;
        if (pos >= half()) pos -= half();
        if (pos <= 0) pos += half();
        el.scrollLeft = pos;
      }
      raf = requestAnimationFrame(tick);
    };
    const hold = () => {
      pausedUntil = performance.now() + IDLE_MS;
    };
    const enter = (e: PointerEvent) => {
      if (e.pointerType === "mouse") hovering = true;
    };
    const leave = () => {
      hovering = false;
      hold();
    };
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
    });
    io.observe(el);
    const events: [string, EventListener][] = [
      ["pointerdown", hold],
      ["wheel", hold],
      ["touchstart", hold],
      ["keydown", hold],
      ["focusin", hold],
      ["pointerenter", enter as EventListener],
      ["pointerleave", leave],
    ];
    for (const [n, f] of events) el.addEventListener(n, f, { passive: true });
    // Mouse users can click and drag the strip sideways.
    let dragX: number | null = null;
    const down = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" || e.button !== 0) return;
      dragX = e.clientX;
      el.classList.add("is-dragging");
    };
    const move = (e: PointerEvent) => {
      if (dragX === null) return;
      el.scrollLeft -= e.clientX - dragX;
      dragX = e.clientX;
    };
    const up = () => {
      dragX = null;
      el.classList.remove("is-dragging");
    };
    el.addEventListener("pointerdown", down);
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      for (const [n, f] of events) el.removeEventListener(n, f);
      el.removeEventListener("pointerdown", down);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
    };
  }, [dir, reduce]);

  const strip = (copy: number) =>
    frames.map((f, i) => (
      <li key={`${copy}-${f.src}`} className="frame" aria-hidden={copy ? true : undefined}>
        {/* The whole photo shows inside the frame, never cropped. */}
        <div className="frame__ph">
          <img
            className="frame__img"
            src={cld(f.src, 800)}
            srcSet={`${cld(f.src, 400)} 400w, ${cld(f.src, 800)} 800w`}
            sizes="(min-width: 40rem) 25rem, 78vw"
            alt={copy ? "" : f.alt}
            width={f.w * 100}
            height={f.h * 100}
            loading="lazy"
            decoding="async"
          />
          <span className="frame__no">{String(i + 1).padStart(2, "0")}</span>
        </div>
        <p className="frame__cap">{f.cap}</p>
      </li>
    ));

  return (
    <div className="film" ref={ref} role="region" aria-label={`${edition} photos, scroll sideways`} tabIndex={0}>
      <ol className="film__run">
        {strip(0)}
        {!reduce && strip(1)}
      </ol>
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
