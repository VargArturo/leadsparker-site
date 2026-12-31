# LeadSparker website

Next.js (App Router) + Tailwind CSS v4. Static pages, no backend.

```bash
npm run dev     # http://localhost:3000
npm run lint
npm run build
```

## Pages

| Route | CTA |
| --- | --- |
| `/` | Book a demo → Calendly |
| `/2x-business-growth` | Apply Now → JotForm |
| `/tc` | Terms & Privacy |

Both landing pages render `components/LandingPage.tsx`; only the hero copy and CTA differ (`content/pages.ts`).

## Copy rule

Headlines and sentences on the landing pages are the owner's own wording, from the previous site or his two sales decks ("GrowBold 2.0" and "Transform Your Business 2.0"). Only small functional labels ("Before", "The evidence", button text, the results disclaimer) are not his. Do not add connecting copy; if something needs saying, get the owner to say it.

## Editing content

Everything editable lives in `content/`:

- `site.ts` – CTA links, nav, newsletter endpoint, the four numbers under the banner, the four "supported companies in" logos
- `pages.ts` – per-page headline, subhead, trust line and CTA
- `caseStudies.ts` – the eight transformations (tabbed carousel, popup, banner tiles), the testimonial, and the rows behind the drawn tables. Client photos are in `public/people/`, cropped from the old slides
- `clients.ts` – client names, plus `clientLogos`: clients listed there get a logo tile in the banner, the rest appear in the sentence under it
- `system.ts` – the three stages of the flowchart, the 6-12 months line, FAQ
- `legal.ts` – Terms & Privacy text

## Fonts

Zodiak (headings) and Switzer (body) from Fontshare, self-hosted in `app/fonts/` under the ITF Free Font License (copy included). The licence permits self-hosting on the owner's site but not redistribution: keep this repository private, and the site owner should download their own copy from fontshare.com.

## Open items for the owner

- **Drew Tabbert's pipeline figure**: $100k/month on the old 2x page, $400k/month on the old home page and sales deck. $100k is used.
- **Other figures that differ between the two decks**: Steve (£50k+ vs $100k pipeline), Jared (10 meetings vs 5 deals a month). The old site's versions are used.
- **Founder's name** is spelled "Stephan" on LinkedIn and "Stefan" in one deck. The LinkedIn spelling is used.
- **"#1 Rated"** was removed from the subhead because no rating source is cited.
- **Pricing and guarantees** from the sales deck are not on the site.
- **Client photos** are small crops from the old slides (Kostas's is very low resolution). Originals would look better, and each client should be happy to be shown.
- **Transformation popups** have room for a client quote and a line on what was built for each client. Neither exists in the decks, so both are left out.
- **Drew's chart** is drawn from the weekly numbers on his slide and labelled Week 1 to Week 16; the real dates would be better.
- **"50,000+ followers"** under the banner: confirm the figure.
- **Newsletter** ("Get Top 1% Growth Tips") has no form endpoint, so the footer links the guide instead.
- **The Diego video** link is not in the decks.
- **Terms**: two leftover template brackets were tidied ("[14] days", "12–24]months"); confirm both periods.
- Confirm permission to show client logos and names, and the Forbes / Y Combinator / FTSE 100 logos.
- **Check the client logos below are the right companies.** Each was matched by name only and taken from that company's own website.

## Client logos in the banner

Files are in `public/logos/clients/`, registered in `clientLogos` (`content/clients.ts`). Removing a line there removes the tile.

| Client | Website the logo came from |
| --- | --- |
| Bridgepointe Technologies | bridgepointetechnologies.com |
| Oranger LTD | oranger.co.uk |
| Innostax Software LTD | innostax.com |
| Zon Projects | zonprojects.com |
| Track-Metrics | track-metrics.com |
| Provectus | provectus.com |
| Cybernoise | cybernoise.co.uk |
| Tecbeats | tecbeats.com |
| Fortbridge | fortbridge.co.uk |
| Zindiak | zindiak.co.uk |
| Necessidad | necessidad.uk |
| Boldlink | boldlink.io |
| Hodfords | hodfords.com |
| Designmatix | designmatix.co.uk |
| Neurapses | neurapses.com |
| Madebyon | madebyon.com |
| Quantive Consulting Ltd | quantive.co.uk |
| Aiduk | aiduk.co |
| Kybersecure | kybersecure.com |
| OEM America | oemamerica.com |
| ITvisionists | itvisionists.com |
| randomforestservices | randomforestservices.com |
| Obmondo | obmondo.com |
| Yelefant | yelefant.com |
| Recruiting-wisdom | recruiting-wisdom.com |
| Fynite.ai | fynite.ai |
| New Odyssey LTD | new-odyssey.com |
| Essential Designs | essentialdesigns.net |
| KRAIN.AI | krain.ai |

Not shown, pending the owner confirming the company:

- Possible match, not certain: Indexcode (index.dev), Digital Pathways (digitalpathways.co.uk or .io), Fsfy Ltd (fsfy.co.uk), Apiway (apiway.ai), lister.ai, Momentum-one (momentum-one.io), Greenlight AI (greenlight.ai), Bilsoft (bilsoft.com), AI Talentflow (aitalentflow.ai).
- Right company, but the site only has an icon and no wordmark: Matacro, Theaidia, Bridgital.io.
- Site blocks automated access, logo can be saved by hand: myzing.io, Tictaclabs, TechGuards (.co.uk).
- No website or no clear match found: Matter Of Fact Software, Innovation Exchange, Synther.ai, Woahtech, Kronva, Cryptv, Froo, Trcoms LTD, Utopia, Theitprojectwhisperer, ON, Triumphant Radio Comms, Deverx, Nexterday, w-plus, Salesmadeeasy, Gathercapture, Onside care, Solveri UG, Ingenium Systems.
