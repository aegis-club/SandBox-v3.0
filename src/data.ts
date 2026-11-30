export const TBA = "To be announced";

export const NAV = [
  { href: "#territories", label: "Territories" },
  { href: "#journey", label: "Journey" },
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
  { name: "Explore", text: "Choose one of eight security territories, from incident response to Web3." },
  { name: "Create", text: "Ship a working prototype in 24 hours, then present it to mentors and judges." },
];

export const ZONES = [
  { name: "Threat detection and incident response", short: "Threat detection", body: "Spot intrusions early, triage the alerts that matter and coordinate the response before damage spreads.", tags: ["SIEM and log analytics", "Anomaly detection", "Automated playbooks"] },
  { name: "AI security copilot", short: "AI security copilot", body: "Build assistants that help analysts investigate faster, without leaking what they see.", tags: ["Alert summaries", "Prompt-injection guardrails", "Analyst-in-the-loop review"] },
  { name: "Application security", short: "Application security", body: "Find and fix flaws before attackers do, from the pull request to production.", tags: ["Static and dynamic analysis", "Dependency risk", "Secure defaults"] },
  { name: "Web3 security", short: "Web3 security", body: "Harden smart contracts, wallets and the bridges between chains.", tags: ["Contract auditing", "Transaction monitoring", "Wallet safety"] },
  { name: "Data privacy and protection", short: "Data privacy", body: "Keep personal data minimal, encrypted and accountable, from collection to deletion.", tags: ["Consent and minimisation", "Encryption and key management", "Anonymisation"] },
  { name: "Gamification in cybersecurity", short: "Gamification", body: "Teach security through play, with challenges, simulations and capture-the-flag rounds.", tags: ["CTF platforms", "Phishing simulations", "Awareness games"] },
  { name: "Dark web monitoring", short: "Dark web monitoring", body: "Track leaked credentials and threat chatter before they turn into incidents.", tags: ["Leak detection", "Threat intelligence feeds", "Ethical crawling"] },
  { name: "Open innovation", short: "Open innovation", body: "A security idea that fits no other zone belongs here.", tags: ["Hardware and IoT", "Policy tooling", "Anything defensible"] },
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

/* Adapted from the SandBox v2.0 FAQ, as the organisers asked. A null answer
   shows "to be announced". */
export type FaqItem = { q: string; a: string | null };
export const FAQ: FaqItem[] = [
  { q: "What is SandBox?", a: "SandBox v3.0 is a 24-hour cybersecurity hackathon organised by Aegis, the club of the Computer Science (Cyber Security) Department at Dayananda Sagar College of Engineering, Bengaluru." },
  { q: "Who can participate?", a: "SandBox v3.0 is open to all college students passionate about cybersecurity and innovation." },
  { q: "How do I register?", a: "Registration opens soon. The link goes up on this page the day it opens, and Aegis announces it on Instagram and LinkedIn." },
  { q: "What should I bring?", a: "Bring your laptop, charger and any other devices you might need. Do not forget your student ID." },
  { q: "Is there a code of conduct?", a: "Yes. Every participant follows the MLH Code of Conduct, which keeps the floor respectful and inclusive." },
  { q: "Is the hackathon offline?", a: "Yes. SandBox v3.0 is an offline hackathon held at Dayananda Sagar College of Engineering, Bengaluru." },
  { q: "What is the maximum team size?", a: "Each team can have a maximum of four members." },
  { q: "Is there a registration fee?", a: "No. There is no registration fee to participate in SandBox v3.0." },
  { q: "Can I participate without a team?", a: "No. Teamwork is essential at SandBox. Bring a duo, a trio or a full squad of four." },
  { q: "Will food and accommodation be provided?", a: "Meals are provided during the event. Accommodation is not provided, so plan your stay and travel in advance." },
  { q: "Will Wi-Fi be provided?", a: "The organisers make every effort to provide reliable Wi-Fi throughout the hackathon. Carry a backup, such as a mobile hotspot, so your build never stalls." },
  { q: "What is the selection criteria?", a: "Teams are selected on the creativity, innovation and feasibility of the project idea they submit at registration." },
  { q: "What does open innovation mean here?", a: "Open innovation is for cybersecurity projects that do not fit the other territories but still solve a security problem. Projects outside cybersecurity are not considered." },
];

/* Ways to partner. The organisers shape each package with the sponsor. */
export const PARTNER_WAYS = [
  { name: "Set a challenge", text: "Bring a real security problem. Teams build against it for 24 hours." },
  { name: "Own a territory", text: "Put your name on one of the eight zones, from AI security to Web3." },
  { name: "Teach on the floor", text: "Run a workshop or a tool demo for builders in the middle of the build." },
  { name: "Meet the builders", text: "Talk to students who can build a system and then break it. Hire early." },
  { name: "Show up on campus", text: "Your brand on stage, around the venue and on this site." },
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
