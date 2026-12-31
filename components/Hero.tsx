import type { PageContent } from "@/content/pages";
import { Button } from "./Button";

export function Hero({ page }: { page: PageContent }) {
  return (
    <section className="relative -mt-14 overflow-hidden bg-linear-to-b from-[#3d63f5] to-royal-deep px-5 pb-32 pt-32 text-white sm:px-8 md:pb-36 md:pt-40">
      {/* Soft cloud shapes, echoing the logo mark. */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute -left-24 top-10 h-48 w-[34rem] rounded-full bg-white/15 blur-3xl" />
        <div className="absolute right-[-6rem] top-28 h-56 w-[40rem] rounded-full bg-white/10 blur-3xl" />
        <div className="absolute left-1/3 top-[-4rem] h-40 w-[26rem] rounded-full bg-sun/20 blur-3xl" />
      </div>

      <div className="relative mx-auto grid max-w-6xl items-end gap-10 lg:grid-cols-[1.5fr_1fr] lg:gap-16">
        <h1 className="text-[2.6rem] leading-[1.04] text-balance sm:text-6xl lg:text-[4.25rem]">
          {page.headline.before}
          <em className="text-sun">{page.headline.highlight}</em>
          {page.headline.after}
        </h1>
        <div className="lg:pb-2">
          <p className="max-w-md text-xl leading-snug text-white/90">{page.subhead}</p>
          <div className="mt-6 flex flex-wrap gap-2.5">
            <Button href={page.cta.href} variant="sun" arrow>
              {page.cta.label}
            </Button>
            <Button href="#results" variant="white" arrow>
              See client results
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
