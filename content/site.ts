export const site = {
  name: "LeadSparker",
  url: "https://www.leadsparker.co.uk",
  email: "growth@leadsparker.co.uk",
  legalName: "DevEx Marketing LTD trading as LeadSparker",
  companyNumber: "14551243",

  links: {
    calendly: "https://calendly.com/scaleup-growbold/discovery-call-",
    jotform: "https://form.jotform.com/261412579891365",
    linkedinSdrGuide:
      "https://www.notion.so/The-LinkedIn-AI-Powered-SDR-33fc7d8e29be418b9aff7202b7511254",
  },

  /**
   * Newsletter ("Get Top 1% Growth Tips"). The old site's button had no
   * destination, so this is unset. Set it to the email tool's form endpoint (it
   * receives a POST with an `email` field). While empty, the footer links the guide.
   */
  newsletterAction: "",

  nav: [
    { label: "Results", href: "#results" },
    { label: "How it works", href: "#how-it-works" },
    { label: "Services", href: "#services" },
    { label: "FAQ", href: "#faq" },
  ],
} as const;

export type Stat = { value: number; prefix?: string; suffix?: string; decimals?: number; label: string };

// Figures and labels from the previous site's captions.
export const stats: Stat[] = [
  { value: 200, suffix: "+", label: "Success stories" },
  { value: 4199, label: "Booked calls in 24 months" },
  { value: 1.24, prefix: "$", suffix: "M", decimals: 2, label: "In 6 months with one platform" },
  { value: 50000, suffix: "+", label: "Followers across social platforms" },
];

export const proofLogos = [
  { name: "Forbes", src: "/logos/forbes.png", width: 1000, height: 281, dark: false },
  { name: "Y Combinator", src: "/logos/yc.png", width: 1500, height: 301, dark: false },
  { name: "FTSE 100", src: "/logos/ftse.png", width: 370, height: 90, dark: false },
  { name: "Best Startup Scotland", src: "/logos/bss.png", width: 300, height: 168, dark: true },
] as const;
