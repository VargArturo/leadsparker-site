type Step = { text: string; ifNo?: string };

// Names and descriptions are the owner's three service cards. Steps and "if no"
// branches are the literal wording of his growth flowchart.
export const tracks: {
  id: string;
  name: string;
  body: string;
  steps: Step[];
}[] = [
  {
    id: "lead-generation",
    name: "Lead Generation",
    body: "Guidance on ideal audience creation, software tool best practise, and mechanism considerations.",
    steps: [
      { text: "Define a clear offer with a clear audience" },
      { text: "Ensure branding is in alignment with offer" },
      { text: "Create marketing copy and launch outbound campaigns" },
      { text: "10-20 leads per month?", ifNo: "Back to the offer and the audience" },
    ],
  },
  {
    id: "sales",
    name: "Sales",
    body: "Identifying potential buyers, CRM automations, and sales technique for boosting close rate.",
    steps: [
      { text: "Clear sales process", ifNo: "Create script" },
      { text: "Sell 5-10 customers", ifNo: "Rework script and sales process" },
      { text: "2 customers provide testimonials", ifNo: "Rework solution to deliver promises" },
    ],
  },
  {
    id: "scaling",
    name: "Scaling",
    body: "Finding profit models that enable you to make 2-5x or more per unit spent, handling scaling bottlenecks, and talent management.",
    steps: [
      { text: "Does the solution scale?", ifNo: "Improve/develop technology (may need investment)" },
      { text: "Can you scale lead gen profitably?", ifNo: "Develop new strategy or use new social channel" },
      { text: "Can sales team handle volume?", ifNo: "Create stellar sales recruitment process to hire the best" },
    ],
  },
];

/** The areas listed in the previous site's subhead. */
export const pillars = ["Lead Gen", "Sales", "Strategy", "Hiring", "Offer Creation"];

/** "Again, this is for" from the owner's sales deck. */
export const audience = [
  "B2B service companies with a working service who are looking to scale up",
  "Brand new B2B service companies who are looking to validate their business",
  "Growth specialists ecstatic about growing their company",
];

/** From the same deck ("Option 2 - Working With Leadsparker"). */
export const engagement =
  "We work with you and your team for 6-12 months to help you set up and validate your funnel and close millions in revenue.";

// Questions and answers are verbatim from the owner's sales deck.
export const faqs = [
  { q: "How long does it take to get first meetings?", a: "7-14 days." },
  {
    q: "How long does it take to build the first mechanism?",
    a: "1-2 weeks if you know what you are doing and you have the right roadmap.",
  },
  {
    q: "How narrow does the niche have to be?",
    a: "You want your niche to be as narrow as possible. You want 0 competition. The more narrow the niche, the more your message and offer will cut through the noise. Example: accounting firms in Texas with a tech team of 50+ employees.",
  },
  {
    q: "Is your niche set in stone?",
    a: "No, often you will build your first marketing channel and delivery system, run your first A/B tests, and validate that your offer or niche is wrong. If this happens, you just change niches or offers and spin up another funnel. The point here is that you need to focus on one niche at a time.",
  },
  {
    q: "How do I line up appointments on LinkedIn if I can't get cold email to work?",
    a: "Add prospects as connections, then send them a second message. Once they reply, tee up a short phone call, then a 45 minute demo presentation.",
  },
  {
    q: "I have a marketing person in house. Shouldn't they be doing this?",
    a: "Yes, they should, however this stuff is extremely complicated and you need to work with an expert to get it off the ground. We recommend that the CEO or founder validate the funnel before bringing in any extra help.",
  },
  {
    q: "Can't a digital marketing agency do this for me?",
    a: "They can, but it rarely works. The success of your funnel is dependent on the copywriting and the targeting. The only person who truly understands your market enough to write effective cold ads is you.",
  },
];

/** From the "Founder" slides of the owner's decks. */
export const founder = {
  name: "Stephan Bartel",
  role: "CEO & Founder",
  facts: [
    "Mathematics BSc",
    "1 in 10,000 accepted into the Big 4 London graduate scheme at 21",
    "Built and sold an enterprise product at 23",
    "Built LeadSparker and bootstrapped it",
  ],
};
