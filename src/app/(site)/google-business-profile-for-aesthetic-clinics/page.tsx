import { LandingPage } from "@/components/marketing/LandingPage";
import { googleBusinessProfilePage as content } from "@/data/landing";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Google Business Profile for UK Aesthetic Clinics | Zyverra",
  description:
    "Google Business Profile for UK aesthetic clinics: set-up, posts, photos and reviews to climb Google Maps. In Local SEO from £300/month. Book a call.",
  path: content.path,
});

export default function Page() {
  return <LandingPage content={content} />;
}
