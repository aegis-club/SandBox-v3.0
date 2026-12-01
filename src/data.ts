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

export const PLACE = "Dayananda Sagar College of Engineering, Bengaluru";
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

/* Archive photos live on Cloudinary, stored as WebP. `src` is the path after
   /upload/, starting with a version (v1/ is fine) so Cloudinary never reads
   the folder name as a transform. The size transform is added at render time.
   Upload new ones with
   scripts/upload-photos.mjs. */
export const CLOUDINARY = "https://res.cloudinary.com/dyiohvauq/image/upload";
export const cld = (src: string, w: number) => `${CLOUDINARY}/c_limit,w_${w},q_auto/${src}`;

export type Frame = { cap: string; alt?: string; src?: string; w?: number; h?: number; pos?: string };

const v1 = (n: string, cap: string, alt: string, w = 3, h = 2): Frame => ({ cap, alt, src: `v1/sandbox-v3/v1/v1-${n}.webp`, w, h });
const v2 = (n: string, cap: string, alt: string, w = 16, h = 9): Frame => ({ cap, alt, src: `v1/sandbox-v3/v2/v2-${n}.webp`, w, h });
const v2site = (path: string, cap: string, alt: string, w: number, h: number): Frame => ({ cap, alt, src: path, w, h });

export const EDITIONS: { n: string; name: string; year: string; real: boolean; line: string; stats: { k: string; v: string }[]; frames: Frame[] }[] = [
  {
    n: "01",
    name: "SandBox v1.0",
    year: "1 to 2 March 2025",
    real: true,
    line: "Where it started. Twenty-four hours, eight themes, and dedicated tracks from Polygon, ETHIndia and Aptos.",
    stats: [
      { k: "Applied", v: "1,191" },
      { k: "Selected", v: "~70" },
      { k: "Themes", v: "08" },
      { k: "Prize pool", v: "$1,124" },
    ],
    frames: [
      v2site("v1769334592/13/part_2/img_5045.webp", "Full house", "A packed auditorium listening to a speaker at the podium", 3, 4),
      v1("12", "Lighting the lamp", "Guests light the ceremonial lamp beside a garlanded portrait", 16, 9),
      v1("02", "Opening address", "A speaker addresses the room from the podium", 16, 9),
      v1("08", "On stage", "A speaker at the podium with guests seated on stage"),
      { ...v1("13", "The SandBox wall", "Two organisers beside the yellow SANDBOX letters and sponsor wall", 3, 4), pos: "50% 80%" },
      v2site("v1769334612/13/part_2/img_5078.webp", "The whole lab", "A wide view of the lab with teams at their desks", 16, 9),
      v2site("v1769334601/13/part_2/img_5071.webp", "Hands on keys", "Close-up of a participant typing code on a laptop", 3, 4),
      v1("10", "Heads down", "Teams coding on laptops around a crowded table"),
      v1("06", "Late build", "A participant codes in the dark next to energy drinks"),
      v2site("v1769334648/13/part_2/img_5101.webp", "Group debug", "A team gathers around one laptop to debug", 4, 3),
      v1("05", "Floor walk", "Mentors walk the lab and talk with a team"),
      v2site("v1769334674/13/part_2/img_5127.webp", "Mentor huddle", "A mentor huddles with participants at a desk", 3, 4),
      v1("07", "Team check-in", "A team explains their work to a mentor"),
      v1("01", "Mentor rounds", "Mentors stop at a team's desk to review progress"),
      v1("09", "Pitch at the desk", "A participant pitches to judges seated at a desk"),
      v2site("v1769334607/13/part_2/img_5074.webp", "Mid-morning", "Participants coding at lab desks", 9, 16),
      v2site("v1769334622/13/part_2/img_5098.webp", "At the bench", "A team stands at their desk in the lab", 3, 4),
      v1("11", "Food line", "Participants serve themselves at the food counter", 16, 9),
      v1("03", "Trophy", "A winner receives a trophy"),
      v1("04", "The winning cheque", "The winning team holds the prize cheque on stage"),
    ],
  },
  {
    n: "02",
    name: "SandBox v2.0",
    year: "7 to 8 March 2026",
    real: true,
    line: "Went national. Applications from across India, eight themes, and a new AI Security Copilot track.",
    stats: [
      { k: "Applied", v: "1,541" },
      { k: "Selected", v: "81" },
      { k: "Themes", v: "08" },
      { k: "Prize pool", v: "₹65K+" },
    ],
    frames: [
      v2("07", "Hour zero", "Participants seated in the auditorium for the opening", 3, 2),
      v2("21", "Full hall", "A packed auditorium of participants"),
      v2("13", "Opening talk", "A speaker addresses the full auditorium"),
      v2("12", "On stage", "Guests on stage beneath the SandBox v2.0 screen"),
      v2("22", "From the podium", "A student organiser speaks from the podium"),
      v2("14", "SandBox v2.0", "Faculty and guests beside the SandBox v2.0 letters"),
      v2("08", "The lab, full", "A wide view of the lab with teams at their monitors", 3, 2),
      v2("09", "Settling in", "Teams settle in at the lab desks", 3, 2),
      v2("06", "Ready to build", "Participants smile at the camera from their desks", 3, 2),
      v2("01", "Team at work", "A team works together at a desk"),
      v2("02", "Mentor talk", "A group of participants talks with a mentor"),
      v2("03", "Whiteboard plan", "A team talks through their plan by a whiteboard", 20, 13),
      v2("10", "Show and tell", "Participants show their work on a laptop", 3, 2),
      v2("15", "Judging rounds", "Judges question a team at their desk"),
      v2("20", "Demo time", "Judges and mentors watch a team demo"),
      v2("17", "Trophy", "A participant receives a trophy from a faculty member", 9, 16),
      v2("19", "Hackathon winners", "The winning team holds the hackathon winner cheque"),
      v2("16", "All the winners", "Every prize-winning team together on stage"),
    ],
  },
];
