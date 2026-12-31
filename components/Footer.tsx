import Link from "next/link";
import type { PageContent } from "@/content/pages";
import { site } from "@/content/site";
import { engagement } from "@/content/system";
import { Button } from "./Button";
import { Logo } from "./Header";

/** Closing call to action and footer in one block. Pass `page` to show the CTA. */
export function Footer({ page, base = "" }: { page?: PageContent; base?: string }) {
  return (
    <footer className="mt-auto px-3 pb-3 sm:px-6 sm:pb-6">
      <div className="mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-ink text-white">
        {page && (
          <div className="grid items-end gap-8 border-b border-white/15 px-6 py-14 sm:px-12 md:py-20 lg:grid-cols-[1.5fr_1fr]">
            <h2 className="text-5xl leading-none sm:text-7xl">
              Start your growth journey. <em className="text-sun">Scale Now.</em>
            </h2>
            <div>
              <p className="max-w-sm text-lg leading-snug text-white/75">{engagement}</p>
              <div className="mt-6 flex flex-wrap gap-2.5">
                <Button href={page.cta.href} variant="sun" arrow>
                  {page.cta.label}
                </Button>
                <Button href="#results" variant="white">
                  See client results
                </Button>
              </div>
            </div>
          </div>
        )}

        <div className="grid gap-8 px-6 py-10 sm:px-12 lg:grid-cols-[1.5fr_1fr]">
          <div>
            <Logo tone="white" />
            <nav aria-label="Footer" className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-[15px] font-medium text-white/80">
              {site.nav.map((item) => (
                <a key={item.href} href={`${base}${item.href}`} className="hover:text-white">
                  {item.label}
                </a>
              ))}
              <a href={`mailto:${site.email}`} className="hover:text-white">
                Contact
              </a>
              <Link href="/tc" className="hover:text-white">
                Terms
              </Link>
              <Link href="/tc#privacy" className="hover:text-white">
                Privacy
              </Link>
            </nav>
          </div>

          <div>
            <h3 className="text-lg font-semibold">Get Top 1% Growth Tips</h3>
            {site.newsletterAction ? (
              <form action={site.newsletterAction} method="post" className="mt-3 flex gap-2">
                <label htmlFor="newsletter-email" className="sr-only">
                  Work email
                </label>
                <input
                  id="newsletter-email"
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  placeholder="you@company.com"
                  className="h-11 min-w-0 flex-1 rounded-xl bg-white/10 px-4 placeholder:text-white/50"
                />
                <button className="h-11 rounded-xl bg-white px-4 text-sm font-semibold text-ink hover:bg-white/90">Get FREE Access Now</button>
              </form>
            ) : (
              <p className="mt-1 text-[15px] text-white/75">
                The LinkedIn AI-Powered SDR.{" "}
                <a href={site.links.linkedinSdrGuide} target="_blank" rel="noopener noreferrer" className="font-semibold text-sun underline-offset-4 hover:underline">
                  Get FREE Access Now
                </a>
              </p>
            )}
          </div>
        </div>

        <p className="border-t border-white/15 px-6 py-5 text-sm text-white/55 sm:px-12">
          © {site.legalName}. Company no. {site.companyNumber}.
        </p>
      </div>
    </footer>
  );
}
