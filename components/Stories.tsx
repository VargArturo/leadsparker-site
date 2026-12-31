"use client";

import Image from "next/image";
import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import { stories, type Story } from "@/content/caseStudies";
import { Arrow, Button } from "./Button";

type Cta = { label: string; href: string };

const OpenStory = createContext<(id: string) => void>(() => {});
export const useOpenStory = () => useContext(OpenStory);

const disclaimer = "Figures are individual clients' results and are not a guarantee of future results.";

/** "3 months" → "3 month transformation", the label on the owner's slides. */
const span = (story: Story) => `${story.timeframe.replace(/s$/, "")} transformation`;

function Chart({ values, label }: { values: number[]; label: string }) {
  const w = 560;
  const h = 250;
  const left = 34;
  const right = 12;
  const top = 30;
  const bottom = 26;
  const max = Math.ceil(Math.max(...values) / 4) * 4;
  const x = (i: number) => left + (i * (w - left - right)) / (values.length - 1);
  const y = (v: number) => top + (1 - v / max) * (h - top - bottom);
  const line = values.map((v, i) => `${i ? "L" : "M"}${x(i).toFixed(1)} ${y(v).toFixed(1)}`).join(" ");
  const peak = values.indexOf(Math.max(...values));
  const ticks = [0, max / 4, max / 2, (3 * max) / 4, max];

  return (
    <svg viewBox={`0 0 ${w} ${h}`} role="img" aria-label={`${label}: ${values.join(", ")} across ${values.length} weeks`} className="h-auto w-full">
      {ticks.map((t) => (
        <g key={t}>
          <line x1={left} x2={w - right} y1={y(t)} y2={y(t)} stroke={t ? "#e3e1d9" : "#0b0b0c"} strokeWidth="1" />
          <text x={left - 10} y={y(t) + 4} textAnchor="end" fontSize="12" fill="#5c5b57">
            {t}
          </text>
        </g>
      ))}
      <path d={`${line} L${x(values.length - 1)} ${y(0)} L${x(0)} ${y(0)} Z`} fill="#ecf1ff" />
      <path d={line} fill="none" stroke="#1631ae" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" />
      <circle cx={x(peak)} cy={y(values[peak])} r="5.5" fill="#ffd02b" stroke="#0b0b0c" strokeWidth="1.5" />
      <text x={x(peak)} y={y(values[peak]) - 13} textAnchor="middle" fontSize="12.5" fontWeight="600" fill="#0b0b0c">
        {values[peak]} in a week
      </text>
      <text x={left} y={h - 6} fontSize="12" fill="#5c5b57">
        Week 1
      </text>
      <text x={w - right} y={h - 6} textAnchor="end" fontSize="12" fill="#5c5b57">
        Week {values.length}
      </text>
    </svg>
  );
}

function Figures({ story, size }: { story: Story; size: "lg" | "xl" }) {
  const big = size === "xl" ? "text-6xl sm:text-7xl" : "text-5xl sm:text-6xl";
  return (
    <div className="flex flex-wrap gap-x-10 gap-y-5">
      <p className="max-w-[16rem]">
        <span className={`display block leading-none text-sun ${big}`}>{story.metric}</span>
        <span className="mt-2 block leading-snug">{story.metricLabel}</span>
      </p>
      {story.second && (
        <p>
          <span className={`display block leading-none text-sun ${big}`}>{story.second.value}</span>
          <span className="mt-2 block leading-snug">{story.second.label}</span>
        </p>
      )}
    </div>
  );
}

/** Right-hand side of the panel: chart, screenshot, or the owner's notes. */
function Evidence({ story, wide }: { story: Story; wide?: boolean }) {
  if (story.chart) {
    return (
      <figure>
        <figcaption className="text-xl font-semibold leading-snug">{story.chart.title}</figcaption>
        <div className="mt-4">
          <Chart values={story.chart.values} label={story.chart.title} />
        </div>
        <p className="mt-3 text-sm text-muted">Source: {story.chart.source}.</p>
      </figure>
    );
  }
  if (story.evidence) {
    return (
      <figure>
        <figcaption className="text-xl font-semibold leading-snug">{story.evidence.caption}</figcaption>
        <div className="mt-4 overflow-hidden rounded-xl border border-rule bg-white p-2">
          <Image
            src={story.evidence.image}
            alt={`${story.evidence.caption} (${story.name})`}
            sizes={wide ? "(min-width: 1024px) 860px, 92vw" : "(min-width: 1024px) 560px, 92vw"}
            className="h-auto w-full"
          />
        </div>
        <p className="mt-3 text-sm text-muted">Source: {story.company}.</p>
      </figure>
    );
  }
  return null;
}

function Notes({ story }: { story: Story }) {
  if (!story.notes.length && !story.also) return null;
  return (
    <ul className="border-t border-rule">
      {story.also && <li className="border-b border-rule py-3.5 text-lg leading-snug">{story.also}</li>}
      {story.notes.map((note) => (
        <li key={note} className="border-b border-rule py-3.5 text-lg leading-snug">
          {note}
        </li>
      ))}
    </ul>
  );
}

function Detail({ story, cta }: { story: Story; cta: Cta }) {
  const about = [
    ["Role", story.title],
    ["What they do", story.does],
    ["Who they sell to", story.sellsTo],
    ["Timeline", span(story)],
  ].filter((row): row is [string, string] => Boolean(row[1]));

  return (
    <>
      <div className="bg-royal-deep px-6 pb-9 pt-7 text-white sm:px-10">
        <div className="grid items-center gap-6 lg:grid-cols-[1fr_auto]">
          <p className="display text-4xl leading-[1.05] sm:text-6xl">{story.name}</p>
          <div className="flex items-center gap-4 rounded-2xl border border-white/20 p-4 pr-6">
            <Image src={story.photo} alt="" className="size-20 shrink-0 rounded-full object-cover" />
            <p className="leading-snug">
              <span className="block text-lg font-semibold">{story.name}</span>
              {story.title && <span className="block text-white/80">{story.title}</span>}
              {story.location && <span className="block text-white/80">{story.location}</span>}
            </p>
          </div>
        </div>
        <div className="mt-8 flex flex-wrap items-end gap-x-14 gap-y-6 border-t border-white/20 pt-8">
          <Figures story={story} size="xl" />
          <p>
            <span className="display block text-6xl leading-none sm:text-7xl">{story.timeframe}</span>
            <span className="mt-2 block">transformation</span>
          </p>
        </div>
      </div>

      <div className="space-y-10 px-6 py-9 sm:px-10">
        <div className="grid gap-8 lg:grid-cols-[17rem_1fr] lg:gap-12">
          <dl className="space-y-4 self-start rounded-2xl bg-panel p-6">
            {about.map(([term, value]) => (
              <div key={term}>
                <dt className="text-sm text-muted">{term}</dt>
                <dd className="font-medium leading-snug">{value}</dd>
              </div>
            ))}
          </dl>
          <div>
            <p className="text-sm font-semibold text-muted">Before</p>
            <p className="display mt-1 text-2xl leading-snug sm:text-3xl">{story.before}</p>
            <p className="mt-6 border-t border-rule pt-6 text-sm font-semibold text-leaf">After {story.timeframe}</p>
            <p className="display mt-1 text-2xl leading-snug sm:text-3xl">
              {story.metric} {story.metricLabel}
              {story.second && ` and ${story.second.value} ${story.second.label}`}
            </p>
            <div className="mt-6">
              <Notes story={story} />
            </div>
          </div>
        </div>

        <Evidence story={story} wide />

        <div className="flex flex-wrap items-center justify-between gap-5 rounded-2xl bg-panel p-6">
          <p className="max-w-xl text-sm text-muted">{disclaimer}</p>
          <Button href={cta.href} variant="royal" arrow>
            {cta.label}
          </Button>
        </div>
      </div>
    </>
  );
}

export function StoriesProvider({ cta, children }: { cta: Cta; children: React.ReactNode }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState(0);
  const story = stories[index];

  const open = useCallback((id: string) => {
    setIndex(Math.max(0, stories.findIndex((s) => s.id === id)));
    dialog.current?.showModal();
    dialog.current?.scrollTo(0, 0);
  }, []);
  const step = (delta: number) => {
    setIndex((i) => (i + delta + stories.length) % stories.length);
    dialog.current?.scrollTo(0, 0);
  };

  const iconButton = "grid size-9 place-items-center rounded-lg border border-white/25 hover:bg-white/15";

  return (
    <OpenStory.Provider value={open}>
      {children}
      <dialog
        ref={dialog}
        aria-label={`Transformation ${index + 1}: ${story.first}`}
        onClick={(e) => e.target === dialog.current && dialog.current?.close()}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") step(1);
          if (e.key === "ArrowLeft") step(-1);
        }}
        className="m-auto max-h-[92vh] w-[min(94vw,66rem)] overflow-auto rounded-3xl bg-white p-0 text-ink"
      >
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 bg-royal-deep px-6 py-3 text-white sm:px-10">
          <p className="font-medium text-sun">
            Transformation {index + 1}: {story.first}
          </p>
          <div className="flex items-center gap-1.5">
            <button type="button" onClick={() => step(-1)} aria-label="Previous transformation" className={iconButton}>
              <Arrow className="size-4 rotate-180" />
            </button>
            <button type="button" onClick={() => step(1)} aria-label="Next transformation" className={iconButton}>
              <Arrow />
            </button>
            <button type="button" onClick={() => dialog.current?.close()} className="ml-1 h-9 rounded-lg bg-white px-3.5 text-sm font-semibold text-ink">
              Close
            </button>
          </div>
        </div>
        <Detail story={story} cta={cta} />
      </dialog>
    </OpenStory.Provider>
  );
}

/** Compact result tile used in the client banner. */
export function StoryTile({ id, hidden }: { id: string; hidden?: boolean }) {
  const open = useOpenStory();
  const story = stories.find((s) => s.id === id)!;
  return (
    <button
      type="button"
      onClick={() => open(id)}
      tabIndex={hidden ? -1 : undefined}
      className="flex h-full max-w-[19rem] items-center gap-3.5 rounded-control bg-white px-5 text-left hover:bg-white/60"
    >
      <span className="display text-4xl leading-none">{story.metric}</span>
      <span className="text-[13px] leading-tight">
        {story.metricLabel}
        <span className="block text-muted">{story.company}</span>
      </span>
      <span className="sr-only">. Open {story.name}&apos;s transformation</span>
    </button>
  );
}

export function StoryCarousel({ cta }: { cta: Cta }) {
  const open = useOpenStory();
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const strip = useRef<HTMLDivElement>(null);
  const story = stories[active];

  // Keep the selected tab in view without moving the page.
  useEffect(() => {
    const el = tabs.current[active];
    const box = strip.current;
    if (!el || !box) return;
    const target = el.offsetLeft - (box.clientWidth - el.offsetWidth) / 2;
    box.scrollTo({ left: target, behavior: "smooth" });
  }, [active]);

  const go = (delta: number, focus?: boolean) => {
    const next = (active + delta + stories.length) % stories.length;
    setActive(next);
    if (focus) tabs.current[next]?.focus({ preventScroll: true });
  };

  const round = "grid size-12 place-items-center rounded-full border border-ink/30 hover:border-ink";

  return (
    <section id="results" className="px-5 py-16 sm:px-8 md:py-24">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-4">
          <h2 className="text-4xl leading-[1.05] sm:text-6xl">Don&apos;t believe us, believe them</h2>
          <div className="flex shrink-0 items-center gap-3">
            <p className="mr-1 tabular-nums text-muted">
              {active + 1} of {stories.length}
            </p>
            <button type="button" onClick={() => go(-1)} aria-label="Previous transformation" className={round}>
              <Arrow className="size-5 rotate-180" />
            </button>
            <button type="button" onClick={() => go(1)} aria-label="Next transformation" className={round}>
              <Arrow className="size-5" />
            </button>
          </div>
        </div>

        <div
          ref={strip}
          role="tablist"
          aria-label="Client transformations"
          onKeyDown={(e) => {
            const delta = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
            if (!delta) return;
            e.preventDefault();
            go(delta, true);
          }}
          className="no-scrollbar relative -mx-1 mt-8 flex gap-3 overflow-x-auto px-1 py-1"
        >
          {stories.map((s, i) => (
            <button
              key={s.id}
              ref={(el) => {
                tabs.current[i] = el;
              }}
              role="tab"
              id={`story-tab-${s.id}`}
              aria-selected={i === active}
              aria-controls="story-panel"
              tabIndex={i === active ? 0 : -1}
              onClick={() => setActive(i)}
              className={`flex w-[13.5rem] shrink-0 items-center gap-3 rounded-xl border-2 p-3 text-left transition-colors ${
                i === active ? "border-ink bg-panel" : "border-rule hover:border-ink/40"
              }`}
            >
              <Image src={s.photo} alt="" className="size-11 shrink-0 rounded-full object-cover" />
              <span className="min-w-0 leading-tight">
                <span className="block font-semibold">{s.first}</span>
                {s.company !== s.first && <span className="block truncate text-sm text-muted">{s.company}</span>}
              </span>
            </button>
          ))}
        </div>

        <div
          role="tabpanel"
          id="story-panel"
          aria-labelledby={`story-tab-${story.id}`}
          className="mt-5 grid overflow-hidden rounded-[1.75rem] border border-rule lg:grid-cols-[0.82fr_1fr]"
        >
          <div className="flex min-w-0 flex-col bg-royal-deep p-7 text-white sm:p-9">
            <div className="flex items-center gap-4">
              <Image src={story.photo} alt="" className="size-[4.5rem] shrink-0 rounded-full object-cover ring-2 ring-white/30" />
              <p className="leading-snug">
                <span className="block text-sm font-semibold text-sun">Transformation {active + 1}</span>
                <span className="block text-xl font-semibold">{story.name}</span>
                {story.title && <span className="block text-white/85">{story.title}</span>}
                {story.location && <span className="block text-white/70">{story.location}</span>}
              </p>
            </div>

            <div className="mt-7 border-t border-white/20 pt-7">
              <p className="text-sm font-semibold text-white/70">Before</p>
              <p className="mt-1.5 text-xl leading-snug">{story.before}</p>
            </div>

            <div className="mt-7">
              <p className="mb-4 text-sm font-semibold text-sun">After a {span(story)}</p>
              <Figures story={story} size="lg" />
            </div>
          </div>

          <div className="flex min-w-0 flex-col bg-white p-7 sm:p-9">
            <p className="text-sm font-semibold text-muted">The evidence</p>
            <div className="mt-2 flex-1">
              {story.chart || story.evidence ? <Evidence story={story} /> : <Notes story={story} />}
            </div>
            <button
              type="button"
              onClick={() => open(story.id)}
              className="mt-6 inline-flex items-center gap-2 self-start font-semibold text-royal underline-offset-4 hover:underline"
            >
              See the full transformation
              <Arrow />
            </button>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-5">
          <p className="max-w-xl text-sm text-muted">{disclaimer}</p>
          <Button href={cta.href} arrow>
            {cta.label}
          </Button>
        </div>
      </div>
    </section>
  );
}
