/**
 * The internal sales notes at /team/sales-notes: what the onlydevs team says when a client asks
 * "Everyone builds websites. Why you?". Not linked from the site, not in the sitemap, never indexed.
 *
 * Every claim here was checked against the demo hub (od-demo-1) on 26 Nov 2026. "live" means a working demo;
 * "setup" means a preview page on the demo hub (a mock-up) for something we build on request.
 * Content rules from CLAUDE.md still apply (tests/sales-notes.test.ts checks them). WhatsApp appears as one line
 * inside the "fewer no-shows" point and in one pushback answer, never as a headline.
 */
import { SITE } from "./site";

/** The demo hub's own domain. Every demo link on the page starts with it. */
export const DEMO_HOST = "https://demos.onlydevs.co.in";

export function demoLink(path: string): string {
  return `${DEMO_HOST}${path}`;
}

/** What a link shows in print and on screen: the address without "https://". */
export function shortUrl(url: string): string {
  return url.replace(/^https?:\/\//, "").replace(/\/$/, "");
}

/** The demo password for every owner page on the demo hub (od-demo-1 decisions, 25 Nov 2026). Demos only. */
export const DEMO_PASSWORD = "testpass";

export type DemoRef = { label: string; path: string };

export const NOTES_HEAD = {
  eyebrow: "Internal · sales notes",
  title: "Why onlydevs?",
  intro: "What to say when a client asks: \"Everyone builds websites. Why you?\" Every point below is something we have built and can show live.",
  privateNote: "For the onlydevs team only. Anyone with this link can open it, so do not send it to clients.",
  byline: "From the founders, for the team.",
} as const;

/** The cheat sheet at the top. One line each, to glance at during a call. */
export const QUICK_POINTERS: { title: string; line: string }[] = [
  { title: "Saves every lead", line: "Bookings, orders and enquiries land in one list." },
  { title: "AI assistant, day and night", line: "Ogi answers customers from the business's own facts." },
  { title: "Owners ask their data questions", line: "\"What sold best last week?\" Answered in seconds." },
  { title: "Shows which ads work", line: "Every lead is tagged with where it came from." },
  { title: "Fewer no-shows, less phone work", line: "Confirmations, reminders and a link to change the booking." },
  { title: "Built for your industry", line: "Not a template with a new logo." },
  { title: "You own it, we look after it", line: "One-time setup, then a small monthly fee." },
  { title: "Customer data stays private", line: "Owner pages are locked. Each business is kept apart." },
  { title: "Proof, not promises", line: "Every point has a live demo. Open one on the call." },
];

export const SHORT_ANSWER = {
  title: "Say this first",
  lines: [
    "Most people sell you a website.",
    "We give you one that works: it brings customers in, answers them and takes their bookings.",
    "Then it shows you what is working.",
  ],
  then: "Then open one demo that matches their business.",
} as const;

export const PITCH = {
  title: "The 30-second pitch",
  lines: [
    "A website alone just sits there. Ours works for you.",
    "It answers your customers at 2 am, takes their bookings and orders, and saves every lead.",
    "You see which ads actually bring customers.",
    "You can ask your own business a question, like \"what sold best this week?\", and get the answer in seconds.",
    "You own everything, and we look after it every month.",
  ],
} as const;

export type ValuePoint = {
  id: string;
  title: string;
  /** Where it is live today, in a few words. */
  where: string;
  body: string[];
  show: { text: string; links: DemoRef[] };
};

export const VALUE_POINTS: ValuePoint[] = [
  {
    id: "leads",
    title: "No lead gets lost",
    where: "Live: cafe, clinic, Business CRM",
    body: [
      "Every booking, order and enquiry from the website is saved in one place, with the customer's details.",
      "Nothing is buried in a chat or lost in a missed call.",
      "The owner sees them on one private page and moves each one along: new, contacted, confirmed.",
    ],
    show: {
      text: "The clinic dashboard, then the cafe owner page with its enquiries and orders.",
      links: [
        { label: "Clinic dashboard", path: "/clinic/website/admin" },
        { label: "Cafe owner page", path: "/cafe/website/events/admin" },
      ],
    },
  },
  {
    id: "assistant",
    title: "An assistant that answers day and night",
    where: "Live: cafe and clinic websites",
    body: [
      "Ogi, our AI assistant, answers questions at any hour from the business's own facts: timings, prices, services, venues.",
      "It takes a visit request or an event enquiry, and the customer confirms before anything is sent.",
      "It never makes up a price. When it is not sure, it hands over to the staff.",
    ],
    show: {
      text: "On the cafe site, ask Ogi \"How much for a party of 25 in the courtyard?\" It gives the starting price and offers to send an enquiry.",
      links: [{ label: "Cafe website", path: "/cafe/website" }],
    },
  },
  {
    id: "owner",
    title: "Ask your business a question",
    where: "Live: cafe owner page",
    body: [
      "The owner asks Ogi about their own business in plain words.",
      "For example: \"What were sales last week?\", \"What is my best seller?\", \"How many enquiries came from Google Ads?\"",
      "Ogi answers from the real data in seconds. It can only read, never change anything.",
      "It sees only that one business's data, through fixed questions we wrote. The AI never writes its own database queries.",
    ],
    show: {
      text: `Log in to the cafe owner page (password ${DEMO_PASSWORD}) and ask Ogi "What were total sales last week?"`,
      links: [{ label: "Cafe owner page", path: "/cafe/website/events/admin" }],
    },
  },
  {
    id: "sources",
    title: "Know which marketing works",
    where: "Live: clinic dashboard, cafe owner page",
    body: [
      "Every booking and enquiry is tagged with where it came from.",
      "For example Google Ads, Instagram or Facebook ads, Google Maps, Google Search, the website or Ogi.",
      "Staff can mark walk-ins, phone calls and referrals too.",
      "The owner sees which channel brings real customers, and stops paying for ads that do not work.",
    ],
    show: {
      text: "\"Bookings by source\" on the clinic dashboard, and \"Where enquiries come from\" on the cafe owner page.",
      links: [
        { label: "Clinic dashboard", path: "/clinic/website/admin" },
        { label: "Cafe owner page", path: "/cafe/website/events/admin" },
      ],
    },
  },
  {
    id: "no-shows",
    title: "Fewer no-shows, less phone work",
    where: "Live: clinic, Business CRM",
    body: [
      "Customers get a confirmation, a reminder the day before, and a private link to view, change or cancel their booking.",
      "Staff spend less time on the phone, and fewer people forget to turn up.",
      "In the CRM, quiet leads get an automatic follow-up, and a \"due today\" list shows who to call.",
      "In the demo, messages go by WhatsApp, which needs the client's WhatsApp Business setup. Email and SMS work too.",
    ],
    show: {
      text: "Book a visit on the clinic site, then confirm it from the clinic dashboard.",
      links: [
        { label: "Clinic booking", path: "/clinic/website/book" },
        { label: "Clinic dashboard", path: "/clinic/website/admin" },
      ],
    },
  },
  {
    id: "industry",
    title: "Built for your kind of business",
    where: "Live: five industries",
    body: [
      "Not a template with your logo on it.",
      "A cafe gets its menu, online orders, table bookings and party venues with photos.",
      "A clinic gets online booking, a front-desk dashboard and a page where patients manage their visit.",
      "A real estate project gets plans, amenities, answers and a site-visit request.",
      "An event organiser gets our ticketing platform. A sales team gets a CRM for leads, quotes and follow-ups.",
    ],
    show: {
      text: "The demo for the client's own industry. The table below has every link.",
      links: [{ label: "All demos", path: "/" }],
    },
  },
  {
    id: "own",
    title: "You own it, we look after it",
    where: "Every client",
    body: [
      "The domain, the website and the data belong to the client. If they leave, they take them along.",
      "After launch we do not disappear. The monthly fee covers hosting, updates, fixes and help.",
      "The people the client talks to are the people who build it. We reply within one working day.",
    ],
    show: {
      text: "Say: a one-time setup plus a small monthly fee, quoted after a free call.",
      links: [],
    },
  },
  {
    id: "private",
    title: "Customer data stays private",
    where: "Every demo with an owner page",
    body: [
      "Owner pages are password protected.",
      "Each business's data is kept apart from every other business, down to the database.",
      "The AI assistant sees only that one business's data, and it cannot change it.",
      "We collect only what the business needs. We never sell or share it.",
    ],
    show: {
      text: "Say: this matters most to clinics and anyone who keeps customer details.",
      links: [],
    },
  },
];

export type DemoRow = { industry: string; what: string; path: string; password?: boolean };

/** Every live demo worth opening on a call, by industry. Owner pages need the demo password. */
export const DEMO_ROWS: DemoRow[] = [
  { industry: "Cafe and restaurant", what: "Website with menu, order tray, table booking and Ogi", path: "/cafe/website" },
  { industry: "Cafe and restaurant", what: "Party and event venues with photos and an enquiry form", path: "/cafe/website/events" },
  { industry: "Cafe and restaurant", what: "Owner page: enquiries, web orders, sales, sources and owner Ogi", path: "/cafe/website/events/admin", password: true },
  { industry: "Clinic", what: "Website with online booking and Ogi", path: "/clinic/website" },
  { industry: "Clinic", what: "Front-desk dashboard: bookings, patients, sources, message status", path: "/clinic/website/admin", password: true },
  { industry: "Real estate", what: "Project website: plans, amenities, answers, site-visit request", path: "/real-estate/website" },
  { industry: "Events and ticketing", what: "Our ticketing platform (the demo is called ShowSalsa)", path: "/ticketing-platform/ticketing-platform" },
  { industry: "Business CRM", what: "CRM: leads, quotes, follow-ups and sales", path: "/tiles/crm", password: true },
  { industry: "Every industry", what: "The demo site, with every industry and preview", path: "/" },
];

export type OfferStatus = "live" | "setup";
export type Offer = { name: string; line: string; status: OfferStatus; path?: string };
export type OfferGroup = { title: string; items: Offer[] };

export const STATUS_LABEL: Record<OfferStatus, string> = { live: "Live demo", setup: "We can set up" };

/**
 * What we sell, by industry. "live" items have a working demo. "setup" items have a preview page (a mock-up)
 * on the demo hub, or are services on the company site with no demo of their own.
 */
export const OFFERS: OfferGroup[] = [
  {
    title: "Every business",
    items: [
      { name: "Website", line: "Fast, works on phones, built to be found on Google.", status: "live", path: "/cafe/website" },
      { name: "Google Business Profile", line: "Hours, photos, services and fresh reviews on Google Maps.", status: "setup", path: "/cafe/google-business-profile" },
      { name: "AI assistant (Ogi)", line: "Answers questions and takes requests on the website.", status: "live", path: "/clinic/website" },
      { name: "Reminders and updates", line: "Confirmations, reminders and follow-ups, sent for you.", status: "live", path: "/clinic/website/book" },
      { name: "Dashboard", line: "Bookings, orders, leads and sales on one screen.", status: "live", path: "/clinic/website/admin" },
      { name: "Custom software", line: "Something only this business needs, built around how it works.", status: "setup" },
    ],
  },
  {
    title: "Cafe and restaurant",
    items: [
      { name: "Menu website with online orders", line: "Orders from the website are saved before they reach the cafe.", status: "live", path: "/cafe/website" },
      { name: "Party and event venues", line: "Venue pages with photos, a starting price and an enquiry form.", status: "live", path: "/cafe/website/events" },
      { name: "Owner page with owner Ogi", line: "Enquiries, orders, sales and sources, plus questions in plain words.", status: "live", path: "/cafe/website/events/admin" },
      { name: "Digital menu with QR", line: "Guests scan a table QR and see today's menu.", status: "setup", path: "/cafe/digital-menu-qr" },
      { name: "Offers and loyalty", line: "A digital stamp card and simple offers for regulars.", status: "setup", path: "/cafe/offers-and-loyalty" },
      { name: "Daily sales summary", line: "One message each night: sales, orders and best sellers.", status: "setup", path: "/cafe/daily-sales-summary" },
    ],
  },
  {
    title: "Clinic",
    items: [
      { name: "Online booking", line: "Patients pick a slot themselves, any time.", status: "live", path: "/clinic/website/book" },
      { name: "Front-desk dashboard", line: "Needs action, today, upcoming, patients, notes and sources.", status: "live", path: "/clinic/website/admin" },
      { name: "Patient's own visit page", line: "A private link to view, change or cancel a visit.", status: "live" },
      { name: "Online consultations", line: "Patients book a video or phone slot.", status: "setup", path: "/clinic/online-consultations" },
      { name: "Offers and packages", line: "Clear packages that bring patients in and back.", status: "setup", path: "/clinic/offers-and-packages" },
      { name: "Patient records", line: "Reports and visit history, shared with the patient's consent.", status: "setup", path: "/clinic/patient-records" },
    ],
  },
  {
    title: "Real estate",
    items: [
      { name: "Project website", line: "Plans, amenities, gallery, answers and an enquiry form.", status: "live", path: "/real-estate/website" },
      { name: "Site visit booking", line: "Buyers pick a visit slot and get a reminder.", status: "setup", path: "/real-estate/site-visit-booking" },
      { name: "Digital brochure", line: "Plans and the site plan on one link, and see who opens it.", status: "setup", path: "/real-estate/digital-brochure" },
      { name: "Lead dashboard", line: "Every lead with its source and where it stands.", status: "setup", path: "/real-estate/lead-dashboard" },
    ],
  },
  {
    title: "Events and ticketing",
    items: [
      { name: "Our ticketing platform", line: "Listings, search, ticket types, discount codes, passes, list your event.", status: "live", path: "/ticketing-platform/ticketing-platform" },
      { name: "Event page", line: "One fast page per show, ready for ads and social posts.", status: "setup", path: "/ticketing-platform/event-page" },
      { name: "Early bird offers", line: "Prices that open and close by date or seats left.", status: "setup", path: "/ticketing-platform/early-bird-offers" },
      { name: "Organiser dashboard", line: "Sales, seats left and check-ins for every show.", status: "setup", path: "/ticketing-platform/organiser-dashboard" },
    ],
  },
  {
    title: "Business CRM",
    items: [
      { name: "CRM", line: "Leads by mobile number, quotes, follow-ups, and sold leads become customers.", status: "live", path: "/tiles/crm" },
      { name: "Quotes in minutes", line: "An area calculator, a printable quote link, and a reminder if the buyer goes quiet.", status: "live", path: "/tiles/crm" },
      { name: "Digital catalogue", line: "The whole range on one link and a QR at the counter.", status: "setup", path: "/tiles/digital-catalogue" },
      { name: "Sales dashboard", line: "Quotes sent, quotes sold and best sellers for the day.", status: "setup", path: "/tiles/sales-dashboard" },
    ],
  },
];

export const PUSHBACKS: { q: string; a: string[] }[] = [
  {
    q: "We already have a website.",
    a: [
      "Good. We can add bookings, saved leads and Ogi to it, or replace it step by step.",
      "We look at what they have on the free call.",
    ],
  },
  {
    q: "I can build a website myself with a website builder.",
    a: [
      "They can build pages. Saved leads, a dashboard, an assistant and someone to look after it are the hard part.",
      "They run the business. We run the software.",
    ],
  },
  {
    q: "I already get customers on WhatsApp.",
    a: [
      "Keep it. Chat is one channel.",
      "The website catches people searching Google at night, saves their details and shows where they came from. Chats get lost; saved leads do not.",
    ],
  },
  {
    q: "AI might say something wrong to my customers.",
    a: [
      "Ogi answers only from facts the business gives us, and never invents a price.",
      "It passes anything it is unsure about to the staff. Requests go through only after the customer confirms.",
    ],
  },
  {
    q: "How much does it cost?",
    a: ["A one-time setup plus a small monthly fee.", "We quote after a free call, once we know what they need."],
  },
  {
    q: "How long does it take?",
    a: ["Most kits go live in a few weeks. Bigger builds take longer.", "We give a clear date after the free call."],
  },
  {
    q: "What happens after it is live?",
    a: ["We stay. Changes, updates and hosting are covered by the monthly fee.", "They talk to the same people who built it."],
  },
];

export const HONEST = {
  title: "Keep it honest",
  items: [
    "Every demo business, person and number is made up. Say so if asked.",
    "Owner Ogi is on the cafe demo only. The clinic version comes later.",
    "The real estate demo sends enquiries to a chat, not to a saved list. Its lead list is a preview.",
    "The ticketing demo does not save bookings to a server. Its passes show a QR icon, not a real code.",
    "\"We can set up\" items are preview pages, not working demos. Do not show them as live.",
    "We have no client results yet. Never promise results in numbers, like a percentage more bookings.",
    "Never quote a price. It is price on call, after a free call.",
  ],
} as const;

export const CONTACT = {
  title: "Send clients here",
  book: { label: "Book a free call", url: `${SITE.url}/book` },
  email: SITE.email,
  line: "This is the only contact we give clients.",
} as const;

export const SECTIONS = [
  { id: "pointers", label: "Quick pointers" },
  { id: "say", label: "What to say" },
  { id: "detail", label: "The detail" },
  { id: "demos", label: "Live demos" },
  { id: "offers", label: "What we sell" },
  { id: "pushback", label: "Pushback" },
  { id: "honest", label: "Keep it honest" },
] as const;
