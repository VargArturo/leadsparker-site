import type { PageContent } from "@/content/pages";
import { FAQ } from "./FAQ";
import { Footer } from "./Footer";
import { Header } from "./Header";
import { Hero } from "./Hero";
import { ProofPanel } from "./ProofPanel";
import { StoriesProvider, StoryCarousel } from "./Stories";
import { System } from "./System";

export function LandingPage({ page }: { page: PageContent }) {
  return (
    <StoriesProvider cta={page.cta}>
      <Header cta={page.cta} />
      <main id="main">
        <Hero page={page} />
        <ProofPanel trust={page.trust} />
        <StoryCarousel cta={page.cta} />
        <System cta={page.cta} />
        <FAQ />
      </main>
      <Footer page={page} />
    </StoriesProvider>
  );
}
