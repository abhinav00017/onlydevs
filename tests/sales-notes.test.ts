// @vitest-environment node
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import { metadata } from "@/app/team/sales-notes/page";
import robots from "@/app/robots";
import sitemap from "@/app/sitemap";
import nextConfig from "@/next.config";
import { FOOTER, NAV } from "@/lib/content";
import * as notes from "@/lib/salesNotes";
import { SITE } from "@/lib/site";

/** Every string the notes export, plus every demo link the page builds. */
function collectStrings(value: unknown, out: string[] = []): string[] {
  if (typeof value === "string") out.push(value);
  else if (Array.isArray(value)) value.forEach((v) => collectStrings(v, out));
  else if (value && typeof value === "object") Object.values(value).forEach((v) => collectStrings(v, out));
  return out;
}

const { demoLink, shortUrl, ...data } = notes;
const text = collectStrings(data).join("\n");
const paths = [
  ...notes.DEMO_ROWS.map((r) => r.path),
  ...notes.VALUE_POINTS.flatMap((p) => p.show.links.map((l) => l.path)),
  ...notes.OFFERS.flatMap((g) => g.items.flatMap((i) => (i.path ? [i.path] : []))),
];

describe("/team/sales-notes stays hidden", () => {
  it("is noindex, nofollow", () => {
    expect(metadata.robots).toMatchObject({ index: false, follow: false });
  });

  it("is not in the sitemap, the nav or the footer", () => {
    expect(sitemap().some((e) => e.url.includes("/team"))).toBe(false);
    expect([...NAV, ...FOOTER.more].some((l) => l.href.startsWith("/team"))).toBe(false);
  });

  it("is not named in robots.txt, which anyone can read", () => {
    expect(JSON.stringify(robots())).not.toMatch(/team|sales/);
  });

  it("sends X-Robots-Tag noindex", async () => {
    const rule = (await nextConfig.headers!()).find((r) => r.source === "/team/:path*");
    expect(rule?.headers).toContainEqual({ key: "X-Robots-Tag", value: "noindex, nofollow" });
  });

  it("hides the bottom bar and the Ogi chat button there", () => {
    for (const file of ["components/site/BottomBar.tsx", "components/ogi/OgiLauncher.tsx"]) {
      expect(readFileSync(resolve(process.cwd(), file), "utf8"), file).toMatch(/pathname\.startsWith\("\/team\/"\)/);
    }
  });
});

describe("sales notes copy follows the content rules", () => {
  it("links only to the demo hub, over https", () => {
    for (const path of paths) expect(demoLink(path)).toMatch(/^https:\/\/demos\.onlydevs\.co\.in\//);
    expect(shortUrl(demoLink("/cafe/website"))).toBe("demos.onlydevs.co.in/cafe/website");
  });

  it("keeps WhatsApp a minor detail: one line in the no-shows point and one pushback", () => {
    expect(notes.QUICK_POINTERS.map((p) => `${p.title} ${p.line}`).join("\n")).not.toMatch(/whatsapp/i);
    expect(notes.VALUE_POINTS.map((p) => p.title).join("\n")).not.toMatch(/whatsapp/i);
    const lines = collectStrings(data).filter((s) => /whatsapp/i.test(s));
    expect(lines).toHaveLength(2);
    expect(notes.VALUE_POINTS.find((p) => p.id === "no-shows")!.body.filter((l) => /whatsapp/i.test(l))).toHaveLength(1);
  });

  it("uses no email but the onlydevs one and shows no phone number", () => {
    for (const email of text.match(/[\w.+-]+@[\w-]+\.[\w.]+/g) ?? []) expect(email).toBe(SITE.email);
    expect(text).not.toMatch(/\+?\d[\d\s-]{7,}\d/);
  });

  it("shows no prices and makes up no results", () => {
    expect(text).not.toMatch(/[₹€£$]\s*\d|\bRs\.?\s*\d|\bINR\b/i);
    expect(text).not.toMatch(/\d+\s*%|\d+\s*\+|testimonial|trusted by/i);
  });

  it("says Business CRM, never tile showrooms, and speaks as the founders", () => {
    expect(text.replace(/\/tiles\/[\w-]+/g, "")).not.toMatch(/\btiles?\b/i);
    expect(text).not.toMatch(/\bfounder\b(?!s)/i);
    expect(text).not.toMatch(/gowthami/i);
  });

  it("names ShowSalsa only as the demo", () => {
    for (const m of text.matchAll(/ShowSalsa/g)) expect(text.slice(Math.max(0, m.index - 40), m.index + 20)).toMatch(/demo/i);
  });

  it("marks every offer live or set up", () => {
    for (const item of notes.OFFERS.flatMap((g) => g.items)) {
      expect(["live", "setup"]).toContain(item.status);
    }
  });
});
