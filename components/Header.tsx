import Image from "next/image";
import Link from "next/link";
import logo from "@/public/logo.png";
import { site } from "@/content/site";
import { Button } from "./Button";

export function Logo({ tone = "ink" }: { tone?: "ink" | "white" }) {
  return (
    <Link href="/" className="flex items-center gap-2" aria-label="LeadSparker home">
      <Image src={logo} alt="" className="h-7 w-auto" priority />
      <span className={`text-[1.35rem] font-semibold tracking-[-0.04em] ${tone === "white" ? "text-white" : "text-ink"}`}>
        LeadSparker
      </span>
    </Link>
  );
}

/** `base` is "" on landing pages (in-page anchors) and "/" elsewhere. */
export function Header({ cta, base = "" }: { cta: { label: string; href: string }; base?: string }) {
  return (
    <header className="sticky top-0 z-50 px-3 sm:px-6">
      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between gap-6 rounded-b-2xl bg-white px-4 shadow-[0_1px_0_var(--color-rule)] sm:px-6">
        <div className="flex items-center gap-9">
          <Logo />
          <nav aria-label="Primary" className="hidden items-center gap-6 md:flex">
            {site.nav.map((item) => (
              <a key={item.href} href={`${base}${item.href}`} className="text-[15px] font-medium hover:text-royal">
                {item.label}
              </a>
            ))}
          </nav>
        </div>
        <div className="flex items-center gap-2">
          <span className="hidden sm:block">
            <Button href={`${base}#results`} variant="soft" size="sm">
              See results
            </Button>
          </span>
          <Button href={cta.href} size="sm">
            {cta.label}
          </Button>
        </div>
      </div>
    </header>
  );
}
