import type { Metadata } from "next";
import Image from "next/image";
import type { ReactNode } from "react";
import { Container, ExternalLink, cx } from "@/components/site/ui";
import {
  CONTACT,
  DEMO_PASSWORD,
  DEMO_ROWS,
  HONEST,
  NOTES_HEAD,
  OFFERS,
  PITCH,
  PUSHBACKS,
  QUICK_POINTERS,
  SECTIONS,
  SHORT_ANSWER,
  STATUS_LABEL,
  VALUE_POINTS,
  demoLink,
  shortUrl,
  type OfferStatus,
} from "@/lib/salesNotes";
import { SITE } from "@/lib/site";

/**
 * Internal sales notes for the onlydevs team. Hidden: not in the nav, footer or sitemap; noindex here and an
 * X-Robots-Tag in next.config.ts. No robots.txt line, because a Disallow line would list the path for anyone to read.
 * No password (Abhinav, 26 Nov 2026): anyone with the link can open it. Prints cleanly on A4 (app/globals.css).
 */
export const metadata: Metadata = {
  title: "Sales notes",
  description: "Internal notes for the onlydevs team.",
  robots: { index: false, follow: false, nocache: true, googleBot: { index: false, follow: false } },
};

const H2 = "text-2xl font-bold tracking-tight text-balance sm:text-4xl print:text-[17pt]";
const CARD = "rounded-3xl border border-line bg-card p-5 sm:p-8 print:break-inside-avoid print:rounded-xl print:p-4";
/** A card that may split across printed pages (its rows still keep together). */
const CARD_SPLIT = "rounded-3xl border border-line bg-card p-5 sm:p-8 print:rounded-xl print:p-4";
const BODY = "text-base text-ink/90 sm:text-lg print:text-[10.5pt]";
const LINK = "font-semibold break-words text-brand underline decoration-brand-line underline-offset-4 hover:text-brand-strong";

function Section({ id, title, intro, newPage, children }: { id: string; title: string; intro?: string; newPage?: boolean; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={cx("pt-14 sm:pt-20", newPage ? "print:break-before-page print:pt-0" : "print:pt-6")}>
      <h2 id={`${id}-title`} className={cx(H2, "print:break-after-avoid")}>
        {title}
      </h2>
      {intro ? <p className="mt-3 max-w-3xl text-base text-muted sm:text-lg print:text-[10.5pt]">{intro}</p> : null}
      <div className="mt-6 sm:mt-8 print:mt-3">{children}</div>
    </section>
  );
}

/** A link to the demo hub. On screen it opens in a new tab; in print, the full address follows the label. */
function DemoLink({ path, children }: { path: string; children?: ReactNode }) {
  const url = demoLink(path);
  return (
    <ExternalLink href={url} className={LINK}>
      {children ?? shortUrl(url)}
      {children ? <span className="hidden print:inline font-normal text-muted"> ({shortUrl(url)})</span> : null}
    </ExternalLink>
  );
}

function StatusTag({ status }: { status: OfferStatus }) {
  return (
    <span
      className={cx(
        "inline-flex shrink-0 items-center rounded-full px-2.5 py-0.5 text-xs font-semibold whitespace-nowrap print:border print:text-[8pt]",
        status === "live" ? "bg-brand text-white print:border-brand" : "border border-line bg-canvas text-ink/80",
      )}
    >
      {STATUS_LABEL[status]}
    </span>
  );
}

export default function SalesNotesPage() {
  return (
    <div className="sales-notes pb-24 print:pb-0">
      {/* Print only: the site header is hidden in print, so the page carries its own logo. */}
      <div className="hidden items-center justify-between border-b border-line pb-3 print:flex">
        <Image src="/brand/onlydevs-wordmark.png" alt={SITE.name} width={1256} height={440} loading="eager" className="h-9 w-auto" />
        <p className="text-[9pt] text-muted">{NOTES_HEAD.eyebrow}</p>
      </div>

      <Container className="pt-10 sm:pt-16 print:max-w-none print:px-0 print:pt-5">
        <p className="flex items-center gap-2 text-sm font-semibold text-brand print:hidden">
          <span aria-hidden className="size-2 rounded-full bg-brand" />
          {NOTES_HEAD.eyebrow}
        </p>
        <h1 className="mt-4 text-4xl font-bold tracking-tight text-balance sm:text-6xl print:mt-0 print:text-[26pt]">{NOTES_HEAD.title}</h1>
        <p className="mt-5 max-w-3xl text-lg text-muted text-pretty sm:text-xl print:mt-2 print:text-[11pt]">{NOTES_HEAD.intro}</p>
        <p className="mt-5 inline-flex max-w-3xl rounded-2xl border border-brand-line bg-brand-soft px-4 py-3 text-sm font-medium text-ink print:mt-3 print:text-[9pt]">
          {NOTES_HEAD.privateNote}
        </p>

        <p className="mt-5 print:hidden">
          <a
            href="/team/onlydevs-sales-notes.pdf"
            download
            className="inline-flex min-h-11 items-center gap-2 rounded-full bg-brand px-5 text-sm font-semibold text-white hover:bg-brand/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
          >
            Download PDF
          </a>
        </p>

        <nav aria-label="On this page" className="mt-8 print:hidden">
          <ul className="flex flex-wrap gap-2">
            {SECTIONS.map((s) => (
              <li key={s.id}>
                <a href={`#${s.id}`} className="inline-flex min-h-10 items-center rounded-full border border-line bg-card px-4 text-sm font-medium text-ink/80 hover:border-brand-line hover:text-brand">
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* 1. The cheat sheet. */}
        <section id="pointers" aria-labelledby="pointers-title" className="pt-10 sm:pt-14 print:pt-5">
          <div className="rounded-3xl bg-ink p-5 text-white sm:p-10 print:break-inside-avoid print:rounded-xl print:border print:border-ink print:bg-white print:p-4 print:text-ink">
            <h2 id="pointers-title" className="text-2xl font-bold tracking-tight sm:text-3xl print:text-[15pt]">
              Quick pointers
            </h2>
            <p className="mt-2 text-sm text-white/70 sm:text-base print:text-[9.5pt] print:text-muted">Glance at these on a call. Detail is further down.</p>
            <ol className="mt-6 grid gap-x-8 gap-y-4 sm:grid-cols-2 lg:grid-cols-3 print:mt-3 print:grid-cols-2 print:gap-y-2">
              {QUICK_POINTERS.map((p, i) => (
                <li key={p.title} className="flex gap-3">
                  <span
                    aria-hidden
                    className="flex size-7 shrink-0 items-center justify-center rounded-full bg-brand text-sm font-bold text-white print:size-5 print:text-[8pt] print:[print-color-adjust:exact]"
                  >
                    {i + 1}
                  </span>
                  <p className="min-w-0 text-base leading-snug print:text-[10pt]">
                    <strong className="font-bold">{p.title}.</strong> <span className="text-white/75 print:text-ink/80">{p.line}</span>
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* 2. What to say. */}
        <Section id="say" title="What to say">
          <div className="grid gap-5 lg:grid-cols-2 print:grid-cols-2 print:gap-3">
            <div className={CARD}>
              <h3 className="text-lg font-bold sm:text-xl print:text-[12pt]">{SHORT_ANSWER.title}</h3>
              <p className={cx(BODY, "mt-3 print:mt-1.5")}>{SHORT_ANSWER.lines.join(" ")}</p>
              <p className="mt-3 text-sm text-muted print:mt-1.5 print:text-[9pt]">{SHORT_ANSWER.then}</p>
            </div>
            <div className={CARD}>
              <h3 className="text-lg font-bold sm:text-xl print:text-[12pt]">{PITCH.title}</h3>
              <blockquote className={cx(BODY, "mt-3 border-l-4 border-brand pl-4 print:mt-1.5")}>&ldquo;{PITCH.lines.join(" ")}&rdquo;</blockquote>
            </div>
          </div>
        </Section>

        {/* 3. The detail behind each pointer. */}
        <Section id="detail" newPage title="The detail" intro="Eight ways we add value. Each one says where it is live and what to show.">
          <ol className="grid gap-5 lg:grid-cols-2 print:block print:space-y-3">
            {VALUE_POINTS.map((point, i) => (
              <li key={point.id} id={point.id} className={CARD}>
                <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                  <h3 className="text-xl font-bold tracking-tight sm:text-2xl print:text-[12.5pt]">
                    <span className="text-brand">{i + 1}.</span> {point.title}
                  </h3>
                  <span className="text-sm font-medium text-muted print:text-[9pt]">{point.where}</span>
                </div>
                <ul className="mt-3 space-y-2 print:mt-1.5 print:space-y-0.5">
                  {point.body.map((line) => (
                    <li key={line} className={cx(BODY, "flex gap-3")}>
                      <span aria-hidden className="mt-2.5 size-1.5 shrink-0 rounded-full bg-brand print:mt-[0.55em] print:[print-color-adjust:exact]" />
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-4 rounded-2xl bg-canvas p-4 print:mt-2 print:border print:border-line print:bg-white print:p-2.5">
                  <p className="text-sm text-ink sm:text-base print:text-[9.5pt]">
                    <strong className="font-semibold">{point.show.text.startsWith("Say:") ? "" : "Show: "}</strong>
                    {point.show.text}
                  </p>
                  {point.show.links.length ? (
                    <ul className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-sm print:block print:text-[9pt]">
                      {point.show.links.map((link) => (
                        <li key={link.path}>
                          <DemoLink path={link.path}>{link.label}</DemoLink>
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </div>
              </li>
            ))}
          </ol>
        </Section>

        {/* 4. Live demos. A stacked list, not a table, so it fits a phone. */}
        <Section id="demos" title="Live demos to show" intro={`Open the one that matches the client. Owner pages use the demo password ${DEMO_PASSWORD}.`}>
          <ul className="divide-y divide-line overflow-hidden rounded-3xl border border-line bg-card print:rounded-xl">
            {DEMO_ROWS.map((row) => (
              <li key={row.path} className="grid gap-1 p-4 sm:grid-cols-[12rem_1fr] sm:gap-6 sm:px-8 sm:py-5 print:grid-cols-[9rem_1fr] print:gap-3 print:break-inside-avoid print:px-4 print:py-2">
                <p className="text-sm font-semibold text-brand print:text-[9.5pt]">{row.industry}</p>
                <div className="min-w-0">
                  <p className="text-base text-ink sm:text-lg print:text-[10pt]">
                    {row.what}
                    {row.password ? <span className="ml-2 text-sm text-muted print:text-[9pt]">(password {DEMO_PASSWORD})</span> : null}
                  </p>
                  <p className="mt-1 text-sm print:mt-0 print:text-[9pt]">
                    <DemoLink path={row.path} />
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </Section>

        {/* 5. Everything we sell, live or set up on request. */}
        <Section
          id="offers"
          title="What we sell"
          intro={`"${STATUS_LABEL.live}" has a working demo. "${STATUS_LABEL.setup}" has a preview page or is built on request.`}
        >
          <div className="grid gap-5 lg:grid-cols-2 print:block print:space-y-3">
            {OFFERS.map((group) => (
              <section key={group.title} aria-label={group.title} className={CARD_SPLIT}>
                <h3 className="text-xl font-bold tracking-tight sm:text-2xl print:break-after-avoid print:text-[12.5pt]">{group.title}</h3>
                <ul className="mt-4 space-y-3 print:mt-1.5 print:space-y-1.5">
                  {group.items.map((item) => (
                    <li key={item.name} className="print:break-inside-avoid">
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                        <span className="text-base font-semibold sm:text-lg print:text-[10.5pt]">{item.name}</span>
                        <StatusTag status={item.status} />
                      </div>
                      <p className="mt-0.5 text-sm text-muted sm:text-base print:text-[9.5pt]">
                        {item.line}
                        {item.path ? (
                          <>
                            {" "}
                            <span className="print:block">
                              <DemoLink path={item.path}>{item.status === "live" ? "Open" : "Preview"}</DemoLink>
                            </span>
                          </>
                        ) : null}
                      </p>
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
        </Section>

        {/* 6. Pushback. */}
        <Section id="pushback" title="When clients push back">
          <dl className="grid gap-5 lg:grid-cols-2 print:block print:space-y-2">
            {PUSHBACKS.map((p) => (
              <div key={p.q} className={CARD}>
                <dt className="text-lg font-bold sm:text-xl print:text-[11pt]">&ldquo;{p.q}&rdquo;</dt>
                <dd className={cx(BODY, "mt-2 print:mt-1")}>{p.a.join(" ")}</dd>
              </div>
            ))}
          </dl>
        </Section>

        {/* 7. Honesty and contact. */}
        <Section id="honest" title={HONEST.title}>
          <div className="grid gap-5 lg:grid-cols-[2fr_1fr] print:block print:space-y-3">
            <div className="rounded-3xl border-2 border-brand bg-brand-soft p-5 sm:p-8 print:break-inside-avoid print:rounded-xl print:bg-white print:p-4">
              <ul className="space-y-3 print:space-y-1">
                {HONEST.items.map((item) => (
                  <li key={item} className={cx(BODY, "flex gap-3")}>
                    <span aria-hidden className="mt-2.5 size-2 shrink-0 rounded-full bg-brand print:mt-[0.5em] print:[print-color-adjust:exact]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className={CARD}>
              <h3 className="text-lg font-bold sm:text-xl print:text-[12pt]">{CONTACT.title}</h3>
              <p className={cx(BODY, "mt-3 print:mt-1")}>
                <ExternalLink href={CONTACT.book.url} className={LINK}>
                  {shortUrl(CONTACT.book.url)}
                </ExternalLink>
              </p>
              <p className={cx(BODY, "mt-2 print:mt-0.5")}>
                <a href={`mailto:${CONTACT.email}`} className={LINK}>
                  {CONTACT.email}
                </a>
              </p>
              <p className="mt-3 text-sm text-muted print:mt-1 print:text-[9pt]">{CONTACT.line}</p>
            </div>
          </div>
          <p className="mt-10 text-sm text-muted print:mt-4 print:text-[9pt]">{NOTES_HEAD.byline}</p>
        </Section>
      </Container>
    </div>
  );
}
