export const TBA = "To be announced";

export const EMAIL = "aegis-cscyber@dayanandasagar.edu";
export const SOCIALS = [
  { label: "Instagram", href: "https://www.instagram.com/dsce_cscy/" },
  { label: "LinkedIn", href: "https://www.linkedin.com/company/aegis-cs-cyber-dsce/" },
];

/* Flip to true once the date and start time are final: it brings back the
   countdown, the Live section, and its menu link. Set EVENT.start too. */
export const EVENT_ANNOUNCED = false;

export const NAV = [
  { href: "#territories", label: "Territories" },
  { href: "#journey", label: "Journey" },
  ...(EVENT_ANNOUNCED ? [{ href: "#live", label: "Live" }] : []),
  { href: "#archive", label: "Archive" },
  { href: "#venue", label: "Venue" },
  { href: "#faq", label: "FAQ" },
  { href: "#sponsors", label: "Sponsors" },
];

export const LOOP = [
  { word: "Build", text: "Ship a working prototype from zero." },
  { word: "Break", text: "Attack your own build before the judges do." },
  { word: "Experiment", text: "Try the idea nobody else will." },
  { word: "Repeat", text: "Until the clock runs out." },
];

export const PILLARS = [
  { name: "Collaborate", text: "Bring a crew of two to four. Every seat in the sandbox belongs to a team." },
  { name: "Explore", text: "Eight security territories are sealed for now. They open soon, one by one." },
  { name: "Create", text: "Ship a working prototype in 24 hours, then present it to mentors and judges." },
];

export const ZONES = [
  { name: "Territory 01: sealed", short: "Sealed 01 · ?", body: "Something is listening on a port nobody opened. We are not saying which one yet.", tags: ["Classified", "Under lock", "Coming soon"] },
  { name: "Territory 02: sealed", short: "Sealed 02 · ?", body: "This briefing failed its own security review. A redacted copy arrives soon.", tags: ["Redacted", "Under review", "Coming soon"] },
  { name: "Territory 03: sealed", short: "Sealed 03 · ?", body: "Our threat model for this track includes you reading this too early.", tags: ["Need to know", "Encrypted", "Coming soon"] },
  { name: "Territory 04: sealed", short: "Sealed 04 · ?", body: "The key to this door is split across three organisers. Two are asleep.", tags: ["Split key", "Pending", "Coming soon"] },
  { name: "Territory 05: sealed", short: "Sealed 05 · ?", body: "Rate-limited. Try again later. Later is soon, we promise.", tags: ["429", "Hold tight", "Coming soon"] },
  { name: "Territory 06: sealed", short: "Sealed 06 · ?", body: "We hashed the name of this track. Salting it took longer than planned.", tags: ["Hashed", "Salted", "Coming soon"] },
  { name: "Territory 07: sealed", short: "Sealed 07 · ?", body: "This zone is still in the sandbox. Ironically, so are we.", tags: ["Sandboxed", "Contained", "Coming soon"] },
  { name: "Territory 08: sealed", short: "Sealed 08 · ?", body: "Access denied. Your clearance level updates when the tracks go live.", tags: ["403", "Clearance pending", "Coming soon"] },
];

export const JOURNEY = [
  {
    leg: "Before",
    range: "01 to 03",
    inside: false,
    phases: [
      { n: "01", name: "Registration opens", code: "Open the gates" },
      { n: "02", name: "Registration closes", code: "Seal the perimeter" },
      { n: "03", name: "Participant selection", code: "Clearance check" },
    ],
  },
  {
    leg: "Inside the sandbox",
    range: "24 hours",
    inside: true,
    phases: [
      { n: "04", name: "Hackathon begins", code: "Hour zero" },
      { n: "05", name: "Development sessions", code: "Deep build" },
      { n: "06", name: "Mentoring rounds", code: "Signal boost" },
      { n: "07", name: "Judging", code: "Stress test" },
    ],
  },
  {
    leg: "After",
    range: "08 to 09",
    inside: false,
    phases: [
      { n: "08", name: "Results", code: "Decrypt" },
      { n: "09", name: "Closing ceremony", code: "Exit the sandbox" },
    ],
  },
];

export const RULES = [
  { name: "Respect everyone", text: "No harassment or discrimination, in person or online. Treat every person on the floor, and in every chat, as a teammate." },
  { name: "Hack responsibly", text: "Attack only the targets you are given. Anything outside the sandbox, including the venue's network, stays off limits." },
  { name: "Protect privacy", text: "Use test data. Never collect, share or publish anyone's personal information, photos or credentials without consent." },
  { name: "Speak up", text: "If something feels wrong, tell an organiser or email the organising team. Reports stay confidential, and we act on them." },
];

export const FAQ: { q: string; a: string | null }[] = [
  { q: "What is SandBox?", a: "SandBox is a 24-hour cybersecurity hackathon organised by Aegis, the CS (Cyber Security) club of Dayananda Sagar College of Engineering, Bengaluru. Version 3.0 is the third edition." },
  { q: "Who can participate?", a: "Anyone pursuing an undergraduate, postgraduate or doctoral degree, and working professionals." },
  { q: "How do I register?", a: "Registration dates are to be announced. The link goes up on this page the day it opens, and Aegis announces it on Instagram and LinkedIn." },
  { q: "How are teams selected?", a: "Everyone is free to register. Entry to the sandbox is by invitation: we evaluate every team's proposal closely and invite the strongest ones." },
  { q: "What is the team size?", a: "Two to four members." },
  { q: "Can I participate without a team?", a: "No lone wolves. Bring a duo, a trio or a full crew of four." },
  { q: "Is there a registration fee?", a: "Yes: ₹0. We tried charging, but our payment system failed its own threat model. So it is free." },
  { q: "Are food, stay and Wi-Fi provided?", a: "All on the house, courtesy of Aegis. Carry a mobile hotspot as a backup, just in case." },
  { q: "Is the hackathon in person?", a: "Yes. SandBox runs on campus at Dayananda Sagar College of Engineering, Bengaluru. The exact venue on campus is to be announced." },
  { q: "What should I bring?", a: "Bring a laptop, its charger and your college or company ID. Pack anything else you need for 24 hours on campus." },
  { q: "What does Open Innovation mean?", a: "A cybersecurity project that fits no other track. Projects that are not about security are not considered." },
  { q: "Is there a code of conduct?", a: "Yes. Every participant agrees to it when they register. It keeps the sandbox respectful, safe and fair for everyone." },
  { q: "How do I report an incident?", a: "Tell an organiser on the floor, or write to Keshav Lath at aegis-cscyber@dayanandasagar.edu. Every report stays confidential." },
];

export const TIERS = [
  { name: "Diamond", text: "Names the edition and opens the ceremony.", slots: 1 },
  { name: "Platinum", text: "Headline partners with a territory of their own.", slots: 2 },
  { name: "Gold", text: "Partners who equip builders with tools, credits and prizes.", slots: 2 },
  { name: "Silver", text: "Partners who keep the floor fed, powered and online.", slots: 3 },
  { name: "Bronze", text: "Partners who bring swag, mentors and goodwill.", slots: 3 },
  { name: "Track", text: "Partners who set and judge one territory's challenge.", slots: 2 },
];

export const TAPE = [
  "SandBox v3.0",
  "Containment breach authorised",
  "24h live ops",
  "Bengaluru, DSCE",
  "Beyond the boundary",
  "Build",
  "Break",
  "Experiment",
  "Repeat",
];

export const MLH = "https://mlh.io/code-of-conduct";
export const PLACE = "Dayananda Sagar College of Engineering, Bengaluru";
export const GMAP_EMBED = `https://www.google.com/maps/embed?origin=mfe&pb=!1m3!2m1!1s${encodeURIComponent(PLACE).replace(/%20/g, "+")}!6i16`;
export const GMAP_LINK = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(PLACE)}`;
export const DIRECTIONS =
  "https://www.google.com/maps/dir/?api=1&destination=Dayananda%20Sagar%20College%20of%20Engineering%2C%20Bengaluru";

/* ---- Sample data -------------------------------------------------------
   Everything below is placeholder content. Replace it with real details
   before launch. The site labels each sample block as a sample. */

/* The start below is a placeholder: the date is to be announced. The
   countdown and Live section stay hidden until EVENT_ANNOUNCED is true. */
export const EVENT = {
  start: "2027-03-13T09:00:00+05:30",
  hours: 24,
  sample: !EVENT_ANNOUNCED,
};

export const LIVE_PHASES = [
  { n: "04", name: "Hackathon begins", code: "Hour zero", from: 0, to: 1 },
  { n: "05", name: "Development sessions", code: "Deep build", from: 1, to: 12 },
  { n: "06", name: "Mentoring rounds", code: "Signal boost", from: 12, to: 18 },
  { n: "07", name: "Judging", code: "Stress test", from: 18, to: 24 },
];

/* `at` is hours after hour zero. */
export const ANNOUNCEMENTS = [
  { at: 0, text: "Hour zero. The sandbox is sealed. Build well." },
  { at: 0.5, text: "Wi-Fi details are on the help desk board." },
  { at: 2, text: "Mentors are on the floor. Raise your team card to call one." },
  { at: 4, text: "Dinner is served in the main hall until 22:00." },
  { at: 6.5, text: "Quiet room is open on the second floor." },
  { at: 9, text: "Midnight snack run. Collect at the help desk." },
  { at: 12, text: "Mentoring rounds begin. Check your slot on the board." },
  { at: 18, text: "Judging starts. Keep your demo under five minutes." },
  { at: 23, text: "One hour left. Push your final build." },
];

export const EDITIONS = [
  {
    n: "01",
    name: "SandBox v1.0",
    year: "March 2025",
    line: "Where it started. Twenty-four hours, eight themes, and dedicated tracks from Polygon, ETHIndia and Aptos.",
    stats: [
      { k: "Applied", v: "1,190+" },
      { k: "Selected", v: "70+" },
      { k: "Prize pool", v: "₹95K+" },
    ],
    frames: ["Opening ceremony", "Hour zero", "Mentor rounds", "Midnight build", "Final demos", "Winners"],
  },
  {
    n: "02",
    name: "SandBox v2.0",
    year: "March 2026",
    line: "Went national. Applications from across India, eight themes, and a new AI Security Copilot track.",
    stats: [
      { k: "Applied", v: "1,540+" },
      { k: "Selected", v: "80+" },
      { k: "Prize pool", v: "₹65K+" },
    ],
    frames: ["Registration desk", "Team huddle", "Sponsor booths", "3 a.m. debugging", "Judging panel", "Closing ceremony"],
  },
];
