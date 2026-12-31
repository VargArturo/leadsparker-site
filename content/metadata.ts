import type { Metadata } from "next";
import type { PageContent } from "./pages";

export function pageMetadata(page: PageContent): Metadata {
  return {
    title: page.title,
    description: page.description,
    alternates: { canonical: page.path },
    openGraph: { title: page.title, description: page.description, url: page.path, images: ["/opengraph-image"] },
  };
}
