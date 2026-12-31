import { LandingPage } from "@/components/LandingPage";
import { pageMetadata } from "@/content/metadata";
import { home } from "@/content/pages";

export const metadata = pageMetadata(home);

export default function Home() {
  return <LandingPage page={home} />;
}
