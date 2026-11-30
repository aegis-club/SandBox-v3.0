import Lenis from "lenis";
import "lenis/dist/lenis.css";
import { MotionConfig } from "motion/react";
import { useEffect } from "react";
import { Archive } from "./components/Archive";
import { ClockProvider, stageAt } from "./components/Clock";
import { Close } from "./components/Close";
import { Faq } from "./components/Faq";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { Journey } from "./components/Journey";
import { LiveOps } from "./components/LiveOps";
import { PalettePick } from "./components/PalettePick";
import { Loop } from "./components/Loop";
import { Register } from "./components/Register";
import { Sponsors } from "./components/Sponsors";
import { Tape } from "./components/Tape";
import { Territories } from "./components/Territories";
import { Venue } from "./components/Venue";

/* The live board belongs to the event itself. Before hour zero it stays off
   the page; the team previews it with any ?preview link. */
const showLive = () => new URLSearchParams(window.location.search).has("preview") || stageAt(Date.now()) !== "before";

export default function App() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lenis = new Lenis({ autoRaf: true, anchors: { offset: -56 }, lerp: 0.11 });
    return () => lenis.destroy();
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <ClockProvider>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <Header />
      <main id="main">
        <Hero />
        <Loop />
        <Tape />
        <Territories />
        <Journey />
        {showLive() && <LiveOps />}
        <Venue />
        <Archive />
        <Sponsors />
        <Faq />
        <Register />
      </main>
      <Close />
      <PalettePick />
      </ClockProvider>
    </MotionConfig>
  );
}
