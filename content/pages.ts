import { site } from "./site";

export type PageContent = {
  path: string;
  title: string;
  description: string;
  /** Owner's trust line, shown above the client banner. */
  trust: string;
  /** Headline split so one phrase can carry the highlight. */
  headline: { before: string; highlight: string; after: string };
  subhead: string;
  cta: { label: string; href: string };
};

// Headlines and trust lines are the owner's, from the previous site. The first
// sentence of each subhead is from his sales deck; the list after it is from the
// previous site ("#1 Rated" removed because no rating source is cited).
const frontEnd = "We scale the front end of your business, using proven systems for appointment booking and sales.";

export const home: PageContent = {
  path: "/",
  title: "LeadSparker | Use tried & tested processes to grow your business",
  description: `${frontEnd} Lead Gen, Sales, Strategy, Hiring, Offer Creation, and more.`,
  trust: "Battle tested by 200+ Successful Founders",
  headline: { before: "Use ", highlight: "tried & tested", after: " processes to grow your business exponentially" },
  subhead: `${frontEnd} Lead Gen, Sales, Strategy, Hiring, Offer Creation, and more.`,
  cta: { label: "Book a demo", href: site.links.calendly },
};

export const twoX: PageContent = {
  path: "/2x-business-growth",
  title: "Use AI to double growth for your business | LeadSparker",
  description: `${frontEnd} AI Lead Gen, AI Sales, AI Strategy, AI Hiring, AI Offer Creation, and more.`,
  trust: "Trusted by 200+ Founders & Companies",
  headline: { before: "Get an unfair advantage by using AI to ", highlight: "double growth", after: " for your business" },
  subhead: `${frontEnd} AI Lead Gen, AI Sales, AI Strategy, AI Hiring, AI Offer Creation, and more.`,
  cta: { label: "Apply Now", href: site.links.jotform },
};
