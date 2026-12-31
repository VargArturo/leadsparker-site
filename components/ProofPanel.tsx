import Image from "next/image";
import { clientLogos, clients } from "@/content/clients";
import { testimonial } from "@/content/caseStudies";
import { proofLogos, stats } from "@/content/site";
import { StoryTile } from "./Stories";

type Tile =
  | { kind: "client"; name: string }
  | { kind: "proof"; index: number }
  | { kind: "story"; id: string }
  | { kind: "quote" };

const storyOrder = ["drew", "steve", "kostas", "jared", "scott", "roy", "diego", "muhammad"];

/** Real logos, with result tiles and the quote spaced between them, split into rows. */
function buildRows(): Tile[][] {
  const logos: Tile[] = [
    ...proofLogos.map((_, index): Tile => ({ kind: "proof", index })),
    ...clients.filter((name) => clientLogos[name]).map((name): Tile => ({ kind: "client", name })),
  ];
  const extras: Tile[] = [...storyOrder.map((id): Tile => ({ kind: "story", id })), { kind: "quote" }];

  const every = Math.max(1, Math.floor(logos.length / extras.length));
  const tiles: Tile[] = [];
  logos.forEach((logo, i) => {
    tiles.push(logo);
    if ((i + 1) % every === 0 && extras.length) tiles.push(extras.shift()!);
  });
  tiles.push(...extras);

  const rowCount = tiles.length >= 27 ? 3 : 2;
  return Array.from({ length: rowCount }, (_, r) => tiles.filter((_, i) => i % rowCount === r));
}

function TileView({ tile, hidden }: { tile: Tile; hidden?: boolean }) {
  if (tile.kind === "story") return <StoryTile id={tile.id} hidden={hidden} />;

  if (tile.kind === "quote") {
    return (
      <figure className="flex h-full w-[22rem] flex-col justify-center rounded-control bg-white px-5">
        <blockquote className="text-[13px] leading-snug">“{testimonial.short}”</blockquote>
        <figcaption className="mt-1 text-xs text-muted">
          {testimonial.name}, {testimonial.role}
        </figcaption>
      </figure>
    );
  }

  if (tile.kind === "proof") {
    const logo = proofLogos[tile.index];
    return (
      <div className={`flex h-full items-center rounded-control px-7 ${logo.dark ? "bg-ink" : "bg-white"}`}>
        <Image src={logo.src} alt={logo.name} width={logo.width} height={logo.height} className={logo.dark ? "h-14 w-auto mix-blend-screen" : "h-7 w-auto mix-blend-multiply"} />
      </div>
    );
  }

  const logo = clientLogos[tile.name];
  return (
    <div className={`flex h-full items-center rounded-control px-6 ${logo.dark ? "bg-ink" : "bg-white"}`}>
      {/* eslint-disable-next-line @next/next/no-img-element -- small logo files of mixed formats and sizes */}
      <img src={logo.src} alt={tile.name} loading="lazy" className={`w-auto max-w-[11rem] object-contain ${logo.tall ? "h-12" : "h-7"}`} />
    </div>
  );
}

function Row({ tiles, reverse, duration }: { tiles: Tile[]; reverse?: boolean; duration: string }) {
  return (
    <div className="flex overflow-hidden">
      <div
        className="flex shrink-0 animate-marquee hover:[animation-play-state:paused] motion-reduce:overflow-x-auto"
        style={{ animationDirection: reverse ? "reverse" : undefined, ["--marquee-duration" as string]: duration }}
      >
        {[false, true].map((dup) => (
          <ul key={String(dup)} aria-hidden={dup || undefined} className={`flex h-[4.75rem] shrink-0 gap-2.5 pr-2.5 ${dup ? "motion-reduce:hidden" : ""}`}>
            {tiles.map((tile, i) => (
              <li key={i} className="shrink-0">
                <TileView tile={tile} hidden={dup} />
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}

export function ProofPanel({ trust }: { trust: string }) {
  const rows = buildRows();
  const others = clients.filter((name) => !clientLogos[name]);
  const durations = ["80s", "95s", "88s"];

  return (
    <section aria-label="Clients and results" className="relative z-10 -mt-20 px-3 sm:px-6">
      <div className="mx-auto max-w-7xl overflow-hidden rounded-panel bg-panel pb-3 pt-10">
        <div className="mx-auto max-w-3xl px-5 text-center">
          <h2 className="text-3xl leading-tight sm:text-4xl">{trust}</h2>
          <p className="mt-3 text-lg leading-snug text-muted">
            We have delivered extensive transformations to a variety of B2B services, software, SaaS and IT consulting
            companies. This includes Forbes listed businesses and small teams to 500+ employee companies.
          </p>
        </div>

        <div className="mt-8 space-y-2.5 mask-[linear-gradient(to_right,transparent,#000_6%,#000_94%,transparent)]">
          {rows.map((tiles, r) => (
            <Row key={r} tiles={tiles} duration={durations[r]} reverse={r % 2 === 1} />
          ))}
        </div>

        {others.length > 0 && (
          <p className="mx-auto mt-8 max-w-5xl px-5 text-center text-sm leading-relaxed text-muted">
            {Object.keys(clientLogos).length > 0 ? "Also " : "200+ success stories including "}
            {others.join(", ")}.
          </p>
        )}

        <dl className="mx-3 mt-8 grid grid-cols-2 gap-px overflow-hidden rounded-2xl bg-rule lg:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label} className="flex flex-col bg-white px-5 py-5 sm:px-7">
              <dt className="mt-1 text-sm leading-snug text-muted">{stat.label}</dt>
              <dd className="display order-first text-4xl sm:text-5xl">
                {stat.prefix}
                {stat.value.toLocaleString("en-GB", { minimumFractionDigits: stat.decimals ?? 0 })}
                {stat.suffix}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
