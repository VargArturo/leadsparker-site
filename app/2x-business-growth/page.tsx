import { LandingPage } from "@/components/LandingPage";
import { pageMetadata } from "@/content/metadata";
import { twoX } from "@/content/pages";

export const metadata = pageMetadata(twoX);

export default function TwoXBusinessGrowth() {
  return <LandingPage page={twoX} />;
}
