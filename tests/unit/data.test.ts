import { describe, expect, it } from "vitest";
import {
  ANNOUNCEMENTS,
  DIRECTIONS,
  cld,
  EDITIONS,
  EVENT,
  FAQ,
  GMAP_LINK,
  gmapAt,
  LIVE_PHASES,
  LOOP,
  NAV,
  PILLARS,
  PARTNER_WAYS,
  TAPE,
  ZONES,
} from "../../src/data";

/* The site's copy and sample data. These tests stop an edit from breaking
   the facts the page relies on: counts, order, and links. */

describe("problem statements", () => {
  it("has six statements, ending with open source and open innovation", () => {
    expect(ZONES).toHaveLength(6);
    expect(ZONES.slice(-2).map((z) => z.name)).toEqual(["Open source", "Open innovation"]);
  });

  it("gives every territory a unique name, a short name, a body, and three tags", () => {
    expect(new Set(ZONES.map((z) => z.name)).size).toBe(ZONES.length);
    for (const z of ZONES) {
      expect(z.name.trim()).not.toBe("");
      expect(z.short.trim()).not.toBe("");
      expect(z.short.length).toBeLessThanOrEqual(24);
      expect(z.body.trim()).not.toBe("");
      expect(z.tags).toHaveLength(3);
    }
  });
});

describe("live schedule", () => {
  it("has a valid hour zero and a 24-hour event", () => {
    expect(Number.isNaN(Date.parse(EVENT.start))).toBe(false);
    expect(EVENT.hours).toBe(24);
  });

  it("covers hour 0 to hour 24 with no gaps or overlaps", () => {
    expect(LIVE_PHASES[0].from).toBe(0);
    expect(LIVE_PHASES[LIVE_PHASES.length - 1].to).toBe(EVENT.hours);
    for (let i = 1; i < LIVE_PHASES.length; i++) {
      expect(LIVE_PHASES[i].from).toBe(LIVE_PHASES[i - 1].to);
    }
    for (const p of LIVE_PHASES) expect(p.to).toBeGreaterThan(p.from);
  });

  it("gives every phase a unique number and name", () => {
    expect(new Set(LIVE_PHASES.map((p) => p.n)).size).toBe(LIVE_PHASES.length);
    expect(new Set(LIVE_PHASES.map((p) => p.name)).size).toBe(LIVE_PHASES.length);
  });

  it("keeps announcements in order and inside the event", () => {
    const times = ANNOUNCEMENTS.map((a) => a.at);
    expect([...times].sort((a, b) => a - b)).toEqual(times);
    expect(new Set(times).size).toBe(times.length);
    for (const t of times) {
      expect(t).toBeGreaterThanOrEqual(0);
      expect(t).toBeLessThan(EVENT.hours);
    }
  });
});

describe("other sections", () => {
  it("keeps the loop as Build, Break, Experiment, Repeat", () => {
    expect(LOOP.map((l) => l.word)).toEqual(["Build", "Break", "Experiment", "Repeat"]);
  });

  it("has three pillars", () => {
    expect(PILLARS).toHaveLength(3);
  });

  it("has unique FAQ questions", () => {
    expect(new Set(FAQ.map((f) => f.q)).size).toBe(FAQ.length);
    expect(FAQ.length).toBeGreaterThanOrEqual(5);
  });

  it("lists unique ways to partner, each with a description", () => {
    expect(PARTNER_WAYS.length).toBeGreaterThanOrEqual(3);
    expect(new Set(PARTNER_WAYS.map((w) => w.name)).size).toBe(PARTNER_WAYS.length);
    for (const w of PARTNER_WAYS) expect(w.text.length).toBeGreaterThan(10);
  });

  it("has two past editions with unique frame captions", () => {
    expect(EDITIONS.map((e) => e.name)).toEqual(["SandBox v1.0", "SandBox v2.0"]);
    for (const e of EDITIONS) {
      expect(e.frames.length).toBeGreaterThanOrEqual(6);
      expect(new Set(e.frames.map((f) => f.cap)).size).toBe(e.frames.length);
    }
  });

  it("serves every edition's photos from Cloudinary as unique WebP files with alt text", () => {
    const photos = EDITIONS.flatMap((e) => e.frames);
    expect(photos.length).toBe(38);
    for (const f of photos) {
      expect(f.src).toMatch(/\.webp$/);
      expect(f.alt?.length).toBeGreaterThan(10);
      expect(cld(f.src!, 800)).toMatch(/^https:\/\/res\.cloudinary\.com\/[^/]+\/image\/upload\/c_limit,w_800,q_auto\//);
    }
    expect(new Set(photos.map((f) => f.src)).size).toBe(photos.length);
  });

});

describe("tape", () => {
  it("has a non-empty tape with unique phrases", () => {
    expect(TAPE.length).toBeGreaterThan(0);
    expect(new Set(TAPE).size).toBe(TAPE.length);
  });
});

describe("links", () => {
  it("points every nav link at an in-page anchor", () => {
    for (const n of NAV) expect(n.href).toMatch(/^#[a-z]+$/);
    expect(new Set(NAV.map((n) => n.href)).size).toBe(NAV.length);
  });

  it("uses https for every external link", () => {
    for (const url of [DIRECTIONS, GMAP_LINK, gmapAt(16), gmapAt(17, true)]) {
      expect(new URL(url).protocol).toBe("https:");
    }
  });

  it("embeds Google Maps through the embed path, which allows framing", () => {
    expect(gmapAt(16).startsWith("https://www.google.com/maps/embed?")).toBe(true);
    expect(gmapAt(17, true)).toContain("!5e1");
  });
});
