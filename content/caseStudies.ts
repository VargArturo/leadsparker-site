import type { StaticImageData } from "next/image";
import steveShot from "@/public/evidence/steve.png";
import kostasShot from "@/public/evidence/kostas.png";
import jaredShot from "@/public/evidence/jared.png";
import drew from "@/public/people/drew.jpg";
import steve from "@/public/people/steve.jpg";
import kostas from "@/public/people/kostas.jpg";
import jared from "@/public/people/jared.jpg";
import diego from "@/public/people/diego.jpg";
import scott from "@/public/people/scott.jpg";
import roy from "@/public/people/roy.jpg";
import muhammad from "@/public/people/muhammad.jpg";

type Figure = { value: string; label: string };

export type Story = {
  id: string;
  /** Short name used on the owner's slides ("Transformation 1: Drew"). */
  first: string;
  name: string;
  /** Role and company, where the source slides show them. */
  title: string;
  company: string;
  location?: string;
  photo: StaticImageData;
  before: string;
  metric: string;
  metricLabel: string;
  /** Second result from the slide, if it has one. */
  second?: Figure;
  /** A result on the slide that is not a number. */
  also?: string;
  timeframe: string;
  /** "About the client", from the client's profile line and the slide captions. */
  does?: string;
  sellsTo?: string;
  /** The owner's own description of the engagement, from his decks. */
  notes: string[];
  /** Weekly series from the client's tracker, drawn as a chart. */
  chart?: { title: string; values: number[]; source: string };
  /** Screenshot of the client's own sheet or CRM. */
  evidence?: { image: StaticImageData; caption: string };
};

// Every figure and note is taken from the owner's transformation slides and decks.
// NOTE: Drew's pipeline figure is $100k on the old /2x-business-growth page and
// $400k on the old home page and sales deck. The lower figure is used until the
// owner confirms which is right.
export const stories: Story[] = [
  {
    id: "drew",
    first: "Drew",
    name: "Drew Tabbert",
    title: "Partner @ Bridgepointe",
    company: "Bridgepointe",
    location: "Irvine, California",
    photo: drew,
    before: "No lead gen system, 0 leads a month",
    metric: "40",
    metricLabel: "leads a month",
    second: { value: "$100k", label: "in pipeline per month" },
    timeframe: "3 months",
    does: "Enterprise Technology Advisor & Matchmaker",
    sellsTo: "CXOs of SMEs, enterprises, corporates and startups",
    notes: [
      "Autopilot meetings with CXOs of SMEs, enterprises, corporates and startups.",
      "Our long term client deals exclusively with CIOs, CTOs and CISOs.",
    ],
    chart: {
      title: "Interested leads and deals per week",
      values: [3, 3, 8, 10, 2, 6, 10, 6, 5, 5, 4, 6, 8, 12, 8, 11],
      source: "Client lead tracker (Bridgepointe)",
    },
  },
  {
    id: "steve",
    first: "Steve",
    name: "Steve Mitchell",
    title: "Matter of Fact Software",
    company: "Matter of Fact Software",
    photo: steve,
    before: "No lead gen system, 0 leads a month",
    metric: "10",
    metricLabel: "meetings a month",
    second: { value: "$100k", label: "in pipeline per month" },
    timeframe: "3 months",
    notes: [
      "100+ highly qualified leads and 27 appointments in the first 3 months. Leads include IBM, enterprise banks and SMEs.",
      "Client still with us after 1 year, with 500+ qualified leads booked since inception.",
    ],
    evidence: { image: steveShot, caption: "Data behind LinkedIn campaign" },
  },
  {
    id: "kostas",
    first: "Kostas",
    name: "Kostas Kapenekakis",
    title: "Managing Director, Oranger LTD",
    company: "Oranger LTD",
    photo: kostas,
    before: "No lead gen system, 0 leads a month",
    metric: "£80k+",
    metricLabel: "in monthly deals",
    second: { value: "10", label: "meetings per month" },
    timeframe: "3 months",
    notes: [
      "Our client preferred diversifying their approach by targeting both UK and US prospects. After the first month of speaking with these leads, they had already received contract offers.",
    ],
    evidence: { image: kostasShot, caption: "Data behind interested leads and regular booked meetings" },
  },
  {
    id: "jared",
    first: "Jared",
    name: "Jared Stauffer",
    title: "CEO/CTO @ KRAIN.AI",
    company: "KRAIN.AI",
    photo: jared,
    before: "5 unqualified leads a month, no valuable opportunities",
    metric: "$82k",
    metricLabel: "in monthly deal value",
    second: { value: "5", label: "deals per month" },
    timeframe: "3 months",
    notes: ["$82,000 in deals from the first 10 leads. Our client obtained deals from predominantly US prospects."],
    evidence: { image: jaredShot, caption: "Jared's CRM, active deals section" },
  },
  {
    id: "diego",
    first: "Diego",
    name: "Diego",
    title: "",
    company: "Diego",
    photo: diego,
    before: "Limited lead gen system, 0 users a month, no valuable opportunities",
    metric: "3,000",
    metricLabel: "users a month",
    also: "Robust marketing system",
    timeframe: "3 months",
    notes: [],
  },
  {
    id: "scott",
    first: "Scott",
    name: "Scott",
    title: "Founder & CEO @ Essential Designs",
    company: "Essential Designs",
    photo: scott,
    before: "No lead generation system",
    metric: "10",
    metricLabel: "new high ticket software appointments per month",
    timeframe: "1 month",
    notes: [
      "Our client preferred diversifying their approach between US and Canadian prospects. The Canadian market proved extra lucrative in this case.",
    ],
  },
  {
    id: "roy",
    first: "Roy",
    name: "Roy",
    title: "Cryptv Ltd, cyber security",
    company: "Cryptv Ltd",
    photo: roy,
    before: "No lead generation system",
    metric: "10",
    metricLabel: "new high ticket cyber security appointments per month",
    timeframe: "1 month",
    notes: ["Campaign data after month 1: 1,140 contacts reached, 60.1% open rate, 7.8% reply rate, 13 qualified leads."],
  },
  {
    id: "muhammad",
    first: "Muhammad",
    name: "Muhammad",
    title: "Founder @ Aiduk",
    company: "Aiduk",
    photo: muhammad,
    before: "No lead generation system",
    metric: "1",
    metricLabel: "new deal per month",
    timeframe: "1.5 months",
    notes: ["Our client was targeting the Saudi Arabia and Dubai market regions."],
  },
];

export const testimonial = {
  short: "Everything I've received in under those two last weeks feels like a miracle.",
  name: "Piotr Bień",
  role: "Founder and CEO, PMB Studio",
};

/** Rows from the Matter of Fact Software LinkedIn campaign sheet. */
export const campaignRows = [
  { campaign: "CTOs (Messenger)", sent: 213, connection: "49.30%", reply: "39.44%", booked: 2 },
  { campaign: "Financial services", sent: 319, connection: "39.81%", reply: "36.22%", booked: 3 },
  { campaign: "Mainframe, 2nd wave", sent: 732, connection: "51.50%", reply: "57.29%", booked: 4 },
  { campaign: "Mainframe group", sent: 1553, connection: "51.51%", reply: "14.10%", booked: 7 },
  { campaign: "Specific companies", sent: 889, connection: "54.33%", reply: "35.55%", booked: 4 },
];

/** Deal rows from the KRAIN.AI CRM screenshot. */
export const dealRows = [
  { stage: "Decision maker bought in", amount: "$20,000", source: "LeadSparker" },
  { stage: "Decision maker bought in", amount: "$42,000", source: "LeadSparker" },
  { stage: "Qualified to buy", amount: "$20,000", source: "LeadSparker" },
  { stage: "Qualified to buy", amount: "$15,000", source: "Client network" },
];

/** Weekly series behind the chart in the "Scaling" stage. */
export const weeklyLeads = stories[0].chart!.values;
