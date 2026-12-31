import type { Metadata } from "next";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { legal } from "@/content/legal";
import { home } from "@/content/pages";

export const metadata: Metadata = {
  title: "Terms & Privacy | LeadSparker",
  description: "LeadSparker terms and conditions and privacy policy.",
  alternates: { canonical: "/tc" },
};

export default function Terms() {
  return (
    <>
      <Header cta={home.cta} base="/" />
      <main id="main" className="px-5 py-14 sm:px-8 md:py-20">
        <article className="mx-auto max-w-3xl">
          <h1 className="text-5xl sm:text-7xl">Terms &amp; Privacy</h1>
          <div className="mt-10 space-y-4 leading-relaxed text-ink/85">
            {legal.map((block, i) => {
              if (block.t === "h2") {
                return (
                  <h2
                    key={i}
                    id={block.x.includes("Privacy") ? "privacy" : "terms"}
                    className="border-t border-rule pt-10 text-3xl text-ink not-first:mt-14"
                  >
                    {block.x}
                  </h2>
                );
              }
              if (block.t === "h3") {
                return (
                  <h3 key={i} className="pt-5 text-lg font-semibold text-ink">
                    {block.x}
                  </h3>
                );
              }
              return (
                <p key={i}>
                  {block.label && <strong className="font-semibold text-ink">{block.label}: </strong>}
                  {block.x}
                </p>
              );
            })}
          </div>
        </article>
      </main>
      <Footer base="/" />
    </>
  );
}
