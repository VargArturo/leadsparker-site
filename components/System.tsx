"use client";

import { useRef, useState } from "react";
import { pillars, tracks } from "@/content/system";
import { Button } from "./Button";
import { CampaignMock, DealsMock, GrowthMock } from "./Mocks";

const visuals = {
  "lead-generation": <CampaignMock />,
  sales: <DealsMock />,
  scaling: <GrowthMock />,
};

export function System({ cta }: { cta: { label: string; href: string } }) {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const track = tracks[active];
  const offset = tracks.slice(0, active).reduce((sum, t) => sum + t.steps.length, 0);

  function onKeyDown(e: React.KeyboardEvent) {
    const delta = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!delta) return;
    e.preventDefault();
    const next = (active + delta + tracks.length) % tracks.length;
    setActive(next);
    tabs.current[next]?.focus();
  }

  return (
    <section id="how-it-works" className="px-3 pb-16 sm:px-6 md:pb-24">
      <div className="mx-auto max-w-6xl px-2 text-center sm:px-2">
        <h2 className="text-4xl leading-[1.05] sm:text-6xl">Here is how it works.</h2>
        <p className="mx-auto mt-4 max-w-2xl text-lg leading-snug text-muted">
          This is a little flow diagram that we give to our customers and prospects. We start by picking our niche, building
          our funnel, testing our offer and making sure our customers love what we have, and then we scale up lead gen, then
          sales.
        </p>

        <div id="services" role="tablist" aria-label="Stages" onKeyDown={onKeyDown} className="no-scrollbar mt-8 flex justify-start gap-2 overflow-x-auto sm:justify-center">
          {tracks.map((t, i) => (
            <button
              key={t.id}
              ref={(el) => {
                tabs.current[i] = el;
              }}
              role="tab"
              id={`tab-${t.id}`}
              aria-selected={i === active}
              aria-controls="phase-panel"
              tabIndex={i === active ? 0 : -1}
              onClick={() => setActive(i)}
              className={`shrink-0 rounded-xl px-4 py-2.5 text-[15px] font-medium transition-colors ${
                i === active ? "bg-sun" : "bg-panel text-ink/80 hover:bg-rule"
              }`}
            >
              <span className="mr-2 opacity-60">{i + 1}</span>
              {t.name}
            </button>
          ))}
        </div>
      </div>

      <div
        role="tabpanel"
        id="phase-panel"
        aria-labelledby={`tab-${track.id}`}
        className="mx-auto mt-6 grid max-w-7xl gap-8 rounded-[2rem] bg-wash p-6 sm:p-10 lg:grid-cols-2 lg:gap-12"
      >
        <div className="flex min-w-0 flex-col">
          <h3 className="display text-4xl leading-none sm:text-5xl">{track.name}</h3>
          <p className="mt-4 max-w-md text-lg leading-snug text-ink/75">{track.body}</p>

          <ol className="mt-7 border-t border-royal/15">
            {track.steps.map((step, s) => (
              <li key={step.text} className="flex gap-4 border-b border-royal/15 py-3.5">
                <span aria-hidden className="w-5 shrink-0 pt-0.5 text-sm font-semibold tabular-nums text-royal">
                  {String(offset + s + 1).padStart(2, "0")}
                </span>
                <div>
                  <p className="font-semibold leading-snug">{step.text}</p>
                  {step.ifNo && <p className="mt-0.5 text-sm leading-snug text-ink/65">If no: {step.ifNo}</p>}
                </div>
              </li>
            ))}
          </ol>

          <div className="mt-auto flex flex-wrap gap-2.5 pt-8">
            <Button href={cta.href} variant="royal" arrow>
              {cta.label}
            </Button>
            <Button href="#results" variant="white">
              See client results
            </Button>
          </div>
        </div>

        <div className="flex min-w-0 flex-col justify-center gap-5">
          {visuals[track.id as keyof typeof visuals]}
          <p className="flex flex-wrap items-center gap-2 text-sm">
            {pillars.map((pillar) => (
              <span key={pillar} className="rounded-lg bg-white px-2.5 py-1 font-medium">
                {pillar}
              </span>
            ))}
          </p>
        </div>
      </div>
    </section>
  );
}
