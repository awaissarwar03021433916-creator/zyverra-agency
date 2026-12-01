import { LandingPage } from "@/components/marketing/LandingPage";
import { nurseWebsitesPage as content } from "@/data/landing";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Website for Aesthetic Nurses & Practitioners UK | Zyverra",
  description:
    "A website for UK aesthetic nurses and nurse prescribers: treatments, prices, booking and a dashboard to update it. From £300, live in 7–10 days.",
  path: content.path,
});

export default function Page() {
  return <LandingPage content={content} />;
}
