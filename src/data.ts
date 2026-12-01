export const TBA = "To be announced";

export const NAV = [
  { href: "#territories", label: "Problems" },
  { href: "#venue", label: "Venue" },
  { href: "#archive", label: "Archive" },
  { href: "#sponsors", label: "Sponsors" },
  { href: "#faq", label: "FAQ" },
];

export const LOOP = [
  { word: "Build", text: "Ship a working prototype from zero." },
  { word: "Break", text: "Attack your own build before the judges do." },
  { word: "Experiment", text: "Try the idea nobody else will." },
  { word: "Repeat", text: "Until the clock runs out." },
];

export const PILLARS = [
  { name: "Collaborate", text: "Build with a team of two to four. Every member counts on the floor." },
  { name: "Explore", text: "Choose a security territory, from AI security to fraud and identity." },
  { name: "Create", text: "Ship a working prototype in 24 hours, then present it to mentors and judges." },
];

/* Six problem statements, numbered PS-01 to PS-06. Nothing is final yet, so
   the copy stays generic. `tags` are ideas to start from. */
export type Zone = { name: string; short: string; body: string; tags: string[] };
export const ZONES: Zone[] = [
  { name: "AI security", short: "AI security", body: "Make AI systems safe to use and hard to abuse, from the model to the assistant built on top of it.", tags: ["Prompt-injection and jailbreak defence", "Data-poisoning detection", "Safe AI copilots for analysts"] },
  { name: "Fraud and identity", short: "Fraud and identity", body: "Stop the scams that reach people first: fake messages, stolen logins and payment fraud.", tags: ["Detecting AI-written phishing", "UPI and payment fraud signals", "Phishing-resistant login"] },
  { name: "Threat detection and response", short: "Threat detection", body: "Spot intrusions early, triage the alerts that matter and coordinate the response before damage spreads.", tags: ["Log anomaly detection", "Malware classified by behaviour", "Dark-web leak monitoring"] },
  { name: "Application and cloud security", short: "App and cloud", body: "Find and fix flaws before attackers do, from the pull request to the cloud account.", tags: ["Code and dependency scanning", "Cloud and API misconfiguration", "Smart-contract auditing"] },
  { name: "Open source", short: "Open source", body: "Build or harden open-source security tools that anyone can use, read and keep improving.", tags: ["Improve an existing security tool", "Package and supply-chain integrity", "Open detection rules and datasets"] },
  { name: "Open innovation", short: "Open innovation", body: "Your idea fits none of the other five? Bring it anyway. The only rule is that it solves a real security problem.", tags: ["Security awareness and CTF games", "Hardware and IoT security", "Anything defensible"] },
];

/* Adapted from the SandBox v2.0 FAQ, as the organisers asked. A null answer
   shows "to be announced". */
export type FaqItem = { q: string; a: string | null };
export const FAQ: FaqItem[] = [
  { q: "Who can participate?", a: "SandBox v3.0 is open to all college students passionate about cybersecurity and innovation." },
  { q: "How do I register?", a: "Registration opens soon. The link goes up on this page the day it opens, and Aegis announces it on Instagram and LinkedIn." },
  { q: "How big can a team be?", a: "Two to four members. Solo entries are not accepted, so bring a duo, a trio or a full squad of four." },
  { q: "Is there a registration fee?", a: "No. There is no registration fee to participate in SandBox v3.0." },
  { q: "How are teams selected?", a: "Teams are selected on the creativity, innovation and feasibility of the project idea they submit at registration." },
  { q: "Will food and accommodation be provided?", a: "Meals are provided during the event. Accommodation is not provided, so plan your stay and travel in advance." },
  { q: "What should I bring?", a: "Bring your laptop, charger and any other devices you might need. Do not forget your student ID." },
  { q: "Is there a code of conduct?", a: "Yes. Every participant follows the MLH Code of Conduct, which keeps the floor respectful and inclusive." },
];

/* Ways to partner: what a sponsor can bring. Food and prizes lead, because
   they are what the event needs funded. The organisers shape each package. */
export const PARTNER_WAYS = [
  { name: "Feed the floor", text: "Sponsor the meals, midnight snacks and coffee that carry teams through 24 hours." },
  { name: "Power the prizes", text: "Put up the prize pool, a category award, swag or certifications for the winners." },
  { name: "Bring the tools", text: "Give teams credits and access to your cloud, APIs and security products." },
  { name: "Mentor and judge", text: "Send engineers to unblock teams on the floor and score the final demos." },
  { name: "Set a challenge", text: "Hand teams a real security problem from your work and see what they build." },
  { name: "Meet the talent", text: "Spot strong builders early and talk to them about internships and hiring." },
];

/* Why partner: what a sponsor gets on the floor. */
export const PARTNER_WHY = [
  { name: "Your own track", text: "A custom track, judged on your problem." },
  { name: "Live sessions", text: "Workshops and tool demos in the middle of the build." },
  { name: "Side challenges", text: "Mini challenges and CTF rounds under your name." },
  { name: "Your brand", text: "On stage, around the venue and on this site." },
];

export const ORG = {
  club: "Aegis",
  dept: "Department of Computer Science and Engineering (Cyber Security)",
  email: "aegis-cscyber@dayanandasagar.edu",
};

export const SOCIALS = [
  { label: "Instagram", icon: "instagram", href: "https://www.instagram.com/dsce_cscy/", handle: "@dsce_cscy", cta: "Follow" },
  { label: "LinkedIn", icon: "linkedin", href: "https://www.linkedin.com/company/aegis-cs-cyber-dsce/", handle: "Aegis CS Cyber, DSCE", cta: "Connect" },
] as const;

export const MAIL = `mailto:${ORG.email}`;
export const SPONSOR_MAIL = `${MAIL}?subject=${encodeURIComponent("Sponsoring SandBox v3.0")}`;

export const ADDRESS = ["Shavige Malleshwara Hills, Kumaraswamy Layout", "Bengaluru, Karnataka 560078"];

export const TAPE = [
  "SandBox v3.0",
  "Containment breach authorised",
  "24 hours non-stop",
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
/* Google Maps at a given zoom, through the embed path (no API key). `!5e1`
   switches the embed to satellite imagery. */
const GMAP_Q = encodeURIComponent(PLACE).replace(/%20/g, "+");
export const gmapAt = (zoom: number, satellite = false) =>
  `https://www.google.com/maps/embed?origin=mfe&pb=!1m${satellite ? 4 : 3}!2m1!1s${GMAP_Q}${satellite ? "!5e1" : ""}!6i${zoom}`;
export const GMAP_LINK = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(PLACE)}`;
export const DIRECTIONS =
  "https://www.google.com/maps/dir/?api=1&destination=Dayananda%20Sagar%20College%20of%20Engineering%2C%20Bengaluru";

/* ---- Sample data -------------------------------------------------------
   Everything below is placeholder content. Replace it with real details
   before launch. The site labels each sample block as a sample. */

export const EVENT = {
  start: "2027-03-13T09:00:00+05:30",
  hours: 24,
  sample: true,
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
    year: "Year to be confirmed",
    real: false,
    line: "The first edition. One room, one night, one question: what breaks first?",
    stats: [
      { k: "Teams", v: "40" },
      { k: "Hours", v: "24" },
      { k: "Tracks", v: "05" },
    ],
    frames: ["Opening ceremony", "Hour zero", "Mentor rounds", "Midnight build", "Final demos", "Winners"],
  },
  {
    n: "02",
    name: "SandBox v2.0",
    year: "7 to 8 March 2026",
    line: "The second edition ran as a national-level 24-hour cybersecurity hackathon on Devfolio, with eight themes and teams of one to four. Registrations ran from 1 to 28 February 2026.",
    stats: [
      { k: "Hours", v: "24" },
      { k: "Themes", v: "08" },
      { k: "Team size", v: "1–4" },
      { k: "Fee", v: "₹0" },
    ],
    real: true,
    frames: ["Registration desk", "Team huddle", "Sponsor booths", "3 a.m. debugging", "Judging panel", "Closing ceremony"],
  },
];
