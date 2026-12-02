import Lenis from "lenis";
import "lenis/dist/lenis.css";
import { MotionConfig } from "motion/react";
import { useEffect } from "react";
import { Archive } from "./components/Archive";
import { ClockProvider } from "./components/Clock";
import { Close } from "./components/Close";
import { Faq } from "./components/Faq";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { Journey } from "./components/Journey";
import { LiveOps } from "./components/LiveOps";
// The theme is locked to Signal (the default colours in styles.css), so the
// palette picker is switched off. Uncomment these two lines to bring it back.
// import { PalettePick } from "./components/PalettePick";
import { Loop } from "./components/Loop";
import { Register } from "./components/Register";
import { Rules } from "./components/Rules";
import { Sponsors } from "./components/Sponsors";
import { Tape } from "./components/Tape";
import { Territories } from "./components/Territories";
import { Venue } from "./components/Venue";
import { EVENT_ANNOUNCED } from "./data";
import { setLenis } from "./scroll";

export default function App() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // Anchor jumps clear the fixed header through CSS scroll-margin-top, which
    // Lenis already honours; an extra offset here stopped 56px short and showed
    // a slice of the section above.
    const lenis = new Lenis({ autoRaf: true, anchors: true, lerp: 0.11 });
    setLenis(lenis);
    return () => {
      setLenis(null);
      lenis.destroy();
    };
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
        {/* The countdown and live board come back once the date is announced. */}
        {EVENT_ANNOUNCED && <LiveOps />}
        <Rules />
        <Archive />
        <Venue />
        <Faq />
        <Sponsors />
        <Register />
      </main>
      <Close />
      {/* <PalettePick /> */}
      </ClockProvider>
    </MotionConfig>
  );
}
