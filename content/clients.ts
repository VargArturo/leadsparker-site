// From the owner's "200+ Success Stories" slide, de-duplicated.
export const clients = [
  "Indexcode", "Bridgepointe Technologies", "Matter Of Fact Software", "Oranger LTD",
  "Innostax Software LTD", "Zon Projects", "Track-Metrics", "Provectus", "Cybernoise",
  "Tecbeats", "Fortbridge", "Zindiak", "Necessidad", "Boldlink", "Hodfords", "Designmatix",
  "Digital Pathways", "Neurapses", "Innovation Exchange", "Synther.ai", "Woahtech", "Kronva",
  "Cryptv", "Froo", "Madebyon", "Bilsoft", "Trcoms LTD", "Fsfy Ltd", "Quantive Consulting Ltd",
  "Matacro", "Apiway", "Aiduk", "Utopia", "Kybersecure", "OEM America", "TechGuards",
  "Theitprojectwhisperer", "myzing.io", "Theaidia", "Bridgital.io", "ON",
  "Triumphant Radio Comms", "lister.ai", "ITvisionists", "Deverx", "Nexterday", "w-plus",
  "randomforestservices", "Momentum-one", "Obmondo", "Yelefant", "Salesmadeeasy",
  "Gathercapture", "Tictaclabs", "Recruiting-wisdom", "AI Talentflow", "Fynite.ai",
  "Onside care", "Solveri UG", "New Odyssey LTD", "Ingenium Systems", "Greenlight AI",
  // Clients from the transformation stories that are not on that slide.
  "Essential Designs", "KRAIN.AI",
];

/**
 * Client logos shown in the banner, each taken from the company's own website
 * (see the table in README.md). Only clients listed here get a tile; everyone
 * else appears in the sentence under it. `dark` marks a light logo that needs a
 * dark tile, `tall` a stacked logo that needs more height.
 */
export const clientLogos: Record<string, { src: string; dark?: boolean; tall?: boolean }> = {
  "Bridgepointe Technologies": { src: "/logos/clients/bridgepointe-technologies.png", dark: true },
  "Oranger LTD": { src: "/logos/clients/oranger.svg" },
  "Innostax Software LTD": { src: "/logos/clients/innostax.png" },
  "Zon Projects": { src: "/logos/clients/zon-projects.png", tall: true },
  "Track-Metrics": { src: "/logos/clients/track-metrics.png" },
  "Provectus": { src: "/logos/clients/provectus.svg" },
  "Cybernoise": { src: "/logos/clients/cybernoise.png", tall: true },
  "Tecbeats": { src: "/logos/clients/tecbeats.png" },
  "Fortbridge": { src: "/logos/clients/fortbridge.svg" },
  "Zindiak": { src: "/logos/clients/zindiak.png" },
  "Necessidad": { src: "/logos/clients/necessidad.svg" },
  "Boldlink": { src: "/logos/clients/boldlink.svg", dark: true },
  "Hodfords": { src: "/logos/clients/hodfords.svg", dark: true, tall: true },
  "Designmatix": { src: "/logos/clients/designmatix.png", tall: true },
  "Neurapses": { src: "/logos/clients/neurapses.png" },
  "Madebyon": { src: "/logos/clients/madebyon.svg" },
  "Quantive Consulting Ltd": { src: "/logos/clients/quantive-consulting.png", tall: true },
  "Aiduk": { src: "/logos/clients/aiduk.png", tall: true },
  "Kybersecure": { src: "/logos/clients/kybersecure.png", tall: true },
  "OEM America": { src: "/logos/clients/oem-america.png" },
  "ITvisionists": { src: "/logos/clients/itvisionists.png", tall: true },
  "randomforestservices": { src: "/logos/clients/randomforestservices.png", tall: true },
  "Obmondo": { src: "/logos/clients/obmondo.svg" },
  "Yelefant": { src: "/logos/clients/yelefant.png" },
  "Recruiting-wisdom": { src: "/logos/clients/recruiting-wisdom.png", tall: true },
  "Fynite.ai": { src: "/logos/clients/fynite-ai.png" },
  "New Odyssey LTD": { src: "/logos/clients/new-odyssey.png", dark: true },
  "Essential Designs": { src: "/logos/clients/essential-designs.svg" },
  "KRAIN.AI": { src: "/logos/clients/krain-ai.svg", dark: true },
};
