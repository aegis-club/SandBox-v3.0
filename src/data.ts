export const TBA = "To be announced";

export const EMAIL = "aegis-cscyber@dayanandasagar.edu";
export const SOCIALS = [
  { label: "Instagram", icon: "instagram", handle: "@dsce_cscy", href: "https://www.instagram.com/dsce_cscy/" },
  { label: "LinkedIn", icon: "linkedin", handle: "Aegis CS Cyber, DSCE", href: "https://www.linkedin.com/company/aegis-cs-cyber-dsce/" },
] as const;

/* Who to call about SandBox, shown with the venue. */
export const CONTACTS = [
  { name: "Keshav Lath", role: "Lead", phone: "+91 91536 23331", tel: "+919153623331" },
  { name: "Devansh Pateriya", role: "Co-lead", phone: "+91 72619 21863", tel: "+917261921863" },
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
  { name: "Explore", text: "Eight or more security territories are sealed for now. They open soon, one by one." },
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
  { q: "Are food, stay and Wi-Fi provided?", a: "All on the house during the 24 hours, courtesy of Aegis. Carry a mobile hotspot as a backup, just in case." },
  { q: "What does stay include?", a: "Stay means a place to work and rest during the 24 hours of the hackathon: the hack room, the venue building, and rest rooms for overnight sleep, subject to availability. It does not mean a private room for each team. Before and after those 24 hours, teams arrange their own food and lodging; Aegis is not responsible for them." },
  { q: "Is the hackathon in person?", a: "Yes. SandBox runs on campus at Dayananda Sagar College of Engineering, Bengaluru. The exact venue on campus is to be announced." },
  { q: "How many tracks are there?", a: "Around eight. The final number can change as track sponsors join and new tracks open." },
  { q: "What should I bring?", a: "Bring a laptop, its charger and your college or company ID. Pack anything else you need for 24 hours on campus." },
  { q: "Is there a code of conduct?", a: "Yes. Every participant agrees to it when they register. It keeps the sandbox respectful, safe and fair for everyone." },
  { q: "How do I report an incident?", a: "Tell an organiser on the floor, or write to Keshav Lath at aegis-cscyber@dayanandasagar.edu. Every report stays confidential." },
];

/* Tiers from the SandBox sponsor brochure. Prices stay in the brochure, not on the site. */
export const TIERS = [
  { name: "Title", text: "Opening speech, a 30-minute product webinar, judging seats, and logo position one everywhere.", slots: 1 },
  { name: "Diamond", text: "A 15-minute product webinar, judging or mentoring, and logo position two everywhere.", slots: 1 },
  { name: "Platinum", text: "An email blast to participants, judging or mentoring, and your logo on posters and certificates.", slots: 2 },
  { name: "Gold", text: "Your logo on posters, certificates, the website, social media and banners.", slots: 2 },
  { name: "Silver", text: "Your logo on the brochure, website, social media and physical banners.", slots: 3 },
  { name: "Track", text: "Set a territory's challenge, with Silver perks. Custom tracks welcome.", slots: 2 },
  { name: "Food", text: "Feed the floor: breakfast, lunch, dinner or snacks, with your logo on every serving.", slots: 4 },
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
/* SandBox's own code of conduct, based on MLH's (public/code-of-conduct.html). */
export const CONDUCT = "/code-of-conduct.html";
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

/* One archive photo, served from Cloudinary. w and h are its shape, so it is never cropped. */
export type Frame = { cap: string; alt: string; src: string; w: number; h: number; pos?: string };
export const CLOUDINARY = "https://res.cloudinary.com/dyiohvauq/image/upload";
export const cld = (src: string, w: number) => `${CLOUDINARY}/c_limit,w_${w},q_auto/${src}`;


const v1 = (n: string, cap: string, alt: string, w = 3, h = 2): Frame => ({ cap, alt, src: `v1/sandbox-v3/v1/v1-${n}.webp`, w, h });
const v2 = (n: string, cap: string, alt: string, w = 16, h = 9): Frame => ({ cap, alt, src: `v1/sandbox-v3/v2/v2-${n}.webp`, w, h });
const v2site = (path: string, cap: string, alt: string, w: number, h: number): Frame => ({ cap, alt, src: path, w, h });

export const EDITIONS: { n: string; name: string; year: string; line: string; stats: { k: string; v: string }[]; frames: Frame[] }[] = [
  {
    n: "01",
    name: "SandBox v1.0",
    year: "March 2025",
    line: "Where it started. Twenty-four hours, eight themes, and dedicated tracks from Polygon, ETHIndia and Aptos.",
    stats: [
      { k: "Applied", v: "1,190+" },
      { k: "Selected", v: "70+" },
      { k: "Prize pool", v: "₹50K+" },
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
    year: "March 2026",
    line: "Went national. Applications from across India, eight themes, and a new AI Security Copilot track.",
    stats: [
      { k: "Applied", v: "1,540+" },
      { k: "Selected", v: "80+" },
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
